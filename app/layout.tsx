import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer/footer";


const geistSans = Geist({
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "LIM TZY ONG | Portfolio",
  description:
    "LIM TZY ONG A FULL STACK ENGINEER",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} antialiased`}>
        <Navbar/>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}