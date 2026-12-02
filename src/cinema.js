function canWatch(age, minAge) {
    if (age < 0) {
        throw new Error("Invalid age");
    }

    return age >= minAge;
}

module.exports = { canWatch };