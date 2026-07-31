"use client";

import React, { useState, useEffect } from "react";
import LogoSvg from "./logoSvg";
import ActionButton from "./actionButton";
import logo from "../../public/twinning-labs.png"
import Image from "next/image";
import DottedBorder from "./dottedBorder";

export default function Header() {
  const [isLightSection, setIsLightSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const regulatedEl = document.getElementById("regulated");
      const faqEl = document.getElementById("faq");
      if (regulatedEl) {
        const regulatedTop = regulatedEl.getBoundingClientRect().top;
        const faqTop = faqEl ? faqEl.getBoundingClientRect().top : Infinity;

        setIsLightSection(regulatedTop <= 80 && faqTop >= 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const primaryNavItems = [
    { label: "Products", url: "/" },
    { label: "Industries", url: "/" },
    { label: "Coverage", url: "/" },
    { label: "Stories", url: "/" },
    { label: "Docs", url: "/" },
  ];
  const secondaryNavItems = [
    { label: "Security", url: "/" },
    { label: "Journal", url: "/" },
    { label: "Contact", url: "/" },
  ];
  return (
    <header
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent)",
        maskImage: "linear-gradient(to bottom, black 70%, transparent)",
      }}
      className="grid grid-cols-[1fr_auto_1fr] sticky top-0 z-50 backdrop-blur-md items-center w-full px-7 py-6"
    >
      <nav className="flex items-center">
        {primaryNavItems.map((item) => (
          <a
            key={item.label}
            href={item.url}
            className={`text-sm py-1.75 pr-2.5 pl-3.75 transition-colors duration-300 ${
              isLightSection ? "text-dark-primary" : "text-light-primary"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
      {/* <LogoSvg
        className={`w-11.25 transition-colors duration-300 ${
          isLightSection ? "fill-dark-primary" : "fill-gold-light"
        }`}
      /> */}
      <Image src={logo} alt="twinning-labs-logo" className="w-full h-10 object-contain"/>
      <nav className="flex items-center gap-4 place-content-end">
        <div className="flex items-center">
          {secondaryNavItems.map((item) => (
            <a
              key={item.label}
              href={item.url}
              className={`text-sm tracking-tight py-1.75 pr-2.5 pl-3.75 transition-colors duration-300 ${
                isLightSection ? "text-dark-primary" : "text-light-primary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <DottedBorder>
          <ActionButton
            href="#"
            className={`transition-colors duration-300 pt-2 pb-1.25 px-10 ${
              isLightSection ? "text-dark-primary" : "text-light-primary"
            }`}
          >
            <span>Book a demo</span>
          </ActionButton>
        </DottedBorder>
      </nav>
    </header>
  );
}
