let homeScore = document.getElementById("home-score")
let totalHomeScore = 0

let guestScore = document.getElementById("guest-score")
let totalGuestScore = 0

function addOneHome() {
    totalHomeScore += 1
    homeScore.textContent = totalHomeScore
}

function addTwoHome() {
    totalHomeScore += 2
    homeScore.textContent = totalHomeScore
}

function addThreeHome() {
    totalHomeScore += 3
    homeScore.textContent = totalHomeScore
}

function addOneGuest() {
    totalGuestScore += 1
    guestScore.textContent = totalGuestScore
}

function addTwoGuest() {
    totalGuestScore += 2
    guestScore.textContent = totalGuestScore
}

function addThreeGuest() {
    totalGuestScore += 3
    guestScore.textContent = totalGuestScore
}

