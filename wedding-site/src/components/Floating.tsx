import { useEffect, useRef, useState } from "react";
import { mountFx } from "@/lib/fx";
import { isPlaying, musicOff, musicOn, onMusicChange } from "@/lib/music";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function FxCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? mountFx(ref.current) : undefined), []);
  return <canvas ref={ref} className="fx-canvas" aria-hidden />;
}

export function MusicButton() {
  const opened = useStore((s) => s.opened);
  const [on, setOn] = useState(isPlaying());
  useEffect(() => onMusicChange(setOn), []);
  return (
    <button
      className={cn("music-btn", opened && "is-shown", on && "is-on")}
      type="button"
      aria-pressed={on}
      aria-label={on ? "Pause music" : "Play music"}
      onClick={() => (on ? musicOff() : musicOn())}
    >
      <span className="eq" aria-hidden><i /><i /><i /><i /></span>
    </button>
  );
}

export function Toast() {
  const { toast, toastId } = useStore((s) => s);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!toastId) return;
    setShown(true);
    const t = window.setTimeout(() => setShown(false), 2800);
    return () => window.clearTimeout(t);
  }, [toastId]);
  return <div className={cn("toast", shown && "is-shown")} role="status" aria-live="polite">{toast}</div>;
}
