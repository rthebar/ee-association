const detailSlug = document.currentScript.dataset.slug;
const escHtml = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
// Only pass through image URLs an admin could have produced: site-relative
// paths, absolute https URLs or local-demo data URLs.
const photoUrl = (src) =>
  /^(\/|https:\/\/|data:image\/)/.test(String(src || "")) ? escHtml(src) : "";
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
function shortDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
  if (!m) return iso ? escHtml(iso) : "Date not recorded";
  return +m[3] + " " + MONTHS[+m[2] - 1] + " " + m[1];
}
function renderUpdate(update) {
  const iso = /^\d{4}-\d{2}-\d{2}/.test(String(update.date || ""))
    ? String(update.date).slice(0, 10)
    : "";
  const date = shortDate(update.date);
  const text = String(update.text || "").trim();
  const photos = (Array.isArray(update.photos) ? update.photos : [])
    .map(photoUrl)
    .filter(Boolean);
  return `<li class="timeline-entry"><span class="timeline-dot" aria-hidden="true"></span><time class="timeline-date"${iso ? ' datetime="' + iso + '"' : ""}>${date}</time>${text ? "<p>" + escHtml(text) + "</p>" : ""}${photos.length ? '<div class="timeline-photos">' + photos.map((src) => `<button type="button" class="update-photo" data-full="${src}" aria-label="Open photo full size"><img src="${src}" alt="Photo from the ${date} update" loading="lazy"></button>`).join("") + "</div>" : ""}</li>`;
}
function initDetail() {
  const index = content.manifesto.findIndex((item) => item.slug === detailSlug);
  if (index < 0) {
    $("detail").innerHTML =
      '<div class="crumb"><a href="/">Home</a> / <a href="/manifesto/">Manifesto</a> / Not found</div><h1>Commitment not found<span>.</span></h1><p class="lead">That commitment isn’t on the ledger.</p><a class="btn primary" href="/manifesto/">Back to all commitments</a>';
    return;
  }
  const item = content.manifesto[index];
  const prev = content.manifesto[index - 1];
  const next = content.manifesto[index + 1];
  document.title = item.title + " | Manifesto | EE Association · CET";
  const num = "P" + String(index + 1).padStart(3, "0");
  const progress =
    item.progress == null
      ? null
      : Math.max(0, Math.min(100, Number(item.progress) || 0));
  // Oldest first, like a ledger. Entries with neither text nor a photo are skipped.
  const updates = (Array.isArray(item.updates) ? item.updates : [])
    .filter(
      (u) =>
        u &&
        (String(u.text || "").trim() ||
          (Array.isArray(u.photos) && u.photos.length)),
    )
    .sort((a, b) =>
      String(a.date || "9999") < String(b.date || "9999")
        ? -1
        : String(a.date || "9999") > String(b.date || "9999")
          ? 1
          : 0,
    );
  const n = updates.length;
  // "Last update" is the newest dated entry; undated ones sort last.
  const dated = updates.filter((u) =>
    /^\d{4}-\d{2}-\d{2}/.test(String(u.date || "")),
  );
  const last = dated.length ? dated[dated.length - 1] : updates[n - 1];
  $("detail").innerHTML = `
 <div class="crumb"><a href="/">Home</a> / <a href="/manifesto/">Manifesto</a> / ${item.title}</div>
 <div class="bill"><div><small>${item.group} · ${num}</small><h1>${item.title}</h1><p>${item.subtitle}</p></div><div class="seal" aria-hidden="true"><strong>${num}</strong>Commitment</div></div>
 <div class="detail-grid">
 <section class="side-card detail-facts"><h2 class="side-title">Promise details</h2><dl class="facts"><div><dt>Category</dt><dd>${escHtml(item.group)}</dd></div><div><dt>Promise ID</dt><dd>${num}</dd></div><div><dt>Updates posted</dt><dd>${n || "None yet"}</dd></div><div><dt>Last update</dt><dd>${last ? shortDate(last.date) : "—"}</dd></div></dl><div class="progress-head"><small>Overall completion</small><strong>${progress == null ? "Update pending" : progress + "%"}</strong></div><div class="progress-track" role="progressbar" aria-label="${escHtml(item.title)} completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress || 0}" aria-valuetext="${progress == null ? "Progress not yet updated" : progress + "% complete"}">${progress == null ? '<i class="bolt"></i>' : '<i class="progress-fill" style="width:' + progress + '%"></i>'}</div></section>
 <div class="detail-main"><section class="timeline" aria-labelledby="timeline-title"><div class="timeline-head"><h2 class="side-title" id="timeline-title">Update timeline</h2><span class="timeline-count">${n ? n + (n === 1 ? " update" : " updates") : "No updates yet"}</span></div>${n ? '<ol class="timeline-list">' + updates.map(renderUpdate).join("") + "</ol>" : '<p class="timeline-empty">No updates have been posted for this promise yet. Check back soon<span>.</span></p>'}</section></div>
 <div class="detail-more">
 <section class="side-card"><h2 class="side-title">What this promise includes</h2><ol class="promise-activity-list">${(item.activities || []).map((text) => "<li>" + text + "</li>").join("")}</ol></section>
 <section class="side-card"><h2 class="side-title">About this promise</h2><p class="detail-note">${item.description}</p></section>
 </div>
 </div>
 <div class="actions">${item.link ? '<a class="btn primary" href="' + item.link.href + '">' + item.link.label + "</a>" : ""}<a class="btn" href="/manifesto/"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>All commitments</a><a class="btn" href="/#contact">Contact the association</a></div>
 <nav class="detail-nav" aria-label="Commitments">${prev ? '<a href="/manifesto/' + prev.slug + '/"><small>← Previous</small><strong>' + prev.title + "</strong></a>" : "<span></span>"}${next ? '<a href="/manifesto/' + next.slug + '/"><small>Next →</small><strong>' + next.title + "</strong></a>" : "<span></span>"}</nav>
 <dialog id="update-photo" aria-label="Update photo"><button id="close" type="button" aria-label="Close">×</button><img alt=""></dialog>`;
  const modal = $("update-photo");
  for (const thumb of $("detail").querySelectorAll(".update-photo")) {
    thumb.onclick = () => {
      modal.querySelector("img").src = thumb.dataset.full;
      modal.querySelector("img").alt = thumb.querySelector("img").alt;
      modal.showModal();
    };
  }
  $("close").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
}
if (window.eeReady) window.eeReady(initDetail);
else initDetail();
