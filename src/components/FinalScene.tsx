"use client";
import { motion } from "framer-motion";

export default function FinalScene({ onReplay }: { onReplay: () => void }) {
  return (
    <>
      <motion.div aria-hidden className="mb-10 text-7xl text-rose" style={{ textShadow: "0 0 50px #FF8FAB" }}
        animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2.4 }}>♥</motion.div>
      <motion.p className="max-w-xl text-3xl italic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 2 }}>Some feelings don&apos;t need an answer. They just needed to be expressed.</motion.p>
      <motion.p className="hand mt-8 text-2xl text-gold" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.45] }} transition={{ delay: 4, duration: 8 }}>cannot foget u...</motion.p>
      <motion.button className="btn mt-12" onClick={onReplay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 6 }}>Replay experience</motion.button>
    </>
  );
}
