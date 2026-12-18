// Central place for store-wide content that appears on several pages
// (trust strip, product page, FAQs, shipping & returns, contact).
//
// CONFIRM BEFORE LAUNCH: the shipping/returns values below are placeholder
// defaults. Change them to match your real policies and every page updates.

export const AED_PER_USD = 3.6725;

export const siteConfig = {
  name: "7BIRDS",

  // Shipping & returns (CONFIRM)
  freeShippingThresholdAED: 250,
  deliveryEstimate: "2–4 working days within the UAE",
  returnWindowDays: 14,
  returnCondition: "unworn and unwashed, with tags attached",

  // Contact details (fill in; pages only show what is set)
  contact: {
    email: "",
    whatsapp: "",
    hours: ""
  }
};

export const mainNav = [
  { label: "MEN", href: "/collections/men" },
  { label: "WOMEN", href: "/collections/women" },
  { label: "ESSENTIALS", href: "/collections/essentials" },
  { label: "ACTIVE", href: "/collections/active" }
];

export const helpNav = [
  { label: "Our philosophy", href: "/our-philosophy" },
  { label: "Shipping & returns", href: "/shipping-returns" },
  { label: "Size guide", href: "/size-guide" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" }
];
