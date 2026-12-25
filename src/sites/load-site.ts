import type { ComponentType } from "react";

const siteLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  "js-auto-repair-2-gardena": () => import("./js-auto-repair-2-gardena"),
  "eds-barber-shop-gardena": () => import("./eds-barber-shop-gardena"),
  "quality-blends-barbershop-hawthorne": () =>
    import("./quality-blends-barbershop-hawthorne"),
  "rays-automotive-harbor-city": () => import("./rays-automotive-harbor-city"),
  "lannies-alterations-lomita": () => import("./lannies-alterations-lomita"),
  "lomita-lock-and-key-lomita": () => import("./lomita-lock-and-key-lomita"),
  "pepe-the-tailor-torrance": () => import("./pepe-the-tailor-torrance"),
  "tacos-el-parque-gardena": () => import("./tacos-el-parque-gardena"),
  "mr-gs-coffee-shop-lomita": () => import("./mr-gs-coffee-shop-lomita"),
  "sweeties-bakery-gardena": () => import("./sweeties-bakery-gardena"),
  "headquarters-barbershop-lomita": () =>
    import("./headquarters-barbershop-lomita"),
  "el-chapin-barbershop-hawthorne": () =>
    import("./el-chapin-barbershop-hawthorne"),
  "village-shoe-repair-rolling-hills-estates": () =>
    import("./village-shoe-repair-rolling-hills-estates"),
  "desi-hair-dresser-hawthorne": () => import("./desi-hair-dresser-hawthorne"),
  "adorable-pet-grooming-salon-torrance": () =>
    import("./adorable-pet-grooming-salon-torrance"),
  "hair-on-style-beauty-salon-lomita": () =>
    import("./hair-on-style-beauty-salon-lomita"),
  "venus-salon-lomita": () => import("./venus-salon-lomita"),
  "jungs-alterations-torrance": () => import("./jungs-alterations-torrance"),
  "lr-barber-shop-hawthorne": () => import("./lr-barber-shop-hawthorne"),
  "blue-windmill-bakery-gardena": () => import("./blue-windmill-bakery-gardena"),
};

export function getRegisteredSiteSlugs(): string[] {
  return Object.keys(siteLoaders);
}

export async function loadSite(slug: string): Promise<ComponentType | null> {
  const loader = siteLoaders[slug];
  if (!loader) {
    return null;
  }
  const mod = await loader();
  return mod.default;
}
