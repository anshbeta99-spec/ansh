"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function PhotoReveal({ onDone }: { onDone: () => void }) {
  const [missing, setMissing] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => { const i = img.current; if (i?.complete && !i.naturalWidth) setMissing(true); }, []);
  return (
    <>
      <motion.figure className="max-w-[min(90vw,26rem)] rounded-sm bg-milk p-3 pb-12 shadow-[0_0_60px_#ff8fab55]"
        initial={{ opacity: 0, rotate: -6, y: 40 }} animate={{ opacity: 1, rotate: -2, y: 0 }} transition={{ duration: 1.4 }}>
        {missing ? (
          <p className="grid h-80 w-64 place-items-center px-6 text-xl text-wine">The photo isn’t here yet.</p>
        ) : (
          <div className="overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img ref={img} src="/images/dishi.jpg" alt="Dishi" onError={() => setMissing(true)} className="block h-auto max-h-[65dvh] w-auto max-w-full"
              initial={{ scale: 1 }} animate={{ scale: 1.05 }} transition={{ duration: 7 }} />
          </div>
        )}
      </motion.figure>
      <button className="btn mt-10" onClick={onDone}>Continue</button>
    </>
  );
}
