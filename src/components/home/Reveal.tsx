import { ReactNode } from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Small upward settle on first view. It moves but never hides: prerendered HTML and
 * visitors without JavaScript always see the content. MotionConfig drops the movement
 * for people who prefer reduced motion.
 */
const Reveal = ({ children, className, delay = 0 }: RevealProps) => (
  <motion.div
    initial={{ y: 16 }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
