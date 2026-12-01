import type { Metadata } from "next";
import Providers from "./providers";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "EventHive",
  description: "Discover and book amazing events",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-right" richColors theme="dark" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
