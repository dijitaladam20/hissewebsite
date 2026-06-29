import bist200 from "./bist200.json";

export type Stock = {
  symbol: string;
  name: string;
  sector?: string;
  price: string;
  change: number;
};

// Elle bakımı yapılan liste: Türkçe isim ve sektör bilgisi içerir,
// ticker/dashboard önceliği bunlardadır.
const curated: Stock[] = [
  { symbol: "THYAO", name: "Türk Hava Yolları", sector: "Ulaştırma", price: "312,50", change: 2.4 },
  { symbol: "SASA", name: "SASA Polyester", sector: "Kimya", price: "4,12", change: -1.2 },
  { symbol: "ASELS", name: "Aselsan", sector: "Savunma", price: "68,90", change: 1.8 },
  { symbol: "EREGL", name: "Ereğli Demir Çelik", sector: "Metal", price: "27,34", change: -0.6 },
  { symbol: "BIMAS", name: "BİM Mağazalar", sector: "Perakende", price: "498,75", change: 0.9 },
  { symbol: "KCHOL", name: "Koç Holding", sector: "Holding", price: "189,20", change: 3.1 },
  { symbol: "TUPRS", name: "Tüpraş", sector: "Enerji", price: "152,40", change: -2.3 },
  { symbol: "SISE", name: "Şişecam", sector: "Cam", price: "39,86", change: 1.4 },
  { symbol: "AKBNK", name: "Akbank", sector: "Bankacılık", price: "62,15", change: 0.7 },
  { symbol: "GARAN", name: "Garanti BBVA", sector: "Bankacılık", price: "128,30", change: 2.0 },
  { symbol: "FROTO", name: "Ford Otosan", sector: "Otomotiv", price: "1.024,00", change: -0.8 },
  { symbol: "PGSUS", name: "Pegasus", sector: "Ulaştırma", price: "236,90", change: 4.2 },
  { symbol: "TOASO", name: "Tofaş", sector: "Otomotiv", price: "248,60", change: 1.1 },
  { symbol: "YKBNK", name: "Yapı Kredi", sector: "Bankacılık", price: "32,48", change: -0.4 },
  { symbol: "PETKM", name: "Petkim", sector: "Kimya", price: "21,76", change: 0.3 },
  { symbol: "TCELL", name: "Turkcell", sector: "Telekom", price: "94,55", change: 1.6 },
  { symbol: "ARCLK", name: "Arçelik", sector: "Dayanıklı Tüketim", price: "136,80", change: -1.5 },
  { symbol: "VESTL", name: "Vestel", sector: "Teknoloji", price: "58,25", change: 2.8 },
  { symbol: "EKGYO", name: "Emlak Konut GYO", sector: "GYO", price: "12,94", change: -0.9 },
  { symbol: "HEKTS", name: "Hektaş", sector: "Tarım Kimya", price: "18,42", change: 0.5 },
  { symbol: "SAHOL", name: "Sabancı Holding", sector: "Holding", price: "91,15", change: -0.1 },
  { symbol: "ISCTR", name: "İş Bankası (C)", sector: "Bankacılık", price: "13,86", change: 1.2 },
  { symbol: "VAKBN", name: "VakıfBank", sector: "Bankacılık", price: "24,18", change: 0.8 },
  { symbol: "HALKB", name: "Halkbank", sector: "Bankacılık", price: "18,65", change: -0.3 },
  { symbol: "ENKAI", name: "Enka İnşaat", sector: "İnşaat", price: "64,30", change: 0.6 },
  { symbol: "KOZAL", name: "Koza Altın", sector: "Madencilik", price: "24,90", change: 2.1 },
  { symbol: "KOZAA", name: "Koza Madencilik", sector: "Madencilik", price: "17,55", change: 1.7 },
  { symbol: "GUBRF", name: "Gübre Fabrikaları", sector: "Kimya", price: "212,40", change: -1.1 },
  { symbol: "OYAKC", name: "Oyak Çimento", sector: "Çimento", price: "38,12", change: 0.4 },
  { symbol: "TAVHL", name: "TAV Havalimanları", sector: "Ulaştırma", price: "246,80", change: 1.9 },
  { symbol: "TTKOM", name: "Türk Telekom", sector: "Telekom", price: "52,70", change: 0.2 },
  { symbol: "MGROS", name: "Migros", sector: "Perakende", price: "486,25", change: -0.7 },
  { symbol: "SOKM", name: "Şok Marketler", sector: "Perakende", price: "34,58", change: 0.9 },
  { symbol: "ULKER", name: "Ülker", sector: "Gıda", price: "108,90", change: 1.3 },
  { symbol: "AEFES", name: "Anadolu Efes", sector: "İçecek", price: "172,60", change: -0.5 },
  { symbol: "CCOLA", name: "Coca-Cola İçecek", sector: "İçecek", price: "512,50", change: 0.7 },
  { symbol: "DOHOL", name: "Doğan Holding", sector: "Holding", price: "14,72", change: 1.5 },
  { symbol: "ASTOR", name: "Astor Enerji", sector: "Enerji Ekipman", price: "285,00", change: -4.7 },
  { symbol: "KONTR", name: "Kontrolmatik", sector: "Teknoloji", price: "142,30", change: 3.4 },
  { symbol: "ENJSA", name: "Enerjisa", sector: "Enerji", price: "64,85", change: 0.3 },
  { symbol: "AKSEN", name: "Aksa Enerji", sector: "Enerji", price: "38,94", change: -1.4 },
  { symbol: "ODAS", name: "Odaş Elektrik", sector: "Enerji", price: "9,86", change: 2.6 },
  { symbol: "ZOREN", name: "Zorlu Enerji", sector: "Enerji", price: "3,42", change: -0.6 },
  { symbol: "ALARK", name: "Alarko Holding", sector: "Holding", price: "96,40", change: 1.1 },
  { symbol: "OTKAR", name: "Otokar", sector: "Otomotiv", price: "456,75", change: -2.1 },
  { symbol: "TTRAK", name: "Türk Traktör", sector: "Otomotiv", price: "684,50", change: 0.8 },
  { symbol: "KRDMD", name: "Kardemir (D)", sector: "Metal", price: "26,14", change: 1.6 },
  { symbol: "ISDMR", name: "İskenderun Demir Çelik", sector: "Metal", price: "28,72", change: -0.4 },
  { symbol: "SMRTG", name: "Smart Güneş", sector: "Enerji Ekipman", price: "42,18", change: 2.9 },
  { symbol: "EUPWR", name: "Europower Enerji", sector: "Enerji Ekipman", price: "186,90", change: -1.8 },
  { symbol: "GESAN", name: "Girişim Elektrik", sector: "Enerji Ekipman", price: "118,40", change: 1.2 },
  { symbol: "CWENE", name: "CW Enerji", sector: "Enerji Ekipman", price: "94,65", change: -0.9 },
  { symbol: "BRSAN", name: "Borusan Boru", sector: "Metal", price: "428,00", change: 0.5 },
  { symbol: "CIMSA", name: "Çimsa", sector: "Çimento", price: "48,26", change: 1.0 },
  { symbol: "AKCNS", name: "Akçansa", sector: "Çimento", price: "186,30", change: -0.2 },
  { symbol: "DOAS", name: "Doğuş Otomotiv", sector: "Otomotiv", price: "238,60", change: 1.4 },
  { symbol: "AGHOL", name: "AG Anadolu Grubu", sector: "Holding", price: "342,75", change: 0.6 },
  { symbol: "KORDS", name: "Kordsa", sector: "Tekstil", price: "68,95", change: -1.3 },
  { symbol: "VESBE", name: "Vestel Beyaz Eşya", sector: "Dayanıklı Tüketim", price: "24,86", change: 0.7 },
  { symbol: "MAVI", name: "Mavi Giyim", sector: "Perakende", price: "94,20", change: 2.2 },
  { symbol: "TKFEN", name: "Tekfen Holding", sector: "Holding", price: "62,45", change: -0.8 },
];

