import { AtSign, Globe, Mail, TrendingUp } from "lucide-react";
import { footerColumns } from "@/lib/data";

const socials = [
  { icon: AtSign, label: "Sosyal medya" },
  { icon: Globe, label: "Web" },
  { icon: Mail, label: "E-posta" },
];

export default function Footer() {
  return (
    <footer id="iletisim" className="border-t border-border-subtle bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <TrendingUp size={18} />
              </span>
              FinAnaliz
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
              Borsa İstanbul yatırımcıları için yenilikçi temel analiz
              platformu.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-white/50 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold text-white">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/45 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
          <p className="text-sm text-white/35">
            © {new Date().getFullYear()} FinAnaliz. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-white/25">
            Bu sitedeki veriler örnek amaçlıdır, yatırım tavsiyesi değildir.
          </p>
        </div>
      </div>
    </footer>
  );
}
