import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/store/StoreProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SecurePay - Modern Fintech Payment Gateway",
  description: "Secure and fast payment processing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-[#0f172a] text-slate-200 antialiased overflow-x-hidden flex flex-col`}>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
