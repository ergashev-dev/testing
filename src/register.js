function isValidUsername(username) {
    return (username.length >= 3 && 15 >= username.length && !username.includes(" "))
}

function normalizeUsername(username) {
    return username.trim().toLowerCase()
}

module.exports = {isValidUsername, normalizeUsername}