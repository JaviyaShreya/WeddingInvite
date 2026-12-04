import { DoorOpen, Link2, MessageCircle } from "lucide-react";
import { Spray } from "../ornaments/Spray";
import { Mandala } from "../ornaments/Art";
import { couple } from "@/data/wedding";
import { store } from "@/lib/store";

export function Closing({ onReplay }: { onReplay: () => void }) {
  const shareText = `You're invited to the wedding of ${couple.groom} & ${couple.bride} · 1 & 2 February 2027 ${couple.hashtag}`;
  const share = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try { await navigator.share({ title: "Nayan & Gopi", text: shareText, url }); } catch { /* dismissed */ }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`, "_blank", "noopener");
    }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href.split("#")[0]); store.toast("Link copied. Spread the joy!"); }
    catch { store.toast("Copy failed. Please copy the address bar."); }
  };

  return (
    <footer className="closing" id="closing">
      <Spray kind="babys" seed={29} base={[0, 300]} angle={-50} len={150} observe style={{ bottom: -10, left: -10, width: "clamp(150px, 28vw, 400px)" }} />
      <Spray kind="babys" seed={33} base={[300, 300]} angle={-130} len={150} observe style={{ bottom: -10, right: -10, width: "clamp(150px, 28vw, 400px)" }} />

      <div className="monogram" data-reveal="scale" style={{ marginTop: 0 }}>
        <div className="mandala" aria-hidden><Mandala /></div>
        <span>N<i>&amp;</i>G</span>
      </div>
      <h2 data-reveal="up"><span className="script">See you there</span>1 &amp; 2 February 2027</h2>
      <p data-reveal="up" data-reveal-delay="1">With love, laughter, and way too much mithai. Your presence is the only gift we need (but we won't stop you).</p>
      <div className="sign" data-reveal="up" data-reveal-delay="2">Nayan, Gopi &amp; the entire Dummy Clan</div>
      <div className="share-row" data-reveal="up" data-reveal-delay="3">
        <button className="btn btn-gold" type="button" onClick={share} data-magnetic><MessageCircle aria-hidden />Share on WhatsApp</button>
        <button className="btn btn-line" type="button" onClick={copy}><Link2 aria-hidden />Copy link</button>
        <button className="btn btn-line" type="button" onClick={onReplay}><DoorOpen aria-hidden />Open the invitation again</button>
      </div>
      <div className="fine">{couple.hashtag.toUpperCase()} · {couple.weddingDayShort}</div>
    </footer>
  );
}
