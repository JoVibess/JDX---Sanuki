/* SANUKI — Cartes (menu avec onglets) */

function Cartes() {
  const S = useSanukiContent();
  const [active, setActive] = useState(S.menu[0].id);
  useEffect(() => {
    if (!S.menu.some((c) => c.id === active)) {
      setActive(S.menu[0].id);
    }
  }, [S.menu, active]);
  const cat = S.menu.find((c) => c.id === active) || S.menu[0];
  const single = cat.items.length <= 5;

  return (
    <section id="cartes" className="section section--sage menu">
      <div className="wrap">
        <div className="menu__head">
          <div className="kicker kicker--red kicker--center reveal" style={{ justifyContent: "center" }}>
            {S.menuSection.kicker}
          </div>
          <h2 className="display reveal">{S.menuSection.title}</h2>
          <span className="jp-mark reveal">お品書き</span>
        </div>

        <div className="menu__tabs">
          {S.menu.map((c) => (
            <button
              key={c.id}
              className={"menu__tab" + (active === c.id ? " active" : "")}
              onClick={() => setActive(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="menu__panel" key={active}>
          <div className="menu__intro reveal in">
            <h3>{cat.title}</h3>
            <span className="jp brush2">{cat.jp}</span>
            <span className="meta">{cat.meta}</span>
          </div>

          <div className={"menu__list" + (single ? " single" : "")}>
            {cat.note && <div className="menu__pricebanner">{cat.note}</div>}
            {cat.items.map((it, i) => (
              <div className={"mitem" + (it.spicy ? " mitem--allergen" : "")} key={i}>
                <span className="mitem__name">{it.name}</span>
                <span className="mitem__price">
                  {it.price}<small> CHF</small>
                </span>
                {(it.desc || it.jp) && (
                  <div className="mitem__desc">
                    {it.desc}
                    {it.jp && <span className="mitem__jp"> · {it.jp}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Cartes });
