import { motion } from "framer-motion";
import { timeline } from "@/data/memories";

export function Timeline() {
  return (
    <section id="timeline" className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center"
      >
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">The Season Arc</p>
        <h2 className="font-display text-4xl font-black md:text-6xl">Our Timeline</h2>
        <p className="mt-3 text-muted-foreground">Every episode, in order of importance (all of them).</p>
      </motion.div>

      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary to-transparent md:left-1/2 md:-translate-x-1/2" />
        <div className="space-y-12 md:space-y-20">
          {timeline.map((t, i) => (
            <motion.div
              key={t.date}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.05 * i }}
              className={`relative flex items-center gap-6 md:gap-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              <div className="absolute left-4 -translate-x-1/2 md:left-1/2">
                <div className="h-4 w-4 rounded-full bg-primary pulse-glow" />
              </div>
              <div className="ml-12 flex-1 md:ml-0 md:max-w-[45%]">
                <div className="glass rounded-xl p-6 transition hover:border-primary/40">
                  <p className="text-xs uppercase tracking-widest text-primary">{t.date}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold">{t.title}</h3>
                  <p className="mt-2 text-muted-foreground">{t.text}</p>
                </div>
              </div>
              <div className="hidden flex-1 md:block md:max-w-[45%]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
