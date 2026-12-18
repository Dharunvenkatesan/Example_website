"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { HeroSlide } from "@/data/siteData";

interface HeroSlideshowProps {
  slides: HeroSlide[];
  intervalMs?: number;
  transitionSec?: number;
}

export function HeroSlideshow({
  slides,
  intervalMs = 4500,
  transitionSec = 1.0,
}: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || slides.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, shouldReduceMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <motion.div
            key={slide.src}
            initial={false}
            animate={{
              opacity: isActive ? 0.55 : 0,
              scale: shouldReduceMotion ? 1 : isActive ? 1.06 : 1.0,
            }}
            transition={{
              opacity: {
                duration: shouldReduceMotion ? 0 : transitionSec,
                ease: [0.22, 1, 0.36, 1],
              },
              scale: {
                duration: shouldReduceMotion ? 0 : intervalMs / 1000 + transitionSec,
                ease: "linear",
              },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        );
      })}
    </div>
  );
}
