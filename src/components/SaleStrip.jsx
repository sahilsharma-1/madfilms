import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fontVars } from "@/app/fonts";
import { SALE, SALE_END, SALE_UNTIL, saleOn } from "@/data/pricing";
import "./SaleStrip.css";

/* The sale strip under the top menu, on every page (added in the root layout). It follows SALE in data/pricing.js
   and goes away when the sale ends: most pages are stored ready-made, so the small script hides it on those.
   The people are stock photos that are free for business use (sources in public/images/sale/SOURCES.md). They must
   not be presented as clients, as MAD's team or as endorsing MAD, so they have no names and no alt text. */
const Person = ({ id, w }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/images/sale/${id}.webp`} alt="" width={w} height={223} className={`ss-p ss-${id}`} />
);

export default function SaleStrip() {
  if (!saleOn()) return null;
  return (
    <aside className={`ss ${fontVars}`} data-tone="dark" aria-label={`${SALE.name} sale`}>
      <script dangerouslySetInnerHTML={{ __html: `if(Date.now()>${SALE_END})document.documentElement.setAttribute("data-sale-over","")` }} />
      <Link href="/pricing#monthly" className="ss-bar">
        <Person id="sales" w={252} /><Person id="stock" w={254} />
        <span className="ss-t">
          <span className="ss-a"><b>MAD Films</b> {SALE.name} sale is on</span>{" "}
          <span className="ss-off">At least {Math.round(SALE.off * 100)}% off</span>{" "}
          <span className="ss-more">videos and reels, until {SALE_UNTIL}</span>
        </span>{" "}
        <span className="ss-go"><span><span className="ss-see">See </span>pricing</span> <ArrowRight size={15} aria-hidden /></span>
        <Person id="acc" w={270} /><Person id="hr" w={230} />
      </Link>
    </aside>
  );
}