// bist200.json: Yahoo screener'dan piyasa değerine göre ilk 200 BIST hissesi.
// Yenilemek için: python3 scripts/update-bist200.py
// curated ile çakışan semboller elenir.
const curatedSymbols = new Set(curated.map((s) => s.symbol));

export const stocks: Stock[] = [
  ...curated,
  ...(bist200 as Stock[]).filter((s) => !curatedSymbols.has(s.symbol)),
];

export const popularSymbols = ["THYAO", "ASELS", "BIMAS", "KCHOL", "GARAN", "PGSUS"];

export const navLinks = [
  { label: "Piyasalar", href: "#piyasalar" },
  { label: "Üyelik", href: "#ozellikler" },
  { label: "Akademi", href: "#akademi" },
  { label: "İletişim", href: "#iletisim" },
];

export const partners = ["BorsaPort", "VeriBank", "KapitalX", "TradeLine", "Finansium"];

export const features = [
  {
    icon: "Table2",
    title: "Finansal Tablolar",
    description:
      "Bilanço, gelir tablosu ve nakit akışını çeyreklik olarak karşılaştırın, tek ekranda derinlemesine inceleyin.",
  },
  {
    icon: "PieChart",
    title: "Oran Analizi",
    description:
      "F/K, PD/DD, FAVÖK marjı gibi 50'den fazla oranı otomatik hesaplanmış olarak görün, sektör ortalamasıyla kıyaslayın.",
  },
  {
    icon: "FileSpreadsheet",
    title: "Excel'e Aktarma",
    description:
      "Tüm finansal verileri tek tıkla Excel'e aktarın, kendi modellerinizi güncel verilerle besleyin.",
  },
  {
    icon: "Radar",
    title: "Radar",
    description:
      "Kendi kriterlerinizi belirleyin; binlerce hisse arasından koşullarınıza uyanları saniyeler içinde tarayın.",
  },
  {
    icon: "GraduationCap",
    title: "Karne",
    description:
      "Her şirketin finansal sağlığını tek bakışta özetleyen puan kartıyla güçlü ve zayıf yönleri anında görün.",
  },
  {
    icon: "MonitorPlay",
    title: "Online Seminerler",
    description:
      "Uzman analistlerin canlı yayınlarına katılın, temel analiz yetkinliğinizi her hafta bir adım ileri taşıyın.",
  },
];

