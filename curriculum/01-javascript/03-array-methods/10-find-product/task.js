// Vypiš name produktu, který má id stejné jako wantedId. Nepoužij `for`.
// wantedId 1 → Coffee

const products = [
  { id: 1, name: "Coffee", price: 65 },
  { id: 2, name: "Tea", price: 45 },
  { id: 3, name: "Cake", price: 49 },
];
const wantedId = 2;

// tvůj kód

const product = products.find((product) => product.id === wantedId);
console.log(product.name);

// node task.js má vypsat: Tea
