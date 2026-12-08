import Link from "next/link";
import { plans } from "@/lib/site-config";

/** Plan structure only. Prices and limits are not invented here; they appear when the founder sets them. */
export function PlanList() {
  return (
    <ul className="border-t border-line">
      {plans.map((plan) => (
        <li
          key={plan.id}
          className="grid items-center gap-3 border-b border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)_auto] md:gap-8"
        >
          <h3 className="display text-4xl">{plan.name}</h3>
          <p className="text-[17px] text-muted">{plan.audience}</p>
          <p className="text-[17px] text-white/85">{plan.price}</p>
          <Link
            href="/contact"
            className="text-[15px] font-medium underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
          >
            Ask about {plan.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
