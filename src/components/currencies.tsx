import React from "react";
import Image from "next/image";
import DottedBorder from "./dottedBorder";

export default function Currencies() {
  const currencyList = [
    {
      code: "AED",
      name: "United Arab Emirates Dirham",
      flag: "/images/aed-flag.svg",
    },
    { code: "THB", name: "Thai Baht", flag: "/images/thb-flag.svg" },
    { code: "IDR", name: "Indonesian Rupiah", flag: "/images/idr-flag.svg" },
    { code: "PHP", name: "Philippine Peso", flag: "/images/php-flag.svg" },
    { code: "KHR", name: "Cambodian Riel", flag: "/images/khr-flag.svg" },
    { code: "VND", name: "Vietnamese Dong", flag: "/images/vnd-flag.svg" },
    { code: "INR", name: "Indian Rupee", flag: "/images/inr-flag.svg" },
    { code: "BDT", name: "Bangladeshi Taka", flag: "/images/bdt-flag.svg" },
    { code: "BRL", name: "Brazilian Real", flag: "/images/brl-flag.svg" },
  ];

  return (
    <section className="bg-base-100 text-dark-primary grid grid-cols-1 xl:grid-cols-4 gap-8 px-8 pt-10 pb-32">
      {/* Coverage Title */}
      <div className="pr-0 xl:pr-24 self-start">
        <h2 className="font-cirka-medium text-[30px] leading-8 text-dark-primary mb-3.75">
          30+ countries.
          <br />
          40+ currencies.
          <br />
          New corridors in days.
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
              <div className="relative w-11 h-11">
                <Image
                  src={curr.flag}
                  alt={`${curr.code} flag`}
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <span className="text-sm text-dark-primary font-haas-medium">
                {curr.code}
              </span>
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
