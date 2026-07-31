"use client";

import React, { useState } from "react";
import * as motion from "motion/react-client";
import DottedBorder from "./dottedBorder";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is Fin?",
      a: "Fin is a next-generation financial infrastructure for global money movement. It serves as an operating system connecting platforms directly to regional payment networks and digital currency rails, bypasses legacy correspondent banks, and settles transfers in minutes.",
    },
    {
      q: "How is Fin different from traditional banking or payment providers?",
      a: "Traditional providers route money through multiple intermediary banks, adding delays, hidden fees, and reconciliation friction. Fin connects directly to local payment rails globally, offering a single API integration, flat transparent pricing, and instant settlements.",
    },
    {
      q: "What can I build with Fin?",
      a: "You can build automated payout systems, cross-border treasury routers, digital wallets, global payroll platforms, multi-currency collections systems, and merchant payment gateways that support fiat-to-stablecoin and stablecoin-to-fiat ramps.",
    },
    {
      q: "How fast are payouts?",
      a: "Payouts to major corridors (USD, EUR, AED, INR, etc.) settle in under 5 minutes. Over 85% of transactions are processed in real-time, 24/7, including bank holidays and weekends.",
    },
    {
      q: "What countries and currencies do you support?",
      a: "We support compliant money movement and virtual account issuance across 30+ countries and 40+ currencies, including major hubs in the US, Europe, UAE, India, and Southeast Asia.",
    },
    {
      q: "Do I need licenses to use Fin?",
      a: "No, you don't need independent banking licenses to integrate Fin. By connecting to our pre-regulated licensed network, you leverage our compliance infrastructure. All clients go through standard business onboarding (KYB) checks.",
    },
    {
      q: "How does compliance work?",
      a: "Fin features built-in compliance guardrails including automated KYC/KYB checks, real-time transaction screening against global sanctions lists, anti-money laundering (AML) monitoring, and transaction velocity controls.",
    },
    {
      q: "How does integration work?",
      a: "Integration is direct and developer-friendly. We provide sandbox testing keys, OpenAPI compliant specifications, comprehensive documentation, and pre-built webhook scripts so you can go live in a weekend.",
    },
    {
      q: "Can I create accounts or wallets for my users?",
      a: "Yes. Our Wallet-as-a-Service (WaaS) model lets you programmatically create virtual accounts in the name of your end users. They can hold, receive, and send multiple fiat currencies and stablecoins.",
    },
    {
      q: "Is this only for crypto companies?",
      a: "Not at all. While Fin utilizes stablecoins to facilitate 24/7 cross-border transfers, our clients include international payroll companies, luxury eCommerce marketplaces, digital gaming companies, and traditional import-export enterprises.",
    },
    {
      q: "How much does it cost?",
      a: "We charge a flat percentage fee per successful transaction based on your volume tier, with no monthly minimums or setup fees. Contact our sales team for custom volume packages starting at $10M/month.",
    },
    {
      q: "Is Fin safe to use?",
      a: "Yes. Fin utilizes institutional-grade custodial infrastructure, keeps client funds fully segregated in tier-1 banks, and maintains insolvency-remote reserves with multi-sig security protocols.",
    },
    {
      q: "Why use stablecoins for payments?",
      a: "Stablecoins act as a bridge currency that settles instantly on public networks. They eliminate bank downtime, slash exchange fees, and allow companies to route liquidity anywhere in the world on a 24/7 basis.",
    },
    {
      q: "What kind of support do you provide?",
      a: "Every corporate client is assigned a dedicated technical account manager and access to a shared Slack/WhatsApp communication channel with our engineering team, active 24/7.",
    },
  ];

  const handleToggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-8 pt-32 w-full  mx-auto"
    >
      {/* Title */}
      <h2 className="font-cirka-medium text-[48px] md:text-[60px] leading-[0.93] tracking-tight text-light-primary self-start xl:pb-8">
        Frequently
        <br />
        Asked
        <br />
        Questions
      </h2>

      {/* Accordion List */}
      <DottedBorder
        sides={["top"]}
        className="text-base-300! hover:text-base-300!"
      >
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <DottedBorder
              key={idx}
              sides={["top"]}
              className="text-base-300! hover:text-base-300!"
            >
              <div
                onClick={() => handleToggle(idx)}
                className="py-7 flex flex-col cursor-pointer group"
              >
                {/* Question Row */}
                <div className="flex justify-between items-center w-full select-none">
                  <span className="font-haas-medium text-lg md:text-[18px] leading-6.5 tracking-[-0.02em] text-light-primary max-w-[85%]">
                    {faq.q}
                  </span>
                  <span className="relative w-4 h-4 flex items-center justify-center">
                    <motion.span
                      initial={false}
                      animate={{
                        scaleY: isOpen ? 0 : 1,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                      }}
                      className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-light-primary origin-center"
                    />

                    <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-light-primary" />
                  </span>
                </div>

                {/* Answer Box */}
                <div
                  className={`overflow-hidden w-full ${
                    isOpen ? "max-h-62.5 opacity-100 mt-4" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-[13px] leading-tight text-light-secondary font-haas">
                    {faq.a}
                  </p>
                </div>
              </div>
            </DottedBorder>
          );
        })}
      </DottedBorder>
    </section>
  );
}
