function renderTopic(topic) {
  $("promises").replaceChildren();
  for (const [i, item] of content.manifesto.entries()) {
    if (topic !== "All" && topic !== item.group) continue;
    const card = document.createElement("article");
    card.innerHTML = `<div class="category"><small>${item.group}</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${item.icon}"/></svg></div><h2>${item.title}</h2><p>${item.short}</p>${item.link ? '<a href="' + item.link.href + '">' + item.link.label + "</a>" : ""}<div class="status"><span><small>P${String(i + 1).padStart(3, "0")}</small> · ${item.progress == null ? "Update pending" : item.progress + "% complete"}</span><a aria-label="View ${item.title} details" href="/manifesto/${item.slug}/">Details →</a></div>`;
    $("promises").append(card);
  }
}
function initManifesto() {
  for (const topic of [
    "All",
    "Technical",
    "Publications",
    "Student life",
    "Facilities",
  ]) {
    const btn = document.createElement("button");
    btn.textContent = topic === "All" ? "All commitments" : topic;
    btn.onclick = () => {
      for (const item of $("topics").children)
        item.setAttribute("aria-pressed", item === btn ? "true" : "false");
      renderTopic(topic);
    };
    $("topics").append(btn);
  }
  $("topics").firstChild.click();
}
if (window.eeReady) window.eeReady(initManifesto);
else initManifesto();
