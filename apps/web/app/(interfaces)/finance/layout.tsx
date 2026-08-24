import AIBar from "@/components/ai-bar/AIBar";
import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import NavigationMenu from "@/components/navigation-menu/NavigationMenu";

export default function FinanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <NavigationMenu>
        <main className="min-w-0 flex-1">
          <div className="space-y-4">{children}</div>
        </main>
        <AIBar />
      </NavigationMenu>
      <Footer />
    </>
  );
}
