// Loads editable content from the Cloudflare Worker (/api/content) when available,
// then Supabase if configured, falling back to built-in data.js / association.js.
(function () {
  const cfg = window.EE_SUPABASE || {};
  function merge(target, source) {
    if (!source || typeof source !== "object") return target;
    for (const key of Object.keys(source)) {
      const value = source[key];
      if (Array.isArray(value)) target[key] = JSON.parse(JSON.stringify(value));
      else if (value && typeof value === "object")
        target[key] = merge(
          target[key] &&
            typeof target[key] === "object" &&
            !Array.isArray(target[key])
            ? target[key]
            : {},
          value,
        );
      else target[key] = value;
    }
    return target;
  }
  function applyData(d) {
    if (!d) return;
    if (d.content) merge(content, d.content);
    if (d.association) merge(association, d.association);
    if (Array.isArray(d.placementImages))
      window.eePlacementImages = d.placementImages;
    if (d.stats) window.eePlacementStats = d.stats;
    if (typeof window.renderFooter === "function") window.renderFooter();
  }
  window.eeCMS = { config: cfg, source: "built-in", row: null };

  let ready;
  if (cfg.url && cfg.anonKey) {
    const client = window.eeSupabase.createClient(cfg.url, cfg.anonKey, {
      bucket: cfg.bucket,
    });
    window.eeCMS.client = client;
    ready = fetch(
      cfg.url.replace(/\/+$/, "") +
        "/rest/v1/site_content?id=eq.1&select=data,published,updated_at&limit=1",
      {
        headers: {
          apikey: cfg.anonKey,
          Authorization: "Bearer " + cfg.anonKey,
        },
      },
    )
      .then((res) =>
        res.ok
          ? res.json()
          : Promise.reject(new Error("Supabase " + res.status)),
      )
      .then((rows) => {
        const row = rows && rows[0];
        if (!row || !row.published || !row.data) return;
        window.eeCMS.source = "supabase";
        window.eeCMS.row = row;
        applyData(row.data);
      })
      .catch((error) =>
        console.warn("[EE CMS] Using built-in content:", error.message),
      );
  } else {
    ready = fetch("/api/content", { headers: { Accept: "application/json" } })
      .then((res) =>
        res.ok &&
        (res.headers.get("Content-Type") || "").includes("application/json")
          ? res.json()
          : null,
      )
      .then((row) => {
        if (!row || !row.published || !row.data) return;
        window.eeCMS.source = "worker";
        window.eeCMS.row = row;
        applyData(row.data);
      })
      .catch(() => {
        try {
          const saved = JSON.parse(
            localStorage.getItem("ee_admin_local_content") || "null",
          );
          if (saved && saved.published && saved.data) {
            window.eeCMS.source = "local-preview";
            window.eeCMS.row = saved;
            applyData(saved.data);
          }
        } catch {}
      });
  }
  window.eeContentReady = ready;
  window.eeReady = (fn) => ready.then(fn);
})();
