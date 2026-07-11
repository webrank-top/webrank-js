/**
 * webrank — the open domain popularity + authority rank (https://webrank.top).
 *
 * Zero-dependency client over the public API (global fetch: Node >= 18, browsers,
 * Deno, Bun, workers). Two numbers per domain: `webrank` (popularity rank,
 * 1 = most popular) and `pagerank` (0-10 link authority).
 *
 *   import webrank from "@webrank/webrank";
 *   await webrank.rank("google.com");
 *   // { domain: 'google.com', webrank: 1, webrank_score: 10, pagerank: 10, ... }
 *   await webrank.top(100);                    // the leaderboard
 *   await webrank.history("github.com");       // monthly trend
 *   await webrank.rankMany(["a.com", "b.org"]);
 */

export const API = "https://api.webrank.top";
const VERSION = "3.0.0";

export class Client {
  /** Point `base` at a mirror if you self-host. */
  constructor({ base = API, timeoutMs = 15000 } = {}) {
    this.base = base.replace(/\/+$/, "");
    this.timeoutMs = timeoutMs;
  }

  async #req(path, init = {}) {
    const r = await fetch(this.base + path, {
      ...init,
      headers: { "user-agent": `webrank-js/${VERSION}`, ...init.headers },
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!r.ok) throw new Error(`webrank API ${r.status} for ${path}`);
    return r.json();
  }

  /** webrank + pagerank + public source ranks for one domain. */
  rank(domain) {
    return this.#req("/rank/" + encodeURIComponent(domain));
  }

  /** Batch lookup — one request for many domains. */
  rankMany(domains) {
    return this.#req("/rank", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(domains),
    });
  }

  /** The top `n` domains by popularity (the leaderboard). */
  top(n = 100) {
    return this.#req(`/top?n=${n | 0}`);
  }

  /** Monthly webrank + pagerank history for a domain. */
  async history(domain) {
    const j = await this.#req("/rank/" + encodeURIComponent(domain) + "/history");
    return j.history ?? [];
  }
}

const _default = new Client();
export const rank = (d) => _default.rank(d);
export const rankMany = (ds) => _default.rankMany(ds);
export const top = (n) => _default.top(n);
export const history = (d) => _default.history(d);

export default { rank, rankMany, top, history, Client, API };
