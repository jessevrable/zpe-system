import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthSessionProvider } from "../auth";
import { AppAccessBoundary } from "../auth/app-access-boundary";
import { PerformanceDraftProvider } from "../auth/performance-drafts";
import "./globals.css";
import "../august-mvp-shell/stats/report-stats.css";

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
          <PerformanceDraftProvider>
            <AppAccessBoundary>
              {children}
            </AppAccessBoundary>
          </PerformanceDraftProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
