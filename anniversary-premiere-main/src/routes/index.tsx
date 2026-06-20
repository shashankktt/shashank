import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Intro } from "@/components/love/Intro";
import { PasswordScreen } from "@/components/love/PasswordScreen";
import { ProfileSelect } from "@/components/love/ProfileSelect";
import { Navbar } from "@/components/love/Navbar";
import { Hero } from "@/components/love/Hero";
import { Row } from "@/components/love/Row";
import { MemoryModal } from "@/components/love/MemoryModal";
import { Timeline } from "@/components/love/Timeline";
import { Bouquet } from "@/components/love/Bouquet";
import { OdeToHer } from "@/components/love/OdeToHer";
import { Playlist } from "@/components/love/Playlist";
import { Top10 } from "@/components/love/Top10";
import { Stats } from "@/components/love/Stats";
import { LoveLetter } from "@/components/love/LoveLetter";
import { RenewModal } from "@/components/love/RenewModal";
import { Particles } from "@/components/love/Particles";
import { memories, type Memory } from "@/data/memories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rusha — Our First Anniversary, Streaming Now" },
      { name: "description", content: "A cinematic, Netflix-inspired love letter for our first anniversary. One year. A thousand memories. Infinite love." },
      { property: "og:title", content: "Rusha — Our Story, Streaming Now" },
      { property: "og:description", content: "One year. A thousand memories. Infinite love." },
    ],
  }),
  component: Index,
});

type Stage = "intro" | "password" | "profiles" | "app";

function Index() {
  const [stage, setStage] = useState<Stage>("intro");
  const [memory, setMemory] = useState<Memory | null>(null);
  const [renewed, setRenewed] = useState(false);

  useEffect(() => {
    if (stage === "app") window.scrollTo({ top: 0 });
  }, [stage]);

  const goToWatch = () => {
    document.getElementById("memories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Particles />

      <AnimatePresence mode="wait">
        {stage === "intro" && <Intro key="intro" onDone={() => setStage("password")} />}
      </AnimatePresence>

      {stage === "password" && <PasswordScreen onUnlock={() => setStage("profiles")} />}
      {stage === "profiles" && <ProfileSelect onSelect={() => setStage("app")} />}

      {stage === "app" && (
        <>
          <Navbar />
          <main className="relative z-10 w-full overflow-hidden">
            <Hero onStart={goToWatch} />

            <div id="memories" className="space-y-0 pt-12 sm:pt-16 lg:pt-20 w-full">
              <Row title="Continue Watching" items={memories.continueWatching} onSelect={setMemory} large />
              <Row title="Our Story" items={memories.classics} onSelect={setMemory} />
              <OdeToHer />
              <Top10 onSelect={setMemory} />
              <Row title="Favorite Memories" items={memories.funny} onSelect={setMemory} />
              <Row title="Our Little Habits" items={memories.lilHabits} onSelect={setMemory} />
            </div>

            <Timeline />
            <Stats />
            <Bouquet />
            <Playlist />

            <section id="coming-soon" className="pt-12 sm:pt-16 w-full">
              <Row title="Future Episodes · Coming Soon" items={memories.comingSoon} onSelect={setMemory} large />
            </section>

            <LoveLetter onRenew={() => setRenewed(true)} />

            <footer className="border-t border-border/50 py-12 sm:py-16 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground w-full">
              A Lovely Original Production · © Us, Forever
            </footer>
          </main>

          <MemoryModal memory={memory} onClose={() => setMemory(null)} />
          <RenewModal open={renewed} onClose={() => setRenewed(false)} />
        </>
      )}
    </div>
  );
}
