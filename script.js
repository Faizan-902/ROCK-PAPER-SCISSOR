let userScore = 0;
let computerScore = 0;

function selectChoice(userChoice) {

  const choices = ["Rock", "Paper", "Scissor"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  if(userChoice === computerChoice){
    document.getElementById("result").innerText = `It's Draw both choose (${computerChoice})`
  }
  else if((userChoice === "Rock" && computerChoice === "Scissor")||
  (userChoice === "Paper" && computerChoice === "Rock")||
  (userChoice === "Scissor" && computerChoice === "Paper")
  ){
    userScore++;
    document.getElementById("result").innerText = `You Win Computer Choose (${computerChoice})`
  }
 else{
    computerScore++;
    document.getElementById("result").innerText = `Computer Win Computer Choose (${computerChoice})`
 }
 document.getElementById("userScore").innerText = userScore;
 document.getElementById("computerScore").innerText = computerScore;
}