import { motion } from "framer-motion";
import { useEffect } from "react";

export function Intro({ onDone, initials = "RUSHA" }: { onDone: () => void; initials?: string }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1, 1.05, 1], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3.6, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }}
        className="font-display text-[18vw] font-black leading-none text-primary text-shadow-cinema md:text-[14rem]"
        style={{ filter: "drop-shadow(0 0 60px oklch(0.55 0.24 22 / 0.7))" }}
      >
        {initials}
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.2, delay: 0.5, ease: "easeOut" }}
        className="absolute bottom-1/3 left-1/2 h-1 w-72 origin-left -translate-x-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
      />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0, 1, 0], y: 0 }}
        transition={{ duration: 3.5, times: [0, 0.4, 1] }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-sm uppercase tracking-[0.4em] text-muted-foreground"
      >
        A Lovely Original
      </motion.p>
    </motion.div>
  );
}
