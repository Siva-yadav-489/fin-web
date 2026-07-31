import React from "react";
import Image from "next/image";
import RevealText from "./revealText";
import RevealItem from "./revealItem";

export default function Industries() {
  const cards = [
    {
      label: "Governed Data",
      image: "/foundations/governed-data.webp",
      positionClass: "xl:absolute xl:left-0 xl:top-0 xl:w-[349px]",
    },
    {
      label: "Digital Twins",
      image: "/foundations/digital-twins.webp",
      positionClass: "xl:absolute xl:right-0 xl:top-[384px] xl:w-[349px]",
    },
    {
      label: "Simulations",
      image: "/foundations/simulations.webp",
      positionClass: "xl:absolute xl:left-0 xl:top-[768px] xl:w-[349px]",
    },
    {
      label: "Insights",
      image: "/foundations/insights.webp",
      positionClass: "xl:absolute xl:right-0 xl:top-[1152px] xl:w-[349px]",
    },
    {
      label: "Integrations",
      image: "/foundations/integrations.webp",
      positionClass: "xl:absolute xl:left-0 xl:top-[1536px] xl:w-[349px]",
    },
    {
      label: "Enterprise Trust",
      image: "/foundations/enterprise-trust.webp",
      positionClass: "xl:absolute xl:right-0 xl:top-[1920px] xl:w-[349px]",
    },
  ];

  return (
    <section className="relative px-8 pt-40 text-center w-full max-w-360 mx-auto xl:gap-8">
      {/* Left side: Sticky Heading */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center">
        <h2 className="font-cirka-medium text-[36px] md:text-[4.5vw] lg:text-[64px] leading-[0.93] tracking-tight text-light-primary">
          <RevealText text={"The Foundation of Enterprise\nDecision Simulation"} />
        </h2>
      </div>

      {/* Right side: Cards container */}
      <div className="xl:w-full">
        <div className="relative max-w-320.5 mx-auto min-h-auto xl:min-h-[2304px] grid grid-cols-1 md:grid-cols-2 xl:block gap-8 z-10 xl:pointer-events-none">
          {cards.map((card, idx) => (
            <RevealItem key={idx} className={card.positionClass}>
              <a
                href="#"
                className="flex flex-col items-center w-full transition-transform duration-400 ease-in-out hover:scale-103 pointer-events-auto group"
              >
                <div className="relative w-full xl:w-87.25 h-116.25">
                {/* Custom Radial Gradient Overlay */}
                {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(11,36,39,0.6)_0%,rgba(11,36,39,0)_100%)] opacity-[0.66] pointer-events-none z-10" /> */}
                <Image
                  src={card.image}
                  alt={card.label}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 349px"
                  className="object-cover transition-transform duration-700 ease-out w-full h-full"
                />
                <span className="absolute left-1/2 top-1/2 translate-x-[-50%] z-10 translate-y-[-50%] w-fit h-fit flex justify-center items-center font-cirka-bold text-[40px] text-nowrap leading-8.5 tracking-[-0.027em] text-base-100 text-center">
                  {card.label}
                </span>
                <span className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-full h-full bg-radial from-dark-primary/20 to-transparent transition-all duration-300 group-hover:from-dark-primary/30 group-hover:to-transparent" />
                </div>
              </a>
            </RevealItem>
          ))}
        </div>
      </div>
    </section>
  );
}
