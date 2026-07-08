import { Navbar } from "@/components/layout/Navbar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Footer } from "@/components/layout/Footer";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex-1">
      <Navbar />
      <div className="fixed right-4 top-4 z-1001 sm:right-5 sm:top-5">
        <ThemeToggle />
      </div>
      {children}
      <Footer />
    </main>
  );
}
