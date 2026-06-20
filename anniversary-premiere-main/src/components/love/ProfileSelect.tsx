import { motion } from "framer-motion";

export function ProfileSelect({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-display text-4xl font-light tracking-tight text-foreground md:text-6xl"
      >
        Who's watching tonight?
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-14"
      >
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onSelect("US")}
          className="group flex flex-col items-center gap-4"
        >
          <div className="flex h-40 w-40 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-destructive to-accent text-6xl shadow-card transition-all group-hover:shadow-[0_0_70px_oklch(0.55_0.24_22/0.6)] md:h-52 md:w-52 md:text-7xl">
            <span className="drop-shadow-lg">💞</span>
          </div>
          <span className="font-display text-2xl text-muted-foreground transition group-hover:text-foreground md:text-3xl">
            US ❤️
          </span>
        </motion.button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-16 text-xs uppercase tracking-[0.4em] text-muted-foreground"
      >
        The only profile that matters
      </motion.p>
    </div>
  );
}
