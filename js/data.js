/* SANUKI — localized content store */
window.SANUKI = (function () {
  const CONTENT = window.SANUKI_CONTENT || {};
  const STORAGE_KEY = "sanuki-lang";
  const initialLang = (localStorage.getItem(STORAGE_KEY) || "fr").toLowerCase();

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  const store = {
    lang: CONTENT[initialLang] ? initialLang : "fr",
    E: "CHF",
  };

  function current() {
    return CONTENT[store.lang] || CONTENT.fr || {};
  }

  function applyLocale() {
    const content = current();
    const meta = content.meta || {};
    document.documentElement.lang = store.lang;
    if (meta.title) document.title = meta.title;

    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      desc = document.createElement("meta");
      desc.name = "description";
      document.head.appendChild(desc);
    }
    if (meta.description) desc.setAttribute("content", meta.description);
  }

  function sync() {
    const content = current();
    Object.assign(store, clone(content));
    store.E = "CHF";
    applyLocale();
  }

  store.getContent = function getContent() {
    return current();
  };

  store.setLang = function setLang(nextLang) {
    const next = String(nextLang || "").toLowerCase();
    if (!CONTENT[next] || next === store.lang) return;
    store.lang = next;
    localStorage.setItem(STORAGE_KEY, next);
    sync();
    window.dispatchEvent(new CustomEvent("sanuki:langchange", { detail: { lang: next } }));
  };

  sync();
  return store;
})();
