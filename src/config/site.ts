export type PrintChannel = "email" | "whatsapp" | "link";

export type PrintSize = {
  id: string;
  label: string;
  price: number;
};

function trim(value: string | undefined) {
  return value && value.trim() ? value.trim() : "";
}

export const site = {
  name: trim(process.env.NEXT_PUBLIC_SITE_NAME) || "Cinema Gallery",
  shortName: trim(process.env.NEXT_PUBLIC_SITE_SHORT_NAME) || "Gallery",
  tagline: "Fine art photographs. Free wallpapers. Prints on request.",
  watermark:
    trim(process.env.NEXT_PUBLIC_WATERMARK) ||
    trim(process.env.NEXT_PUBLIC_SITE_NAME) ||
    "Cinema Gallery",
  bio: "A darkroom for stills. Photographs are shown as cinema-grade, watermarked previews. PC and mobile wallpapers are free. Prints are available on request.",
  currency: "USD",
  locale: "en",
  contactEmail: trim(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "hello@example.com",
  instagram: trim(process.env.NEXT_PUBLIC_INSTAGRAM),
  whatsapp: trim(process.env.NEXT_PUBLIC_WHATSAPP),
  contactLink: trim(process.env.NEXT_PUBLIC_CONTACT_LINK),
  printChannel: (trim(process.env.NEXT_PUBLIC_PRINT_CHANNEL) || "email") as PrintChannel,
  defaultBuyUrl: trim(process.env.NEXT_PUBLIC_BUY_URL),
  printSizes: [
    { id: "print_a3", label: "A3", price: 45 },
    { id: "print_a2", label: "A2", price: 75 },
    { id: "print_50x70", label: "50×70", price: 95 },
  ] satisfies PrintSize[],
};

export const defaultPrintSize = site.printSizes[0]!.id;
