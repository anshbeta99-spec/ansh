"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Intro({ onOpen }: { onOpen: () => void }) {
  const [second, setSecond] = useState(false);
  useEffect(() => { const t = setTimeout(() => setSecond(true), 4200); return () => clearTimeout(t); }, []);
  if (!second) return (
    <>
      <motion.div aria-hidden className="text-6xl text-rose" style={{ textShadow: "0 0 35px #FF8FAB" }}
        initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: [0.3, 1.1, 1] }} transition={{ duration: 2 }}>♥</motion.div>
      <h1 className="mt-6 text-4xl" aria-label="Hey Dishi...">
        {[..."Hey Dishi..."].map((c, i) => (
          <motion.span key={i} aria-hidden className="whitespace-pre" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 + i * 0.14 }}>{c}</motion.span>
        ))}
      </h1>
    </>
  );
  return (
    <>
      <motion.p className="max-w-xl text-3xl sm:text-4xl italic" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>Some words are easier to write than to say.</motion.p>
      <motion.p className="mt-5 text-xl text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>A little letter, written from the heart.</motion.p>
      <motion.button className="btn mt-10" onClick={onOpen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }} whileTap={{ scale: 0.95 }}>Open Letter 💌</motion.button>
    </>
  );
}
