import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { FaqList } from "@/components/faq-list";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = { title: "FAQs" };

export default function FaqPage() {
  return (
    <InfoPage eyebrow="HELP" title={<>Good <em>questions.</em></>} lead="Quick answers about delivery, returns, sizing and more.">
      <FaqList items={faqs} />
      <p className="info-more">Still need help? <Link href="/contact">Contact us</Link>.</p>
    </InfoPage>
  );
}
