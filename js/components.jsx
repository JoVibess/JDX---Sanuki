/* SANUKI — shared components & hooks */
const { useState, useEffect, useRef, useCallback } = React;

const NAV_LINKS = [
  { id: "accueil", label: "Accueil" },
  { id: "cartes", label: "Cartes" },
  { id: "actualite", label: "Actualité" },
  { id: "avis", label: "Avis" },
  { id: "contact", label: "Contact" },
];

/* Scroll-position based reveal (IntersectionObserver is unreliable in-frame) */
function useReveal() {
  useEffect(() => {
    const check = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > -40) el.classList.add("in");
      });
    };
    check();
    const raf = requestAnimationFrame(check);
    const t = setTimeout(check, 350);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  });
}

/* Scroll spy for active nav link */
function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + window.innerHeight * 0.32;
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids.join(",")]);
  return active;
}

function smoothTo(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth > 860 ? 76 : 64);
    window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", "#" + id);
  }
}

function Brandmark({ size }) {
  return (
    <a href="#accueil" className="brandmark" onClick={(e) => smoothTo(e, "accueil")} style={size ? { fontSize: size } : null}>
      <span className="jp">讃岐</span>
      <span>Sanuki</span>
    </a>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (e, id) => {
    setOpen(false);
    smoothTo(e, id);
  };

  const I = window.SANUKI.info;

  return (
    <React.Fragment>
      <header className={"nav" + (scrolled || open ? " scrolled" : "")}>
        <div className="nav__inner">
          <Brandmark />
          <nav>
            <ul className="nav__links">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={"#" + l.id} className={active === l.id ? "active" : ""} onClick={(e) => go(e, l.id)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__cta">
            <a className="nav__phone" href={"tel:" + I.phoneRaw}>{I.phoneDisplay}</a>
            <a className="btn" href="#contact" onClick={(e) => go(e, "contact")} style={{ padding: "12px 22px" }}>
              Réserver
            </a>
            <button className={"nav__burger" + (open ? " open" : "")} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={"mobilemenu" + (open ? " open" : "")}>
        <nav>
          {NAV_LINKS.map((l, i) => (
            <a key={l.id} href={"#" + l.id} onClick={(e) => go(e, l.id)}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobilemenu__foot">
          {I.address1}, {I.address2}
          <br />
          <a href={"tel:" + I.phoneRaw}>{I.phoneDisplay}</a>
        </div>
      </div>
    </React.Fragment>
  );
}

function Footer() {
  const I = window.SANUKI.info;
  const go = (e, id) => smoothTo(e, id);
  return (
    <footer className="footer">
      <span className="footer__jp" aria-hidden="true">味</span>
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Brandmark size="30px" />
            <p>
              Cuisine japonaise préparée de manière traditionnelle, à partir d'ingrédients choisis avec soin.
              Un pas vers l'ailleurs, au cœur de Genève.
            </p>
          </div>
          <div className="footer__col">
            <h4>Navigation</h4>
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={"#" + l.id} onClick={(e) => go(e, l.id)}>{l.label}</a>
            ))}
          </div>
          <div className="footer__col">
            <h4>Nous trouver</h4>
            <p>{I.address1}<br />{I.address2}</p>
            <a href={"tel:" + I.phoneRaw}>{I.phoneDisplay}</a>
            <a href={"mailto:" + I.email}>{I.email}</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span className="footer__copy">SANUKI © 2026 — Tous droits réservés.</span>
          <div className="footer__legal">
            <a href="#contact" onClick={(e) => go(e, "contact")}>Mentions légales</a>
            <a href="#contact" onClick={(e) => go(e, "contact")}>Politique de confidentialité</a>
            <a href="#contact" onClick={(e) => go(e, "contact")}>Politique cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { useReveal, useScrollSpy, smoothTo, Brandmark, Nav, Footer, NAV_LINKS });
