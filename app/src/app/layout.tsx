import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthSessionProvider } from "../auth";
import { ActivityRepositoryProvider } from "../august-mvp-shell/activity/activity-repository";
import { ActivityDogfoodProvider } from "../august-mvp-shell/activity/activity-session-state";
import { PrivatePlanningSessionProvider } from "../august-mvp-shell/goals";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zimmerman Performance Engine",
  description: "August MVP app frame shell"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <PrivatePlanningSessionProvider>
            <ActivityDogfoodProvider>
              <ActivityRepositoryProvider>{children}</ActivityRepositoryProvider>
            </ActivityDogfoodProvider>
          </PrivatePlanningSessionProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
