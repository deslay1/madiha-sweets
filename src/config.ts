const env = import.meta.env;

export const config = {
  brand: "Madiha's Kitchen",

  // Numbers below are exposed in the built JS bundle — they are NOT secrets.
  // Use a separate prepaid SIM / WhatsApp account if exposure becomes a problem.
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER as string) || "46700000000",

  googleFormUrl: "",
  pickupCity: "Malmö",
  pickupCountry: "Sverige",
  instagramUrl:
    (env.VITE_INSTAGRAM_URL as string) ||
    "https://www.instagram.com/madihaeldawebi/",
  youtubeUrl:
    (env.VITE_YOUTUBE_URL as string) ||
    "https://www.youtube.com/@madihaskitchen9458",
  currency: "SEK",

  // Pickup-date strip
  minLeadDays: 2,
  maxLeadDays: 14,
  unavailableWeekdays: [] as number[],
} as const;
