import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Shipping & returns" };

export default function ShippingReturnsPage() {
  return (
    <InfoPage eyebrow="HELP" title={<>Shipping &amp;<br /><em>returns.</em></>} lead="Clear terms, so you know what to expect before you order.">
      <h2>Delivery</h2>
      <p>Orders within the UAE are delivered in {siteConfig.deliveryEstimate}. Delivery is free on UAE orders over AED {siteConfig.freeShippingThresholdAED}. On smaller orders the delivery fee is shown at checkout before you pay.</p>
      <p>Delivery options, fees and estimated times for other destinations are calculated at checkout based on your address.</p>

      <h2>Returns</h2>
      <p>You can return items within {siteConfig.returnWindowDays} days of delivery if they are {siteConfig.returnCondition}. Items that do not meet these conditions may not be accepted.</p>

      <h2>How to start a return</h2>
      <p>Get in touch through our <Link href="/contact">contact page</Link> with your order number and the items you would like to return, and we will explain the next steps.</p>

      <h2>Refunds</h2>
      <p>Once a returned item has been received and checked, your refund is issued to the original payment method. Delivery fees paid at checkout are shown on your order confirmation.</p>

      <h2>Questions</h2>
      <p>Not sure about something? Check our <Link href="/faq">FAQs</Link> or <Link href="/contact">contact us</Link>.</p>
    </InfoPage>
  );
}
