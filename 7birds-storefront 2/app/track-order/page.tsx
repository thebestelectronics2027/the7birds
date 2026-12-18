import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Track your order" };

export default function TrackOrderPage() {
  return (
    <InfoPage eyebrow="HELP" title={<>Track your <em>order.</em></>} lead="Where is my order? Here is how to find out.">
      <p>When your order ships, you will receive an email with your tracking details. Use the link in that email to follow your delivery.</p>
      <p>Can’t find the email, or something doesn’t look right? <Link href="/contact">Contact us</Link> with your order number and we will help.</p>
      <p className="info-more">Delivery times are listed on our <Link href="/shipping-returns">shipping &amp; returns</Link> page.</p>
    </InfoPage>
  );
}
