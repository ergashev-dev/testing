const { getPasswordStrength } = require("../src/password");

describe("Password Strength", () => {
    test("5 belgili parol weak bo'ladi", () => {
        expect(getPasswordStrength("abc12")).toBe("weak");
    });

    test("8 belgili, raqamsiz parol medium bo'ladi", () => {
        expect(getPasswordStrength("abcdefgh")).toBe("medium");
    });

    test("8 belgili, raqamli parol strong bo'ladi", () => {
        expect(getPasswordStrength("abcdefg1")).toBe("strong");
    });

    test("7 belgili parol weak bo'ladi", () => {
        expect(getPasswordStrength("abcdefg")).toBe("weak");
    });

    test("8 belgili parol medium bo'ladi", () => {
        expect(getPasswordStrength("abcdefgh")).toBe("medium");
    });

    test("bo'sh string weak bo'ladi", () => {
        expect(getPasswordStrength("")).toBe("weak");
    });

    test("number yuborilganda xato chiqaradi", () => {
        expect(() => getPasswordStrength(12345678))
            .toThrow("Password must be a string");
    });
});