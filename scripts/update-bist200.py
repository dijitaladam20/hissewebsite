# lib/bist200.json'u yeniler: Yahoo screener'dan piyasa degerine gore
# ilk 200 BIST hissesini ceker.
# Kullanim: python3 scripts/update-bist200.py
import json
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

UA = {"User-Agent": "Mozilla/5.0"}
OUT = Path(__file__).resolve().parent.parent / "lib" / "bist200.json"


def get_crumb():
    req = urllib.request.Request("https://fc.yahoo.com", headers=UA)
    try:
        resp = urllib.request.urlopen(req)
    except urllib.error.HTTPError as e:  # 404 doner ama cerezi set eder
        resp = e
    cookie = resp.headers.get("Set-Cookie", "").split(";")[0]
    req = urllib.request.Request(
        "https://query1.finance.yahoo.com/v1/test/getcrumb",
        headers={**UA, "Cookie": cookie},
    )
    return cookie, urllib.request.urlopen(req).read().decode().strip()


def tr_format(value):
    return f"{value:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def main():
    cookie, crumb = get_crumb()
    out = []
    for offset in (0, 100):
        body = json.dumps({
            "size": 100,
            "offset": offset,
            "sortField": "intradaymarketcap",
            "sortType": "DESC",
            "quoteType": "EQUITY",
            "query": {
                "operator": "AND",
                "operands": [{"operator": "EQ", "operands": ["region", "tr"]}],
            },
        }).encode()
        req = urllib.request.Request(
            "https://query1.finance.yahoo.com/v1/finance/screener?crumb="
            + urllib.parse.quote(crumb),
            data=body,
            headers={**UA, "Cookie": cookie, "Content-Type": "application/json"},
        )
        data = json.load(urllib.request.urlopen(req))
        for q in data["finance"]["result"][0]["quotes"]:
            sym = q.get("symbol", "")
            price = q.get("regularMarketPrice")
            if not sym.endswith(".IS") or "_" in sym or price is None:
                continue
            out.append({
                "symbol": sym[:-3],
                "name": q.get("shortName") or sym[:-3],
                "price": tr_format(price),
                "change": round(q.get("regularMarketChangePercent") or 0, 1),
            })

    OUT.write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"{len(out)} hisse yazildi -> {OUT}")


if __name__ == "__main__":
    main()
