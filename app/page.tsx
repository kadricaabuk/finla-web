import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FormFill from "@/components/FormFill";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import TryIt from "@/components/TryIt";
import Tech from "@/components/Tech";
import Showcase from "@/components/Showcase";
import Security from "@/components/Security";
import Audience from "@/components/Audience";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <FormFill />
      <HowItWorks />
      <Features />
      <TryIt />
      <Tech />
      <Showcase />
      <Security />
      <Audience />
      <Faq />
      <Footer />
    </main>
  );
}
