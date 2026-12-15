// Predict (předpověz): co ukáže každá URL (adresa)? Napiš tip za každý řádek. Pak je otevři.
//
// Soubory v src/app/07-dynamic-predict:
//   page.tsx
//   menu/[id]/page.tsx
//
// /07-dynamic-predict/menu/42 → tip: Produkt 42
// /07-dynamic-predict/menu/espresso → tip: Produkt espresso
// /07-dynamic-predict/menu → tip: 404, v menu/ není page.tsx
// /07-dynamic-predict/menu/1/2 → tip: 404, [id] bere jen jednu část URL

const Page = () => <h1>Task 07 dynamic-predict</h1>;

export default Page;