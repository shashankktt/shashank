import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function diff(target: Date) {
  const now = new Date();
  let ms = target.getTime() - now.getTime();
  const past = ms < 0;
  ms = Math.abs(ms);
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return { days, hours, minutes, seconds, past };
}

export function Countdown({ date = "2026-11-11T00:00:00" }: { date?: string }) {
  const target = new Date(date);
  const [time, setTime] = useState(() => diff(target));

  useEffect(() => {
    const t = setInterval(() => setTime(diff(target)), 1000);
    return () => clearInterval(t);
  }, [date]);

  const parts = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass relative overflow-hidden rounded-2xl p-10 text-center md:p-16"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-romance opacity-20" />
        <p className="text-xs uppercase tracking-[0.4em] text-primary">
          {time.past ? "Since our anniversary" : "Until our next anniversary"}
        </p>
        <h2 className="mt-3 font-display text-4xl font-black md:text-6xl">
          The Countdown to <span className="text-gradient-red">Forever</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {parts.map((p) => (
            <div key={p.label} className="rounded-xl bg-background/60 p-5 backdrop-blur md:p-8">
              <div className="font-display text-4xl font-black text-primary md:text-6xl">
                {String(p.value).padStart(2, "0")}
              </div>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{p.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
