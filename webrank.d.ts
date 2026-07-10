export const API: string;

export interface RankResult {
  domain: string;
  found?: boolean;
  webrank?: number;         // popularity rank, 1 = most popular
  webrank_score?: number;   // 0-10 popularity (log scale)
  pagerank?: number;        // 0-10 link authority
  sources?: number;
  ranks?: Record<string, number>;
  updated?: string;
}

export interface TopRow { webrank: number; domain: string; webrank_score: number }
export interface HistoryRow { date: string; rank: number; link_rank?: number; n_sources?: number }

export class Client {
  constructor(opts?: { base?: string; timeoutMs?: number });
  rank(domain: string): Promise<RankResult>;
  rankMany(domains: string[]): Promise<RankResult[]>;
  top(n?: number): Promise<TopRow[]>;
  history(domain: string): Promise<HistoryRow[]>;
}

export function rank(domain: string): Promise<RankResult>;
export function rankMany(domains: string[]): Promise<RankResult[]>;
export function top(n?: number): Promise<TopRow[]>;
export function history(domain: string): Promise<HistoryRow[]>;

declare const _default: {
  rank: typeof rank; rankMany: typeof rankMany; top: typeof top;
  history: typeof history; Client: typeof Client; API: string;
};
export default _default;
