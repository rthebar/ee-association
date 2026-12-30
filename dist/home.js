function initHome() {
  if ($("featured-events")) {
    const art =
      '<path d="M10 0v40l40 40v45"/><path d="M20 0v40l40 40v45"/><path d="M30 0v40l40 40v45"/><circle cx="50" cy="125" r="3"/>';
    content.eventGroups[0].items.slice(0, 3).forEach((item) => {
      const card = document.createElement("a");
      card.className = "poster";
      card.href = "/events/";
      card.innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 150 150" stroke="currentColor" stroke-width="2" fill="none">' +
        art +
        '</svg><div class="poster-top"><small>' +
        item.kind +
        '</small><em class="badge">' +
        item.status +
        "</em></div><strong>" +
        item.title +
        "</strong><span>" +
        item.blurb +
        '</span><b aria-hidden="true">+</b>';
      $("featured-events").append(card);
    });
  }
  if ($("featured-promises")) {
    content.manifesto.slice(0, 3).forEach((item, i) => {
      const card = document.createElement("a");
      card.className = "promise-card";
      card.href = "/manifesto/" + item.slug + "/";
      card.innerHTML = `<div class="category"><small>${item.group}</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${item.icon}"/></svg></div><h2>${item.title}</h2><p>${item.short}</p><div class="status"><span>P${String(i + 1).padStart(3, "0")} · ${item.progress == null ? "Update pending" : item.progress + "% complete"}</span><span>Details →</span></div>`;
      $("featured-promises").append(card);
    });
  }
}
if (window.eeReady) window.eeReady(initHome);
else initHome();
