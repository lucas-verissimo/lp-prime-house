import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MenuSection from "./components/MenuSection";
import CtaSection from "./components/CtaSection";
import InfoCards from "./components/InfoCards";
import Footer from "./components/Footer";
import ScrollAnimations from "./components/ScrollAnimations";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <CtaSection />
        <InfoCards />
      </main>
      <Footer />
      <ScrollAnimations />
    </>
  );
}
