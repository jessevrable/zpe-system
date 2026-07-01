import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ActivityDogfoodProvider } from "../august-mvp-shell/activity/activity-session-state";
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
        <ActivityDogfoodProvider>{children}</ActivityDogfoodProvider>
      </body>
    </html>
  );
}
