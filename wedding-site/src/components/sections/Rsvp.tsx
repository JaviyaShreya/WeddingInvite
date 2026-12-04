import { useRef, useState, type FormEvent } from "react";
import { Clock, Heart, Utensils, Frown, Music, IceCreamCone, Smile, Minus, Plus, Mail, PenLine } from "lucide-react";
import { store } from "@/lib/store";
import { burstAt } from "@/lib/fx";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { WaxSeal } from "../ornaments/Art";
import { WordReveal } from "../WordReveal";

const reasons = [
  { label: "Coming for Nayan & Gopi", Icon: Heart },
  { label: "Strictly for the food", Icon: Utensils },
  { label: "Sadly can't make it", Icon: Frown },
];
const vibes = [
  { label: "Baraat energy", Icon: Music },
  { label: "Dessert first", Icon: IceCreamCone },
  { label: "Emotional & proud", Icon: Smile },
];
const plateNotes = ["", "Just me and my appetite", "Me and my plus-one", "Bringing the family", "Bringing the family", "Basically a mini baraat", "Basically a mini baraat", "Gopi is updating the spreadsheet…", "Gopi is updating the spreadsheet…"];

function Chips({ items, value, onChange }: { items: typeof reasons; value: number; onChange: (i: number) => void }) {
  return (
    <div className="chips">
      {items.map(({ label, Icon }, i) => (
        <button key={label} className="chip" type="button" aria-pressed={value === i} onClick={() => onChange(i)}>
          <Icon aria-hidden />{label}
        </button>
      ))}
    </div>
  );
}

/**
 * RSVP form. It doesn't send anywhere yet: connect `onSubmit` to a form service
 * (Google Forms, Formspree, Sheets API…) before sending the link to guests.
 */
export function Rsvp() {
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [reason, setReason] = useState(0);
  const [vibe, setVibe] = useState(0);
  const [plates, setPlates] = useState(2);
  const [error, setError] = useState(0);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<null | { first: string; regret: boolean }>(null);
  const card = useRef<HTMLDivElement>(null);
  const stamp = useRef<HTMLDivElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError((n) => n + 1); store.toast("Even dummy guests need a name!"); return; }
    setSending(true);
    window.setTimeout(() => {
      const first = name.trim().split(/\s+/)[0];
      const regret = reason === 2;
      setSent({ first, regret });
      setSending(false);
      if (wish.trim()) store.addWish({ name: name.trim(), text: wish.trim(), isNew: true });
      card.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      window.setTimeout(() => burstAt(stamp.current, 130, 1.05), 500);
    }, 1100);
  };

  return (
    <section className="sec" id="rsvp" aria-labelledby="rsvpH">
      <div className="wrap rsvp-grid">
        <div className="rsvp-intro" data-reveal="left">
          <span className="eyebrow">Chapter five · RSVP</span>
          <span className="kicker">Kindly reply</span>
          <h2 className="h2" id="rsvpH"><WordReveal parts={["Claim your plate &", { em: "roast the couple" }]} /></h2>
          <p className="lede">Tell us you're coming so Gopi can update her master spreadsheet. Your blessing appears on the wishes wall below.</p>
          <span className="note"><Clock aria-hidden />Please respond by 15 January 2027</span>
        </div>

        <div className="rsvp-card" ref={card} data-reveal="right" data-reveal-delay="1">
          {sent ? (
            <div className="rsvp-done" aria-live="polite">
              <div className="stamp" ref={stamp}>
                <WaxSeal />
                <svg viewBox="0 0 130 130" aria-hidden>
                  <defs><path id="stampCircle" d="M65 65 m-56 0 a56 56 0 1 1 112 0 a56 56 0 1 1 -112 0" /></defs>
                  <text fontFamily="Jost, sans-serif" fontSize="8.5" fontWeight="500" letterSpacing="3.4" fill="#8C6A2F">
                    <textPath href="#stampCircle">CONFIRMED · NAYAN &amp; GOPI · 02 · 02 · 2027 ·</textPath>
                  </text>
                </svg>
              </div>
              <h3>{sent.regret ? `We'll miss you, ${sent.first}` : `Plate locked, ${sent.first}!`}</h3>
              <p style={{ animationDelay: ".35s" }}>{sent.regret ? "Your blessings have been delivered. We will save you a box of mithai anyway." : "Gopi has added you to the VIP dessert list."}</p>
              <div className="summary" style={{ animationDelay: ".5s" }}>
                <span>{reasons[reason].label}</span>
                <span>{vibes[vibe].label}</span>
                {!sent.regret && <span>{plates} plate{plates > 1 ? "s" : ""}</span>}
              </div>
              <button className="btn btn-line mt-6" style={{ animationDelay: ".65s" }} type="button" onClick={() => setSent(null)}>
                <PenLine aria-hidden />Edit my response
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label className="field">
                <span className="field-label">Your name</span>
                <input key={error} className={cn("input", error > 0 && !name.trim() && "is-error")} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Auntie Meena (VIP Chaat Inspector)" autoFocus={error > 0} />
              </label>
              <div className="field">
                <span className="field-label">Will you be there?</span>
                <Chips items={reasons} value={reason} onChange={setReason} />
              </div>
              <div className="field">
                <span className="field-label">Your wedding vibe</span>
                <Chips items={vibes} value={vibe} onChange={setVibe} />
              </div>
              <div className="field">
                <span className="field-label">Plates to reserve</span>
                <div className="stepper">
                  <button className="step-btn" type="button" aria-label="Fewer guests" onClick={() => setPlates((p) => Math.max(1, p - 1))}><Minus /></button>
                  <span className="step-val" aria-live="polite">{plates}</span>
                  <button className="step-btn" type="button" aria-label="More guests" onClick={() => setPlates((p) => Math.min(8, p + 1))}><Plus /></button>
                  <span className="step-note">{plateNotes[plates]}</span>
                </div>
              </div>
              <label className="field">
                <span className="field-label">Leave a roast or a blessing</span>
                <textarea className="input" rows={3} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="Your best advice for Nayan, or the dessert Gopi should order…" />
              </label>
              <button className="btn btn-gold w-full" style={{ padding: 17 }} type="submit" disabled={sending}>
                {sending ? <><span className="spinner" />Sealing your envelope…</> : <><Mail aria-hidden />Seal my RSVP</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
