export const site = {
  name: "VR Store",
  legalName: "VR Store",
  tagline: "Everything for Your Virtual Reality Experience.",
  description:
    "Premium VR accessories and gaming essentials for Meta Quest and compatible virtual reality systems. An independent retailer serving Pakistan with worldwide expansion ahead.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "support@vrstore.pk",
  phone: "+92 300 0000000",
  address: "Lahore, Pakistan",
  currency: "PKR",
  locale: "en-PK",
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    x: "https://x.com/",
    youtube: "https://youtube.com/",
  },
};

export function formatPrice(amount: number, currency = "PKR") {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
