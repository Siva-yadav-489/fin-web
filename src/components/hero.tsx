import Image from "next/image";
import ActionButton from "./actionButton";
import Globe from "./globe";
import RevealText from "./revealText";
import FadeUp from "./fadeUp";
import DottedBorder from "./dottedBorder";

export default function Hero() {
  const partners = [
    { src: "/brands/sapiens.svg", alt: "Sapiens", width: 100, height: 36 },
    {
      src: "/brands/nyc.svg",
      alt: "NYC",
      width: 100,
      height: 36,
    },
    {
      src: "/brands/publicis-sapient.svg",
      alt: "Publicis Sapient",
      width: 100,
      height: 36,
    },
    {
      src: "/brands/amazon.svg",
      alt: "Amazon",
      width: 120,
      height: 36,
    },
    {
      src: "/brands/microsoft.svg",
      alt: "Microsoft",
      width: 120,
      height: 36,
    },
    { src: "/brands/sapiens.svg", alt: "Sapiens", width: 100, height: 36 },
    {
      src: "/brands/nyc.svg",
      alt: "NYC",
      width: 100,
      height: 36,
    },
    {
      src: "/brands/publicis-sapient.svg",
      alt: "Publicis Sapient",
      width: 100,
      height: 36,
    },
    {
      src: "/brands/amazon.svg",
      alt: "Amazon",
      width: 120,
      height: 36,
    },
    {
      src: "/brands/microsoft.svg",
      alt: "Microsoft",
      width: 120,
      height: 36,
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center overflow-hidden">
      <Globe />
      <div className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_center,transparent_35%,var(--dark-primary)_85%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[35vh] bg-linear-to-t from-dark-primary via-dark-primary/60 to-transparent z-1" />

      {/* Hero Content */}
      <div className="relative z-10 text-center pt-29 pb-73 px-8 flex flex-col items-center justify-start">
        <h1 className="font-cirka-medium text-[48px] md:text-[5.5vw] lg:text-[73px] leading-[0.9] tracking-[-0.02em] text-light-primary max-w-225 mb-8 text-center">
          <RevealText text={"Rehearse Reality\nBefore You Commit"} />
        </h1>
        <FadeUp delay={0.3}>
          <p className="mb-10 text-sm tracking-tighter text-light-secondary max-w-[600px] font-haas text-center">
            Turn enterprise data into governed behavioral simulations, so your
            team can test customer, market, and operational decisions before
            they happen in the real world.
          </p>
        </FadeUp>
        <FadeUp
          delay={0.6}
          className="flex gap-2 flex-wrap justify-center font-cirka"
        >
          <ActionButton href="#" type="solid" className="pt-2 pb-1.25 px-10">
            <span>Book a demo</span>
          </ActionButton>
          <DottedBorder>
            <ActionButton href="#" className="pt-2 pb-1.25 px-10">
              <span>Read the Research</span>
            </ActionButton>
          </DottedBorder>
        </FadeUp>
      </div>

      {/* Logo Marquee Section */}
      <div className="relative z-10 w-full overflow-hidden py-6 px-14 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee-scroll will-change-transform">
          {/* First set */}
          <div className="flex items-center gap-24 pr-24 shrink-0">
            {partners.map((partner, index) => (
              <Image
                key={`p1-${index}`}
                src={partner.src}
                alt={partner.alt}
                width={50}
                height={36}
                className="w-[96px] h-[32px] object-contain shrink-0"
              />
            ))}
          </div>
          {/* Second set (cloned for infinite scroll) */}
          <div
            className="flex items-center gap-24 pr-24 shrink-0"
            aria-hidden="true"
          >
            {partners.map((partner, index) => (
              <Image
                key={`p2-${index}`}
                src={partner.src}
                alt={partner.alt}
                width={50}
                height={36}
                className="w-[96px] h-[32px] object-contain shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
