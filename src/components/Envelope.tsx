"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Envelope({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!open) return; const t = setTimeout(onDone, 3200); return () => clearTimeout(t); }, [open, onDone]);
  return (
    <>
      <motion.button aria-label="Open the envelope" onClick={() => setOpen(true)} className="relative mt-16 h-52 w-[19rem] sm:h-60 sm:w-[23rem]" style={{ perspective: 900 }}
        animate={open ? { scale: 1.12, y: 30 } : { y: [0, -12, 0] }} transition={open ? { delay: 1.6, duration: 1.4 } : { repeat: Infinity, duration: 4 }}>
        <span className="absolute inset-0 rounded-md bg-[#4a1a34] shadow-[0_0_60px_#ff8fab44]" />
        <motion.span className="absolute inset-x-0 top-0 h-3/5 origin-top bg-[#6b2a4b]" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }}
          animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 30 }} transition={{ duration: 0.9, zIndex: { delay: 0.45 } }} />
        <motion.span className="hand absolute inset-x-4 top-3 z-10 h-4/5 rounded bg-milk p-5 text-xl text-wine"
          animate={{ y: open ? -125 : 0 }} transition={{ delay: 1, duration: 1.2 }}>Hey Dishi...</motion.span>
        <span className="absolute inset-0 z-20 rounded-md bg-gradient-to-t from-[#38122a] to-[#57203d]" style={{ clipPath: "polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)" }} />
        <motion.span className="absolute left-1/2 top-[58%] z-40 -ml-6 -mt-6 grid h-12 w-12 place-items-center rounded-full bg-gold text-2xl text-wine shadow-[0_0_28px_#D6B878]"
          animate={{ opacity: open ? 0 : 1, scale: open ? 1.6 : 1 }}>♥</motion.span>
        {open && Array.from({ length: 8 }, (_, i) => (
          <motion.span key={i} className="absolute left-1/2 top-1/2 z-50 text-gold" initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(i * 0.785) * 170, y: Math.sin(i * 0.785) * 130, opacity: 0 }} transition={{ duration: 1.8 }}>✦</motion.span>
        ))}
      </motion.button>
      <p className="mt-12 text-lg text-gold" aria-live="polite">{open ? "Opening…" : "Tap the envelope"}</p>
    </>
  );
}
