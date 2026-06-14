/* SANUKI — Hero, À propos, Spécialités */

function Hero() {
  const S = useSanukiContent();
  const go = (e, id) => smoothTo(e, id);
  return (
    <section id="accueil" className="hero">
      <span className="hero__kanji" aria-hidden="true">讃</span>
      <div className="hero__grid">
        <div className="hero__text">
          <div className="kicker hero__eyebrow reveal">{S.hero.eyebrow}</div>
          <h1 className="reveal">
            <span className="line1">{S.hero.title1}</span><br />
            <span className="line2">{S.hero.title2}</span>
          </h1>
          <p className="hero__sub brush reveal">{S.hero.brush}</p>
          <p className="hero__lede lede reveal">
            {S.hero.lede}
          </p>
          <div className="hero__cta reveal">
            <a className="btn" href="#cartes" onClick={(e) => go(e, "cartes")}>
              {S.ui.viewMenu} <span className="btn__arrow">→</span>
            </a>
            <a className="btn btn--ghost" href="#contact" onClick={(e) => go(e, "contact")}>
              {S.ui.footerReserve}
            </a>
          </div>
        </div>
        <div className="hero__media-col">
          <div className="hero__photo reveal">
            <img src="assets/tonkotsu-ramen.webp" alt={S.hero.photoAlt} />
            <span className="hero__photo-tag">{S.hero.photoTag}</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span>{S.ui.discover}</span>
        <span className="bar"></span>
      </div>

      <div className="hero__ticker">
        <div className="ticker__track">
          {S.hero.tickers.concat(S.hero.tickers).map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const S = useSanukiContent();
  return (
    <section id="apropos" className="section section--sage about">
      <div className="wrap about__grid">
        <div className="about__media reveal">
          <span className="jp-mark" aria-hidden="true">和</span>
          <div className="photo">
            <img src="assets/ambiance-table.webp" alt={S.about.imageAlt} />
          </div>
          <div className="stamp">
            <span><b>{S.about.stampTop}</b>{S.about.stampLine1}<br />{S.about.stampLine2}</span>
          </div>
        </div>
        <div className="about__copy">
          <div className="kicker kicker--red reveal">{S.about.kicker}</div>
          <h2 className="display reveal">
            {S.about.title} <span className="accent">{S.about.accent}</span>
          </h2>
          <div className="reveal">
            {S.about.pillars.map((pillar) => (
              <div className="pillar" key={pillar.title}>
                <h3>{pillar.title} <span className="jp">{pillar.jp}</span></h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Specialites() {
  const S = useSanukiContent();
  const go = (e, id) => smoothTo(e, id);
  return (
    <section className="section section--plum spec">
      <div className="wrap">
        <div className="spec__head">
          <div>
            <div className="kicker kicker--red reveal">{S.specialitesSection.kicker}</div>
            <h2 className="display reveal" style={{ marginTop: 18 }}>
              {S.specialitesSection.title}<br /><span className="accent">{S.specialitesSection.accent}</span>
            </h2>
          </div>
          <a className="btn btn--light reveal" href="#cartes" onClick={(e) => go(e, "cartes")}>
            {S.ui.fullMenu} <span className="btn__arrow">→</span>
          </a>
        </div>

        <div className="spec__grid">
          {S.specialites.map((d, i) => (
            <article className="dishcard reveal" key={i} onClick={(e) => go(e, "cartes")} style={{ transitionDelay: i * 60 + "ms" }}>
              <div className="dishcard__img">
                <img src={d.img} alt={d.name} />
                <span className="dishcard__price">{d.price} CHF</span>
              </div>
              <div className="dishcard__body">
                <span className="dishcard__cat">{d.cat}</span>
                <h3 className="dishcard__name">{d.name}</h3>
                <span className="dishcard__jp">{d.jp}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="spec__feature">
          <div className="feature-wide reveal">
            <img src="assets/tempura-legumes.webp" alt={S.specialitesSection.featureAlt} />
            <div className="feature-wide__overlay">
              <span className="chip chip--solid">{S.specialitesSection.featureChip}</span>
              <h3>{S.specialitesSection.featureTitle}</h3>
              <p>{S.specialitesSection.featureBody}</p>
            </div>
          </div>
          <div className="feature-note reveal">
            <p className="big brush">{S.specialitesSection.noteLead}</p>
            <p>{S.specialitesSection.noteBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, About, Specialites });
