import React from "react";
import Image from "next/image";
import RevealText from "./revealText";
import DottedBorder from "./dottedBorder";

export default function Currencies() {
  const currencyList = [
    {
      code: "AED",
      name: "Governed Data",
      flag: "/trust-signals/governed-data.webp",
    },
    { code: "THB", name: "Memory Layert", flag: "/trust-signals/memory-layer.webp" },
    { code: "IDR", name: "Digital Twins", flag: "/trust-signals/digital-twins.webp" },
    { code: "PHP", name: "Simulation Engine", flag: "/trust-signals/simulation-engine.webp" },
    { code: "KHR", name: "Distributional Fidelity", flag: "/trust-signals/distributional-fidelity.webp" },
    { code: "VND", name: "Scenario Reporting", flag: "/trust-signals/scenario-reporting.webp" },
    { code: "INR", name: "Workspace Isolation", flag: "/trust-signals/workspace-isolation.webp" },
    { code: "BDT", name: "RBAC", flag: "/trust-signals/rbac-trust.webp" },
    { code: "BRL", name: "Governed Data", flag: "/trust-signals/governed.webp" },
  ];

  return (
    <section className="bg-base-100 text-dark-primary grid grid-cols-1 xl:grid-cols-4 gap-8 px-8 pt-10 pb-32">
      {/* Coverage Title */}
      <div className="pr-0 xl:pr-24 self-start">
        <h2 className="font-cirka-medium text-[30px] leading-8 text-dark-primary mb-3.75">
          <RevealText text={"Trust\nSignals"} />
        </h2>
        <a
          href="#"
          className="text-sm text-dark-primary font-haas font-semibold"
        >
          See coverage
        </a>
      </div>

      {/* Grid of Currencies */}
      <div className="xl:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-0 ">
        {currencyList.map((curr, idx) => (
          <DottedBorder
            key={idx}
            className="text-gold-shade! hover:text-gold-shade!"
          >
            <div className="flex flex-col items-center justify-center gap-1.5 px-8 py-8">
              <div className="relative w-40 h-40">
                <Image
                  src={curr.flag}
                  alt={`${curr.name} trust signal`}
                  fill
                  className="object-contain"
                />
              </div>
              {/* <span className="text-sm text-dark-primary font-haas-medium">
                {curr.code}
              </span> */}
              <span className="text-[13px] text-dark-secondary font-haas text-center leading-tight">
                {curr.name}
              </span>
            </div>
          </DottedBorder>
        ))}
      </div>
    </section>
  );
}
