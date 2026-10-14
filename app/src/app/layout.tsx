import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthSessionProvider } from "../auth";
import { AppAccessBoundary } from "../auth/app-access-boundary";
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
          <AppAccessBoundary>
            {children}
          </AppAccessBoundary>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
