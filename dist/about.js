function initAbout() {
  for (const pillar of content.pillars || []) {
    const card = document.createElement("article");
    card.className = "pillar";
    card.innerHTML =
      "<small>" +
      pillar.tag +
      " // WHAT WE DO</small><h2>" +
      pillar.title +
      "</h2><p>" +
      pillar.text +
      "</p>";
    $("pillars").append(card);
  }
}
if (window.eeReady) window.eeReady(initAbout);
else initAbout();
