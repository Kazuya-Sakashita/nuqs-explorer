// src/app/layout.tsx
import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app"; // ★追加
import "./globals.css";

export const metadata: Metadata = {
  title: "nuqs-explorer",
  description: "nuqs demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        {/* ★NuqsAdapter で children をラップ */}
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
