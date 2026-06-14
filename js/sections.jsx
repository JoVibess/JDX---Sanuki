/* SANUKI — Hero, À propos, Spécialités */

function Hero() {
  const go = (e, id) => smoothTo(e, id);
  const tickers = ["Sushi · Ramen · Udon", "Cuisine japonaise", "讃岐 · Sanuki", "Genève · 1205", "Fait maison", "本物の味"];
  return (
    <section id="accueil" className="hero">
      <span className="hero__kanji" aria-hidden="true">讃</span>
      <div className="hero__grid">
        <div className="hero__text">
          <div className="kicker hero__eyebrow reveal">Restaurant Japonais · Genève</div>
          <h1 className="reveal">
            <span className="line1">Le goût</span><br />
            <span className="line2">juste.</span>
          </h1>
          <p className="hero__sub brush reveal">L'art japonais, servi à chaque bouchée</p>
          <p className="hero__lede lede reveal">
            Sushi, ramen, udon et tempura préparés de manière traditionnelle, à partir d'ingrédients
            choisis avec soin. Une invitation à explorer toute la gastronomie de l'Asie.
          </p>
          <div className="hero__cta reveal">
            <a className="btn" href="#cartes" onClick={(e) => go(e, "cartes")}>
              Voir la carte <span className="btn__arrow">→</span>
            </a>
            <a className="btn btn--ghost" href="#contact" onClick={(e) => go(e, "contact")}>
              Réserver une table
            </a>
          </div>
        </div>
        <div className="hero__media-col">
          <div className="hero__photo reveal">
            <img src="assets/tonkotsu-ramen.webp" alt="Tonkotsu ramen Sanuki" />
            <span className="hero__photo-tag">Tonkotsu Ramen</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Découvrir</span>
        <span className="bar"></span>
      </div>

      <div className="hero__ticker">
        <div className="ticker__track">
          {tickers.concat(tickers).map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="apropos" className="section section--sage about">
      <div className="wrap about__grid">
        <div className="about__media reveal">
          <span className="jp-mark" aria-hidden="true">和</span>
          <div className="photo">
            <img src="assets/ambiance-table.webp" alt="Ambiance conviviale à table chez Sanuki" />
          </div>
          <div className="stamp">
            <span><b>2026</b>Maison<br />Sanuki</span>
          </div>
        </div>
        <div className="about__copy">
          <div className="kicker kicker--red reveal">À propos de nous</div>
          <h2 className="display reveal">
            Une cuisine <span className="accent">passion</span>
          </h2>
          <div className="reveal">
            <div className="pillar">
              <h3>Cuisine passion <span className="jp">情熱</span></h3>
              <p>
                Les recettes sont savoureuses et préparées de manière traditionnelle à partir d'ingrédients
                choisis avec soin, pour vous proposer des plats qui invitent à explorer toute la gastronomie de l'Asie.
              </p>
            </div>
            <div className="pillar">
              <h3>Un pas vers l'ailleurs <span className="jp">旅</span></h3>
              <p>
                Entre amis, entre collègues ou en famille, les tables de ce restaurant et son ambiance conviviale
                conviennent aussi bien aux amateurs qu'aux découvreurs de recettes d'ailleurs !
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Specialites() {
  const S = window.SANUKI;
  const go = (e, id) => smoothTo(e, id);
  return (
    <section className="section section--plum spec">
      <div className="wrap">
        <div className="spec__head">
          <div>
            <div className="kicker kicker--red reveal">Nos plats phares</div>
            <h2 className="display reveal" style={{ marginTop: 18 }}>
              Spécialités<br /><span className="accent">de la maison</span>
            </h2>
          </div>
          <a className="btn btn--light reveal" href="#cartes" onClick={(e) => go(e, "cartes")}>
            Toute la carte <span className="btn__arrow">→</span>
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
            <img src="assets/tempura-legumes.webp" alt="Tempura de légumes de saison" />
            <div className="feature-wide__overlay">
              <span className="chip chip--solid">Tempura de saison</span>
              <h3>Légumes de saison, enrobés & frits minute</h3>
              <p>Légumes de saison enrobés d'une pâte légère et frits à la commande — croustillant dehors, fondant dedans.</p>
            </div>
          </div>
          <div className="feature-note reveal">
            <p className="big brush">Quand le goût est juste, chaque détail compte.</p>
            <p>
              Du choix du poisson au dressage, chaque assiette est composée avec attention et respect du produit.
              Rien de plus, rien de moins — tout au point juste.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, About, Specialites });
