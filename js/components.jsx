/* SANUKI — shared components & hooks */
const { useState, useEffect } = React;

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

function useLanguage() {
  const [lang, setLang] = useState(window.SANUKI.lang);

  useEffect(() => {
    const onChange = (event) => setLang(event.detail.lang);
    window.addEventListener("sanuki:langchange", onChange);
    return () => window.removeEventListener("sanuki:langchange", onChange);
  }, []);

  return [lang, window.SANUKI.setLang];
}

function useSanukiContent() {
  const [lang] = useLanguage();
  return window.SANUKI.getContent(lang);
}

function useReviewColumns() {
  const getColumns = () => {
    if (window.innerWidth <= 860) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 3;
  };

  const [columns, setColumns] = useState(getColumns);

  useEffect(() => {
    const onResize = () => setColumns(getColumns());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return columns;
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
  const S = useSanukiContent();
  const [lang, setLang] = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(S.ui.nav.map((l) => l.id));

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
              {S.ui.nav.map((l) => (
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
              {S.ui.reserve}
            </a>
            <div className="langswitch" aria-label="Language switcher">
              {["fr", "en"].map((code) => (
                <button
                  key={code}
                  type="button"
                  className={"langswitch__btn" + (lang === code ? " active" : "")}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button className={"nav__burger" + (open ? " open" : "")} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={"mobilemenu" + (open ? " open" : "")}>
        <nav>
          {S.ui.nav.map((l, i) => (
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
          <div className="mobilemenu__lang">
            {["fr", "en"].map((code) => (
              <button
                key={code}
                type="button"
                className={"langswitch__btn" + (lang === code ? " active" : "")}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

function Footer() {
  const S = useSanukiContent();
  const I = window.SANUKI.info;
  const go = (e, id) => smoothTo(e, id);
  return (
    <footer className="footer">
      <span className="footer__jp" aria-hidden="true">味</span>
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Brandmark size="30px" />
            <p>{S.footer.body}</p>
          </div>
          <div className="footer__col">
            <h4>{S.ui.legal.navigation}</h4>
            {S.ui.nav.map((l) => (
              <a key={l.id} href={"#" + l.id} onClick={(e) => go(e, l.id)}>{l.label}</a>
            ))}
          </div>
          <div className="footer__col">
            <h4>{S.ui.legal.findUs}</h4>
            <p>{I.address1}<br />{I.address2}</p>
            <a href={"tel:" + I.phoneRaw}>{I.phoneDisplay}</a>
            <a href={"mailto:" + I.email}>{I.email}</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span className="footer__copy">{S.ui.legal.copyright}</span>
          <div className="footer__legal">
            <a href="#contact" onClick={(e) => go(e, "contact")}>{S.ui.legal.mentions}</a>
            <a href="#contact" onClick={(e) => go(e, "contact")}>{S.ui.legal.privacy}</a>
            <a href="#contact" onClick={(e) => go(e, "contact")}>{S.ui.legal.cookies}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { useReveal, useScrollSpy, useLanguage, useSanukiContent, useReviewColumns, smoothTo, Brandmark, Nav, Footer });
