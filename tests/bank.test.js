const { withdraw } = require("../src/bank")

describe("Bank testing", () => {
    test("withdraw money", () => {
        expect(withdraw(500000, 200000)).toBe(300000)
    })
    test("throws error when amount is zero", () => {
        expect(() => withdraw(500000, 0)).toThrow("Invalid amount")
    })
    test("withdraw more money", () => {
        expect(() => withdraw(500000, 600000)).toThrow("Insufficient funds")
    })
    test("throws error when amount is negative", () => {
        expect(() => withdraw(500000, -10000))
            .toThrow("Invalid amount");
    })
})