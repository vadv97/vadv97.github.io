// Google Analytics 4, loaded only after the visitor accepts cookies.
// Paste the Measurement ID (G-XXXXXXXXXX) below. While it is empty, nothing loads and no banner shows.
const GA_ID = "G-DNKETCFQK7";

(() => {
  if (!GA_ID) return;
  const KEY = "analytics-consent";
  let loaded = false, memo = null;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return memo; } };
  const save = v => { memo = v; try { localStorage.setItem(KEY, v); } catch {} };

  const load = () => {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
    const s = document.createElement("script");
    s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(s);
  };

  // One event per link click: what was clicked, and where it goes.
  document.addEventListener("click", e => {
    const a = e.target.closest("a, .pin");
    if (!a || !window.gtag) return;
    const label = a.dataset.track || a.getAttribute("aria-label") || a.textContent.trim().slice(0, 80);
    gtag("event", a.classList.contains("pin") ? "map_pin_click" : "link_click", { link_label: label, link_url: a.href || "" });
  });

  const banner = document.createElement("div");
  banner.className = "consent"; banner.setAttribute("role", "region"); banner.setAttribute("aria-label", "Cookie choice");
  banner.innerHTML = `<p>This website uses cookies to improve the experience. See <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">terms and conditions</a>.</p>
    <div class="consent__actions"><button type="button" class="btn" data-choice="granted">Accept</button>
    <button type="button" class="btn btn--quiet" data-choice="denied">Decline</button></div>`;
  banner.addEventListener("click", e => {
    const c = e.target.closest("[data-choice]")?.dataset.choice; if (!c) return;
    const hadFocus = banner.contains(document.activeElement);
    save(c); banner.hidden = true;
    if (hadFocus) settings.focus();
    if (c === "granted") load(); else if (loaded) location.reload();
  });

  const settings = document.createElement("button");
  settings.type = "button"; settings.className = "consent__settings"; settings.textContent = "Cookie settings";
  settings.addEventListener("click", () => { banner.hidden = false; banner.querySelector("button").focus(); });

  document.addEventListener("DOMContentLoaded", () => {
    const choice = read();
    banner.hidden = !!choice;
    document.body.append(banner);
    (document.querySelector(".close__sign") || document.querySelector("main"))?.append(" ", settings);
    if (choice === "granted") load();
  });
})();
