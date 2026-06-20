import { useRef } from "react";
import { motion } from "framer-motion";
import type { Memory } from "@/data/memories";
import { MemoryCard } from "./MemoryCard";

export function Row({
  title,
  items,
  onSelect,
  large,
}: {
  title: string;
  items: Memory[];
  onSelect: (m: Memory) => void;
  large?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="group/row relative w-full py-8 sm:py-10 overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-5 sm:mb-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-lg"
        >
          {title}
        </motion.h2>
      </div>

      <div className="relative group/scroll w-full">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden h-16 w-12 items-center justify-center bg-gradient-to-r from-background via-background/80 to-transparent text-3xl opacity-0 transition-all duration-300 group-hover/row:opacity-80 hover:opacity-100 md:flex"
          aria-label="Scroll left"
        >
          ‹
        </button>
        <div
          ref={ref}
          className="row-scroll flex gap-2 sm:gap-3 lg:gap-4 overflow-x-auto px-2 sm:px-3 lg:px-4 pb-4 sm:pb-6 scroll-smooth w-full"
          style={{ scrollBehavior: 'smooth' }}
        >
          {items.map((m) => (
            <MemoryCard key={m.id} memory={m} onOpen={() => onSelect(m)} large={large} />
          ))}
        </div>
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden h-16 w-12 items-center justify-center bg-gradient-to-l from-background via-background/80 to-transparent text-3xl opacity-0 transition-all duration-300 group-hover/row:opacity-80 hover:opacity-100 md:flex"
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  );
}
