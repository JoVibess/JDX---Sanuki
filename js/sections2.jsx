/* SANUKI — Actualité & Avis */

function Stars({ n, total }) {
  total = total || 5;
  return (
    <span aria-label={n + " sur 5"}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} style={{ opacity: i < n ? 1 : 0.25 }}>★</span>
      ))}
    </span>
  );
}

function Actualite() {
  const S = window.SANUKI;
  return (
    <section id="actualite" className="section section--paper news">
      <div className="wrap">
        <div className="news__head">
          <div>
            <div className="kicker kicker--red reveal">À la une</div>
            <h2 className="display reveal" style={{ marginTop: 18 }}>
              Actualité<br /><span className="accent">de la maison</span>
            </h2>
          </div>
          <p className="lede reveal" style={{ maxWidth: "34ch", marginBottom: 6 }}>
            Nouveautés, événements et offres du moment — suivez la vie du restaurant.
          </p>
        </div>

        <div className="news__grid">
          {S.news.map((n, i) => (
            <article className="newscard reveal" key={i} style={{ transitionDelay: i * 70 + "ms" }}>
              <div className="newscard__img">
                <img src={n.img} alt={n.title} />
                <span className="newscard__date">{n.date}</span>
              </div>
              <div className="newscard__body">
                <span className="newscard__tag">{n.tag}</span>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
                <span className="newscard__link">Lire la suite <span className="ar">→</span></span>
              </div>
            </article>
          ))}
        </div>
        <p className="news__placeholder-note reveal">
          ⌧ Section Actualité — contenu de démonstration, facilement remplaçable par vos vraies nouvelles.
        </p>
      </div>
    </section>
  );
}

function Avis() {
  const S = window.SANUKI;
  return (
    <section id="avis" className="section section--red avis">
      <div className="wrap">
        <div className="avis__top reveal">
          <div className="avis__score reveal">
            <div className="kicker" style={{ color: "#fff", marginBottom: 18 }}>Avis Google</div>
            <div className="num">4,8</div>
            <div className="avis__stars"><Stars n={5} /></div>
            <div className="avis__count">Note moyenne · 180 avis</div>
          </div>
          <div className="avis__bars">
            {S.ratings.map((r, i) => (
              <div className="avisbar" key={i}>
                <span className="avisbar__label">{r.label}</span>
                <span className="avisbar__track">
                  <span
                    className="avisbar__fill"
                    style={{ "--w": (r.value / 5) * 100 + "%", transitionDelay: i * 120 + "ms" }}
                  ></span>
                </span>
                <span className="avisbar__val">{r.value.toFixed(1).replace(".", ",")}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="avis__reviews">
          {S.reviews.map((rv, i) => (
            <article className="reviewcard reveal" key={i} style={{ transitionDelay: i * 60 + "ms" }}>
              <div className="reviewcard__head">
                <div className="reviewcard__avatar">{rv.initial}</div>
                <div className="reviewcard__who">
                  <b>{rv.name}</b>
                  <span>{rv.ago}</span>
                </div>
              </div>
              <div className="reviewcard__stars"><Stars n={rv.stars} /></div>
              <p>{rv.text}</p>
              <div className="reviewcard__src">
                <span style={{ fontWeight: 700, letterSpacing: 0 }}>G</span> a noté sur Google
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Actualite, Avis, Stars });
