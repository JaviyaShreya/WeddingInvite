import { Logo } from "./ornaments/Logo";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Save the Date", href: "#dates" },
  { label: "Our Story", href: "#couple" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
  { label: "Travel", href: "#travel" },
];

/** Full-width ivory bar; appears after the hero and highlights the section in view. */
export function SiteHeader() {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setShown(window.scrollY > window.innerHeight * 0.85);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--sp", String(max > 0 ? window.scrollY / max : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // sections without a nav link clear the highlight
    [...links.map((l) => l.href), "#top", "#rsvp", "#closing"].forEach((h) => { const el = document.querySelector(h); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { if (!shown) setOpen(false); }, [shown]);

  return (
    <header className="site-header">
      <div className="progress-bar" aria-hidden />
      <nav className={cn("site-nav", shown && "is-shown")} aria-label="Sections">
        <div className="nav-in">
          <a className="nav-mono" href="#top" aria-label="Nayan and Gopi, back to top"><Logo className="nav-logo" title="" /><span className="nav-word">Nayan <i>&amp;</i> Gopi</span></a>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className={cn(active === l.href && "is-active")}>{l.label}</a></li>
            ))}
          </ul>
          <div className="nav-right">
            <a className="btn btn-gold" href="#rsvp">RSVP</a>
            <button className="nav-burger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>
      <div className={cn("nav-sheet", !(open && shown) && "is-closed")}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a href="#rsvp" onClick={() => setOpen(false)}>RSVP</a>
      </div>
    </header>
  );
}
