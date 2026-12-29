// Vypiš array (pole) se jmény produktů, které stojí méně než 50. Nepoužij `for`.
// [{ name: "A", price: 10 }, { name: "B", price: 70 }] → [ 'A' ]

const products = [
  { id: 1, name: "Coffee", price: 65 },
  { id: 2, name: "Tea", price: 45 },
  { id: 3, name: "Cake", price: 49 },
];

// tvůj kód

const cheapNames = products
  .filter((product) => product.price < 50)
  .map((product) => product.name);

console.log(cheapNames);

// node task.js má vypsat: [ 'Tea', 'Cake' ]
