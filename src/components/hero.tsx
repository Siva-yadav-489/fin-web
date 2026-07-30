import Image from "next/image";
import ActionButton from "./actionButton";

export default function Hero() {
  const partners = [
    { src: "/images/mesh-logo.svg", alt: "Mesh", width: 100, height: 36 },
    {
      src: "/images/nsave-testimonial.svg",
      alt: "Nsave",
      width: 100,
      height: 36,
    },
    {
      src: "/images/infinite-logo.svg",
      alt: "Infinite",
      width: 100,
      height: 36,
    },
    {
      src: "/images/cadana-testimonial.svg",
      alt: "Cadana Pay",
      width: 120,
      height: 36,
    },
    { src: "/images/mesh-logo.svg", alt: "Mesh", width: 100, height: 36 },
    {
      src: "/images/nsave-testimonial.svg",
      alt: "Nsave",
      width: 100,
      height: 36,
    },
    {
      src: "/images/infinite-logo.svg",
      alt: "Infinite",
      width: 100,
      height: 36,
    },
    {
      src: "/images/cadana-testimonial.svg",
      alt: "Cadana Pay",
      width: 120,
      height: 36,
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center overflow-hidden">
      {/* Background Image with Bottom Fade */}
      <Image
        src="/images/hero-bg-56586a.png"
        alt="Hero Background"
        width={600}
        height={600}
        priority
        className="absolute left-1/2 -translate-x-1/2 bottom-33 w-[75%] object-contain"
      />
      <div className="absolute inset-x-0 bottom-33 h-[35vh] bg-linear-to-t from-dark-primary via-dark-primary/60 to-transparent z-1" />

      {/* Hero Content */}
      <div className="relative z-10 text-center pt-29 pb-73 px-8 flex flex-col items-center justify-start">
        <h1 className="font-cirka-medium text-[48px] md:text-[5.5vw] lg:text-[73px] leading-[0.9] tracking-[-0.02em] text-light-primary max-w-225 mb-8 text-center">
          Global Money
          <br />
          Movement
        </h1>
        <p className="mb-10 text-sm leading-0.5 tracking-tighter text-light-secondary font-haas text-center">
          The OS for cross-border payments. One network. Direct connections. No
          middlemen.
        </p>
        <div className="flex gap-2 flex-wrap justify-center font-cirka">
          <ActionButton buttonText="Book a demo" href="#" type="solid" />
          <ActionButton buttonText="Explore the docs" href="#" />
        </div>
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
                width={partner.width}
                height={partner.height}
                className="h-9 w-auto opacity-60 brightness-0 invert-[0.85] object-contain shrink-0"
                style={{ width: "auto", height: "auto" }}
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
                width={partner.width}
                height={partner.height}
                className="h-9 w-auto opacity-60 brightness-0 invert-[0.85] object-contain shrink-0"
                style={{ width: "auto", height: "auto" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
