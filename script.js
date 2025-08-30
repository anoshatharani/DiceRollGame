const diceSymbols = ["⚀","⚁","⚂","⚃","⚄","⚅"];

function rollDice() {
  let rolls = [];
  for (let i = 1; i <= 2; i++) {
    let dice = document.getElementById("dice" + i);
    dice.classList.add("shake");
    let roll = Math.floor(Math.random() * 6);
    rolls.push(roll);
    setTimeout(() => {
      dice.textContent = diceSymbols[roll];
      dice.classList.remove("shake");
    }, 500);
  }

  setTimeout(() => {
    if (rolls[0] > rolls[1]) {
      document.getElementById("result").textContent = "🏆 Player 1 Wins!";
    } else if (rolls[1] > rolls[0]) {
      document.getElementById("result").textContent = "🏆 Player 2 Wins!";
    } else {
      document.getElementById("result").textContent = "🤝 It's a Draw!";
    }
  }, 600);
}
