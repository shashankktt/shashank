import { motion } from "framer-motion";

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden pb-24 pt-32 md:pb-32">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/src/assets/178d3165e3da4ca0d338e517f07f2927.jpg)",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Dark vignette overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-background/40 to-background" />
      {/* Left side gradient fade */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/60 to-transparent" />
      {/* Radial glow from bottom right */}
      <div className="absolute bottom-0 right-0 -z-10 h-[800px] w-[800px] rounded-full bg-primary/5 blur-3xl" />
      {/* Additional depth gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl"
          >
          <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-primary">
            <span className="inline-block h-px w-10 bg-primary" /> A Lovely Original Series
          </p>
          <h1 className="font-display text-5xl font-black leading-[0.95] text-shadow-cinema md:text-7xl lg:text-8xl">
            My Ruchu.
            <br />
            Every Moment With You.
            <br />
            <span className="text-gradient-red">Beautifully, Completely, Ours. ❤️</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            To the girl who made me believe in forever. Our anniversary celebration — one year of countless moments, endless laughter, and infinite reasons why I'm the luckiest person alive.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStart}
              className="flex items-center gap-3 rounded-md bg-foreground px-7 py-3 text-base font-bold text-background transition hover:bg-foreground/90"
            >
              <span className="text-xl">▶</span> Start Watching ❤️
            </motion.button>
            <button className="flex items-center gap-3 rounded-md bg-secondary/70 px-7 py-3 text-base font-semibold text-foreground backdrop-blur transition hover:bg-secondary">
              <span className="text-lg">ⓘ</span> More Info
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="rounded border border-border px-2 py-1">TV-MA</span>
            <span>2025 - Present</span>
            <span>1 Season</span>
            <span className="text-primary">★ 10.0</span>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
