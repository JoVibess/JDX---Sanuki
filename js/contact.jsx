/* SANUKI — Contact (réservation + message) */

function Field({ id, label, type, value, onChange, err, options, textarea, placeholder, min }) {
  return (
    <div className={"field" + (err ? " invalid" : "")}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select id={id} value={value} onChange={onChange}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : textarea ? (
        <textarea id={id} value={value} onChange={onChange} placeholder={placeholder}></textarea>
      ) : (
        <input id={id} type={type || "text"} value={value} onChange={onChange} placeholder={placeholder} min={min} />
      )}
      <span className="field__err">{err}</span>
    </div>
  );
}

function ReservationForm({ onDone }) {
  const [f, setF] = useState({ name: "", phone: "", date: "", time: "19:00", guests: "2", notes: "" });
  const [errs, setErrs] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Indiquez votre nom.";
    if (!/^[+0-9 ().-]{7,}$/.test(f.phone.trim())) er.phone = "Numéro de téléphone valide requis.";
    if (!f.date) er.date = "Choisissez une date.";
    setErrs(er);
    if (Object.keys(er).length === 0) onDone(f);
  };

  const today = new Date().toISOString().split("T")[0];
  const times = [];
  for (let h = 11; h <= 22; h++) { times.push(`${h}:00`); if (h !== 22) times.push(`${h}:30`); }

  return (
    <form onSubmit={submit} noValidate>
      <Field id="r-name" label="Nom" value={f.name} onChange={set("name")} err={errs.name} placeholder="Votre nom" />
      <Field id="r-phone" label="Téléphone" type="tel" value={f.phone} onChange={set("phone")} err={errs.phone} placeholder="+41 ..." />
      <div className="field-row-3">
        <Field id="r-date" label="Date" type="date" value={f.date} onChange={set("date")} err={errs.date} min={today} />
        <Field id="r-time" label="Heure" value={f.time} onChange={set("time")} options={times.map((t) => ({ value: t, label: t.replace(":", "h") }))} />
        <Field id="r-guests" label="Couverts" value={f.guests} onChange={set("guests")} options={[1,2,3,4,5,6,7,8].map((n) => ({ value: String(n), label: n + (n > 1 ? " personnes" : " personne") }))} />
      </div>
      <Field id="r-notes" label="Demande particulière (optionnel)" textarea value={f.notes} onChange={set("notes")} placeholder="Allergies, occasion, table…" />
      <button className="btn form__submit" type="submit">Demander la réservation <span className="btn__arrow">→</span></button>
    </form>
  );
}

function MessageForm({ onDone }) {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [errs, setErrs] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Indiquez votre nom.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) er.email = "Adresse e-mail valide requise.";
    if (f.message.trim().length < 10) er.message = "Votre message est un peu court.";
    setErrs(er);
    if (Object.keys(er).length === 0) onDone(f);
  };
  return (
    <form onSubmit={submit} noValidate>
      <Field id="m-name" label="Nom" value={f.name} onChange={set("name")} err={errs.name} placeholder="Votre nom" />
      <Field id="m-email" label="E-mail" type="email" value={f.email} onChange={set("email")} err={errs.email} placeholder="vous@exemple.com" />
      <Field id="m-message" label="Message" textarea value={f.message} onChange={set("message")} err={errs.message} placeholder="Votre message…" />
      <button className="btn form__submit" type="submit">Envoyer le message <span className="btn__arrow">→</span></button>
    </form>
  );
}

function ContactForm() {
  const [tab, setTab] = useState("resa");
  const [done, setDone] = useState(null);

  if (done) {
    return (
      <div className="formcard">
        <div className="form__success">
          <span className="jp brush2">承</span>
          <h4>{done.type === "resa" ? "Demande envoyée" : "Message reçu"}</h4>
          <p>
            {done.type === "resa"
              ? `Merci ${done.name || ""} ! Votre demande de réservation a bien été prise en compte. Nous vous confirmons par téléphone très vite.`
              : `Merci ${done.name || ""} ! Nous avons bien reçu votre message et reviendrons vers vous rapidement.`}
          </p>
          <button className="btn btn--ghost" style={{ color: "#fff", borderColor: "var(--plum)" }} onClick={() => setDone(null)}>
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="formcard">
      <div className="formtabs">
        <button className={"formtab" + (tab === "resa" ? " active" : "")} onClick={() => setTab("resa")}>Réserver</button>
        <button className={"formtab" + (tab === "msg" ? " active" : "")} onClick={() => setTab("msg")}>Message</button>
      </div>
      {tab === "resa" ? (
        <ReservationForm onDone={(f) => setDone({ ...f, type: "resa" })} />
      ) : (
        <MessageForm onDone={(f) => setDone({ ...f, type: "msg" })} />
      )}
      <p style={{ fontFamily: "var(--font-label)", fontSize: 11.5, letterSpacing: "0.04em", color: "var(--muted)", marginTop: 16, marginBottom: 0, textAlign: "center" }}>
        Formulaire de démonstration — aucune donnée n'est réellement envoyée.
      </p>
    </div>
  );
}

function Contact() {
  const I = window.SANUKI.info;
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(I.address1 + ", " + I.address2);
  return (
    <section id="contact" className="section section--plum contact">
      <div className="wrap">
        <div className="contact__grid">
          <div className="contact__info">
            <div className="kicker kicker--red reveal">Nous trouver</div>
            <h2 className="display reveal">
              Réserver<br /><span className="accent">& contact</span>
            </h2>

            <div className="reveal">
              <div className="infoline">
                <span className="infoline__ic">◎</span>
                <div>
                  <div className="infoline__k">Adresse</div>
                  <div className="infoline__v"><b>{I.address1}</b><br />{I.address2}</div>
                </div>
              </div>
              <div className="infoline">
                <span className="infoline__ic">☎</span>
                <div>
                  <div className="infoline__k">Téléphone</div>
                  <div className="infoline__v"><a href={"tel:" + I.phoneRaw}>{I.phoneDisplay}</a></div>
                </div>
              </div>
              <div className="infoline">
                <span className="infoline__ic">◷</span>
                <div style={{ flex: 1 }}>
                  <div className="infoline__k">Horaires</div>
                  <div className="contact__hours">
                    {window.SANUKI.hours.map((h, i) => (
                      <div className={"row" + (h.closed ? " closed" : "")} key={i}>
                        <span>{h.day}</span>
                        <span className="infoline__v" style={{ fontSize: 14 }}>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mapblock reveal">
              <div className="mapblock__canvas">
                <div className="mapblock__road" style={{ left: 0, right: 0, top: "44%", height: 10 }}></div>
                <div className="mapblock__road" style={{ top: 0, bottom: 0, left: "32%", width: 8 }}></div>
                <div className="mapblock__road" style={{ top: 0, bottom: 0, left: "70%", width: 6 }}></div>
                <div className="mapblock__pin">
                  <span className="dot"></span>
                  <span className="lbl">Sanuki · Genève</span>
                </div>
                <div className="mapblock__badge">⌖ Google Maps · aperçu</div>
                <a className="btn btn--light mapblock__cta" href={mapUrl} target="_blank" rel="noopener" style={{ padding: "11px 18px" }}>
                  Itinéraire
                </a>
              </div>
            </div>
          </div>

          <div className="contact__form reveal">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Contact, ContactForm });
