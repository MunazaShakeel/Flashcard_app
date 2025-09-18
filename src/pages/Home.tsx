import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import CategoryShowcase from "../components/CategoryShowcase.tsx";
import Footer from "../components/HomeFooter";

const Home: React.FC = () => {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#f3bcc0] font-sans">
      <Header />
      <Hero />
      <CategoryShowcase />
      <Footer />
    </div>
  );
};

export default Home;
