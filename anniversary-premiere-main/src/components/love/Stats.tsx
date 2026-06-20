import { motion } from "framer-motion";
import { stats, trending } from "@/data/memories";

export function Stats() {
  return (
    <section className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-2xl p-8 md:p-10"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Relationship Stats</p>
          <h2 className="mt-2 font-display text-3xl font-black md:text-4xl">By the Numbers</h2>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center"
              >
                <div className="font-display text-3xl font-black text-gradient-red md:text-4xl">
                  {s.value}
                </div>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <div className="mb-2 flex justify-between text-xs uppercase tracking-widest">
              <span className="text-muted-foreground">Love Meter</span>
              <span className="text-primary">Infinity%</span>
            </div>
            <div className="relative h-3 overflow-hidden rounded-full bg-secondary">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary via-accent to-primary shimmer"
              />
            </div>
          </div>
        </motion.div>

        {/* Trending */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-2xl p-8 md:p-10"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Now Trending</p>
          <h2 className="mt-2 font-display text-3xl font-black md:text-4xl">In Our Relationship</h2>
          <ul className="mt-8 space-y-4">
            {trending.map((t, i) => (
              <motion.li
                key={t.rank}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-5 rounded-xl bg-background/50 p-4 transition hover:bg-background/80"
              >
                <span className="font-display text-3xl font-black text-primary md:text-4xl">{t.rank}</span>
                <div className="flex-1">
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-xs text-muted-foreground">{t.note}</p>
                </div>
                <span className="text-primary">↗</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
