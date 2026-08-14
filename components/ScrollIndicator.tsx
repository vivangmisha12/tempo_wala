"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-6 right-5 z-20 hidden flex-col items-center gap-3 sm:right-8 sm:flex lg:right-14">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">
        Scroll
      </span>
      <motion.div
        className="h-10 w-px bg-gradient-to-b from-bone/50 to-transparent"
        animate={{ scaleY: [1, 0.4, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="font-mono text-[10px] tracking-[0.2em] text-bone/40">01</span>
    </div>
  );
}
