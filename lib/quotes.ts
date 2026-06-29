import { stocks as fallbackStocks, type Stock } from "./data";

const UA = { "User-Agent": "Mozilla/5.0" };

export type Quote = { price: number; change: number };

type SparkEntry = {
  chartPreviousClose?: number | null;
  close?: (number | null)[] | null;
};

function formatPrice(value: number): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// Spark endpoint'i istek başına en fazla ~20 sembol kabul ediyor (üstü 400
// dönüyor); daha kalabalık listeler gruplara bölünüp paralel çekilir.
const SPARK_BATCH_SIZE = 20;

async function fetchSparkBatch(
  symbols: string[],
  init: RequestInit
): Promise<Map<string, Quote>> {
  const map = new Map<string, Quote>();
  try {
    const list = symbols.map((s) => `${s}.IS`).join(",");
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/spark?symbols=${list}&range=1d&interval=1d`,
      { headers: UA, ...init }
    );
    if (!res.ok) return map;
    const json: Record<string, SparkEntry> = await res.json();
    for (const symbol of symbols) {
      const entry = json[`${symbol}.IS`];
      const price = entry?.close?.at(-1);
      const previous = entry?.chartPreviousClose;
      if (typeof price === "number" && typeof previous === "number" && previous) {
        map.set(symbol, {
          price,
          change: ((price - previous) / previous) * 100,
        });
      }
    }
    return map;
  } catch {
    return map;
  }
}

async function fetchSparkQuotes(
  symbols: string[],
  init: RequestInit
): Promise<Map<string, Quote> | null> {
  const batches: string[][] = [];
  for (let i = 0; i < symbols.length; i += SPARK_BATCH_SIZE) {
    batches.push(symbols.slice(i, i + SPARK_BATCH_SIZE));
  }
  const maps = await Promise.all(
    batches.map((batch) => fetchSparkBatch(batch, init))
  );
  const merged = new Map<string, Quote>();
  for (const map of maps) {
    for (const [symbol, quote] of map) merged.set(symbol, quote);
  }
  return merged.size > 0 ? merged : null;
}

function mergeWithFallback(
  universe: Stock[],
  map: Map<string, Quote> | null
): Stock[] {
  return universe.map((stock) => {
    const quote = map?.get(stock.symbol);
    if (!quote) return stock;
    return {
      ...stock,
      price: formatPrice(quote.price),
      change: Math.round(quote.change * 10) / 10,
    };
  });
}

/** Sayfanın ilk render'ı için: 60 sn cache'li. */
export async function getQuotes(): Promise<{ stocks: Stock[]; live: boolean }> {
  const map = await fetchSparkQuotes(
    fallbackStocks.map((s) => s.symbol),
    { next: { revalidate: 60 } }
  );
  return { stocks: mergeWithFallback(fallbackStocks, map), live: map !== null };
}

/** Client polling için: cache'siz, her çağrıda taze veri. */
export async function getLiveQuotes(limit?: number): Promise<{
  stocks: Stock[];
  live: boolean;
}> {
  const universe = limit ? fallbackStocks.slice(0, limit) : fallbackStocks;
  const map = await fetchSparkQuotes(
    universe.map((s) => s.symbol),
    { cache: "no-store" }
  );
  return { stocks: mergeWithFallback(universe, map), live: map !== null };
}

export async function getLiveQuote(symbol: string): Promise<Quote | null> {
  const map = await fetchSparkQuotes([symbol], { cache: "no-store" });
  return map?.get(symbol) ?? null;
}

/* ---------- Hisse arama (tüm BIST) ---------- */

export type SearchResult = {
  symbol: string;
  name: string;
  price?: string;
  change?: number;
};

type YahooSearchResponse = {
  quotes?: {
    symbol?: string;
    shortname?: string;
    longname?: string;
    exchange?: string;
    quoteType?: string;
  }[];
};

// Yahoo'nun arama dizini Türkçe karakter içermiyor ("ereğli" → sonuç yok,
// "eregli" → var); eşleşme olmazsa sadeleştirilmiş haliyle tekrar denenir.
function foldTurkish(text: string): string {
  return text
    .toLocaleLowerCase("tr")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c");
}

export async function searchStocks(query: string): Promise<SearchResult[]> {
  const runSearch = async (q: string) => {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(
        q
      )}&quotesCount=12&region=TR&lang=tr-TR`,
      { headers: UA, next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const json: YahooSearchResponse = await res.json();
    return (json.quotes ?? []).filter(
      (x) =>
        x.exchange === "IST" &&
        x.quoteType === "EQUITY" &&
        x.symbol?.endsWith(".IS") &&
        !x.symbol.includes("_")
    );
  };

  try {
    let quotes = await runSearch(query);
    const folded = foldTurkish(query);
    if (quotes.length === 0 && folded !== query.toLocaleLowerCase("tr")) {
      quotes = await runSearch(folded);
    }
    if (quotes.length === 0) return [];

    const symbols = quotes
      .slice(0, 8)
      .map((x) => x.symbol!.replace(".IS", ""));
    const priceMap = await fetchSparkQuotes(symbols, {
      next: { revalidate: 60 },
    });

    return symbols.map((symbol, i) => {
      const quote = priceMap?.get(symbol);
      return {
        symbol,
        name: quotes[i].shortname ?? quotes[i].longname ?? symbol,
        price: quote ? formatPrice(quote.price) : undefined,
        change: quote ? Math.round(quote.change * 10) / 10 : undefined,
      };
    });
  } catch {
    return [];
  }
}

/* ---------- Hisse detayı (6 aylık grafik + gün içi istatistikler) ---------- */

type ChartResponse = {
  chart?: {
    result?: {
      meta?: {
        regularMarketPrice?: number;
        chartPreviousClose?: number;
        previousClose?: number;
        regularMarketDayHigh?: number;
        regularMarketDayLow?: number;
        fiftyTwoWeekHigh?: number;
        fiftyTwoWeekLow?: number;
        regularMarketVolume?: number;
        longName?: string;
        shortName?: string;
      };
      indicators?: {
        quote?: { close?: (number | null)[] }[];
      };
    }[];
  };
};

export type StockDetail = {
  symbol: string;
  name: string;
  sector?: string;
  price: number;
  previousClose: number;
  change: number;
  dayHigh?: number;
  dayLow?: number;
  yearHigh?: number;
  yearLow?: number;
  volume?: number;
  closes: number[];
};

export async function getStockDetail(
  symbol: string
): Promise<StockDetail | null> {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}.IS?interval=1d&range=6mo`,
      { headers: UA, next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json: ChartResponse = await res.json();
    const result = json.chart?.result?.[0];
    const meta = result?.meta;
    const price = meta?.regularMarketPrice;
    const previousClose = meta?.chartPreviousClose ?? meta?.previousClose;
    if (!price || !previousClose) return null;

    const closes = (result?.indicators?.quote?.[0]?.close ?? []).filter(
      (c): c is number => c !== null
    );
    const known = fallbackStocks.find((s) => s.symbol === symbol);

    return {
      symbol,
      name: known?.name ?? meta?.longName ?? meta?.shortName ?? symbol,
      sector: known?.sector,
      price,
      previousClose,
      change: ((price - previousClose) / previousClose) * 100,
      dayHigh: meta?.regularMarketDayHigh,
      dayLow: meta?.regularMarketDayLow,
      yearHigh: meta?.fiftyTwoWeekHigh,
      yearLow: meta?.fiftyTwoWeekLow,
      volume: meta?.regularMarketVolume,
      closes,
    };
  } catch {
    return null;
  }
}

/* ---------- Temel oranlar (F/K, PD/DD vb.) ---------- */

// Yahoo'nun quoteSummary endpoint'i kimliksiz istekleri reddediyor;
// önce çerez + "crumb" token'ı alınıp istekle birlikte gönderilmesi gerekiyor.
let crumbCache: { cookie: string; crumb: string; expires: number } | null = null;

async function getCrumb(): Promise<{ cookie: string; crumb: string } | null> {
  if (crumbCache && crumbCache.expires > Date.now()) return crumbCache;
  try {
    // fc.yahoo.com 404 döner ama oturum çerezini set eder
    const cookieRes = await fetch("https://fc.yahoo.com", {
      headers: UA,
      cache: "no-store",
    });
    const setCookie = cookieRes.headers.get("set-cookie");
    if (!setCookie) return null;
    const cookie = setCookie.split(";")[0];

    const crumbRes = await fetch(
      "https://query1.finance.yahoo.com/v1/test/getcrumb",
      { headers: { ...UA, Cookie: cookie }, cache: "no-store" }
    );
    if (!crumbRes.ok) return null;
    const crumb = (await crumbRes.text()).trim();
    if (!crumb || crumb.includes("<")) return null;

    crumbCache = { cookie, crumb, expires: Date.now() + 30 * 60_000 };
    return crumbCache;
  } catch {
    return null;
  }
}

type RawValue = { raw?: number } | undefined;

type QuoteSummaryResponse = {
  quoteSummary?: {
    result?:
      | {
          summaryDetail?: Record<string, RawValue>;
          defaultKeyStatistics?: Record<string, RawValue>;
        }[]
      | null;
  };
};

export type Fundamentals = {
  trailingPE?: number;
  priceToBook?: number;
  enterpriseToEbitda?: number;
  marketCap?: number;
  dividendYield?: number;
  trailingEps?: number;
  beta?: number;
};

export async function getFundamentals(
  symbol: string
): Promise<Fundamentals | null> {
  const auth = await getCrumb();
  if (!auth) return null;
  try {
    const res = await fetch(
      `https://query2.finance.yahoo.com/v10/finance/quoteSummary/${symbol}.IS?modules=summaryDetail,defaultKeyStatistics&crumb=${encodeURIComponent(
        auth.crumb
      )}`,
      { headers: { ...UA, Cookie: auth.cookie }, cache: "no-store" }
    );
    if (!res.ok) return null;
    const json: QuoteSummaryResponse = await res.json();
    const result = json.quoteSummary?.result?.[0];
    if (!result) return null;
    const sd = result.summaryDetail ?? {};
    const ks = result.defaultKeyStatistics ?? {};
    return {
      trailingPE: sd.trailingPE?.raw,
      priceToBook: ks.priceToBook?.raw,
      enterpriseToEbitda: ks.enterpriseToEbitda?.raw,
      marketCap: sd.marketCap?.raw,
      dividendYield: sd.dividendYield?.raw,
      trailingEps: ks.trailingEps?.raw,
      beta: sd.beta?.raw,
    };
  } catch {
    return null;
  }
}
