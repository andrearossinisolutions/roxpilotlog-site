"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "#ultime", label: "I Miei Video" },
  { href: "#podcast", label: "Il Mio Podcast", sub: [{ href: "/podcast", label: "Tutti gli episodi" }, { href: "/podcast/ep-1-incidente-aereo-di-miami-una-lezione-per-noi-piccoli-piloti", label: "Ep. 1 – Miami" }, { href: "/podcast/ep-2-come-costruirsi-uno-stratux-economico", label: "Ep. 2 – Stratux" }] },
  { href: "#campo", label: "Il Mio Campo Volo", sub: [{ href: "/campo-volo", label: "Radar, meteo e info pista" }] },
  { href: "#contatti", label: "Contatti" },
];

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Fuori dalla home le ancore vanno prefissate con "/" per tornare alla sezione giusta.
  const to = (href: string) => (href.startsWith("#") && pathname !== "/" ? `/${href}` : href);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button className="burger" aria-label="Apri il menu" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(true)}>
        <span /><span /><span />
      </button>
      <div className={`scrim${open ? " open" : ""}`} onClick={close} />
      <nav id="main-nav" className={open ? "open" : ""}>
        <button className="drawer-close" aria-label="Chiudi il menu" onClick={close}>×</button>
        {items.map((it) =>
          it.sub ? (
            <div className="dd" key={it.href}>
              <a href={to(it.href)} aria-haspopup="true" onClick={close}>{it.label}</a>
              <div className="dd-menu">
                {it.sub.map((s) => (
                  <Link key={s.href} href={s.href} onClick={close}>{s.label}</Link>
                ))}
              </div>
            </div>
          ) : (
            <a key={it.href} href={to(it.href)} onClick={close}>{it.label}</a>
          )
        )}
      </nav>
    </>
  );
}
