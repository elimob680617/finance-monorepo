import Footer from "@/components/layout/necessities/Footer";
import Header from "@/components/layout/necessities/Header";

async function HomeLayoutApp({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default HomeLayoutApp;
