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
  const S = useSanukiContent();
  const t = S.ui.forms.reservation;
  const [f, setF] = useState({ name: "", phone: "", date: "", time: "19:00", guests: "2", notes: "" });
  const [errs, setErrs] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = t.errors.name;
    if (!/^[+0-9 ().-]{7,}$/.test(f.phone.trim())) er.phone = t.errors.phone;
    if (!f.date) er.date = t.errors.date;
    setErrs(er);
    if (Object.keys(er).length === 0) onDone(f);
  };

  const today = new Date().toISOString().split("T")[0];
  const times = [];
  for (let h = 11; h <= 22; h++) { times.push(`${h}:00`); if (h !== 22) times.push(`${h}:30`); }

  return (
    <form onSubmit={submit} noValidate>
      <Field id="r-name" label={t.name} value={f.name} onChange={set("name")} err={errs.name} placeholder={t.placeholders.name} />
      <Field id="r-phone" label={t.phone} type="tel" value={f.phone} onChange={set("phone")} err={errs.phone} placeholder={t.placeholders.phone} />
      <div className="field-row-3">
        <Field id="r-date" label={t.date} type="date" value={f.date} onChange={set("date")} err={errs.date} min={today} />
        <Field id="r-time" label={t.time} value={f.time} onChange={set("time")} options={times.map((time) => ({ value: time, label: time.replace(":", "h") }))} />
        <Field id="r-guests" label={t.guests} value={f.guests} onChange={set("guests")} options={[1,2,3,4,5,6,7,8].map((n) => ({ value: String(n), label: n + " " + (n > 1 ? S.ui.forms.guests.plural : S.ui.forms.guests.single) }))} />
      </div>
      <Field id="r-notes" label={t.notes} textarea value={f.notes} onChange={set("notes")} placeholder={t.placeholders.notes} />
      <button className="btn form__submit" type="submit">{t.submit} <span className="btn__arrow">→</span></button>
    </form>
  );
}

function MessageForm({ onDone }) {
  const S = useSanukiContent();
  const t = S.ui.forms.message;
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [errs, setErrs] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = t.errors.name;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) er.email = t.errors.email;
    if (f.message.trim().length < 10) er.message = t.errors.message;
    setErrs(er);
    if (Object.keys(er).length === 0) onDone(f);
  };
  return (
    <form onSubmit={submit} noValidate>
      <Field id="m-name" label={t.name} value={f.name} onChange={set("name")} err={errs.name} placeholder={t.placeholders.name} />
      <Field id="m-email" label={t.email} type="email" value={f.email} onChange={set("email")} err={errs.email} placeholder={t.placeholders.email} />
      <Field id="m-message" label={t.message} textarea value={f.message} onChange={set("message")} err={errs.message} placeholder={t.placeholders.message} />
      <button className="btn form__submit" type="submit">{t.submit} <span className="btn__arrow">→</span></button>
    </form>
  );
}

function ContactForm() {
  const S = useSanukiContent();
  const [tab, setTab] = useState("resa");
  const [done, setDone] = useState(null);

  if (done) {
    return (
      <div className="formcard">
        <div className="form__success">
          <span className="jp brush2">承</span>
          <h4>{done.type === "resa" ? S.ui.forms.success.resaTitle : S.ui.forms.success.msgTitle}</h4>
          <p>
            {done.type === "resa"
              ? S.ui.forms.success.resaBody.replace("{name}", done.name || "")
              : S.ui.forms.success.msgBody.replace("{name}", done.name || "")}
          </p>
          <button className="btn btn--ghost" style={{ color: "#fff", borderColor: "var(--plum)" }} onClick={() => setDone(null)}>
            {S.ui.forms.success.reset}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="formcard">
      <div className="formtabs">
        <button className={"formtab" + (tab === "resa" ? " active" : "")} onClick={() => setTab("resa")}>{S.ui.forms.tabs.resa}</button>
        <button className={"formtab" + (tab === "msg" ? " active" : "")} onClick={() => setTab("msg")}>{S.ui.forms.tabs.msg}</button>
      </div>
      {tab === "resa" ? (
        <ReservationForm onDone={(f) => setDone({ ...f, type: "resa" })} />
      ) : (
        <MessageForm onDone={(f) => setDone({ ...f, type: "msg" })} />
      )}
      <p style={{ fontFamily: "var(--font-label)", fontSize: 11.5, letterSpacing: "0.04em", color: "var(--muted)", marginTop: 16, marginBottom: 0, textAlign: "center" }}>
        {S.ui.forms.demo}
      </p>
    </div>
  );
}

function Contact() {
  const S = useSanukiContent();
  const I = window.SANUKI.info;
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(I.address1 + ", " + I.address2);
  return (
    <section id="contact" className="section section--plum contact">
      <div className="wrap">
        <div className="contact__grid">
          <div className="contact__info">
            <div className="kicker kicker--red reveal">{S.contactSection.kicker}</div>
            <h2 className="display reveal">
              {S.contactSection.title}<br /><span className="accent">{S.contactSection.accent}</span>
            </h2>

            <div className="reveal">
              <div className="infoline">
                <span className="infoline__ic">◎</span>
                <div>
                  <div className="infoline__k">{S.contactSection.address}</div>
                  <div className="infoline__v"><b>{I.address1}</b><br />{I.address2}</div>
                </div>
              </div>
              <div className="infoline">
                <span className="infoline__ic">☎</span>
                <div>
                  <div className="infoline__k">{S.contactSection.phone}</div>
                  <div className="infoline__v"><a href={"tel:" + I.phoneRaw}>{I.phoneDisplay}</a></div>
                </div>
              </div>
              <div className="infoline">
                <span className="infoline__ic">◷</span>
                <div style={{ flex: 1 }}>
                  <div className="infoline__k">{S.contactSection.hours}</div>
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
                  <span className="lbl">{S.ui.map.label}</span>
                </div>
                <div className="mapblock__badge">{S.ui.map.badge}</div>
                <a className="btn btn--light mapblock__cta" href={mapUrl} target="_blank" rel="noopener" style={{ padding: "11px 18px" }}>
                  {S.ui.map.route}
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
