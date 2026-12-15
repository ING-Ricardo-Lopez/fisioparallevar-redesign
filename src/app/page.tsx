import About from "@/components/About";
import Calculator from "@/components/Calculator";
import ClosingCta from "@/components/ClosingCta";
import CourseFinder from "@/components/CourseFinder";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Frustrations from "@/components/Frustrations";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Method from "@/components/Method";
import Students from "@/components/Students";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Frustrations />
        <About />
        <Calculator />
        <Method />
        <CourseFinder />
        <Students />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
