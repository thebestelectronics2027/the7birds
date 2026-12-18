import { siteConfig } from "./site-config";

export const faqs = [
  {
    q: "How long does delivery take?",
    a: `Orders within the UAE are delivered in ${siteConfig.deliveryEstimate}. Delivery options and times for other destinations are shown at checkout.`
  },
  {
    q: "Is delivery free?",
    a: `Delivery is free on UAE orders over AED ${siteConfig.freeShippingThresholdAED}. Otherwise the delivery fee is shown at checkout before you pay.`
  },
  {
    q: "Can I return an item?",
    a: `Yes. You can return items within ${siteConfig.returnWindowDays} days of delivery if they are ${siteConfig.returnCondition}. Full details are on our shipping & returns page.`
  },
  {
    q: "How do I find my size?",
    a: "Our size guide shows how to measure yourself and lists measurements for every size. If you are between sizes, choose the one that matches how you like your clothes to fit."
  },
  {
    q: "Which currencies can I shop in?",
    a: "Prices are shown in AED and USD. You can switch currency from the top of any page. The final price is confirmed at checkout."
  },
  {
    q: "How should I look after my clothes?",
    a: "Follow the care label inside each garment."
  },
  {
    q: "How can I contact you?",
    a: "Visit our contact page and we will get back to you as soon as we can."
  }
];
