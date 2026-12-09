import LiveBackground from "@/components/LiveBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import ServicesAndContact from "@/components/ServicesAndContact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <LiveBackground />
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />
        <main id="top" className="flex-1">
          <Hero />
          <Projects />
          <Stack />
          <ServicesAndContact />
        </main>
        <Footer />
      </div>
    </>
  );
}
