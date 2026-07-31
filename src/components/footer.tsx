import React from "react";
import Image from "next/image";
import ActionButton from "./actionButton";
import RevealText from "./revealText";
import RevealItem from "./revealItem";
import DottedBorder from "./dottedBorder";

export default function Footer() {
  return (
    <footer className="px-8 pb-12 w-full ">
      {/* Call to Action Banner */}
      <div className="relative overflow-hidden min-h-168.25 flex items-center justify-center mt-24 mb-16">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <Image
            src="/join-us.webp"
            alt="Footer Background"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center flex flex-col items-center gap-8 py-64 px-12">
          <h2 className="font-cirka-medium text-[48px] md:text-[5.5vw] lg:text-[70px] leading-[0.9] tracking-[-0.02em] text-light-primary">
            <RevealText text="Rehearse reality before you commit." />
          </h2>
          <RevealItem
            index={2}
            className="flex gap-4 flex-wrap justify-center font-cirka-medium"
          >
            <ActionButton href="#" type="solid" className="pt-2 pb-1.25 px-10">
              <div className="flex items-center gap-2">
                <Image
                  src={"/images/whatsapp.svg"}
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 mb-1"
                />
                <span>Book a demo</span>
              </div>
            </ActionButton>
            <DottedBorder className="text-light-primary!">
              <ActionButton
                href="#"
                className="text-gold-light pt-2 pb-1.25 px-10"
              >
                <span>Read the Research</span>
              </ActionButton>
            </DottedBorder>
          </RevealItem>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-16">
        {/* Logo Column */}
        <div className="footer-logo ">
          <a href="#" className="relative block w-50 h-40">
            <Image
              src="/twinning-labs-footer.png"
              alt="Fin"
              fill
              className="w-full h-full object-contain"
            />
          </a>
        </div>

        {/* Navigation Columns */}
        <nav className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-16">
          {/* Products Column */}
          <div className="footer-col">
            <h4 className="font-haas text-sm text-light-primary mb-4">
              Products
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm">
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Platform
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Use Cases
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Research
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Docs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Security & Trust
                </a>
              </li>
            </ul>
          </div>

          {/* Industries Column */}
          <div className="footer-col">
            <h4 className="font-haas text-sm font-bold text-light-primary mb-4">
            Solutions
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm">
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Product Launch
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Campaign Testing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Pricing Strategy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Customer Intelligence
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Risk & Operations
                </a>
              </li>
            </ul>
          </div>

          {/* About & Contact Column */}
          <div className="footer-col">
            <h4 className="font-haas text-sm font-bold text-light-primary mb-4">
            Resources
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm mb-8">
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                 Journal
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Research
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Integration Guides
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Trust Center
                </a>
              </li>
            </ul>

            <h4 className="font-haas text-sm text-light-primary mb-4 mt-8">
            Company
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm mb-8">
              <li className="text-light-primary opacity-50">About</li>
              <li className="text-light-primary opacity-50">Contact</li>
              <li>
                <a href="#" className="text-light-primary opacity-50 text-sm">
                Careers
                </a>
              </li>
            </ul>

            {/* <ul className="flex flex-col gap-2 font-haas text-sm mt-8">
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Facebook
                </a>
              </li>
            </ul> */}
          </div>
        </nav>

        {/* Ask AI Widget */}
        <div className="xl:col-start-2 xl:col-span-3 flex flex-col w-fit pt-12">
          <h4 className="font-haas text-sm text-light-primary mb-4">
          Ask AI about Twinninglabs.com
          </h4>
          <div className="flex gap-4 ">
            <DottedBorder>
              <ActionButton href="#" className="px-3 py-1.5 h-full w-full">
                <div className="flex items-center gap-2">
                  <Image
                    src={"/images/chatgpt.svg"}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4"
                  />
                  <span>ChatGPT </span>
                  <Image
                    src={"images/top-right-arrow.svg"}
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
              </ActionButton>
            </DottedBorder>
            <DottedBorder>
              <ActionButton href="#" className="px-3 py-1.5 h-full w-full">
                <div className="flex items-center gap-2">
                  <Image
                    src={"/images/claude.svg"}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4"
                  />
                  <span>Claude </span>
                  <Image
                    src={"images/top-right-arrow.svg"}
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
              </ActionButton>
            </DottedBorder>
            <DottedBorder>
              <ActionButton href="#" className="px-3 py-1.5 h-full w-full">
                <div className="flex items-center gap-2">
                  <Image
                    src={"/images/perplexity.svg"}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4"
                  />
                  <span>Perplexity </span>
                  <Image
                    src={"images/top-right-arrow.svg"}
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
              </ActionButton>
            </DottedBorder>
          </div>
        </div>

        {/* Footer Bottom Rights */}
        <div className="xl:col-span-4 border-t border-light-primary/15 pt-8 flex justify-between items-center">
          <p className="text-[13px] text-light-primary opacity-35 font-haas">
          © 2026 Twinning Labs Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
