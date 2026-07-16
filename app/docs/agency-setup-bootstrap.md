# Initial Agency Setup ADMIN bootstrap

This local operator command creates the first linked ADMIN identity for a configured ZPE environment. It has no public route and is not a general user-creation utility. The command is globally one-shot: any existing ADMIN role assignment or the global completion marker permanently disables it.

## Preconditions

- Run the command from the `app` directory in a trusted local or administrator-controlled environment.
- Configure Firebase Application Default Credentials (ADC) for the intended Firebase project using the organization-approved user or workload identity method. Do not download or supply a service-account key to this command.
- Confirm the ADC project is the intended empty or preconfigured ZPE environment.
- Choose the explicit target agency ID, candidate ADMIN display name, and approved Google email. The command never infers the display name from the email.
- Sign in to Firebase with that exact Google account and obtain a fresh Firebase ID token immediately before running the command. The token must be no more than five minutes old.

The token must be valid and unrevoked, use the Google provider, contain a verified email that exactly matches the configured email after trim-and-lowercase canonicalization, and contain a stable Firebase UID.

## Run from PowerShell without echoing the token

The token is accepted only through redirected standard input. It is never accepted as an argument or application environment variable.

```powershell
$secureToken = Read-Host "Fresh Firebase ID token" -AsSecureString
$tokenPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
try {
  $plainToken = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($tokenPointer)
  $plainToken | npm.cmd run bootstrap:first-admin -- `
    --agency-id "agency-one" `
    --display-name "First Admin" `
    --email "admin@example.com"
} finally {
  $plainToken = $null
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($tokenPointer)
  $secureToken.Dispose()
}
```

For a trusted POSIX shell, use a non-echoing local shell variable and pipe it without placing the token in command history:

```bash
read -rsp "Fresh Firebase ID token: " firebase_id_token
printf '%s' "$firebase_id_token" | npm run bootstrap:first-admin -- \
  --agency-id "agency-one" \
  --display-name "First Admin" \
  --email "admin@example.com"
unset firebase_id_token
```

Do not use `echo <token>`, a token command-line argument, an exported token environment variable, or shell tracing. Do not capture command input in CI logs.

## Atomic result

One Firestore transaction verifies the global one-shot preconditions and then creates or confirms the compatible target agency record before creating all of the following together:

- the active unified ADMIN user;
- the locked ADMIN role assignment;
- the canonical approved-email reservation;
- the Google provider-UID binding;
- the global bootstrap completion marker; and
- the `INITIAL_ADMIN_BOOTSTRAPPED` audit event with operator, agency, affected-user, and resulting access meaning.

The user is saved as Active with Ready for first sign-in access because the verified provider binding is established during bootstrap. The audit event and command output never contain the raw token, credentials, a session cookie, or the full decoded claim payload.

If any required claim, target-agency check, uniqueness check, ADC operation, transaction write, or audit write fails, Firestore commits none of the bootstrap records and the command grants no access. The output reports only a bounded failure category.

After success, sign in with the same Google account and open `/agency-setup`. Do not manually edit Firestore. Deactivation, demotion, or record deletion does not reopen the bootstrap command; normal protected Agency Setup actions govern all later users.
