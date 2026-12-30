// Minimal Supabase REST/Auth/Storage client — no external CDN dependency.
(function (root) {
  const SESSION_KEY = "ee_admin_session";
  const fail = (message) => ({ data: null, error: new Error(message) });

  function createClient(url, anonKey, options = {}) {
    const base = String(url || "").replace(/\/+$/, "");
    const bucket = options.bucket || "site-assets";
    const session = readSession();

    function readSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed &&
          parsed.access_token &&
          (!parsed.expires_at || parsed.expires_at > Date.now() / 1000)
          ? parsed
          : null;
      } catch {
        return null;
      }
    }
    function writeSession(value) {
      session = value;
      if (value) localStorage.setItem(SESSION_KEY, JSON.stringify(value));
      else localStorage.removeItem(SESSION_KEY);
    }
    function headers(extra = {}) {
      return {
        apikey: anonKey,
        Authorization: "Bearer " + (session?.access_token || anonKey),
        ...extra,
      };
    }
    async function request(path, init = {}) {
      const res = await fetch(base + path, {
        ...init,
        headers: headers(init.headers),
      });
      const text = await res.text();
      let body = null;
      try {
        body = text ? JSON.parse(text) : null;
      } catch {
        body = text;
      }
      if (!res.ok) {
        const message =
          (body && (body.msg || body.message || body.error_description)) ||
          "Request failed (" + res.status + ")";
        return fail(message);
      }
      return { data: body, error: null };
    }

    const auth = {
      getSession() {
        return Promise.resolve({ data: { session }, error: null });
      },
      async signInWithPassword({ email, password }) {
        const result = await request("/auth/v1/token?grant_type=password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        if (result.error) return result;
        writeSession(result.data);
        return result;
      },
      async signOut() {
        await request("/auth/v1/logout", { method: "POST" });
        writeSession(null);
        return { error: null };
      },
    };

    function from(table) {
      let query = "";
      return {
        select(cols = "*") {
          query = "?select=" + encodeURIComponent(cols);
          return this;
        },
        eq(column, value) {
          query +=
            "&" +
            encodeURIComponent(column) +
            "=eq." +
            encodeURIComponent(value);
          return this;
        },
        async maybeSingle() {
          const result = await request(
            "/rest/v1/" + table + query + "&limit=1",
          );
          return result.error
            ? result
            : {
                data: Array.isArray(result.data)
                  ? result.data[0] || null
                  : result.data,
                error: null,
              };
        },
        async upsert(rows) {
          return request("/rest/v1/" + table, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Prefer: "resolution=merge-duplicates,return=representation",
            },
            body: JSON.stringify(rows),
          });
        },
      };
    }

    const storage = {
      async upload(path, file) {
        const safe = String(path).replace(/[^a-zA-Z0-9._\-\/]/g, "-");
        const result = await request(
          "/storage/v1/object/" + bucket + "/" + safe,
          {
            method: "POST",
            headers: {
              "Content-Type": file.type || "application/octet-stream",
              "x-upsert": "true",
            },
            body: file,
          },
        );
        if (result.error) return result;
        return {
          data: {
            path: safe,
            url: base + "/storage/v1/object/public/" + bucket + "/" + safe,
          },
          error: null,
        };
      },
    };

    return { auth, from, storage, url: base, bucket };
  }

  root.eeSupabase = { createClient };
})(typeof globalThis !== "undefined" ? globalThis : this);
