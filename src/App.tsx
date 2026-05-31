import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { items, type Category } from "./data/items";
import { config } from "./config";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  cartTotal,
  getCartLines,
} from "./lib/whatsapp";
import { SUPPORTED_LANGS, type Lang } from "./i18n";

const CATEGORIES: Category[] = ["sweets", "food"];

const LANG_LABEL: Record<Lang, string> = {
  sv: "SV",
  en: "EN",
  ar: "AR",
};

const INTL_LOCALE: Record<Lang, string> = {
  sv: "sv-SE",
  en: "en-GB",
  ar: "ar-EG",
};

export default function App() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage?.slice(0, 2) || "sv") as Lang;
  const [cart, setCart] = useState<Record<string, number>>({});
  const [category, setCategory] = useState<Category>("sweets");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const inc = (id: string) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const dec = (id: string) =>
    setCart((c) => {
      const next = (c[id] || 0) - 1;
      if (next <= 0) {
        const { [id]: _drop, ...rest } = c;
        return rest;
      }
      return { ...c, [id]: next };
    });

  const visibleItems = items.filter((i) => i.category === category);
  const lines = getCartLines(cart);
  const total = cartTotal(lines);
  const currency = t("currency");
  const canSubmit =
    lines.length > 0 && name.trim() && phone.trim() && pickupDate;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const msg = buildOrderMessage(
      lines,
      {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        pickupDate,
        notes: notes.trim(),
      },
      lang,
      t
    );
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto min-h-screen max-w-md px-6 py-12 md:py-16">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold leading-none text-red">
            {t("brand")}
          </h1>
          <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-ink">
            {config.pickupCity}
          </p>
        </div>
        <nav
          aria-label="Language"
          className="inline-flex rounded-full border border-hairline bg-soft p-1"
        >
          {SUPPORTED_LANGS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => i18n.changeLanguage(l)}
              aria-pressed={lang === l}
              className={`rounded-full px-3.5 py-1.5 text-sm font-extrabold uppercase tracking-wider transition-colors ${
                lang === l
                  ? "bg-ink text-cream"
                  : "text-ink/50 hover:text-ink"
              }`}
            >
              {LANG_LABEL[l]}
            </button>
          ))}
        </nav>
      </header>

      <p className="mt-10 text-base font-extrabold leading-snug">{t("tagline")}</p>

      <Ornament />

      <div className="flex border-b border-hairline">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`-mb-px flex-1 border-b-2 pb-3 text-sm font-extrabold uppercase tracking-wider transition-colors ${
              category === c
                ? "border-red text-ink"
                : "border-transparent text-ink/40 hover:text-ink"
            }`}
          >
            {t(c === "sweets" ? "tabSweets" : "tabFood")}
          </button>
        ))}
      </div>

      <ul className="mt-6 space-y-6">
        {visibleItems.map((item) => {
          const qty = cart[item.id] || 0;
          return (
            <li key={item.id} className="grid grid-cols-[96px_1fr] gap-4">
              <div className="aspect-square overflow-hidden bg-soft">
                <img
                  src={`/images/items/${item.id}.jpg`}
                  alt={item.name[lang]}
                  loading="lazy"
                  className="block h-full w-full object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-col">
                <div className="flex items-baseline gap-2">
                  <h2 className="truncate text-base font-extrabold">
                    {item.name[lang]}
                  </h2>
                  <span className="mx-1 flex-1 border-b border-dotted border-hairline" />
                  <span className="whitespace-nowrap text-sm font-extrabold tabular-nums">
                    {item.pricePerUnit} {currency}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold leading-relaxed text-ink/75">
                  {item.description[lang]}
                </p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
                    {t(item.unitKey).replace(/^\/\s*/, "")}
                  </span>
                  <Stepper
                    qty={qty}
                    onInc={() => inc(item.id)}
                    onDec={() => dec(item.id)}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Ornament />

      <form onSubmit={onSubmit} className="space-y-2">
        <div className="grid grid-cols-2 gap-x-4">
          <input
            required
            className="field"
            placeholder={t("name")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            required
            type="tel"
            className="field"
            placeholder={t("phone")}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <input
          type="email"
          className="field"
          placeholder={t("email")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="pt-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
              {t("pickupDate")}
            </span>
            {pickupDate && (
              <span className="text-xs font-extrabold text-ink">
                {formatLongDate(pickupDate, lang)}
              </span>
            )}
          </div>
          <DateStrip value={pickupDate} onChange={setPickupDate} lang={lang} />
        </div>

        <textarea
          className="field min-h-14 resize-y"
          placeholder={t("notes")}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        {lines.length > 0 && (
          <div className="mt-6 space-y-2 border-t border-hairline pt-4">
            {lines.map(({ item, qty }) => (
              <div
                key={item.id}
                className="flex items-baseline justify-between text-sm font-bold"
              >
                <span>
                  <span className="font-extrabold text-red">{qty}×</span>{" "}
                  <span>{item.name[lang]}</span>
                </span>
                <span className="font-extrabold tabular-nums text-ink/70">
                  {qty * item.pricePerUnit} {currency}
                </span>
              </div>
            ))}
            <div className="flex items-baseline justify-between pt-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
                {t("total")}
              </span>
              <span className="text-2xl font-extrabold tabular-nums">
                {total} {currency}
              </span>
            </div>
          </div>
        )}

        <div className="pt-5">
          <button type="submit" disabled={!canSubmit} className="btn-primary">
            {t("submitWa")}
          </button>
        </div>
      </form>

      <footer className="mt-16 flex justify-center gap-4">
        <IconLink href={config.instagramUrl} label="Instagram">
          <InstagramIcon />
        </IconLink>
        <IconLink href={config.youtubeUrl} label="YouTube">
          <YouTubeIcon />
        </IconLink>
      </footer>
    </div>
  );
}

function DateStrip({
  value,
  onChange,
  lang,
}: {
  value: string;
  onChange: (v: string) => void;
  lang: Lang;
}) {
  const locale = INTL_LOCALE[lang];
  const days = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Array.from({ length: config.maxLeadDays }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + config.minLeadDays + i);
      return d;
    });
  }, []);

  const dayFmt = useMemo(
    () => new Intl.DateTimeFormat(locale, { weekday: "short" }),
    [locale]
  );
  const monthFmt = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "short" }),
    [locale]
  );

  return (
    <div className="no-scrollbar -mx-6 mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-1">
      {days.map((d) => {
        const id = isoDate(d);
        const wd = d.getDay();
        const unavail = config.unavailableWeekdays.includes(wd);
        const selected = value === id;
        const base =
          "flex w-16 shrink-0 snap-start flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-colors";
        const state = selected
          ? "border-ink bg-ink text-cream"
          : unavail
            ? "cursor-not-allowed border-hairline bg-soft text-ink/30 line-through"
            : "border-hairline bg-cream text-ink hover:border-ink";
        return (
          <button
            key={id}
            type="button"
            disabled={unavail}
            onClick={() => onChange(id)}
            aria-pressed={selected}
            className={`${base} ${state}`}
          >
            <span className="text-xs font-extrabold uppercase tracking-wider">
              {dayFmt.format(d)}
            </span>
            <span className="my-0.5 text-xl font-extrabold tabular-nums leading-none">
              {d.getDate()}
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider">
              {monthFmt.format(d)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function formatLongDate(iso: string, lang: Lang): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(d);
}

function isoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function Stepper({
  qty,
  onInc,
  onDec,
}: {
  qty: number;
  onInc: () => void;
  onDec: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-3 leading-none">
      {qty > 0 && (
        <>
          <button
            type="button"
            onClick={onDec}
            aria-label="−"
            className="h-8 w-8 rounded-full bg-soft text-base font-extrabold text-ink hover:bg-hairline"
          >
            −
          </button>
          <span className="min-w-4 text-center text-sm font-extrabold tabular-nums">
            {qty}
          </span>
        </>
      )}
      <button
        type="button"
        onClick={onInc}
        aria-label="+"
        className="h-8 w-8 rounded-full bg-red text-base font-extrabold text-cream hover:bg-ink"
      >
        +
      </button>
    </span>
  );
}

function Ornament() {
  return (
    <div className="my-10 mx-auto flex h-[3px] w-40">
      <span className="flex-1 bg-red" />
      <span className="flex-1 bg-ink" />
      <span className="flex-1 bg-green" />
    </div>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-red hover:bg-red hover:text-cream"
    >
      {children}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.81.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.81-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.81-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.81.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.13 0-3.5.01-4.74.07-1.05.05-1.62.22-2 .37-.5.2-.86.43-1.24.81-.38.38-.61.74-.81 1.24-.15.38-.32.95-.37 2C2.78 9.7 2.77 10.07 2.77 13.2s.01 3.5.07 4.74c.05 1.05.22 1.62.37 2 .2.5.43.86.81 1.24.38.38.74.61 1.24.81.38.15.95.32 2 .37 1.24.06 1.61.07 4.74.07s3.5-.01 4.74-.07c1.05-.05 1.62-.22 2-.37.5-.2.86-.43 1.24-.81.38-.38.61-.74.81-1.24.15-.38.32-.95.37-2 .06-1.24.07-1.61.07-4.74V12c0-3.13-.01-3.5-.07-4.74-.05-1.05-.22-1.62-.37-2a3.3 3.3 0 0 0-.81-1.24 3.3 3.3 0 0 0-1.24-.81c-.38-.15-.95-.32-2-.37C15.5 3.97 15.13 3.96 12 3.96Zm0 3.06A4.98 4.98 0 1 1 12 17a4.98 4.98 0 0 1 0-9.98Zm0 8.22a3.24 3.24 0 1 0 0-6.48 3.24 3.24 0 0 0 0 6.48Zm6.34-8.42a1.16 1.16 0 1 1-2.33 0 1.16 1.16 0 0 1 2.33 0Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.56 3.5 12 3.5 12 3.5s-7.56 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.84.6 9.4.6 9.4.6s7.56 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.27 3.6L9.6 15.6Z" />
    </svg>
  );
}
