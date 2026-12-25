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
  "south-lake-tailor-pasadena": () => import("./south-lake-tailor-pasadena"),
  "paris-tailors-pasadena": () => import("./paris-tailors-pasadena"),
  "borinquen-alterations-tailoring-highland-park": () =>
    import("./borinquen-alterations-tailoring-highland-park"),
  "burbank-auto-doctor-burbank": () => import("./burbank-auto-doctor-burbank"),
  "los-almendros-bakery-glendale": () =>
    import("./los-almendros-bakery-glendale"),
  "a-and-r-auto-repair-burbank": () => import("./a-and-r-auto-repair-burbank"),
  "mission-cleaner-alhambra": () => import("./mission-cleaner-alhambra"),
  "towers-cleaners-san-gabriel": () => import("./towers-cleaners-san-gabriel"),
  "liberty-dry-cleaner-monterey-park": () =>
    import("./liberty-dry-cleaner-monterey-park"),
  "ramirez-bakery-harbor-city": () => import("./ramirez-bakery-harbor-city"),
  "we-groom-pets-downey": () => import("./we-groom-pets-downey"),
  "colors-bicycle-shop-long-beach": () =>
    import("./colors-bicycle-shop-long-beach"),
  "majestic-wj-watch-repair-larchmont": () =>
    import("./majestic-wj-watch-repair-larchmont"),
  "elsies-watch-jewelry-repair-hollywood": () =>
    import("./elsies-watch-jewelry-repair-hollywood"),
  "broadway-lock-and-key-whittier": () =>
    import("./broadway-lock-and-key-whittier"),
  "new-york-tailor-shop-glendale": () =>
    import("./new-york-tailor-shop-glendale"),
  "charlies-grooming-downey": () => import("./charlies-grooming-downey"),
  "xpress-cellular-repair-lakewood": () =>
    import("./xpress-cellular-repair-lakewood"),
  "tailoring-by-mike-glendale": () => import("./tailoring-by-mike-glendale"),
  "yoons-watch-co-koreatown": () => import("./yoons-watch-co-koreatown"),
  "sepulveda-cleaners-culver-city": () =>
    import("./sepulveda-cleaners-culver-city"),
  "grooming-cottage-long-beach": () => import("./grooming-cottage-long-beach"),
  "wrigleys-pet-spaw-long-beach": () => import("./wrigleys-pet-spaw-long-beach"),
  "panamericana-bakery-hawthorne": () =>
    import("./panamericana-bakery-hawthorne"),
  "prado-hair-studio-echo-park": () => import("./prado-hair-studio-echo-park"),
  "jet-cleaners-redondo-beach": () => import("./jet-cleaners-redondo-beach"),
  "elenas-bakery-wilmington": () => import("./elenas-bakery-wilmington"),
  "tacos-el-mexicano-1-boyle-heights": () =>
    import("./tacos-el-mexicano-1-boyle-heights"),
  "mystic-time-jewelry-repair-los-angeles": () =>
    import("./mystic-time-jewelry-repair-los-angeles"),
  "malaya-coffee-silver-lake": () => import("./malaya-coffee-silver-lake"),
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
