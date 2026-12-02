const { getCartTotal, isFreeDelivery } = require("../src/cart");

describe("GetTotalCart", () => {
    test("returns total price of all products", () => {
        expect(getCartTotal([10000, 25000, 5000])).toBe(40000);
    });

    test("returns 0 when cart is empty", () => {
        expect(getCartTotal([])).toBe(0)
    })
    test("get cart invalid price", () => {
        expect(() => getCartTotal([10000, -5000])).toThrow("Invalid price")
    })
});