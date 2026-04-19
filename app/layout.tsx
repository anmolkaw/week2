import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEPLOYMATE AI",
  description: "Describe your idea. Get a live deployed MVP.",
  metadataBase: new URL("https://deploymate.local")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
