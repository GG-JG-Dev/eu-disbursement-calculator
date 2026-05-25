const calc = require('./utils/feeCalculator');

const makePayload = (country, subtotalCents) => ({
    rate: {
        destination: { country },
        items: [{ price: subtotalCents, quantity: 1 }]
    }
});

console.log(calc(makePayload('DE', 2000)));  // €20 → 30% = €6, min €8 ✓
console.log(calc(makePayload('FR', 10000))); // €100 → flat €15 ✓
console.log(calc(makePayload('ES', 70000))); // €700 → 2.5% = €17.50 ✓
console.log(calc(makePayload('US', 10000))); // non-EU → [] ✓