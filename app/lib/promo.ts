"use client";

import { useEffect, useState } from "react";
import { PROMO } from "./promoConfig";

// Christmas promo — visual/sales layer only. Nothing here touches SEO
// (metadata, schema, sitemap) and everything renders after mount, so the
// server HTML that crawlers read is unchanged. To end the promo early set
// enabled=false; otherwise it switches itself off after `endsAt`.
export { PROMO };

export function usePromo() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    setActive(PROMO.enabled && Date.now() < new Date(PROMO.endsAt).getTime());
  }, []);
  return active;
}
