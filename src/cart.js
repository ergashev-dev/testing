
function getCartTotal(prices) {
    if (prices.some(price => price < 0)) {
        throw new Error("Invalid price");
    }

    return prices.reduce((total, price) => total + price, 0);
}

function isFreeDelivery(total) {
    return total >= 100000;
}

module.exports = { getCartTotal, isFreeDelivery };