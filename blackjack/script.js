let playerMoney = 100
let playerSum = 0
let dealerSum = 0

let dealerCard1 = 0
let dealerCard2 = 0

let moneyWin = totalBet * 2
let moneyBlackjack = totalBet * 4

function generatedCard(){
    return Math.floor(Math.random() * 12) +1;
}

function dealerCardShuffle() {
    dealerCard1 = generatedCard()
    dealerCard2 = generatedCard()
    let totalDealerCard = dealerCard1 + dealerCard2

    document.getElementById("dealer-card").textContent += dealerCard1 + " - "
    return totalDealerCard;
}

function playerCardShuffle() {
    let playerCard1 = generatedCard()
    let playerCard2 = generatedCard()
    let playerCardSum = playerCard1 + playerCard2

    if (playerCardSum < 21) {
        document.getElementById("player-card-sum").textContent = "Total Card = " + playerCardSum
    }
    else if (playerCardSum === 21) {
        document.getElementById("player-card-sum").textContent = "BLACKJACK! " + playerCardSum
        replayFunc()
    }
    else if (playerCardSum > 21) {
        document.getElementById("player-card-sum").textContent = "You've Busted! " + playerCardSum
        replayFunc()
    }

    document.getElementById("player-card").textContent += playerCard1 + " - " + playerCard2
    return playerCardSum;
}

function playGame(){
    let bettingAmount = document.getElementById("bet-amount").valueAsNumber
    console.log("Bet is confirmed at:", bettingAmount)

    if (Number.isNaN(bettingAmount)) {
        document.getElementById("warning-no-bet").textContent = "Please place a bet!"
        return;
    }
    else if (bettingAmount > playerMoney){
        document.getElementById("warning-no-bet").textContent = "You dont have enough money!"
        return;
    }
    else {
        document.getElementById("warning-no-bet").textContent = ""

        playerMoney = playerMoney - bettingAmount
        document.getElementById("player-money").textContent = playerMoney
    }

    document.getElementById("amount-bet").textContent = bettingAmount + "$"

    document.getElementById("play-btn").style.visibility = "hidden"
    document.getElementById("bet-amount").style.visibility = "hidden"
    document.getElementById("plc-yr-bt").style.visibility = "hidden"


    totalBet = bettingAmount
    dealerSum = dealerCardShuffle()
    playerSum = playerCardShuffle()
    
    return totalBet
}

function replayFunc() {
    document.getElementById("replay-btn").style.visibility = "visible"
}

function replayGame(){
    playerSum = 0
    dealerSum = 0

    document.getElementById("player-card").textContent = "";
    document.getElementById("dealer-card").textContent = "";
    document.getElementById("player-card-sum").textContent = "";
    document.getElementById("amount-bet").textContent = "0$";
    document.getElementById("warning-no-bet").textContent = "";

    document.getElementById("bet-amount").value = "";

    document.getElementById("play-btn").style.visibility = "visible";
    document.getElementById("bet-amount").style.visibility = "visible";
    document.getElementById("plc-yr-bt").style.visibility = "visible";

    document.getElementById("replay-btn").style.visibility = "hidden";
}


function hitFunc(){
    let newPlayerCard = generatedCard()
    playerSum += newPlayerCard

    document.getElementById("player-card").textContent += " - " + newPlayerCard;

    if (playerSum < 21) {
        document.getElementById("player-card-sum").textContent = "Total Card = " + playerSum
    }
    else if (playerSum === 21) {
        document.getElementById("player-card-sum").textContent = "BLACKJACK! " + playerSum
        replayFunc()
    }
    else if (playerSum > 21) {
        document.getElementById("player-card-sum").textContent = "You've Busted! " + playerSum
        replayFunc()
    }
}

function doubleFunc(){
    totalBet = bettingAmount += bettingAmount

    document.getElementById("amount-bet").textContent = totalBet + "$"

    let newPlayerCard = generatedCard()
    playerSum += newPlayerCard
    document.getElementById("player-card").textContent += " - " + newPlayerCard;

    if (playerSum < 21) {
        document.getElementById("player-card-sum").textContent = "Total Card = " + playerSum
    }
    else if (playerSum === 21) {
        document.getElementById("player-card-sum").textContent = "BLACKJACK! " + playerSum
        replayFunc()
    }
    else if (playerSum > 21) {
        document.getElementById("player-card-sum").textContent = "You've Busted! " + playerSum
        replayFunc()
    }
}

function standFunc() {
    dealerSum = dealerCard2 + dealerCard1
    document.getElementById("dealer-card").textContent += dealerCard2

    if (dealerSum < 21) {
        document.getElementById("dealer-card-sum").textContent = "Dealer Card = " + dealerSum
        if (playerSum < 16){
            let newDealerCard = generatedCard()
            dealerSum += newDealerCard
            document.getElementById("dealer-card").textContent += " - " + newDealerCard
            document.getElementById("dealer-card-sum").textContent = "Dealer Card = " + dealerSum
            determineWin()
        }
    }
    else if (dealerSum === 21) {
        document.getElementById("dealer-card-sum").textContent = "Dealer BlackJack " + dealerSum + "! You lose."
        replayFunc()
    }
    else if (dealerSum > 21) {
        document.getElementById("dealer-card-sum").textContent = "Dealer Busted! " + dealerSum + " You WON!"
        replayFunc()
    }
    determineWin()
    return dealerSum
}

function determineWin() {

    if (playerSum > 21) {
        document.getElementById("announcer").textContent = "You Busted! Dealer wins.";
        playerMoney -= totalBet;
    } 
    else if (dealerSum > 21) {
        document.getElementById("announcer").textContent = "Dealer Busted! You Win!";
        playerMoney += totalBet;
        document.getElementById("player-money").textContent = playerMoney
    } 
    else if (playerSum > dealerSum) {
        document.getElementById("announcer").textContent = "You have a higher hand. You Win!";
        playerMoney += totalBet;
        document.getElementById("player-money").textContent = playerMoney
    } 
    else if (dealerSum > playerSum) {
        document.getElementById("announcer").textContent = "Dealer has a higher hand. You Lose.";
        playerMoney -= totalBet;
    } 
    else {
        document.getElementById("announcer").textContent = "It's a Push (Tie)! Money returned.";
        playerMoney = playerMoney + totalBet
        document.getElementById("player-money").textContent = playerMoney
    }
    replayFunc();
}
