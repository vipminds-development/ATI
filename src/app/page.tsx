import Hero from "@/components/home/Hero";
import BrandMarquee from "@/components/home/BrandMarquee";
import Capabilities from "@/components/home/Capabilities";
import Offerings from "@/components/home/Offerings";
import WhyATI from "@/components/home/WhyATI";
import Numbers from "@/components/home/Numbers";
import GlobalReach from "@/components/home/GlobalReach";
import Awards from "@/components/home/Awards";
import Insights from "@/components/home/Insights";
import CtaBanner from "@/components/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <Capabilities />
      <Offerings />
      <WhyATI />
      <Numbers />
      <GlobalReach />
      <Awards />
      <Insights />
      <CtaBanner />
    </>
  );
}