export const testimonials = [
  {
    name: "Murat Kaya",
    title: "Bireysel Yatırımcı",
    quote:
      "Bilanço okumak benim için hep karmaşıktı. FinAnaliz'in karne ve oran analizi sayesinde artık şirketleri dakikalar içinde değerlendirebiliyorum.",
  },
  {
    name: "Elif Demir",
    title: "Portföy Yöneticisi",
    quote:
      "Radar özelliği iş akışımı tamamen değiştirdi. Eskiden saatler süren taramaları artık birkaç tıkla yapıyorum, veriler her zaman güncel.",
  },
];

export const articles = [
  {
    category: "Temel Analiz",
    title: "Bilanço Okuma Rehberi: Yeni Başlayanlar İçin 7 Adım",
    readTime: "8 dk okuma",
    gradient: "from-emerald-500/30 to-cyan-500/20",
  },
  {
    category: "Strateji",
    title: "Temettü Yatırımcılığında Dikkat Edilmesi Gereken Oranlar",
    readTime: "6 dk okuma",
    gradient: "from-blue-500/30 to-violet-500/20",
  },
  {
    category: "Piyasalar",
    title: "Çeyreklik Bilanço Sezonunda Radar Nasıl Kullanılır?",
    readTime: "5 dk okuma",
    gradient: "from-amber-500/30 to-rose-500/20",
  },
];

export const footerColumns = [
  {
    title: "Platform",
    links: ["Finansal Tablolar", "Oran Analizi", "Radar", "Karne"],
  },
  {
    title: "Şirket",
    links: ["Hakkımızda", "Kariyer", "Basın", "İletişim"],
  },
  {
    title: "Kaynaklar",
    links: ["Akademi", "Blog", "Yardım Merkezi", "SSS"],
  },
  {
    title: "Yasal",
    links: ["Gizlilik Politikası", "Kullanım Koşulları", "KVKK", "Çerez Politikası"],
  },
];
