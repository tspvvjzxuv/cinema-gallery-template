import { copy } from "@/config/copy";
import type { PhotoPublic } from "@/config/photos";
import { site, type PrintSize } from "@/config/site";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function printSizeById(id: string): PrintSize {
  return site.printSizes.find((size) => size.id === id) ?? site.printSizes[0]!;
}

function inquiryText(photo: PhotoPublic, size: PrintSize): string {
  return [
    `Hello,`,
    ``,
    `I would like to inquire about a fine art print:`,
    ``,
    `Photograph: ${photo.title}`,
    `Size: ${size.label}`,
    `Listed price: ${formatPrice(size.price)}`,
    ``,
    `Thank you.`,
  ].join("\n");
}

export type PrintAction = {
  href: string;
  label: string;
  external: boolean;
};

export function printAction(photo: PhotoPublic, size: PrintSize): PrintAction {
  const buyUrl = photo.buyUrl || site.defaultBuyUrl;
  if (buyUrl) {
    return { href: buyUrl, label: copy.buyPrint, external: true };
  }

  if (site.printChannel === "whatsapp" && site.whatsapp) {
    const digits = site.whatsapp.replace(/\D/g, "");
    const text = encodeURIComponent(inquiryText(photo, size));
    return {
      href: `https://wa.me/${digits}?text=${text}`,
      label: copy.inquirePrint,
      external: true,
    };
  }

  if (site.printChannel === "link" && site.contactLink) {
    return { href: site.contactLink, label: copy.inquirePrint, external: true };
  }

  const subject = encodeURIComponent(`Print inquiry: ${photo.title} (${size.label})`);
  const body = encodeURIComponent(inquiryText(photo, size));
  return {
    href: `mailto:${site.contactEmail}?subject=${subject}&body=${body}`,
    label: copy.inquirePrint,
    external: false,
  };
}
