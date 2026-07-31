"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import DottedBorder from "./dottedBorder";
import RevealText from "./revealText";

export default function Steps() {
  const [activeTab, setActiveTab] = useState(0);

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 120%"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.7, 1], [80, 0, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [-80, 0]);

  const leftRotate = useTransform(scrollYProgress, [0.3, 0.87, 1], [30, 0, 0]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [-30, 0]);

  const leftConnectorOpacity = useTransform(
    scrollYProgress,
    [0, 0.87, 0.88, 1],
    [0, 0, 1, 1],
  );

  const rightConnectorOpacity = useTransform(
    scrollYProgress,
    [0, 0.9, 1],
    [0, 0, 1],
  );

  const leftY = useTransform(scrollYProgress, [0, 0.7, 1], [60, 0, 0]);
  const rightY = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

  const tabs = [
    {
      num: "1",
      name: "Governance",
      img1: "/images/code-api-1.svg",
      img2: "/images/code-api-2.svg",
    },
    {
      num: "2",
      name: "Integrations",
      img1: "/images/code-api-1.svg",
      img2: "/images/code-api-2.svg",
    },
    {
      num: "3",
      name: "Deployment",
      img1: "/images/code-api-1.svg",
      img2: "/images/code-api-2.svg",
    },
    {
      num: "4",
      name: "Research",
      img1: "/images/code-api-1.svg",
      img2: "/images/code-api-2.svg",
    },
  ];

  return (
    <section ref={sectionRef} className="relative px-8 pt-100 w-full">
      {/* Section Header */}
      <div className="max-w-179.5 mx-auto text-center">
        <p className="font-cirka-medium text-[40px] md:text-[4.5vw] lg:text-[64px] leading-[0.93] tracking-tight text-light-secondary">
          <RevealText text="Enterprise simulation, from data to decisions." />
        </p>
        <h2 className="font-cirka-medium text-[40px] md:text-[4.5vw] lg:text-[64px] leading-[0.93] tracking-tight text-light-primary mt-2">
          <RevealText text="One platform. Governed data. Measured outcomes." />
        </h2>
      </div>

      {/* Code Visualizer Grid / Layout */}
      <div className="max-w-5xl w-full mx-auto py-20">
        {/* Code Block 1 */}
        {/* <div className={`w-[50%] justify-self-start`}>
          <motion.div
            style={{
              x: leftX,
              y: leftY,
              rotate: leftRotate,
              opacity,
            }}
            className="relative rounded-br-[38px] w-120 h-75 ml-auto -mr-9 origin-bottom-left"
          >
            <Image
              src={tabs[activeTab].img1}
              alt="API Code Setup"
              fill
              sizes="480px"
              className="object-contain"
            />
            <motion.div
              style={{ opacity: leftConnectorOpacity }}
              className="absolute right-0 bottom-0 w-[15%] h-9 hidden xl:block"
            >
              <Image
                src={"/images/code-f-shape-top.svg"}
                alt=""
                fill
                sizes="72px"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        </div> */}

        <div className="relative w-full h-full aspect-video">
            <Image src="/platform.webp" alt="Steps Background" fill className="object-cover" />
        </div>

        {/* Code Block 2 */}
        {/* <div className={`w-[50%] justify-self-end`}>
          <motion.div
            style={{
              x: rightX,
              y: rightY,
              rotate: rightRotate,
              opacity,
            }}
            className="relative rounded-tl-[38px] w-120 h-75 mr-auto -ml-9"
          >
            <Image
              src={tabs[activeTab].img2}
              alt="API Code Flow"
              fill
              sizes="480px"
              className="object-contain"
            />
            Connector Bottom F Shape
            <motion.div
              style={{ opacity: rightConnectorOpacity }}
              className="absolute left0 top-0 w-[15%] h-12 hidden xl:block"
            >
              <Image
                src="/images/code-f-shape-bottom.svg"
                alt=""
                fill
                sizes="72px"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        </div> */}
      </div>

      {/* Tabs list */}
      <div className="grid grid-cols-4 gap-8">
        {tabs.map((tab, idx) => (
          <DottedBorder
            key={idx}
            sides={["top"]}
            className={`${activeTab === idx ? "text-gold-light! hover:text-gold-light!" : "group"}`}
          >
            <button
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-4 py-8 bg-transparent  cursor-pointer transition-all duration-300 relative ${
                activeTab === idx
                  ? "opacity-100"
                  : "opacity-75 group-hover:opacity-100 "
              }`}
            >
              <span className="text-[15px] text-gold-shade font-haas ">
                {tab.num}
              </span>
              <span className="font-cirka-medium text-light-primary text-4xl leading-9.25 tracking-[-0.02em] ">
                {tab.name}
              </span>
            </button>
          </DottedBorder>
        ))}
      </div>
    </section>
  );
}
