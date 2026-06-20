import { motion } from "framer-motion";
import type { Memory } from "@/data/memories";

export function MemoryCard({ memory, onOpen, large }: { memory: Memory; onOpen: () => void; large?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -8, zIndex: 20 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      onClick={onOpen}
      className={`group relative flex-none overflow-hidden rounded-lg text-left transition-all ${
        large ? "h-56 w-[36rem] sm:h-64 sm:w-[38rem] lg:h-72 lg:w-[40rem]" : "h-40 w-80 sm:h-48 sm:w-[28rem] lg:h-56 lg:w-[32rem]"
      } shadow-xl hover:shadow-2xl`}
    >
      <img
        src={memory.image}
        alt={memory.title}
        loading="lazy"
        style={{ objectPosition: memory.imagePosition ?? "center" }}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-115 group-hover:brightness-125"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/98 via-black/40 to-transparent opacity-85 transition duration-300 group-hover:opacity-95" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end">
        <h3 className="font-display text-lg sm:text-xl font-bold leading-tight text-foreground line-clamp-2">
          {memory.title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-gray-200 opacity-0 transition duration-300 group-hover:opacity-100 line-clamp-2">
          {memory.caption}
        </p>
      </div>
      <div className="absolute right-3 top-4 sm:right-4 sm:top-4 rounded-full bg-rose-500/90 px-3 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur opacity-0 transition duration-300 group-hover:opacity-100 flex items-center gap-1">
        <span>▶</span> Play
      </div>
    </motion.button>
  );
}
