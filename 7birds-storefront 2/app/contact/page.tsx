import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { email, whatsapp, hours } = siteConfig.contact;
  const hasContact = Boolean(email || whatsapp);
  return (
    <InfoPage eyebrow="HELP" title={<>Get in <em>touch.</em></>} lead="Questions about an order, a fit or anything else? We are happy to help.">
      {hasContact ? (
        <div className="contact-cards">
          {email && <div><span className="eyebrow">EMAIL</span><a href={`mailto:${email}`}>{email}</a></div>}
          {whatsapp && <div><span className="eyebrow">WHATSAPP</span><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>{whatsapp}</a></div>}
          {hours && <div><span className="eyebrow">HOURS</span><p>{hours}</p></div>}
        </div>
      ) : (
        <p>Our contact details are being set up. In the meantime, you may find an answer in our <Link href="/faq">FAQs</Link>.</p>
      )}
      <p className="info-more">Looking for delivery or returns information? See <Link href="/shipping-returns">shipping &amp; returns</Link>.</p>
    </InfoPage>
  );
}
