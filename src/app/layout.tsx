import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tormynak | Custom Closets & Home Storage Solutions",
  description:
    "Architectural custom closets, built-in wardrobes, and tailored home storage systems crafted to fit your life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.className} scroll-smooth scroll-pt-20`}
    >
      <body className="min-h-screen bg-white text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
