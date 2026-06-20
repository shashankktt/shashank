import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { Memory } from "@/data/memories";

export function MemoryModal({ memory, onClose }: { memory: Memory | null; onClose: () => void }) {
  useEffect(() => {
    if (memory) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [memory]);

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-background/80 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-card shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition hover:bg-background"
              aria-label="Close"
            >
              ✕
            </button>

            <div className="relative aspect-video w-full overflow-hidden">
              <img src={memory.image} alt={memory.title} style={{ objectPosition: memory.imagePosition ?? "center" }} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h2 className="font-display text-3xl font-black text-shadow-cinema md:text-5xl">
                  {memory.title}
                </h2>
                <p className="mt-2 text-sm text-primary md:text-base">{memory.date}</p>
              </div>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
              <div className="md:col-span-2">
                <p className="text-base leading-relaxed text-foreground md:text-lg">
                  {memory.story}
                </p>
                <p className="mt-4 italic text-muted-foreground">"{memory.caption}"</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="flex items-center gap-2 rounded bg-foreground px-5 py-2 text-sm font-semibold text-background hover:bg-foreground/90">
                    ▶ Play Memory
                  </button>
                  <button className="flex items-center gap-2 rounded border border-border bg-secondary/60 px-5 py-2 text-sm font-semibold hover:bg-secondary">
                    + My List
                  </button>
                  <button className="flex items-center gap-2 rounded border border-border bg-secondary/60 px-5 py-2 text-sm font-semibold hover:bg-secondary">
                    ❤ Loved it
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <p><span className="text-muted-foreground">Genre: </span>Romance, Comfort</p>
                <p><span className="text-muted-foreground">Cast: </span>Just us two</p>
                <p><span className="text-muted-foreground">Rating: </span><span className="text-primary">★ 10.0</span></p>
                <p><span className="text-muted-foreground">Mood: </span>Soft, warm, ours</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
