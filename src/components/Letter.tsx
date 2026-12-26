"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { letter } from "@/lib/letter";

const highlight = /(respect|miss|sorry|khush)/g;

export default function Letter({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const done = p >= letter.length;

  useEffect(() => {
    if (paused || done) return;
    const full = letter[p].length;
    const next = () => { setP(p + 1); setN(0); };
    const t = n < full
      ? setTimeout(() => setN(reduced ? full : n + 1), 38)
      : setTimeout(next, reduced ? 2500 : 800);
    return () => clearTimeout(t);
  }, [p, n, paused, done, reduced]);

  return (
    <>
      <article className="glass hand w-full max-w-2xl rounded-2xl p-6 sm:p-12 text-left text-lg sm:text-xl leading-9">
        {letter.slice(0, p + 1).map((text, i) => (
          <motion.p key={i} className="mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            ref={i === p && i > 1 ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}>
            {(i < p ? text : text.slice(0, n)).split(highlight).map((s, j) => (j % 2 ? <span key={j} className="text-rose">{s}</span> : s))}
          </motion.p>
        ))}
      </article>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {!done && <button className="btn" onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</button>}
        {!done && <button className="btn" onClick={() => { setP(letter.length); setN(0); }}>Show full letter</button>}
        <button className="btn" onClick={() => { setP(0); setN(0); setPaused(false); window.scrollTo(0, 0); }}>Replay letter</button>
        {done && <button className="btn" onClick={onDone}>Continue</button>}
      </div>
    </>
  );
}
