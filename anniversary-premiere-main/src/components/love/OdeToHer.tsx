import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import her1Img from "@/assets/her-1.png";
import her2Img from "@/assets/her-2.png";
import her3Img from "@/assets/her-3.png";
import herMirrorImg from "@/assets/her-mirror.jpeg";

type Block = {
  label: string;
  title: string;
  body: string;
  image?: string;
  imagePosition?: string;
};

const blocks: Block[] = [
  {
    label: "Your Hair",
    title: "Like a soft evening that walked in",
    body:
      "When you let your hair down, something in the room just slows. The light goes gentler. The air feels kinder. A few strands fall across your face and I forget what I was about to say. I keep thinking how lucky my fingers would be, just to tuck them behind your ear and stay there a second longer than I should.",
    image: her3Img,
  },
  {
    label: "Your Eyes",
    title: "A whole world, quietly looking back",
    body:
      "Your eyes don't need words. They have this softness that says everything before your mouth even moves. There's a depth in them — like an old story breathing slowly, waiting for someone to listen. And every time you look at me, I feel like I'm being read by someone who already knows the ending and loves me anyway.",
    image: herMirrorImg,
    imagePosition: "center",
  },
  {
    label: "Your Hands",
    title: "The smallest, kindest place I know",
    body:
      "Your hands are so small and so soft, like they were made with extra care. When your fingers settle into my palm, the world becomes a quieter place. Every worry I was carrying gets a little lighter. Honestly, I don't need much in life — just your hand in mine, and a few unhurried minutes. That's enough. That's home.",
    image: her2Img,
    imagePosition: "center 18%",
  },
  {
    label: "Your Smile",
    title: "The reason I keep losing the plot",
    body:
      "Your smile fixes things you don't even know are broken. It has this shy little curve, a quiet warmth, a hint of mischief — all at once. When you smile at me, I forget what I was upset about, what I was rushing toward, what I was trying to prove. I'd happily say the silliest thing in the world, again and again, just to see that smile show up.",
  },
];

export function OdeToHer() {
  return (
    <section
      id="ode-to-her"
      className="relative isolate overflow-hidden px-4 py-24 md:py-32"
    >
      {/* warm romantic backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.35_0.14_18_/_0.55),_transparent_60%),radial-gradient(ellipse_at_bottom_right,_oklch(0.45_0.18_25_/_0.4),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_oklch(0.32_0.1_350_/_0.4),_transparent_55%)]" />
        <div className="absolute inset-0 animate-[pulse_9s_ease-in-out_infinite] bg-[radial-gradient(circle_at_30%_40%,_oklch(0.6_0.2_18_/_0.2),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_transparent,_oklch(0.08_0.02_20)_95%)]" />
        {/* paper grain */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:3px_3px]" />
      </div>

      {/* heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="mb-5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.5em] text-primary/80">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/50" />
          <Heart className="h-3 w-3 fill-primary text-primary" />
          <span>A Private Letter</span>
          <Heart className="h-3 w-3 fill-primary text-primary" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
        <h2 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-foreground md:text-7xl">
          An Ode to <em className="italic font-light text-primary">Her</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base font-light italic leading-relaxed text-muted-foreground md:text-lg">
          A few small, ordinary things about you that I never want to stop noticing.
        </p>
      </motion.div>

      {/* blocks */}
      <div className="mx-auto mt-20 grid max-w-6xl gap-7 md:mt-28 md:grid-cols-2">
        {blocks.map((b, i) => (
          <motion.article
            key={b.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-7 backdrop-blur-xl transition-all duration-500 hover:border-primary/30 hover:from-white/[0.09] hover:to-white/[0.04] hover:shadow-[0_30px_90px_-20px_oklch(0.55_0.24_22_/_0.4)] md:p-10 ${
              i % 2 === 1 ? "md:translate-y-12" : ""
            }`}
          >
            {/* warm glows */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/25 blur-3xl opacity-60 transition-opacity duration-700 group-hover:opacity-100"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[oklch(0.7_0.18_12)]/15 blur-3xl"
            />
            {/* inner border highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-b from-white/[0.08] to-transparent opacity-50"
              style={{ maskImage: "linear-gradient(black, transparent 30%)" }}
            />

            {b.image && (
              <div className="relative mb-7 h-56 w-full overflow-hidden rounded-2xl md:h-64">
                <img
                  src={b.image}
                  alt={b.label}
                  loading="lazy"
                  style={{ objectPosition: b.imagePosition ?? "center" }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
              </div>
            )}

            <div className="relative">
              <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-primary/80">
                <Heart className="h-2.5 w-2.5 fill-primary text-primary" />
                <span>{b.label}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold leading-snug text-foreground md:text-[1.75rem]">
                <em className="italic font-light">{b.title}</em>
              </h3>
              <p className="mt-5 text-[15px] font-light leading-[1.85] text-muted-foreground md:text-[16px]">
                {b.body}
              </p>

              <div className="mt-7 h-px w-12 bg-gradient-to-r from-primary/70 to-transparent transition-all duration-500 group-hover:w-28" />
            </div>
          </motion.article>
        ))}
      </div>

      {/* signature */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mx-auto mt-24 max-w-lg text-center md:mt-32"
      >
        <p className="font-display text-xl italic leading-relaxed text-muted-foreground md:text-2xl">
          …and if I kept writing, this ode would never end.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.5em] text-primary/80">
          <span className="h-px w-8 bg-primary/40" />
          <span>Yours, always</span>
          <Heart className="h-2.5 w-2.5 fill-primary text-primary" />
        </div>
      </motion.div>
    </section>
  );
}
