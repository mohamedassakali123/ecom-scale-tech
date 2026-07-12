import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  glass?: boolean;
}

export const Card = ({ children, className, glass = true, ...props }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={cn(
        "rounded-2xl p-6 transition-all duration-300",
        glass ? "glass-card" : "bg-surface border border-white/5",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
