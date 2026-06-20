import { motion } from "framer-motion";

export function LoveLetter({ onRenew }: { onRenew: () => void }) {
  return (
    <section id="love-letter" className="relative overflow-hidden py-32 md:py-48">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-background" />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.55 0.24 22 / 0.4), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.78 0.13 5 / 0.3), transparent 50%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <p className="text-xs uppercase tracking-[0.5em] text-primary">Season 1 · Final Episode</p>
        <h2 className="mt-6 font-display text-5xl font-black leading-[1.05] text-shadow-cinema md:text-7xl">
          Thank you for making this
          <br />
          the <span className="text-gradient-red">most beautiful</span>
          <br />
          year of my life.
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mx-auto mt-10 max-w-2xl font-display text-xl italic leading-relaxed text-muted-foreground md:text-2xl"
        >
          A year ago, you were a stranger. Now you're the only voice I want to hear at the end of
          every day, and the only person whose smile I memorize like it might disappear. You made
          ordinary days feel cinematic. You made me a softer, braver, sillier person. Every little
          thing I love about you would fill a thousand more episodes — and I plan to write every
          single one with you.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 font-display text-3xl md:text-4xl"
        >
          And this is only <span className="text-gradient-red">Season 1</span> ❤️
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRenew}
          className="mt-12 rounded-full bg-gradient-red px-10 py-5 text-lg font-bold uppercase tracking-widest text-foreground transition hover:brightness-110 pulse-glow"
        >
          Renew for Forever ❤️
        </motion.button>

        <p className="mt-16 text-xs uppercase tracking-[0.4em] text-muted-foreground">
          — Yours, always.
        </p>
      </motion.div>
    </section>
  );
}
