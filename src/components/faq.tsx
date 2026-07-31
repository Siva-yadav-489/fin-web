"use client";

import React, { useState } from "react";
import * as motion from "motion/react-client";
import DottedBorder from "./dottedBorder";
import RevealText from "./revealText";
import RevealItem from "./revealItem";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is Twinning Labs?",
      a: "Twinning Labs is the simulation layer for enterprise decisions. It turns governed enterprise data into memory-grounded digital twins so teams can rehearse customer, market, and operational decisions before committing in the real world.",
    },
    {
      q: "What kinds of decisions can I simulate?",
      a: "You can simulate customer, market, product, pricing, and operational decisions — including product launches, pricing strategies, campaigns, and risk scenarios — before they happen in the real world.",
    },
    {
      q: "How are digital twins created?",
      a: "Governed enterprise data — CRM, transaction, behavioral, operational, and customer-context — is brought into a governed foundation. From that foundation, Twinning Labs builds memory-grounded digital twins that preserve behavioral memory for repeatable simulations across customers, markets, and operations.",
    },
    {
      q: "What data sources can Twinning Labs connect to?",
      a: "Twinning Labs connects to CDPs, CRMs, commerce platforms, warehouses, and data lakes through guided integration workflows, bringing CRM, transaction, behavioral, operational, and customer-context data into one governed foundation.",
    },
    {
      q: "Does Twinning Labs support customer-cloud (BYOC) deployment?",
      a: "Yes. Twinning Labs supports customer-cloud deployment alongside auditability, RBAC, and security designed for enterprise governance and technical diligence.",
    },
    {
      q: "How are simulation results measured?",
      a: "Simulation quality is measured through distributional fidelity, segment movement, and scenario-level behavior, backed by research — so outcomes are measurable, not just predictive.",
    },
    {
      q: "How is enterprise data secured?",
      a: "Every layer is designed for enterprise confidence: customer-cloud deployment, governed enterprise data, auditability, RBAC, and security built for enterprise governance and technical diligence.",
    },
    {
      q: "How long does implementation take?",
      a: "Implementation follows a structured path — governance, integrations, deployment, and research — with guided integration workflows. Timelines depend on your data landscape and deployment model; book a demo to map the right plan for your team.",
    },
    {
      q: "What industries is Twinning Labs designed for?",
      a: "Twinning Labs is built as the foundation of enterprise decision simulation across industries including fintech, payments & PSP, luxury, gaming, payroll, and import/export.",
    },
    {
      q: "How does Twinning Labs differ from surveys or synthetic panels?",
      a: "Surveys and forecasts are slow, static, and hard to validate — and real customer behavior often arrives only after launch. Twinning Labs replaces incomplete foresight with memory-grounded digital twins on governed enterprise data, so teams can run measurable behavioral simulations before they commit.",
    },
    {
      q: "Can I access the research behind the platform?",
      a: "Yes. Measurement is backed by research, and you can read the research from the site to understand how distributional fidelity, segment movement, and scenario-level behavior are evaluated.",
    },
    {
      q: "How do I get started?",
      a: "Book a demo to see how Twinning Labs fits your decision workflows, or read the research to explore the methodology behind governed data, memory-grounded twins, and measured simulations.",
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
        <RevealText text={"Frequently\nAsked\nQuestions"} />
      </h2>

      {/* Accordion List */}
      <DottedBorder
        sides={["top"]}
        className="text-base-300! hover:text-base-300!"
      >
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <RevealItem key={idx} index={idx}>
              <DottedBorder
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
            </RevealItem>
          );
        })}
      </DottedBorder>
    </section>
  );
}
