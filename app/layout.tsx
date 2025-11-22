import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "أهلاً | Welcome",
  description: "Landing page greeting visitors with a warm Arabic welcome."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
