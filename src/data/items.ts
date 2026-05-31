import type { Lang } from "../i18n";

export type LocalizedString = Record<Lang, string>;
export type Category = "sweets" | "food";

export type Item = {
  id: string;
  category: Category;
  name: LocalizedString;
  description: LocalizedString;
  pricePerUnit: number;
  unitKey: "unitPiece" | "unitTray" | "unitPortion";
  minQty?: number;
};

export const items: Item[] = [
  // ─── Sweets ───────────────────────────────────────────
  {
    id: "magrood",
    category: "sweets",
    name: {
      sv: "Magrood",
      en: "Magrood",
      ar: "مقروض",
    },
    description: {
      sv: "Mannagrynsbakelser fyllda med kryddade dadlar.",
      en: "Semolina pastries filled with spiced dates.",
      ar: "حلوى السميد المحشوة بالتمر المتبّل.",
    },
    pricePerUnit: 25,
    unitKey: "unitPiece",
    minQty: 6,
  },
  {
    id: "basbousa",
    category: "sweets",
    name: {
      sv: "Basbousa",
      en: "Basbousa",
      ar: "بسبوسة",
    },
    description: {
      sv: "Mannagrynskaka i citron- och rosenvattensirap.",
      en: "Semolina cake in lemon and rose-water syrup.",
      ar: "كيكة السميد بشراب الليمون وماء الورد.",
    },
    pricePerUnit: 220,
    unitKey: "unitTray",
  },
  {
    id: "ghraybeh",
    category: "sweets",
    name: {
      sv: "Ghraybeh",
      en: "Ghraybeh",
      ar: "غريبة",
    },
    description: {
      sv: "Smältande mördegskakor med pistage.",
      en: "Melt-in-mouth butter shortbread with pistachio.",
      ar: "كعك الزبدة الذي يذوب في الفم بالفستق.",
    },
    pricePerUnit: 18,
    unitKey: "unitPiece",
    minQty: 8,
  },
  {
    id: "maakroun",
    category: "sweets",
    name: {
      sv: "Maakroun",
      en: "Maakroun",
      ar: "مقرون",
    },
    description: {
      sv: "Friterade ringar doppade i honungssirap.",
      en: "Fried rings soaked in honey syrup.",
      ar: "حلقات مقلية مغموسة بشراب العسل.",
    },
    pricePerUnit: 22,
    unitKey: "unitPiece",
    minQty: 6,
  },

  // ─── Food ─────────────────────────────────────────────
  {
    id: "couscous",
    category: "food",
    name: {
      sv: "Libysk couscous",
      en: "Libyan Couscous",
      ar: "كسكسي ليبي",
    },
    description: {
      sv: "Ångad couscous med lammgryta och grönsaker.",
      en: "Steamed couscous with lamb stew and vegetables.",
      ar: "كسكسي مطهو على البخار مع لحم الضأن والخضار.",
    },
    pricePerUnit: 180,
    unitKey: "unitTray",
  },
  {
    id: "shorba",
    category: "food",
    name: {
      sv: "Shorba",
      en: "Shorba",
      ar: "شوربة ليبية",
    },
    description: {
      sv: "Libysk lamm- och mintsoppa med pasta och kryddor.",
      en: "Libyan lamb-and-mint soup with pasta and spices.",
      ar: "شوربة ليبية بلحم الضأن والنعناع والمعكرونة.",
    },
    pricePerUnit: 80,
    unitKey: "unitPortion",
  },
  {
    id: "bazin",
    category: "food",
    name: {
      sv: "Bazin",
      en: "Bazin",
      ar: "بازين",
    },
    description: {
      sv: "Kornbrödsdeg serverad med kryddig tomatgryta och lamm.",
      en: "Barley-flour dough served with spiced tomato lamb stew.",
      ar: "عجينة الشعير المقدّمة مع طاجن الطماطم باللحم.",
    },
    pricePerUnit: 200,
    unitKey: "unitTray",
  },
  {
    id: "mahshi",
    category: "food",
    name: {
      sv: "Mahshi",
      en: "Mahshi",
      ar: "محشي",
    },
    description: {
      sv: "Fyllda zucchini och paprika med ris och kryddor.",
      en: "Stuffed zucchini and peppers with rice and spices.",
      ar: "كوسا وفلفل محشي بالأرز والبهارات.",
    },
    pricePerUnit: 25,
    unitKey: "unitPiece",
    minQty: 6,
  },
];
