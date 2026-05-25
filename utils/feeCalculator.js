const EU_COUNTRIES = require('./euCountries');

function calculateDisbursementFee(payload) {
    const destination = payload.rate?.destination;
    const lineItems = payload.rate?.items || [];

    // Not EU — return empty, Shopify will skip this carrier
    if (!EU_COUNTRIES.has(destination?.country)) {
        return [];
    }

    // Subtotal in cents from Shopify, convert to euros
    const subtotalCents = lineItems.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);
    const subtotalEuros = subtotalCents / 100;

    let feeEuros;
    let label;

    if (subtotalEuros <= 50) {
        const computed = subtotalEuros * 0.30;
        feeEuros = Math.max(computed, 8.00);     // 30% min €8
        label = `EU Disbursement Fee (30%, min €8)`;
    } else if (subtotalEuros <= 600) {
        feeEuros = 15.00;                         // flat €15
        label = `EU Disbursement Fee (flat €15)`;
    } else {
        feeEuros = subtotalEuros * 0.025;         // 2.5%
        label = `EU Disbursement Fee (2.5%)`;
    }

    // Shopify expects price in cents as a string
    return [{
        service_name: label,
        service_code: 'EU_DISBURSEMENT',
        total_price: String(Math.round(feeEuros * 100)),
        currency: 'EUR',
        min_delivery_date: null,
        max_delivery_date: null
    }];
}

module.exports = calculateDisbursementFee;