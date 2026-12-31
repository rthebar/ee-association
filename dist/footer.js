(function () {
  const defaults = {
    secretary: { name: "Noel Tom Jain", phone: "+91 62389 99360" },
    jointSecretary: { name: "Nandanlal", phone: "+91 80890 30906" },
    instagram: "",
    email: "",
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function telHref(phone) {
    const clean = String(phone || "").replace(/[^\d+]/g, "");
    return clean ? "tel:" + clean : "";
  }

  function instagramHref(handle) {
    const clean = String(handle || "")
      .trim()
      .replace(/^@/, "")
      .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
      .replace(/\/.*$/, "");
    return clean
      ? "https://www.instagram.com/" + encodeURIComponent(clean)
      : "";
  }

  function instagramLabel(handle) {
    const clean = String(handle || "")
      .trim()
      .replace(/^@/, "")
      .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
      .replace(/\/.*$/, "");
    return clean ? "@" + clean : "";
  }

  const icons = {
    instagram:
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"></circle></svg>',
    email:
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"></rect><path d="M3 7l9 6 9-6"></path></svg>',
  };

  function renderFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const a =
      (typeof association !== "undefined" && association) ||
      window.association ||
      {};
    const secretary = Object.assign({}, defaults.secretary, a.secretary || {});
    const jointSecretary = Object.assign(
      {},
      defaults.jointSecretary,
      a.jointSecretary || {},
    );
    const instagram = (a.instagram || defaults.instagram || "").trim();
    const email = (a.email || defaults.email || "").trim();

    const secPhoneHref = telHref(secretary.phone);
    const jsecPhoneHref = telHref(jointSecretary.phone);
    const igHref = instagramHref(instagram);
    const igLabel = instagramLabel(instagram);
    const emailHref = email ? "mailto:" + email : "";

    const connectItems = [];
    if (igHref) {
      connectItems.push(
        '<a class="contact-link" href="' +
          esc(igHref) +
          '" target="_blank" rel="noopener" aria-label="Instagram ' +
          esc(igLabel) +
          '">' +
          icons.instagram +
          "<span>" +
          esc(igLabel) +
          "</span></a>",
      );
    }
    if (emailHref) {
      connectItems.push(
        '<a class="contact-link" href="' +
          esc(emailHref) +
          '" aria-label="Email ' +
          esc(email) +
          '">' +
          icons.email +
          "<span>" +
          esc(email) +
          "</span></a>",
      );
    }

    const connectBlock = connectItems.length
      ? '<div id="footerConnect"><small>Connect</small><strong>EE Association</strong><div class="contact-links">' +
        connectItems.join("") +
        "</div></div>"
      : "";

    footer.outerHTML =
      '<footer id="contact">' +
      '  <div class="wrap">' +
      "    <h2>Get in touch<span>.</span></h2>" +
      '    <div class="contacts">' +
      '      <div id="secretary">' +
      "        <small>Association Secretary</small><strong>" +
      esc(secretary.name || defaults.secretary.name) +
      "</strong>" +
      (secPhoneHref
        ? '        <a href="' +
          esc(secPhoneHref) +
          '">' +
          esc(secretary.phone) +
          "</a>"
        : "") +
      "      </div>" +
      '      <div id="jointSecretary">' +
      "        <small>Joint Secretary</small><strong>" +
      esc(jointSecretary.name || defaults.jointSecretary.name) +
      "</strong>" +
      (jsecPhoneHref
        ? '        <a href="' +
          esc(jsecPhoneHref) +
          '">' +
          esc(jointSecretary.phone) +
          "</a>"
        : "") +
      "      </div>" +
      connectBlock +
      "    </div>" +
      "  </div>" +
      '  <div class="wrap row">' +
      "    <strong>EE Association · CET Trivandrum</strong>" +
      '    <a href="/about/">About the association</a>' +
      "  </div>" +
      "</footer>";
  }

  window.renderFooter = renderFooter;
  renderFooter();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFooter, { once: true });
  } else {
    renderFooter();
  }
})();
