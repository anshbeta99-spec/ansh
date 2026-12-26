"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Background from "@/components/Background";
import Intro from "@/components/Intro";
import Envelope from "@/components/Envelope";
import Letter from "@/components/Letter";
import PhotoReveal from "@/components/PhotoReveal";
import FinalScene from "@/components/FinalScene";
import MusicPlayer, { MusicHandle } from "@/components/MusicPlayer";

type Scene = "intro" | "envelope" | "letter" | "photo" | "final";

export default function Page() {
  const [scene, setScene] = useState<Scene>("intro");
  const music = useRef<MusicHandle>(null);
  const go = (s: Scene) => { window.scrollTo(0, 0); setScene(s); };
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <AnimatePresence mode="wait">
        <motion.main key={scene} className="min-h-dvh flex flex-col items-center justify-center px-5 py-24 text-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
          {scene === "intro" && <Intro onOpen={() => { music.current?.start(); go("envelope"); }} />}
          {scene === "envelope" && <Envelope onDone={() => go("letter")} />}
          {scene === "letter" && <Letter onDone={() => go("photo")} />}
          {scene === "photo" && <PhotoReveal onDone={() => go("final")} />}
          {scene === "final" && <FinalScene onReplay={() => go("intro")} />}
        </motion.main>
      </AnimatePresence>
      <MusicPlayer ref={music} />
    </MotionConfig>
  );
}
