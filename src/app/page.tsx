import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CoursesSection from "@/components/CoursesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import MethodSection from "@/components/MethodSection";
import GallerySection from "@/components/GallerySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CoursesSection />
        <AboutSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <MethodSection />
        <GallerySection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
