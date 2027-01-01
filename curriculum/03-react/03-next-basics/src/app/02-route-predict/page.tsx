// Predict (předpověz): která URL (adresa) existuje? Za každý řádek napiš tip: stránka, nebo 404.
// Pak každou otevři v browseru (prohlížeči). A spusť npm run build: tabulka Route (app).
//
// Soubory v src/app/02-route-predict:
//   page.tsx
//   menu/page.tsx
//   menu/drinks/Drinks.tsx
//   about/index.tsx
//   (shop)/cart/page.tsx
//   _parts/Header.tsx
//
// /02-route-predict → tip: stránka, má page.tsx
// /02-route-predict/menu → tip: stránka, má menu/page.tsx
// /02-route-predict/menu/drinks → tip: 404, je tam jen Drinks.tsx, chybí page.tsx
// /02-route-predict/about → tip: 404, index.tsx není page.tsx
// /02-route-predict/cart → tip: stránka, (shop) se do URL nepíše
// /02-route-predict/shop/cart → tip: 404, složka v závorkách v URL není
// /02-route-predict/_parts → tip: 404, složka s _ nikdy není v URL

const Page = () => <h1>Task 02 route-predict</h1>;

export default Page;
