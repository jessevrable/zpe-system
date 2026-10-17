import { focusField, type FieldErrors, type FieldMap } from "./form-feedback";

export function ValidationSummary({
  className,
  errors,
  fields,
  title,
}: {
  className: string;
  errors: FieldErrors;
  fields: FieldMap;
  title: string;
}) {
  const entries = Object.entries(fields).filter(([field]) => Boolean(errors[field]));
  if (!entries.length) return null;
  return (
    <div className={className} role="alert">
      <strong>{title}</strong>
      <p>Complete these fields to continue:</p>
      <ul>
        {entries.map(([field, target]) => (
          <li key={field}>
            <a href={`#${target.id}`} onClick={(event) => {
              event.preventDefault();
              focusField(target.id, (id) => document.getElementById(id));
            }}>
              {target.label}: {errors[field]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
