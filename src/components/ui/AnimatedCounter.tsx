"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
  label?: string;
  className?: string;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  decimals = 0,
  label,
  className,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const duration = 2000;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(value * easeProgress);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col items-start justify-center ${className || ""}`}
    >
      <div className="text-3xl sm:text-4xl font-bold text-[var(--color-accent)] font-mono tracking-tight">
        {count.toFixed(decimals)}
        {suffix}
      </div>
      {label && (
        <div className="text-sm text-[var(--color-text-tertiary)] mt-1">
          {label}
        </div>
      )}
    </motion.div>
  );
}
