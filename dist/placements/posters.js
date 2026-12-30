const posterSeries = document.currentScript.dataset.series || "placements";
function initPosters() {
  const galleries = { placements: window.eePlacementImages || [], spark: [] };
  const posters = galleries[posterSeries] || [];
  const slots = posters.length ? posters : Array(25).fill(null);
  const reel = $("reel"),
    range = $("slide"),
    modal = $("enlarged");
  const named = content.placementPosters;
  if (window.eePlacementStats) {
    const figures = document.querySelectorAll(".figures strong");
    if (figures[0] && window.eePlacementStats.offers)
      figures[0].textContent = window.eePlacementStats.offers;
    if (figures[1] && window.eePlacementStats.highest)
      figures[1].textContent = window.eePlacementStats.highest;
  }
  function openPoster(poster, meta) {
    const full = poster ? poster.cloneNode() : null;
    if (full) full.loading = "eager";
    $("preview").replaceChildren(...(full ? [full] : []));
    if (meta) {
      $("poster-info").innerHTML =
        "<small>" +
        meta.kind +
        " · " +
        meta.status +
        "</small><h3>" +
        meta.title +
        "</h3><p>" +
        meta.blurb +
        "</p>";
      $("poster-info").hidden = false;
    } else $("poster-info").hidden = true;
    modal.showModal();
  }
  slots.forEach((poster, i) => {
    const meta = named[i];
    const tile = document.createElement(poster || meta ? "button" : "div");
    tile.className = "print";
    if (poster) {
      const image = new Image();
      image.alt = poster.alt || "Placement poster";
      image.loading = "lazy";
      image.src = poster.src;
      tile.append(image);
      tile.onclick = () => openPoster(image);
    } else if (meta) {
      tile.innerHTML =
        '<small>EE · CET <i class="bolt"></i></small><strong>' +
        String(i + 1).padStart(2, "0") +
        "</strong><span>" +
        meta.title +
        "</span><em>" +
        meta.status +
        "</em>";
      tile.onclick = () => openPoster(null, meta);
    } else {
      tile.innerHTML =
        '<small>EE · CET <i class="bolt"></i></small><strong>' +
        String(i + 1).padStart(2, "0") +
        "</strong><span>Poster coming soon</span>";
    }
    reel.append(tile);
  });
  $("dismiss").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
  const extent = () => reel.scrollWidth - reel.clientWidth;
  const step = () =>
    slots.length < 2
      ? reel.clientWidth
      : reel.children[1].offsetLeft - reel.children[0].offsetLeft;
  function sync() {
    const x = reel.scrollLeft,
      limit = extent();
    range.disabled = limit <= 0;
    range.value = limit ? Math.round((x / limit) * 1000) : 0;
    $("prev").disabled = x < 1;
    $("next").disabled = x >= limit - 1;
    const first = Math.floor((x + 1) / step()) + 1,
      last = Math.min(
        slots.length,
        Math.ceil((x + reel.clientWidth - 2) / step()),
      );
    const label =
      (first >= last ? Math.round(x / step()) + 1 : first + "–" + last) +
      " / " +
      slots.length;
    $("position").textContent = label;
    range.setAttribute("aria-valuetext", label);
  }
  $("next").onclick = () =>
    (reel.scrollLeft =
      (Math.floor((reel.scrollLeft + 2) / step()) + 1) * step());
  $("prev").onclick = () =>
    (reel.scrollLeft =
      (Math.ceil((reel.scrollLeft - 2) / step()) - 1) * step());
  range.oninput = () => (reel.scrollLeft = (extent() * range.value) / 1000);
  reel.addEventListener("scroll", sync);
  new ResizeObserver(sync).observe(reel);
  sync();
}
if (window.eeReady) window.eeReady(initPosters);
else initPosters();
