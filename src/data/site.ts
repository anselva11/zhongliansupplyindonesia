export const SITE_CONFIG = {
  companyName: "ZHONGLIAN SUPPLY CHAIN",
  legalName: "Zhonglian Supply Chain Co., Ltd.",
  tagline: "Reliable Warehousing. Stronger Partnerships. Better Supply Chains.",
  description:
    "An international warehousing and supply chain service provider supporting businesses with reliable dry warehousing, cold storage facilities, and long-term B2B storage cooperation.",
  contact: {
    email: "zhonglian@gmail.com",
    phone: "+62 881 0241 84996",
    whatsappNumber: "62881024184996",
    addressLine1: "MM2100, Cikarang, West Java",
    addressLine2: "",
    operatingHours: "08:00 - 17:00",
  },
  socialLinks: [
    {
      label: "WhatsApp",
      href: "https://wa.me/62881024184996?text=Hello%20Zhonglian%20Supply%20Chain%2C%20I%20would%20like%20to%20discuss%20warehousing%20services.",
    },
    { label: "LinkedIn", href: "#linkedin-placeholder" },
    { label: "WeChat / Trade Portal", href: "#trade-portal-placeholder" },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Facilities", href: "/facilities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Partnerships", href: "/partnerships" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Hello Zhonglian Supply Chain, I would like to inquire about your warehousing services and facility availability.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}
