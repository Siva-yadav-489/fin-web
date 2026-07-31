"use client";

import { motion, type Variants } from "motion/react";
import { Fragment } from "react";

const word: Variants = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: {
      delay: i * 0.045,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function RevealText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const lines = text.split("\n");
  let wordIndex = 0;

  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(" ").map((w, wi, arr) => {
            const i = wordIndex++;
            return (
              <Fragment key={wi}>
                <motion.span
                  custom={i}
                  variants={word}
                  style={{
                    display: "inline-block",
                    willChange: "transform, filter, opacity",
                  }}
                >
                  {w}
                </motion.span>
                {wi < arr.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </motion.span>
  );
}
