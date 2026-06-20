import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 40));
  }, [scrollY]);

  const links = ["Home", "Memories", "Timeline", "Top 10", "Coming Soon", "Love Letter"];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-xl" : "bg-gradient-to-b from-background/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-12">
        <a href="#top" className="font-display text-2xl font-black tracking-tighter text-primary md:text-3xl" style={{ filter: "drop-shadow(0 0 20px oklch(0.55 0.24 22 / 0.5))" }}>
          Rusha
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`} className="transition hover:text-foreground">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <span className="hidden text-muted-foreground sm:inline">🔔</span>
          <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-romance text-base">💞</div>
        </div>
      </div>
    </motion.header>
  );
}
