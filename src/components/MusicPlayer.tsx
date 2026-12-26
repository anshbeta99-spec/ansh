"use client";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export type MusicHandle = { start: () => void };

export default forwardRef<MusicHandle>(function MusicPlayer(_, ref) {
  const audio = useRef<HTMLAudioElement>(null);
  const fade = useRef<ReturnType<typeof setInterval>>(undefined);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [missing, setMissing] = useState(false);

  const ramp = (to: number, after?: () => void) => {
    clearInterval(fade.current);
    let step = 0;
    const a = audio.current!, from = a.volume;
    fade.current = setInterval(() => {
      a.volume = from + ((to - from) * ++step) / 20;
      if (step === 20) { clearInterval(fade.current); after?.(); }
    }, 50);
  };
  const play = () => {
    const a = audio.current!;
    a.volume = 0;
    a.play().then(() => ramp(0.6)).catch(() => { if (a.error) setMissing(true); });
  };
  useImperativeHandle(ref, () => ({ start: () => { setShown(true); if (audio.current!.paused) play(); } }));

  return (
    <>
      <audio ref={audio} src="/audio/background.mp3" loop preload="auto" onError={() => setMissing(true)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {shown && (
        <div className="glass fixed bottom-3 right-3 z-50 flex items-center gap-1 rounded-full px-4 py-1 text-sm">
          {missing ? <span className="py-2">Music unavailable</span> : (
            <>
              <span aria-hidden className={`flex items-end gap-1 mr-2 ${playing ? "on" : ""}`}>
                {[0, 1, 2, 3].map((i) => <i key={i} className="bar" style={{ animationDelay: `${i * 0.17}s` }} />)}
              </span>
              <button className="p-3" aria-label={playing ? "Pause music" : "Play music"} onClick={() => (playing ? ramp(0, () => audio.current!.pause()) : play())}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <button className="p-3" aria-label={muted ? "Unmute" : "Mute"} onClick={() => { audio.current!.muted = !muted; setMuted(!muted); }}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
            </>
          )}
        </div>
      )}
    </>
  );
});
