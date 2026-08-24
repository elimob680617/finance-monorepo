import Header from "@/components/header/Header";
import Footer from "@/components/layout/necessities/Footer";
import HomeContent from "@/components/sections/content/HomeContent";
import React from "react";

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <Header />
      <main>
        <HomeContent />
      </main>
      <Footer />
    </>
  );
}
