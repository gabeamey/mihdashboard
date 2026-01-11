import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MIH Dashboard - Teacher Portal",
  description: "Invite-only teacher portal for MIH Dashboard with Notion integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
