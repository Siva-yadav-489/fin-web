import React from "react";
import Image from "next/image";
import ActionButton from "./actionButton";
import DottedBorder from "./dottedBorder";

export default function Footer() {
  return (
    <footer className="px-8 pb-12 w-full ">
      {/* Call to Action Banner */}
      <div className="relative overflow-hidden min-h-168.25 flex items-center justify-center mt-24 mb-16">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/footer-bg-7348a0.png"
            alt="Footer Background"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center flex flex-col items-center gap-8 py-64 px-12">
          <h2 className="font-cirka-medium text-[48px] md:text-[5.5vw] lg:text-[70px] leading-[0.9] tracking-[-0.02em] text-light-primary">
            Let the money flow.
          </h2>
          <div className="flex gap-4 flex-wrap justify-center font-cirka-medium">
            <ActionButton href="#" type="solid" className="pt-2 pb-1.25 px-10">
              <div className="flex items-center gap-2">
                <Image
                  src={"/images/whatsapp.svg"}
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 mb-1"
                />
                <span>Get in touch</span>
              </div>
            </ActionButton>
            <DottedBorder className="text-light-primary!">
              <ActionButton
                href="#"
                className="text-gold-light pt-2 pb-1.25 px-10"
              >
                <span>Explore the docs</span>
              </ActionButton>
            </DottedBorder>
          </div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-16">
        {/* Logo Column */}
        <div className="footer-logo ">
          <a href="#" className="relative block w-30 h-20">
            <Image
              src="/images/logo-footer.svg"
              alt="Fin"
              fill
              sizes="120px"
              className="object-contain w-full h-full"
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
                  Pay In
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Pay Out
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Virtual Accounts
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Named USD Swift
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Wallets
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Crypto Payments
                </a>
              </li>
            </ul>
          </div>

          {/* Industries Column */}
          <div className="footer-col">
            <h4 className="font-haas text-sm font-bold text-light-primary mb-4">
              Industries
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm">
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Fintech
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Payments & PSP
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Luxury
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Gaming
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Payroll
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Import/Export
                </a>
              </li>
            </ul>
          </div>

          {/* About & Contact Column */}
          <div className="footer-col">
            <h4 className="font-haas text-sm font-bold text-light-primary mb-4">
              About
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm mb-8">
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Stories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Merch
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Company
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-light-primary opacity-50 hover:opacity-100 transition-opacity"
                >
                  Careers
                </a>
              </li>
            </ul>

            <h4 className="font-haas text-sm text-light-primary mb-4 mt-8">
              Get in touch
            </h4>
            <ul className="flex flex-col gap-2 font-haas text-sm mb-8">
              <li className="text-light-primary opacity-50">sales@fin.com</li>
              <li className="text-light-primary opacity-50">support@fin.com</li>
              <li>
                <a href="#" className="text-light-primary opacity-50 text-sm">
                  Book a demo
                </a>
              </li>
              <li>
                <a href="#" className="text-light-primary opacity-50 text-sm">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>

            <ul className="flex flex-col gap-2 font-haas text-sm mt-8">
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
            </ul>
          </div>
        </nav>

        {/* Ask AI Widget */}
        <div className="xl:col-start-2 xl:col-span-3 flex flex-col w-fit pt-12">
          <h4 className="font-haas text-sm text-light-primary mb-4">
            Ask AI about Fin.com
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
            © 2026 Fin.com
          </p>
        </div>
      </div>
    </footer>
  );
}
