import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { top10 } from "@/data/memories";
import type { Memory } from "@/data/memories";

export function Top10({ onSelect }: { onSelect: (m: Memory) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 600, behavior: "smooth" });

  return (
    <section id="top-10" className="group/row relative py-16">
      {/* Spotlight glow background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary">Trending in Our Love Story</p>
            <h2 className="mt-3 font-display text-4xl font-black md:text-6xl">
              Top 10 Moments of Us <span className="text-primary">❤️</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              The highest-rated episodes of our story. Hand-picked by my heart.
            </p>
          </div>
          <p className="hidden text-sm text-muted-foreground md:block">★ Critically acclaimed by me</p>
        </motion.div>
      </div>

      <div className="relative">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-0 z-20 hidden h-full w-12 items-center justify-center bg-gradient-to-r from-background to-transparent text-3xl opacity-0 transition group-hover/row:opacity-100 md:flex"
          aria-label="Scroll left"
        >
          ‹
        </button>

        <div
          ref={ref}
          className="row-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-8 pt-4 md:gap-6 md:px-12"
        >
          {top10.map((m, i) => {
            const isHovered = hovered === m.id;
            const isDivine = m.id === "t3"; // Praying Together
            const isBangles = m.id === "t10"; // Bangles
            const isSpecial = isDivine || isBangles;

            const accent = isDivine
              ? "oklch(0.82 0.18 85)" // warm gold
              : isBangles
                ? "oklch(0.72 0.22 0)" // rose red
                : "oklch(0.55 0.24 22)";
            const accentBright = isDivine
              ? "oklch(0.92 0.2 90)"
              : isBangles
                ? "oklch(0.82 0.25 5)"
                : "oklch(0.65 0.28 22)";
            const floatEmojis = isDivine ? ["🪔", "🙏", "✨"] : isBangles ? ["💞", "💫", "🌸"] : ["❤️", "❤️", "❤️"];

            return (
              <motion.button
                key={m.id}
                onMouseEnter={() => setHovered(m.id)}
                onMouseLeave={() => setHovered(null)}
                whileHover={{ scale: 1.08, y: -12 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={() => onSelect(m)}
                className="group relative flex shrink-0 snap-start items-end"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                {/* Floating emojis on hover (always on for special) */}
                {(isHovered || isSpecial) && (
                  <>
                    {floatEmojis.map((e, h) => (
                      <motion.span
                        key={h}
                        initial={{ opacity: 0, y: 20, x: 0 }}
                        animate={{ opacity: [0, 1, 0], y: -90, x: (h - 1) * 32 }}
                        transition={{ duration: 2.2, delay: h * 0.35, repeat: Infinity }}
                        className="pointer-events-none absolute -top-4 left-1/2 z-30 text-2xl"
                      >
                        {e}
                      </motion.span>
                    ))}
                  </>
                )}

                {/* Giant rank number */}
                <span
                  className="font-display select-none text-[10rem] font-black leading-[0.85] text-background transition-all duration-500 md:text-[15rem]"
                  style={{
                    WebkitTextStroke: `${isHovered ? 4 : 3}px ${isHovered ? accentBright : accent}`,
                    textShadow: isHovered
                      ? `0 0 80px ${accentBright}, 0 0 30px ${accent}`
                      : `0 0 40px ${accent}`,
                  }}
                >
                  {m.rank}
                </span>

                {/* Poster card */}
                <div
                  className={`relative -ml-10 h-52 w-36 overflow-hidden shadow-card transition-all duration-500 md:-ml-14 md:h-80 md:w-56 ${
                    isDivine ? "rounded-t-[110px] rounded-b-lg" : isBangles ? "rounded-[28px]" : "rounded-lg"
                  }`}
                  style={{
                    boxShadow: isHovered
                      ? `0 0 60px ${accent}, 0 0 120px ${accent}66, 0 30px 80px rgba(0,0,0,0.8)`
                      : isSpecial
                        ? `0 0 40px ${accent}, 0 0 80px ${accent}66, 0 15px 50px rgba(0,0,0,0.7)`
                        : "0 15px 40px rgba(0,0,0,0.6)",
                  }}
                >
                  {/* Glowing border */}
                  <div
                    className={`pointer-events-none absolute inset-0 z-10 border-2 transition-all duration-500 ${
                      isDivine ? "rounded-t-[110px] rounded-b-lg" : isBangles ? "rounded-[28px]" : "rounded-lg"
                    }`}
                    style={{
                      borderColor: isHovered || isSpecial ? accent : "transparent",
                    }}
                  />

                  {/* Divine top halo */}
                  {isDivine && (
                    <div
                      className="pointer-events-none absolute -top-6 left-1/2 z-20 h-24 w-24 -translate-x-1/2 rounded-full blur-2xl"
                      style={{ background: `radial-gradient(circle, ${accentBright}, transparent 70%)` }}
                    />
                  )}

                  {/* Bangles shimmer arcs */}
                  {isBangles && (
                    <div className="pointer-events-none absolute inset-x-0 top-3 z-20 flex justify-center gap-1">
                      {[0, 1, 2, 3].map((b) => (
                        <motion.span
                          key={b}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.6, delay: b * 0.2, repeat: Infinity }}
                          className="h-1.5 w-8 rounded-full"
                          style={{ background: `linear-gradient(90deg, transparent, ${accentBright}, transparent)` }}
                        />
                      ))}
                    </div>
                  )}

                  <img
                    src={m.image}
                    alt={m.title}
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-700 group-hover:scale-115 group-hover:brightness-110 ${
                      isDivine ? "sepia-[0.25]" : ""
                    }`}
                  />

                  {/* Play button overlay on hover - Netflix style */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="pointer-events-none absolute inset-0 z-15 flex items-center justify-center"
                    >
                      <div className="rounded-full bg-white/90 p-4 shadow-2xl backdrop-blur-sm">
                        <div className="flex h-8 w-8 items-center justify-center">
                          <span className="text-2xl">▶</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Special tint overlay */}
                  {isSpecial && (
                    <div
                      className="pointer-events-none absolute inset-0 mix-blend-overlay"
                      style={{
                        background: isDivine
                          ? `linear-gradient(180deg, ${accentBright}55, transparent 50%)`
                          : `linear-gradient(135deg, ${accent}44, transparent 60%)`,
                      }}
                    />
                  )}

                  {/* Top 10 / Special badge */}
                  <div
                    className="absolute right-2 top-2 z-20 flex flex-col items-center rounded-sm px-1.5 py-1 text-[8px] font-black uppercase leading-none tracking-wider shadow-lg"
                    style={{
                      background: isSpecial ? accent : "oklch(0.55 0.24 22)",
                      color: isDivine ? "#1a1a1a" : "white",
                    }}
                  >
                    {isDivine ? (
                      <>
                        <span>Sacred</span>
                        <span>✨</span>
                      </>
                    ) : isBangles ? (
                      <>
                        <span>Heart</span>
                        <span>💕</span>
                      </>
                    ) : (
                      <>
                        <span>Top</span>
                        <span>10</span>
                      </>
                    )}
                  </div>

                  <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/98 via-black/70 to-transparent p-3 pt-16 transition-all duration-300 ${isHovered ? "via-black/80" : ""}`}>
                    <p
                      className={`font-display text-sm font-bold leading-tight md:text-base lg:text-lg ${
                        isDivine ? "text-amber-200" : isBangles ? "text-rose-200" : "text-white"
                      }`}
                    >
                      {m.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[10px] text-gray-300 md:text-xs">
                      {m.caption}
                    </p>

                    {/* Metadata - Netflix style */}
                    <div className="mt-2.5 flex items-center gap-2 text-[9px] uppercase tracking-widest">
                      <span style={{ color: accent }} className="font-black">★ TOP</span>
                      <span className="text-gray-400">·</span>
                      <span className="text-gray-300">{m.duration ?? "Series"}</span>
                      {m.rating && (
                        <>
                          <span className="text-gray-400">·</span>
                          <span className="text-gray-300">{m.rating}</span>
                        </>
                      )}
                    </div>

                    {/* Progress bar - Netflix style */}
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${100 - i * 7}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 + i * 0.05 }}
                        className="h-full rounded-full"
                        style={{ background: accent }}
                      />
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-0 z-20 hidden h-full w-12 items-center justify-center bg-gradient-to-l from-background to-transparent text-3xl opacity-0 transition group-hover/row:opacity-100 md:flex"
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  );
}
