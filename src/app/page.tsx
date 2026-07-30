import Header from "@/components/header";
import Hero from "@/components/hero";
import Comparison from "@/components/comparison";
import BuildingBlocks from "@/components/buildingBlocks";
import Industries from "@/components/industries";
import Steps from "@/components/steps";
import Regulated from "@/components/regulated";
import Currencies from "@/components/currencies";
import Testimonial from "@/components/testimonial";
import Faq from "@/components/faq";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col text-gold-light min-h-screen">
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Comparison />
        <BuildingBlocks />
        <Industries />
        <Steps />
        <Regulated />
        <Currencies />
        <Testimonial />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
