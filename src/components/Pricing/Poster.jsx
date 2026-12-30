import { SALE, SALE_UNTIL_FULL, rupees } from "@/data/pricing";
import { Ask } from "./Bits";

/* The sale poster at the top of /pricing. It is real text: the big line sits across the join between black and
   violet, with 40% of its height in the violet. */
const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5);
const Burst = ({ className }) => (
  <svg className={`pp-burst ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
    {RAYS.map((a, i) => <line key={a} x1="0" y1={i % 2 ? -34 : -26} x2="0" y2={i % 2 ? -70 : -96} transform={`rotate(${a})`} />)}
  </svg>
);

export default function Poster({ picks }) {
  return (
    <section className="pp" data-tone="dark" aria-labelledby="pr-h1">
      <Burst className="pp-b1" /><Burst className="pp-b2" />
      <div className="st-wrap">
        <p className="st-eyebrow">MAD Films pricing</p>
        <h1 id="pr-h1"><span className="pp-name">{SALE.name} sale, <em>at least</em> </span><span className="pp-big">{Math.round(SALE.off * 100)}% off</span></h1>
        <div className="pp-low">
          <div>
            <p className="pp-lead">Every video and monthly plan is at least {Math.round(SALE.off * 100)}% below its regular price until the end of <b>{SALE_UNTIL_FULL}</b>. On monthly plans, that price covers your first {SALE.months} months.</p>
            <Ask text={`Hi MAD Company, I would like to know more about the ${SALE.name} sale.`} />
          </div>
          <ul>{picks.map((p) => <li key={p.name}><a href={p.monthly ? "#monthly" : "#videos"}><span>{p.name}</span><b>{p.from ? "from " : ""}{rupees(p.now)}</b></a></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
