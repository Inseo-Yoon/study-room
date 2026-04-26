import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "스터디 플랫폼",
  description: "스터디룸 예약 & 게시판 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
