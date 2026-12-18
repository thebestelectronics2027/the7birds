import { PackageCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function TrustStrip() {
  const items = [
    { icon: Truck, title: `FREE DELIVERY OVER AED ${siteConfig.freeShippingThresholdAED}`, text: "On UAE orders" },
    { icon: PackageCheck, title: "FAST DELIVERY", text: siteConfig.deliveryEstimate },
    { icon: RotateCcw, title: `${siteConfig.returnWindowDays}-DAY RETURNS`, text: "Simple and straightforward" },
    { icon: ShieldCheck, title: "SECURE CHECKOUT", text: "Protected payments" }
  ];
  return (
    <section className="trust-strip" aria-label="Our promises">
      {items.map(({ icon: Icon, title, text }) => (
        <div className="trust-item" key={title}>
          <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
          <div><strong>{title}</strong><span>{text}</span></div>
        </div>
      ))}
    </section>
  );
}
