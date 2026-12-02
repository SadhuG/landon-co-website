import type { ReactNode } from "react";

/**
 * Root layout for the dashboard. It shares nothing with the public site
 * (no nav, footer or site styles); the Studio styles itself.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
