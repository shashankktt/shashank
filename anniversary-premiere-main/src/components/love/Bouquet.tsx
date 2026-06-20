import { motion } from "framer-motion";

// Hand-drawn style flower SVG with enhanced visuals
const Flower = ({ color, delay = 0 }: { color: string; delay?: number }) => (
  <motion.svg
    width="80"
    height="100"
    viewBox="0 0 80 100"
    initial={{ opacity: 0, y: 30, rotate: -8 }}
    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay, type: "spring", bounce: 0.4 }}
  >
    {/* stem with glow */}
    <defs>
      <filter id="stemGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="petalGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <motion.path
      d="M40 100 Q38 70 40 50"
      stroke="#6b8e4e"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      filter="url(#stemGlow)"
      animate={{ strokeOpacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    {/* leaf with enhanced colors */}
    <path
      d="M40 75 Q28 70 24 78 Q32 80 40 78"
      fill="#7fb54e"
      opacity="1"
    />
    {/* petals with glow effect */}
    {[0, 60, 120, 180, 240, 300].map((rot) => (
      <motion.ellipse
        key={rot}
        cx="40"
        cy="28"
        rx="8"
        ry="14"
        fill={color}
        opacity="0.95"
        filter="url(#petalGlow)"
        transform={`rotate(${rot} 40 38)`}
        animate={{ scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 2 + (rot % 2), repeat: Infinity, delay: rot * 0.05 }}
      />
    ))}
    {/* center with enhanced glow */}
    <circle cx="40" cy="38" r="6" fill="#fef3c7" />
    <circle cx="40" cy="38" r="3" fill="#f59e0b" opacity="1" />
    <circle cx="40" cy="38" r="8" fill="#f59e0b" opacity="0.15" />
  </motion.svg>
);

export function Bouquet() {
  const flowers = [
    { color: "#f9a8d4", delay: 0.1 },
    { color: "#fda4af", delay: 0.25 },
    { color: "#fbcfe8", delay: 0.4 },
    { color: "#f472b6", delay: 0.55 },
    { color: "#fecaca", delay: 0.7 },
  ];

  return (
    <section className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-pink-300/50 bg-gradient-to-br from-rose-50/20 via-pink-50/10 to-rose-100/15 p-10 text-center backdrop-blur-2xl shadow-[0_8px_32px_rgba(251,113,133,0.15)] md:p-20"
      >
        {/* soft glow background - enhanced */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(251,207,232,0.35), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(254,202,202,0.25), transparent 60%), radial-gradient(ellipse at 50% 50%, rgba(244,114,182,0.1), transparent 70%)",
          }}
        />

        {/* tiny sparkle dots */}
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute h-1 w-1 rounded-full bg-pink-200/70"
            style={{
              left: `${(i * 13 + 8) % 95}%`,
              top: `${(i * 23 + 12) % 88}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.4, 0.8] }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Decorative top flourish */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-2 h-px w-20 bg-gradient-to-r from-transparent via-rose-300 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-sm italic tracking-[0.5em] text-rose-300/90 font-light"
        >
          ✿  a little something just for you  ✿
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 font-display text-6xl font-light italic md:text-8xl leading-tight tracking-tight"
        >
          A Bouquet for{" "}
          <motion.span
            className="relative inline-block bg-gradient-to-r from-rose-400 via-pink-400 to-red-400 bg-clip-text font-medium not-italic text-transparent drop-shadow-lg"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            My Forever
            <motion.div
              className="absolute -inset-2 -z-10 rounded-lg blur-xl"
              style={{
                background: "linear-gradient(135deg, rgba(244,114,182,0.3), rgba(251,113,133,0.2))",
              }}
              animate={{ opacity: [0.5, 0.8, 0.5], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.span>
        </motion.h2>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "auto" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-6 flex items-center justify-center gap-4"
        >
          <div className="h-1 w-12 bg-gradient-to-r from-transparent to-rose-300/60" />
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="text-2xl text-rose-300/70"
          >
            ✦
          </motion.span>
          <div className="h-1 w-12 bg-gradient-to-l from-transparent to-rose-300/60" />
        </motion.div>

        {/* The bouquet */}
        <div className="relative mx-auto mt-16 flex h-80 w-full max-w-md items-end justify-center md:h-96 lg:h-[420px]">
          {/* enhanced soft halo */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.75, 0.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-8 top-0 bottom-8 rounded-full bg-gradient-to-tr from-pink-300/40 via-rose-200/30 to-transparent blur-3xl"
          />

          {/* flowers arranged */}
          <div className="relative flex items-end justify-center gap-1">
            <div className="translate-y-6">
              <Flower color={flowers[0].color} delay={flowers[0].delay} />
            </div>
            <div className="-translate-y-4">
              <Flower color={flowers[1].color} delay={flowers[1].delay} />
            </div>
            <div className="-translate-y-8">
              <Flower color={flowers[2].color} delay={flowers[2].delay} />
            </div>
            <div className="-translate-y-4">
              <Flower color={flowers[3].color} delay={flowers[3].delay} />
            </div>
            <div className="translate-y-6">
              <Flower color={flowers[4].color} delay={flowers[4].delay} />
            </div>
          </div>

          {/* ribbon wrap - enhanced */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute bottom-6 h-12 w-44 origin-center rounded-lg bg-gradient-to-b from-rose-200/90 to-rose-400/90 shadow-[0_8px_32px_rgba(244,114,182,0.4)] md:w-52 border border-rose-300/40"
          >
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-rose-100/60" />
          </motion.div>
          {/* ribbon tails */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute bottom-0 left-1/2 h-10 w-2 -translate-x-6 rotate-12 rounded-full bg-rose-300/70"
          />
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="absolute bottom-0 left-1/2 h-10 w-2 translate-x-4 -rotate-12 rounded-full bg-rose-300/70"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-14 max-w-lg font-serif text-lg italic leading-relaxed text-foreground/90 md:text-xl"
        >
          I wish I could hand you real flowers every single morning —
          but until I can, here is a quiet little bouquet that never wilts,
          picked one petal at a time, just like the way I feel about you.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 font-serif text-sm italic tracking-wide text-pink-300/80"
        >
          — yours, always
        </motion.p>
      </motion.div>
    </section>
  );
}
