"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  animationType?: "letters" | "words";
  duration?: number;
  delay?: number;
  staggerDelay?: number;
  initialY?: number;
  initialOpacity?: number;
  animateY?: number;
  animateOpacity?: number;
}

// Thai vowels and tone marks must stay with their consonant, so split by
// grapheme cluster rather than by character.
function graphemes(word: string) {
  return Array.from(new Intl.Segmenter("th", { granularity: "grapheme" }).segment(word), (s) => s.segment);
}

export default function AnimatedText({
  text,
  className = "text-4xl font-bold",
  animationType = "letters",
  duration = 0.6,
  delay = 0,
  staggerDelay = 0.05,
  initialY = 10,
  initialOpacity = 0,
  animateY = 0,
  animateOpacity = 1,
}: AnimatedTextProps) {
  const reduce = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: staggerDelay, delayChildren: delay } },
  };

  const itemVariants: Variants = {
    hidden: { y: initialY, opacity: initialOpacity },
    visible: { y: animateY, opacity: animateOpacity, transition: { duration, ease: "easeOut" } },
  };

  // Only ordinary spaces split words; non-breaking spaces keep "PM 2.5" together.
  const words = text.split(" ");

  return (
    <motion.span
      className={`block ${className}`}
      variants={containerVariants}
      initial={reduce ? false : "hidden"}
      animate="visible"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            {animationType === "words" ? (
              <motion.span variants={itemVariants} className="inline-block whitespace-nowrap">
                {word}
              </motion.span>
            ) : (
              <span className="inline-block whitespace-nowrap">
                {graphemes(word).map((char, i) => (
                  <motion.span key={i} variants={itemVariants} className="inline-block whitespace-pre">
                    {char}
                  </motion.span>
                ))}
              </span>
            )}
            {w < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
