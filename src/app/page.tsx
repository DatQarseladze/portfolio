import BladeSection from "@/components/BladeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import PathSection from "@/components/PathSection";
import SealsSection from "@/components/SealsSection";
import WorkSection from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <BladeSection />
        <PathSection />
        <WorkSection />
        <SealsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
