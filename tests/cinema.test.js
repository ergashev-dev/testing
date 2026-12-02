const { canWatch } = require("../src/cinema");

describe("CanWatch", () => {
    test("18 yoshli tomoshabin 18+ filmni ko'ra oladi", () => {
        expect(canWatch(18, 18)).toBe(true);
    });

    test("17 yoshli tomoshabin 18+ filmni ko'ra olmaydi", () => {
        expect(canWatch(17, 18)).toBe(false);
    });

    test("12 yoshli tomoshabin 12+ filmni ko'ra oladi", () => {
        expect(canWatch(12, 12)).toBe(true);
    });

    test("5 yoshli bola 0+ filmni ko'ra oladi", () => {
        expect(canWatch(5, 0)).toBe(true);
    });

    test("manfiy yoshda xato chiqaradi", () => {
        expect(() => canWatch(-1, 12)).toThrow("Invalid age");
    });

    test("17 yosh 18 ga teng emas", () => {
        expect(canWatch(17, 18)).not.toBe(true);
    });
});