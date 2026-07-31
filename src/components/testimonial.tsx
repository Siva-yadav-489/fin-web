"use client";

import React, { useState } from "react";
import Image from "next/image";
import DottedBorder from "./dottedBorder";

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Fin is the missing piece. We connect to every major exchange, but what our institutional clients actually care about is what happens on the fiat side.",
      author: "Bam Azizi, CEO",
      logo: "/images/mesh-logo.svg",
      name: "Mesh",
      photo: "/images/bam-azizi-56586a.png",
      logoWidth: 100,
    },
    {
      quote:
        "Fin allows us to process high-volume payouts instantly. Setting up virtual accounts for our cross-border users was incredibly straightforward.",
      author: "Amer Baroudi, Co-Founder",
      logo: "/images/nsave-testimonial.svg",
      name: "Nsave",
      photo: "/images/bam-azizi-56586a.png", // Reusing standard portrait
      logoWidth: 100,
    },
    {
      quote:
        "With Fin's named USD SWIFT connections, our corporate customers receive funds in their own name. It has built immense trust and accelerated our cycles.",
      author: "Jessica Chen, VP of Finance",
      logo: "/images/infinite-logo.svg",
      name: "Infinite",
      photo: "/images/bam-azizi-56586a.png", // Reusing standard portrait
      logoWidth: 110,
    },
    {
      quote:
        "Settling payouts in minutes rather than days has completely transformed our global payroll product. Fin's APIs are exceptionally well-engineered.",
      author: "Albert Owusu, CTO",
      logo: "/images/cadana-testimonial.svg",
      name: "Cadana Pay",
      photo: "/images/bam-azizi-56586a.png", // Reusing standard portrait
      logoWidth: 120,
    },
  ];

  const current = testimonials[activeIndex];

  return (
    <section className="px-8 bg-base-100 text-dark-primary pt-14">
      {/* Quote Display Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-155">
        {/* Left Side: Animated Testimonial Text */}
        <div className="testimonial-quote transition-all pl-5 duration-500 ease-in-out transform">
          <blockquote className="font-cirka-medium text-[32px] md:text-[43px] leading-[1.1] tracking-[-0.02em] text-dark-primary mb-3.75 flex items-center">
            {`"${current.quote}"`}
          </blockquote>
          <cite className="not-italic text-sm font-semibold text-dark-secondary font-haas">
            {current.author}
          </cite>
        </div>

        {/* Right Side: Photo */}
        <div className="flex justify-center items-center">
          <div className="relative w-75 h-75  overflow-hidden">
            <Image
              src={current.photo}
              alt={current.author}
              fill
              sizes="(max-width: 768px) 300px, 350px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Selectors / Logos Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-50 ">
        {testimonials.map((t, idx) => (
          <DottedBorder
            key={idx}
            sides={["top"]}
            className={`${activeIndex === idx ? "text-dark-primary! hover:text-dark-primary!" : "group hover:text-dark-primary!"}`}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`py-7 flex items-center justify-center cursor-pointer transition-all duration-300 bg-transparent ${
                activeIndex === idx
                  ? "opacity-100"
                  : "opacity-40 group-hover:opacity-70"
              }`}
            >
              <div className="relative h-11 w-32">
                <Image
                  src={t.logo}
                  alt={t.name}
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
            </button>
          </DottedBorder>
        ))}
      </div>
    </section>
  );
}
