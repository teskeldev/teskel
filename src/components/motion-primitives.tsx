"use client";

import * as React from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  type Variants,
  type Transition,
  type HTMLMotionProps,
} from "framer-motion";
import { cn } from "@/lib/cn";

const defaultEase = [0.22, 1, 0.36, 1] as const;

/* ----------- Reveal ----------- */

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number | "some" | "all";
  as?: keyof typeof motion;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.7,
  once = true,
  amount = 0.2,
  ...props
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, ease: defaultEase, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ----------- Stagger ----------- */

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: defaultEase },
  },
};

export function Stagger({
  children,
  className,
  amount = 0.2,
  once = true,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number | "some" | "all";
  once?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.05 + delay,
          },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 16,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: defaultEase },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ----------- HeroEntrance ----------- */
/* Plays once on mount, not scroll-triggered. */

export function HeroEntrance({
  children,
  delay = 0,
  y = 18,
  duration = 0.7,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: defaultEase, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ----------- CountUp ----------- */
/* Animates an integer from 0 to `value` when it enters the viewport. */

export function CountUp({
  value,
  duration = 1.4,
  format = (n) => n.toLocaleString("en-US"),
  className,
  prefix,
  suffix,
}: {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => format(Math.round(latest)));

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration,
      ease: defaultEase,
    });
    return () => controls.stop();
  }, [inView, value, duration, count]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

/* ----------- Marquee ----------- */
/* Infinite horizontal scroll for logo cloud. Children are rendered twice for seamless loop. */

export function Marquee({
  children,
  speed = 40,
  className,
  pauseOnHover = true,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
        aria-hidden
      />
      <motion.div
        className={cn(
          "flex w-max items-center gap-12",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}

/* ----------- Hover lift (for cards) ----------- */

export function HoverLift({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { className?: string }) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: defaultEase }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ----------- Press feedback on buttons ----------- */

export function Press({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: defaultEase }}
    >
      {children}
    </motion.div>
  );
}

export { defaultEase, staggerContainer, staggerItem };
export type { Transition };
