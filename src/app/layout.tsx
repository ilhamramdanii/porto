import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "M. Ilham Ramdani, S.Kom. – Fullstack Developer & Web System Integrator",
  description:
    "Fullstack Developer experienced in building, optimizing, and securing production web systems across aviation, healthcare, and pharmaceutical sectors.",
  keywords: [
    "Fullstack Developer",
    "Web Developer",
    "TypeScript",
    "Next.js",
    "NestJS",
    "Node.js",
    "Angular",
    "Laravel",
    "CodeIgniter",
    "PostgreSQL",
    "SQL Server",
    "MySQL",
    "Indonesia",
    "Cianjur",
    "M Ilham Ramdani",
  ],
  authors: [{ name: "M. Ilham Ramdani" }],
  openGraph: {
    title: "M. Ilham Ramdani, S.Kom. – Fullstack Developer",
    description:
      "Building, optimizing, and securing production web systems across aviation, healthcare, and pharmaceutical sectors.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${syne.variable} font-sans bg-white dark:bg-neutral-950 antialiased`}
      >
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'system';var d=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',t==='dark'||(t==='system'&&d))}catch(e){}})()`,
          }}
        />
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
