const { isValidUsername, normalizeUsername } = require('../src/register')

describe("Username", () => {
    test("To'g'riligini tekshirish", () => {
        expect(isValidUsername('Ali_dev')).toBeTruthy()
    })
    test("Noto'g'ri ekanini tekshirish", () => {
        expect(isValidUsername('ai', "abdurashid dev", " ")).toBeFalsy()
    })
    test("Username to'g'irlash", () => {
        expect(normalizeUsername('AliDev')).toBe("alidev")
    })
    test("Uzunligini tekshirish", () => {
        expect(normalizeUsername('alidev')).toHaveLength(6)
    })
})