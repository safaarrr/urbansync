import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Shutter from "@/components/Shutter";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Shutter label="About"><About /></Shutter>
        <Shutter label="Services"><Services /></Shutter>
        <Shutter label="Work"><Portfolio /></Shutter>
        <Shutter label="Process"><Process /></Shutter>
        <Shutter label="Why us" tone="bg-violet"><WhyUs /></Shutter>
        <Shutter label="Contact"><Contact /></Shutter>
      </main>
      <Footer />
    </>
  );
}
