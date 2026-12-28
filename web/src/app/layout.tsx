import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { AuthSessionProvider } from "@/components/providers/session-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SeatWise | Examination Seat Management",
    template: "%s | SeatWise",
  },
  description:
    "School Examination Seating Arrangement System built with Next.js, TypeScript, Prisma, and PostgreSQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground font-sans">
        <AuthSessionProvider>
          {children}
          <Toaster richColors position="top-right" closeButton />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
