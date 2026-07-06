import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ThemeProvider } from "@/hooks/useTheme";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mazyaa | Fullstack Developer",
  description: "Muhamad Azi Sudarya — Fullstack Developer crafting modern web experiences",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-(--font-poppins)">
        <script dangerouslySetInnerHTML={{
          __html: `!function(){try{var t=localStorage.getItem("mazya-theme"),d=document.documentElement;if("light"===t||!("dark"===t)&&window.matchMedia("(prefers-color-scheme: light)").matches)d.classList.remove("dark");else d.classList.add("dark")}catch(e){}}()`
        }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
