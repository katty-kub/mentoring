// Vypiš nové array (pole) jen s cenami menšími než 50. Nepoužij `for`.
// [10, 70, 30] → [ 10, 30 ]

const prices = [49, 65, 45];

// tvůj kód

const cheapPrices = prices.filter((price) => price < 50);
console.log(cheapPrices);

// node task.js má vypsat: [ 49, 45 ]
