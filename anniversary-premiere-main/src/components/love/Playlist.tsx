import { motion } from "framer-motion";
import { Play } from "lucide-react";

const playlists = [
  {
    title: "Main Rang Sharbaton Ka",
    artist: "Atif Aslam · Phata Poster Nikhla Hero",
    lyric: "“Main rang sharbaton ka… tu meethe ghaat ka paani…”",
    note: "This one feels like you — soft, sweet, and impossible to forget.",
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=80",
    link: "https://open.spotify.com/search/Main%20Rang%20Sharbaton%20Ka",
  },
  {
    title: "Tere Liye",
    artist: "Lata Mangeshkar & Roop Kumar Rathod · Veer-Zaara",
    lyric: "“Tere liye… hum hain jiye, honthon ko siye…”",
    note: "Every time it plays, I remember I’d wait a hundred lifetimes for you.",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
    link: "https://open.spotify.com/search/Tere%20Liye%20Veer%20Zaara",
  },
  {
    title: "For A Reason",
    artist: "Karan Aujla",
    lyric: "“Everything happens for a reason… and my reason is you.”",
    note: "Our song. Loud in the car, louder in my heart.",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    link: "https://open.spotify.com/search/For%20A%20Reason%20Karan%20Aujla",
  },
];

export function Playlist() {
  return (
    <section className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-10"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-primary">The Score</p>
        <h2 className="mt-2 font-display text-4xl font-black md:text-6xl">Our Soundtrack</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Three songs that somehow learnt how to say what I couldn’t.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {playlists.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass group relative block overflow-hidden rounded-2xl transition hover:border-primary/60"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={p.cover}
                alt={p.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_30px_oklch(0.55_0.24_22/0.7)]"
              >
                <Play className="ml-1 h-6 w-6 fill-current" />
              </motion.div>
            </div>
            <div className="p-5">
              <p className="font-display text-xl font-bold">{p.title}</p>
              <p className="text-sm text-muted-foreground">{p.artist}</p>
              <p className="mt-3 italic text-foreground/80">{p.lyric}</p>
              <p className="mt-3 text-sm text-primary/90">{p.note}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
