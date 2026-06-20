import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

export function RenewModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, 5000);
    return () => clearTimeout(t);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 backdrop-blur-xl p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="glass rounded-2xl p-10 text-center md:p-16"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-7xl"
            >
              ❤️
            </motion.div>
            <h3 className="mt-6 font-display text-4xl font-black md:text-5xl">Subscription Renewed</h3>
            <p className="mt-3 text-lg text-muted-foreground">Season 2 is officially in production.</p>
            <p className="mt-1 text-sm uppercase tracking-widest text-primary">Forever · Auto-renewing</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
