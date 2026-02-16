import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}

export function AnimatedCounter({ value, suffix = "", label, delay = 0 }: AnimatedCounterProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current));
  
  // Update state to render the motion value
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Subscribe to spring changes
    const unsubscribe = display.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return () => unsubscribe();
  }, [display]);

  useEffect(() => {
    if (inView) {
      setTimeout(() => {
        spring.set(value);
      }, delay * 1000);
    }
  }, [inView, value, spring, delay]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-border shadow-sm">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2 tabular-nums">
        {displayValue}{suffix}
      </div>
      <p className="text-muted-foreground font-medium text-sm md:text-base uppercase tracking-wide">
        {label}
      </p>
    </div>
  );
}
