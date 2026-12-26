import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Little Mandarin — Learn at your own pace",
  description:
    "Learn Mandarin your way with playful lessons for kids and families, everyday conversations for casual learners, or a step-by-step HSK 1 to 3 course.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
