/**
 * Soft music-box melody generated with Web Audio, so the invite needs no audio file.
 * To use your own song, drop an mp3 in /public and set MUSIC_URL (e.g. "/song.mp3").
 */
export const MUSIC_URL = "";

const N: Record<string, number> = { D3: 146.83, E3: 164.81, G3: 196, B3: 246.94, "F#4": 369.99, G4: 392, A4: 440, B4: 493.88, D5: 587.33, E5: 659.25, "F#5": 739.99, G5: 783.99, A5: 880, B5: 987.77 };
const MELODY = ["A4","D5","F#5","A5","F#5","D5","E5",null,"B4","E5","G5","B5","A5","F#5","E5",null,"F#4","A4","D5","F#5","E5","D5","B4",null,"G4","B4","D5","E5","F#5","E5","D5",null];
const BASS = ["D3", "E3", "B3", "G3"];

let actx: AudioContext | null = null;
let master: GainNode | null = null;
let timer = 0;
let step = 0;
let nextAt = 0; // audio-clock time of the next note
let resumeOnShow = false;
const STEP = 0.33; // seconds per note
let audioEl: HTMLAudioElement | null = null;
let playing = false;
const listeners = new Set<(on: boolean) => void>();

export const isPlaying = () => playing;
export function onMusicChange(fn: (on: boolean) => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
const emit = () => listeners.forEach((fn) => fn(playing));

function pluck(f: number, t: number, vel: number, dur = 1.8) {
  if (!actx || !master) return;
  const o = actx.createOscillator(), o2 = actx.createOscillator(), g = actx.createGain(), g2 = actx.createGain();
  o.type = "sine"; o.frequency.value = f;
  o2.type = "triangle"; o2.frequency.value = f * 2; g2.gain.value = 0.12;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
  o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}

function playStep(t: number) {
  const n = MELODY[step % MELODY.length];
  if (n) pluck(N[n], t, 0.15);
  if (step % 8 === 0) {
    const b = N[BASS[(step / 8) % 4]];
    pluck(b, t, 0.1, 3.2);
    pluck(b * 1.5, t + 0.02, 0.045, 3);
  }
  step++;
}

/**
 * Look-ahead scheduler: notes are booked on the audio clock slightly ahead of time,
 * so a busy main thread (animations, scrolling) can never make the melody stutter.
 */
function schedule() {
  if (!actx) return;
  if (nextAt < actx.currentTime) nextAt = actx.currentTime + 0.05;
  while (nextAt < actx.currentTime + 0.6) {
    playStep(nextAt);
    nextAt += STEP;
  }
}

export function musicOn() {
  if (MUSIC_URL) {
    audioEl ??= Object.assign(new Audio(MUSIC_URL), { loop: true, volume: 0.5 });
    audioEl.play().catch(() => {});
  } else {
    if (!actx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      actx = new AC();
      master = actx.createGain();
      master.gain.value = 0;
      const lp = actx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
      const dl = actx.createDelay(); dl.delayTime.value = 0.33;
      const fb = actx.createGain(); fb.gain.value = 0.32;
      master.connect(lp); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(lp); lp.connect(actx.destination);
    }
    actx.resume();
    master!.gain.cancelScheduledValues(actx.currentTime);
    master!.gain.setTargetAtTime(0.9, actx.currentTime, 0.8);
    window.clearInterval(timer);
    nextAt = 0;
    schedule();
    timer = window.setInterval(schedule, 200);
  }
  playing = true;
  emit();
}

export function musicOff() {
  audioEl?.pause();
  if (actx && master) {
    master.gain.setTargetAtTime(0, actx.currentTime, 0.3);
    window.clearInterval(timer);
    const ctx = actx;
    window.setTimeout(() => { if (!playing) ctx.suspend(); }, 1600); // let the fade finish, then sleep the audio engine
  }
  playing = false;
  emit();
}

// pause while the tab is hidden (saves battery), resume when the guest returns
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) { resumeOnShow = true; musicOff(); }
    else if (!document.hidden && resumeOnShow) { resumeOnShow = false; musicOn(); }
  });
}
