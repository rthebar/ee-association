const art = [
  Array.from(
    { length: 7 },
    (_, i) =>
      '<path d="M' +
      (10 + 10 * i) +
      " 0v" +
      (40 + 3 * i) +
      'l40 40v45"/><circle cx="' +
      (50 + 10 * i) +
      '" cy="' +
      (125 + 3 * i) +
      '" r="3"/>',
  ).join(""),
  Array.from(
    { length: 15 },
    (_, i) =>
      '<path transform="translate(0 ' +
      i * 5 +
      ')" d="M-10 60 Q20 -20 55 45 T160 20"/>',
  ).join(""),
  '<rect x="35" y="35" width="80" height="80"/><rect x="45" y="45" width="60" height="60"/>' +
    Array.from(
      { length: 8 },
      (_, i) =>
        '<path d="M' +
        (40 + i * 10) +
        " 15v20m0 80v20M15 " +
        (40 + i * 10) +
        'h20m80 0h20"/>',
    ).join(""),
];
function openInfo(item, label) {
  $("kind").textContent = label || item.kind;
  $("status").textContent = item.status || "Update pending";
  $("title").textContent = item.title;
  $("description").textContent = item.blurb;
  $("tip").textContent =
    item.tip ||
    "Dates, venues and registration details will appear here once confirmed.";
  $("tip").hidden = !item.tip;
  $("info").showModal();
}
function makePoster(item, index, label) {
  const button = document.createElement("button");
  button.className = "poster";
  const photo = item.photo
    ? '<img class="poster-photo" src="' +
      item.photo +
      '" alt="" aria-hidden="true">'
    : "";
  const graphic = item.photo
    ? ""
    : '<svg aria-hidden="true" viewBox="0 0 150 150" stroke="currentColor" stroke-width="2" fill="none">' +
      art[index % 3] +
      "</svg>";
  button.innerHTML =
    photo +
    graphic +
    '<div class="poster-top"><small>' +
    (label || item.kind) +
    '</small><em class="badge">' +
    item.status +
    "</em></div><strong>" +
    item.title +
    "</strong><span>" +
    item.blurb +
    '</span><b aria-hidden="true">+</b>';
  button.onclick = () => openInfo(item, label || item.kind);
  return button;
}
function initEvents() {
  if ($("groups")) {
    content.eventGroups.forEach((group, g) => {
      const section = document.createElement("section");
      section.className = "group";
      section.dataset.group = group.title;
      section.innerHTML =
        '<div class="group-head"><small>' +
        group.tag +
        "</small><h2>" +
        group.title +
        "</h2></div>";
      const wall = document.createElement("div");
      wall.className = "wall";
      group.items.forEach((item, i) =>
        wall.append(makePoster(item, g * 4 + i)),
      );
      section.append(wall);
      $("groups").append(section);
    });
    for (const name of ["All", ...content.eventGroups.map((g) => g.title)]) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = () => {
        for (const item of $("filters").children)
          item.setAttribute("aria-pressed", String(item === b));
        for (const section of $("groups").children)
          section.hidden = name !== "All" && section.dataset.group !== name;
      };
      $("filters").append(b);
    }
    $("filters").firstChild.click();
  } else if ($("wall")) {
    content.eventGroups[0].items.forEach((item, i) =>
      $("wall").append(makePoster(item, i, "SPARK")),
    );
    $("count").textContent = content.eventGroups[0].items.length + " sessions";
  }
  $("close").onclick = () => $("info").close();
  $("info").onclick = (e) => {
    if (e.target === $("info")) $("info").close();
  };
}
if (window.eeReady) window.eeReady(initEvents);
else initEvents();
