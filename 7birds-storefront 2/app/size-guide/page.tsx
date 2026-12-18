import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Size guide" };

// Generic body-measurement chart (cm). CONFIRM: replace with the size chart
// from your supplier so it matches your actual garments.
const chart = [
  { size: "XS", chest: "86–91", waist: "71–76", hip: "91–96" },
  { size: "S", chest: "91–97", waist: "76–81", hip: "96–102" },
  { size: "M", chest: "97–102", waist: "81–86", hip: "102–107" },
  { size: "L", chest: "102–107", waist: "86–92", hip: "107–112" },
  { size: "XL", chest: "107–112", waist: "92–97", hip: "112–117" }
];

export default function SizeGuidePage() {
  return (
    <InfoPage eyebrow="HELP" title={<>Size <em>guide.</em></>} lead="Find the size that feels right. Measure yourself, compare with the chart, and choose the fit you like.">
      <h2>Body measurements (cm)</h2>
      <div className="table-scroll">
        <table className="size-table">
          <thead><tr><th>SIZE</th><th>CHEST</th><th>WAIST</th><th>HIP</th></tr></thead>
          <tbody>{chart.map((row) => <tr key={row.size}><th>{row.size}</th><td>{row.chest}</td><td>{row.waist}</td><td>{row.hip}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="table-note">These are body measurements, not garment measurements. Fit varies by style, so check each product page for fit notes.</p>

      <h2>How to measure</h2>
      <ol className="steps">
        <li><strong>Chest.</strong> Measure around the fullest part of your chest, keeping the tape level under your arms.</li>
        <li><strong>Waist.</strong> Measure around your natural waistline, the narrowest part of your torso.</li>
        <li><strong>Hip.</strong> Measure around the fullest part of your hips, keeping the tape level.</li>
      </ol>
      <p>Keep the tape snug but not tight. If you are between sizes, choose the one that matches how you like your clothes to fit.</p>
    </InfoPage>
  );
}
