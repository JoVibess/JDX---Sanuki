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
  const S = useSanukiContent();
  return (
    <section id="actualite" className="section section--paper news">
      <div className="wrap">
        <div className="news__head">
          <div>
            <div className="kicker kicker--red reveal">{S.actualiteSection.kicker}</div>
            <h2 className="display reveal" style={{ marginTop: 18 }}>
              {S.actualiteSection.title}<br /><span className="accent">{S.actualiteSection.accent}</span>
            </h2>
          </div>
          <p className="lede reveal" style={{ maxWidth: "34ch", marginBottom: 6 }}>
            {S.actualiteSection.lede}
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
                <span className="newscard__link">{S.ui.readMore} <span className="ar">→</span></span>
              </div>
            </article>
          ))}
        </div>
        <p className="news__placeholder-note reveal">
          {S.actualiteSection.note}
        </p>
      </div>
    </section>
  );
}

function Avis() {
  const S = useSanukiContent();
  const columns = useReviewColumns();
  const [index, setIndex] = useState(0);
  const [reviewsMinHeight, setReviewsMinHeight] = useState(0);
  const measureRef = React.useRef(null);
  const total = S.reviews.length;

  useEffect(() => {
    if (index >= total) setIndex(0);
  }, [index, total]);

  useEffect(() => {
    if (!measureRef.current) return;
    const cards = Array.from(measureRef.current.querySelectorAll(".reviewcard"));
    const nextHeight = cards.reduce((max, card) => Math.max(max, card.offsetHeight), 0);
    if (nextHeight !== reviewsMinHeight) setReviewsMinHeight(nextHeight);
  }, [S.reviews, columns, reviewsMinHeight]);

  const shift = (step) => {
    setIndex((current) => (current + step + total) % total);
  };

  const visibleReviews = Array.from({ length: Math.min(columns, total) }, (_, offset) => {
    return S.reviews[(index + offset) % total];
  });

  return (
    <section id="avis" className="section section--red avis">
      <div className="wrap">
        <div className="avis__top reveal">
          <div className="avis__score reveal">
            <div className="kicker" style={{ color: "#fff", marginBottom: 18 }}>{S.avisSection.kicker}</div>
            <div className="num">{window.SANUKI.lang === "fr" ? "4,8" : "4.8"}</div>
            <div className="avis__stars"><Stars n={5} /></div>
            <div className="avis__count">{S.ui.averageRating}</div>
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
                <span className="avisbar__val">{window.SANUKI.lang === "fr" ? r.value.toFixed(1).replace(".", ",") : r.value.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="avis__reviews-head reveal">
          <div className="avis__nav">
            <button type="button" className="avis__arrow" aria-label={S.ui.carousel.prev} onClick={() => shift(-1)}>
              ←
            </button>
            <button type="button" className="avis__arrow" aria-label={S.ui.carousel.next} onClick={() => shift(1)}>
              →
            </button>
          </div>
        </div>

        <div className="avis__reviews" style={reviewsMinHeight ? { minHeight: reviewsMinHeight + "px" } : null}>
          {visibleReviews.map((rv, i) => (
            <article className="reviewcard reveal" key={rv.name + "-" + i + "-" + index} style={{ transitionDelay: i * 60 + "ms" }}>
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
                <span style={{ fontWeight: 700, letterSpacing: 0 }}>G</span> {S.ui.reviewSource}
              </div>
            </article>
          ))}
        </div>

        <div className="avis__measure" ref={measureRef} aria-hidden="true">
          <div className="avis__reviews">
            {S.reviews.map((rv, i) => (
              <article className="reviewcard" key={rv.name + "-measure-" + i}>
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
                  <span style={{ fontWeight: 700, letterSpacing: 0 }}>G</span> {S.ui.reviewSource}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Actualite, Avis, Stars });
