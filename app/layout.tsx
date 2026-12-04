import type { Metadata } from "next";
import { Montserrat, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

const initializeTheme = `try {
  const theme = localStorage.getItem('gapsdev-theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {}`;

export const metadata: Metadata = {
  title: "Sheera Mae Beltran — Front-end Developer",
  description: "Portfolio of Sheera Mae Beltran, a front-end developer, web design specialist, and WordPress developer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body className={`${roboto.variable} ${montserrat.variable}`}>{children}</body>
    </html>
  );
}
