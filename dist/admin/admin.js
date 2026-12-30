(async function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const cfg = window.EE_SUPABASE || {};
  const LOCAL_KEY = "ee_admin_local_content";
  const LOCAL_AUTH = "ee_admin_local_auth";
  const jsonHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  // Detect backend: Cloudflare Worker API first, then Supabase, then local demo.
  let backend = "local";
  let client = null;
  const probe = await fetch("/api/session", {
    headers: { Accept: "application/json" },
  })
    .then((r) =>
      r.ok && (r.headers.get("Content-Type") || "").includes("application/json")
        ? r.json()
        : null,
    )
    .catch(() => null);
  if (probe && "authenticated" in probe) backend = "worker";
  else if (cfg.url && cfg.anonKey) {
    backend = "supabase";
    client = window.eeSupabase.createClient(cfg.url, cfg.anonKey, {
      bucket: cfg.bucket,
    });
  }
  const hasBackend = backend !== "local";
  if (probe && probe.error) {
    $("login-error").textContent =
      "Worker backend is not configured: set ADMIN_PASSWORD and the EE_CONTENT KV namespace (see SETUP.md).";
    $("login-error").className = "notice err show";
  }

  const state = {
    content: clone(content),
    association: clone(association),
    placementImages: clone(window.eePlacementImages || []),
    stats: Object.assign(
      { offers: "64", highest: "₹15 LPA" },
      window.eePlacementStats || {},
    ),
  };
  let editing = null;
  let currentUser = "";

  function notify(message, ok = true) {
    const n = $("notice");
    n.textContent = message;
    n.className = "notice show " + (ok ? "ok" : "err");
    n.scrollIntoView({ block: "nearest" });
  }
  function loginError(message) {
    const n = $("login-error");
    n.textContent = message;
    n.className = "notice err show";
  }
  function setStatus(text) {
    $("status").textContent = text;
  }
  function download(filename, text) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function uploadImage(file) {
    const safe = String(file.name)
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .toLowerCase();
    if (backend === "worker") {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(result.error || "Upload failed (" + res.status + ")");
      return result.url;
    }
    if (backend === "supabase") {
      const result = await client.storage.upload(
        "uploads/" + Date.now() + "-" + safe,
        file,
      );
      if (result.error) throw result.error;
      return result.data.url;
    }
    if (file.size > 900000)
      throw new Error(
        "Local demo images must be under 900 KB (Worker mode allows 20 MB).",
      );
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read image"));
      reader.readAsDataURL(file);
    });
  }

  // --- Authentication ---
  $("mode").textContent =
    backend === "worker"
      ? ":D"
      : backend === "supabase"
        ? "Supabase live"
        : "Local demo";
  $("login-form").innerHTML =
    backend === "worker"
      ? '<label>Admin password<input type="password" name="password" autocomplete="current-password" required></label><button class="btn primary" type="submit">Sign in</button>'
      : backend === "supabase"
        ? '<label>Email<input type="email" name="email" autocomplete="username" required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><button class="btn primary" type="submit">Sign in</button>'
        : '<label>Admin passphrase<input type="password" name="passphrase" required></label><button class="btn primary" type="submit">Enter admin</button>';

  $("login-form").onsubmit = async (e) => {
    e.preventDefault();
    loginError("");
    const form = e.currentTarget;
    if (backend === "worker") {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify({ password: form.password.value }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) return loginError(result.error || "Sign in failed");
      enterApp("Admin");
    } else if (backend === "supabase") {
      const result = await client.auth.signInWithPassword({
        email: form.email.value.trim(),
        password: form.password.value,
      });
      if (result.error) return loginError(result.error.message);
      enterApp(result.data.user.email);
    } else {
      if (form.passphrase.value !== (cfg.localPassphrase || "cet-ee-admin"))
        return loginError("Incorrect passphrase.");
      localStorage.setItem(LOCAL_AUTH, "1");
      enterApp("Local admin");
    }
  };
  $("signout").onclick = async () => {
    if (backend === "worker")
      await fetch("/api/logout", { method: "POST" }).catch(() => {});
    else if (backend === "supabase") await client.auth.signOut();
    else localStorage.removeItem(LOCAL_AUTH);
    location.reload();
  };

  async function enterApp(user) {
    currentUser = user;
    $("login").hidden = true;
    $("app").hidden = false;
    $("signout").hidden = false;
    $("local-tools").hidden = hasBackend;
    setStatus("Signed in as " + user + " · loading content…");
    if (backend === "worker") {
      const res = await fetch("/api/content", {
        headers: { Accept: "application/json" },
      });
      if (res.status === 401)
        return loginError("Session expired — please sign in again.");
      const row = await res.json().catch(() => null);
      if (row && row.data) applySaved(row);
      else setStatus("Signed in as " + user + " · editing built-in defaults");
    } else if (backend === "supabase") {
      const result = await client
        .from("site_content")
        .select("data,published,updated_at")
        .eq("id", 1)
        .maybeSingle();
      if (result.error)
        return notify("Could not load content: " + result.error.message, false);
      if (result.data && result.data.data) applySaved(result.data);
      else setStatus("Signed in as " + user + " · editing built-in defaults");
    } else {
      try {
        const saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || "null");
        if (saved && saved.data) applySaved(saved);
        else setStatus("Local demo · editing built-in defaults");
      } catch {
        setStatus("Local demo · editing built-in defaults");
      }
    }
    renderAll();
  }
  function applySaved(row) {
    const d = row.data || {};
    if (d.content) state.content = d.content;
    if (d.association) state.association = d.association;
    if (Array.isArray(d.placementImages))
      state.placementImages = d.placementImages;
    if (d.stats) state.stats = Object.assign(state.stats, d.stats);
    setStatus(
      "Signed in as " +
        currentUser +
        " · " +
        (row.published ? "Published" : "Draft") +
        " · " +
        (row.updated_at
          ? new Date(row.updated_at).toLocaleString()
          : "just now"),
    );
  }

  // --- Save / publish ---
  async function save(published) {
    const payload = clone(state);
    const updated_at = new Date().toISOString();
    if (backend === "worker") {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: jsonHeaders,
        body: JSON.stringify({ data: payload, published }),
      });
      if (res.status === 401)
        return notify("Session expired — please sign in again.", false);
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        return notify("Save failed: " + (result.error || res.status), false);
      }
    } else if (backend === "supabase") {
      const result = await client
        .from("site_content")
        .upsert({ id: 1, data: payload, published, updated_at });
      if (result.error)
        return notify("Save failed: " + result.error.message, false);
    } else {
      try {
        localStorage.setItem(
          LOCAL_KEY,
          JSON.stringify({ data: payload, published, updated_at }),
        );
      } catch {
        return notify("Browser storage is full — try smaller images.", false);
      }
    }
    setStatus(
      "Signed in as " +
        currentUser +
        " · " +
        (published ? "Published" : "Draft") +
        " · " +
        new Date(updated_at).toLocaleString(),
    );
    notify(
      published
        ? hasBackend
          ? "Published! The public site will show your changes on the next load."
          : "Saved locally. Download data.js and association.js to publish on static hosting."
        : hasBackend
          ? "Draft saved. Visitors still see the last published version."
          : "Draft saved in this browser.",
    );
  }
  $("publish").onclick = () => save(true);
  $("save-draft").onclick = () => save(false);
  $("download-data").onclick = () =>
    download(
      "data.js",
      "(function (root) {\n const content = " +
        JSON.stringify(state.content, null, 1) +
        ";\n if(typeof module!=='undefined'&&module.exports)module.exports=content;\n root.content=content;\n})(typeof globalThis!=='undefined'?globalThis:this);\n",
    );
  $("download-assoc").onclick = () =>
    download(
      "association.js",
      "const association = " +
        JSON.stringify(state.association, null, 1) +
        ";\n",
    );

  // --- Tabs ---
  for (const btn of document.querySelectorAll(".admin-tabs button")) {
    btn.onclick = () => {
      for (const b of document.querySelectorAll(".admin-tabs button"))
        b.setAttribute("aria-selected", String(b === btn));
      for (const panel of document.querySelectorAll(".admin-panel"))
        panel.classList.toggle("active", panel.id === "tab-" + btn.dataset.tab);
    };
  }

  // --- Events ---
  function renderGroupOptions() {
    $("event-group").innerHTML = state.content.eventGroups
      .map((g) => "<option>" + esc(g.title) + "</option>")
      .join("");
  }
  function renderEvents() {
    $("event-list").innerHTML = "";
    state.content.eventGroups.forEach((group, g) => {
      group.items.forEach((item, i) => {
        const row = document.createElement("div");
        row.className = "admin-item";
        row.innerHTML =
          "<div><strong>" +
          esc(item.title) +
          "</strong><small>" +
          esc(group.title) +
          " · " +
          esc(item.kind) +
          " · " +
          esc(item.status) +
          '</small></div><div class="mini-actions"><button data-act="edit">Edit</button><button class="danger" data-act="del">Delete</button></div>';
        row.querySelector("[data-act=edit]").onclick = () => editEvent(g, i);
        row.querySelector("[data-act=del]").onclick = () => {
          if (!confirm('Delete "' + item.title + '"?')) return;
          group.items.splice(i, 1);
          renderEvents();
        };
        $("event-list").append(row);
      });
    });
  }
  function resetEventForm() {
    editing = null;
    $("event-form").reset();
    $("event-preview").style.display = "none";
    $("event-form-title").textContent = "Add event";
    $("event-submit").textContent = "Add event";
    $("event-cancel").hidden = true;
  }
  function editEvent(g, i) {
    const item = state.content.eventGroups[g].items[i];
    editing = { g, i };
    const form = $("event-form");
    form.title.value = item.title;
    form.kind.value = item.kind;
    $("event-group").value = state.content.eventGroups[g].title;
    form.status.value = item.status || "Upcoming";
    form.date.value = item.date || "";
    form.blurb.value = item.blurb || "";
    form.tip.value = item.tip || "";
    form.photo.value = "";
    $("event-preview").src = item.photo || "";
    $("event-preview").style.display = item.photo ? "block" : "none";
    $("event-form-title").textContent = "Edit event";
    $("event-submit").textContent = "Save changes";
    $("event-cancel").hidden = false;
    form.scrollIntoView({ block: "start" });
  }
  $("event-form").photo.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      $("event-preview").src = reader.result;
      $("event-preview").style.display = "block";
    };
    reader.readAsDataURL(file);
  };
  $("event-cancel").onclick = resetEventForm;
  $("event-form").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const item = {
      title: form.title.value.trim(),
      kind: form.kind.value.trim(),
      blurb: form.blurb.value.trim(),
      tip: form.tip.value.trim(),
      date: form.date.value.trim() || "Date TBA",
      status: form.status.value,
    };
    try {
      const file = form.photo.files[0];
      if (file) item.photo = await uploadImage(file);
      else if (
        editing &&
        state.content.eventGroups[editing.g].items[editing.i].photo
      )
        item.photo =
          state.content.eventGroups[editing.g].items[editing.i].photo;
      const groupName = $("event-group").value;
      if (editing) {
        if (state.content.eventGroups[editing.g].title === groupName)
          state.content.eventGroups[editing.g].items[editing.i] = item;
        else {
          state.content.eventGroups[editing.g].items.splice(editing.i, 1);
          state.content.eventGroups
            .find((g) => g.title === groupName)
            .items.push(item);
        }
      } else
        state.content.eventGroups
          .find((g) => g.title === groupName)
          .items.push(item);
      resetEventForm();
      renderEvents();
      notify('Event saved. Click "Save & publish" to make it live.');
    } catch (error) {
      notify("Image upload failed: " + error.message, false);
    }
  };

  // --- Placements ---
  function renderPlacements() {
    $("stat-offers").value = state.stats.offers || "";
    $("stat-highest").value = state.stats.highest || "";
    const list = $("category-list");
    list.innerHTML = "";
    state.content.placementPosters.forEach((cat, i) => {
      const row = document.createElement("div");
      row.className = "admin-item";
      row.style.display = "grid";
      row.innerHTML =
        '<div class="form-row" style="width:100%"><label>Title<input data-k="title" value="' +
        esc(cat.title) +
        '"></label><label>Kind<input data-k="kind" value="' +
        esc(cat.kind) +
        '"></label></div><div class="form-row" style="width:100%"><label>Status<input data-k="status" value="' +
        esc(cat.status) +
        '"></label><label>Blurb<input data-k="blurb" value="' +
        esc(cat.blurb) +
        '"></label></div><div class="mini-actions"><button class="danger" data-del="1">Remove</button></div>';
      for (const input of row.querySelectorAll("[data-k]"))
        input.oninput = () => {
          cat[input.dataset.k] = input.value;
        };
      row.querySelector("[data-del]").onclick = () => {
        state.content.placementPosters.splice(i, 1);
        renderPlacements();
      };
      list.append(row);
    });
    const add = document.createElement("button");
    add.className = "btn";
    add.textContent = "+ Add poster category";
    add.onclick = () => {
      state.content.placementPosters.push({
        title: "New category",
        kind: "Recruitment",
        blurb: "",
        status: "Poster coming soon",
      });
      renderPlacements();
    };
    list.append(add);

    const thumbs = $("placement-thumbs");
    thumbs.innerHTML = "";
    state.placementImages.forEach((img, i) => {
      const box = document.createElement("div");
      box.className = "thumb";
      box.innerHTML =
        '<img src="' +
        esc(img.src) +
        '" alt="' +
        esc(img.alt || "Placement poster") +
        '"><button aria-label="Remove poster">×</button>';
      box.querySelector("button").onclick = () => {
        state.placementImages.splice(i, 1);
        renderPlacements();
      };
      thumbs.append(box);
    });
  }
  $("stat-offers").oninput = (e) => {
    state.stats.offers = e.target.value;
  };
  $("stat-highest").oninput = (e) => {
    state.stats.highest = e.target.value;
  };
  $("placement-upload").onclick = async () => {
    const files = [...$("placement-file").files];
    if (!files.length)
      return notify("Choose one or more poster images first.", false);
    try {
      for (const file of files) {
        const url = await uploadImage(file);
        state.placementImages.push({
          src: url,
          alt: file.name.replace(/\.[^.]+$/, ""),
        });
      }
      $("placement-file").value = "";
      renderPlacements();
      notify('Posters added. Click "Save & publish" to make them live.');
    } catch (error) {
      notify("Upload failed: " + error.message, false);
    }
  };

  // --- Contacts & links ---
  function renderContacts() {
    const a = state.association;
    $("c-sec-name").value = a.secretary.name || "";
    $("c-sec-phone").value = a.secretary.phone || "";
    $("c-jsec-name").value = a.jointSecretary.name || "";
    $("c-jsec-phone").value = a.jointSecretary.phone || "";
    $("c-instagram").value = a.instagram || "";
    $("c-email").value = a.email || "";
    const bind = (id, fn) => {
      $(id).oninput = (e) => fn(e.target.value);
    };
    bind("c-sec-name", (v) => {
      a.secretary.name = v;
    });
    bind("c-sec-phone", (v) => {
      a.secretary.phone = v;
    });
    bind("c-jsec-name", (v) => {
      a.jointSecretary.name = v;
    });
    bind("c-jsec-phone", (v) => {
      a.jointSecretary.phone = v;
    });
    bind("c-instagram", (v) => {
      a.instagram = v;
    });
    bind("c-email", (v) => {
      a.email = v;
    });

    const grid = $("drive-grid");
    grid.innerHTML = "";
    const labels = {
      notes: "Notes",
      videos: "Lab videos",
      papers: "KTU question papers",
    };
    for (const kind of ["notes", "videos", "papers"]) {
      const block = document.createElement("div");
      block.innerHTML = "<h3>" + labels[kind] + "</h3>";
      for (let s = 1; s <= 8; s++) {
        const key = "S" + s;
        const label = document.createElement("label");
        label.textContent = "Semester " + s;
        const input = document.createElement("input");
        input.type = "url";
        input.placeholder = "https://drive.google.com/…";
        input.value = (a[kind] && a[kind][key]) || "";
        input.oninput = () => {
          a[kind][key] = input.value;
        };
        label.append(input);
        block.append(label);
      }
      grid.append(block);
    }
  }

  // --- Manifesto ---
  function renderManifesto() {
    const list = $("manifesto-list");
    list.innerHTML = "";
    state.content.manifesto.forEach((item, i) => {
      const num = "P" + String(i + 1).padStart(3, "0");
      const details = document.createElement("details");
      details.className = "promise-editor";
      details.innerHTML = `<summary>${num} · ${esc(item.title)}</summary><div class="editor-body"><div class="form-row"><label>Progress<select data-f="progress"><option value="">Update pending</option>${[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => '<option value="' + n + '"' + (item.progress === n ? " selected" : "") + ">" + n + "%</option>").join("")}</select></label><label>Short summary<input data-f="short" value="${esc(item.short)}"></label></div><label>Description<textarea data-f="description">${esc(item.description)}</textarea></label><label>Focus areas (one per line)<textarea data-f="activities">${esc((item.activities || []).join('\n'))}</textarea></label><div class="updates-editor"><h4>Updates</h4><p class="hint">Each update is shown on the public page as a dated timeline entry. Add a note and photos as proof.</p><div class="update-list"></div><button type="button" class="btn update-add">+ Add update</button></div></div>`;
      details.querySelector("[data-f=progress]").onchange = (e) => {
        item.progress = e.target.value === "" ? null : Number(e.target.value);
      };
      details.querySelector("[data-f=short]").oninput = (e) => {
        item.short = e.target.value;
      };
      details.querySelector("[data-f=description]").oninput = (e) => {
        item.description = e.target.value;
      };
      details.querySelector("[data-f=activities]").oninput = (e) => {
        item.activities = e.target.value
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      };
      item.updates = Array.isArray(item.updates) ? item.updates : [];
      const editor = details.querySelector(".updates-editor");
      function renderUpdates() {
        const entries = editor.querySelector(".update-list");
        entries.innerHTML = "";
        item.updates.forEach((entry, k) => {
          if (!entry || typeof entry !== "object")
            entry = item.updates[k] = {};
          if (!Array.isArray(entry.photos)) entry.photos = [];
          const row = document.createElement("div");
          row.className = "update-item";
          row.innerHTML =
            '<div class="form-row"><label>Date<input type="date" data-u="date" value="' +
            esc(entry.date || "") +
            '"></label><div class="mini-actions"><button type="button" class="danger" data-del="1">Remove update</button></div></div><label>What happened<textarea data-u="text" rows="3" placeholder="e.g. First ELITE talk held for second-year students.">' +
            esc(entry.text || "") +
            '</textarea></label><label>Add photos<input type="file" accept="image/*" multiple data-u="file"></label><div class="thumb-list update-photos"></div>';
          const thumbs = row.querySelector(".update-photos");
          entry.photos.forEach((src, j) => {
            const photo = document.createElement("div");
            photo.className = "thumb";
            photo.innerHTML =
              '<img src="' +
              esc(src) +
              '" alt="Update photo"><button type="button" aria-label="Remove photo">×</button>';
            photo.querySelector("button").onclick = () => {
              entry.photos.splice(j, 1);
              renderUpdates();
            };
            thumbs.append(photo);
          });
          row.querySelector("[data-u=date]").oninput = (e) => {
            entry.date = e.target.value;
          };
          row.querySelector("[data-u=text]").oninput = (e) => {
            entry.text = e.target.value;
          };
          row.querySelector("[data-u=file]").onchange = async (e) => {
            const files = Array.from(e.target.files || []);
            e.target.value = "";
            if (!files.length) return;
            e.target.disabled = true;
            try {
              for (const file of files)
                entry.photos.push(await uploadImage(file));
            } catch (error) {
              notify("Image upload failed: " + error.message, false);
            }
            renderUpdates();
          };
          row.querySelector("[data-del]").onclick = () => {
            if (!confirm("Remove this update from the timeline?")) return;
            item.updates.splice(k, 1);
            renderUpdates();
          };
          entries.append(row);
        });
      }
      editor.querySelector(".update-add").onclick = () => {
        const now = new Date();
        item.updates.push({
          date:
            now.getFullYear() +
            "-" +
            String(now.getMonth() + 1).padStart(2, "0") +
            "-" +
            String(now.getDate()).padStart(2, "0"),
          text: "",
          photos: [],
        });
        renderUpdates();
        const field = editor.querySelector(
          ".update-item:last-child [data-u=text]",
        );
        if (field) {
          field.focus();
          field.scrollIntoView({ block: "center" });
        }
      };
      renderUpdates();
      list.append(details);
    });
  }

  function renderAll() {
    renderGroupOptions();
    renderEvents();
    renderPlacements();
    renderContacts();
    renderManifesto();
  }

  // Auto-login with existing session cookie / Supabase session.
  if (backend === "worker" && probe.authenticated) return enterApp("Admin");
  if (backend === "supabase") {
    const session = await client.auth.getSession();
    if (session.data.session)
      return enterApp(session.data.session.user?.email || "Admin");
  }
  if (backend === "local" && localStorage.getItem(LOCAL_AUTH))
    return enterApp("Local admin");
})();
