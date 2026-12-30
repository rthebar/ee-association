const detailSlug = document.currentScript.dataset.slug;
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
  $("detail").innerHTML = `
 <div class="crumb"><a href="/">Home</a> / <a href="/manifesto/">Manifesto</a> / ${item.title}</div>
 <div class="bill"><div><small>${item.group} · ${num}</small><h1>${item.title}</h1><p>${item.subtitle}</p></div><div class="seal" aria-hidden="true"><strong>${num}</strong>Commitment</div></div>
 <div class="detail-block"><div class="progress-head"><small>Overall completion</small><strong>${progress == null ? "Update pending" : progress + "%"}</strong></div><div class="progress-track" role="progressbar" aria-label="${item.title} completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress || 0}" aria-valuetext="${progress == null ? "Progress not yet updated" : progress + "% complete"}">${progress == null ? '<i class="bolt"></i>' : '<i class="progress-fill" style="width:' + progress + '%"></i>'}</div></div>
 <h2 class="subhead">What this promise includes</h2>
 <ol class="promise-activity-list">${(item.activities || []).map((text) => "<li>" + text + "</li>").join("")}</ol>
 <p class="detail-note">${item.description}</p>
 <div class="actions">${item.link ? '<a class="btn primary" href="' + item.link.href + '">' + item.link.label + "</a>" : ""}<a class="btn" href="/manifesto/"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>All commitments</a><a class="btn" href="/#contact">Contact the association</a></div>
 <nav class="detail-nav" aria-label="Commitments">${prev ? '<a href="/manifesto/' + prev.slug + '/"><small>← Previous</small><strong>' + prev.title + "</strong></a>" : "<span></span>"}${next ? '<a href="/manifesto/' + next.slug + '/"><small>Next →</small><strong>' + next.title + "</strong></a>" : "<span></span>"}</nav>`;
}
if (window.eeReady) window.eeReady(initDetail);
else initDetail();
