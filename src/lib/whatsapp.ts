import type { TFunction } from "i18next";
import { config } from "../config";
import { items, type Item } from "../data/items";
import type { Lang } from "../i18n";

export type CartLine = { item: Item; qty: number };

export function getCartLines(cart: Record<string, number>): CartLine[] {
  return Object.entries(cart)
    .map(([id, qty]) => {
      const item = items.find((i) => i.id === id);
      return item && qty > 0 ? { item, qty } : null;
    })
    .filter((x): x is CartLine => x !== null);
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((s, l) => s + l.item.pricePerUnit * l.qty, 0);
}

export type OrderDetails = {
  name: string;
  phone: string;
  email: string;
  pickupDate: string;
  notes: string;
};

export function buildOrderMessage(
  lines: CartLine[],
  details: OrderDetails,
  lang: Lang,
  t: TFunction
): string {
  const currency = t("currency");
  const lineText = lines
    .map((l) => {
      const name = l.item.name[lang];
      const unit = t(l.item.unitKey);
      const lineTotal = l.item.pricePerUnit * l.qty;
      return `• ${l.qty}× ${name} ${unit} — ${lineTotal} ${currency}`;
    })
    .join("\n");

  const total = cartTotal(lines);
  const labels = t("fieldsLabel", { returnObjects: true }) as Record<
    string,
    string
  >;
  const greeting = t("greetingWa");

  return [
    greeting,
    "",
    lineText,
    "",
    `${t("total")}: ${total} ${currency}`,
    "",
    `${labels.name}: ${details.name}`,
    `${labels.phone}: ${details.phone}`,
    details.email ? `${labels.email}: ${details.email}` : "",
    `${labels.date}: ${details.pickupDate}`,
    details.notes ? `${labels.notes}: ${details.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const phone = config.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
