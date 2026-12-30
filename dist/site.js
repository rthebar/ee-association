const $ = (id) => document.getElementById(id);
function menu(open) {
  $("nav").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
  $("menu").textContent = open ? "Close ×" : "Menu ☰";
}
$("menu").onclick = () => menu(!$("nav").classList.contains("open"));
$("nav").onclick = () => menu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
function linkOrText(parent, label, href) {
  const el = document.createElement(href ? "a" : "span");
  el.textContent = label;
  if (href) el.href = href;
  parent.append(el);
}
function renderLive() {
  if ($("contact")) {
    for (const role of ["secretary", "jointSecretary"]) {
      const person = association[role] || {};
      $(role).querySelector("strong").textContent =
        person.name || "To be announced";
      linkOrText(
        $(role),
        person.phone || "Phone pending",
        person.phone ? "tel:" + person.phone.replace(/[^+0-9]/g, "") : "",
      );
    }
    const ig = (association.instagram || "").replace(/^@/, "");
    linkOrText(
      $("social"),
      ig ? "@" + ig : "Handle pending",
      ig ? "https://www.instagram.com/" + ig + "/" : "",
    );
    linkOrText(
      $("email"),
      association.email || "Email pending",
      association.email ? "mailto:" + association.email : "",
    );
  }
  for (const kind of ["notes", "videos", "papers"]) {
    if (!$(kind)) continue;
    for (const [semester, url] of Object.entries(association[kind] || {})) {
      const ready = String(url).startsWith("https://");
      const tile = document.createElement(ready ? "a" : "div");
      if (ready) {
        tile.href = url;
        tile.target = "_blank";
        tile.rel = "noopener";
      }
      tile.innerHTML =
        '<svg viewBox="0 0 32 26" width="34" aria-hidden="true"><path d="M2 24V2H13L17 6H30V24Z M2 10H30" fill="none" stroke="currentColor" stroke-width="2"/></svg><strong>' +
        semester +
        "</strong><span>" +
        (ready
          ? {
              notes: "Open notes",
              videos: "Watch videos",
              papers: "Open papers",
            }[kind]
          : "Coming soon") +
        "</span>";
      $(kind).append(tile);
    }
  }
}
if (window.eeReady) window.eeReady(renderLive);
else renderLive();
