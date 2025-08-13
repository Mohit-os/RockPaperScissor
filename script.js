
let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const userScorePara = document.querySelector('#user-score');
const compScorePara = document.querySelector('#comp-score');

const genComputerChoice = () =>{
    const options = ['rock', 'paper', 'scissor'];
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
}

const drawGame = () => {
    console.log("It's a draw!");
    msg.innerText = "It's a draw!";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "You win!";
        msg.style.backgroundColor = "green";
    }
    else {
        computerScore++;
        compScorePara.innerText = computerScore;
        msg.innerText = "Computer wins!";
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("User Choice = ", userChoice)
    const compChoice = genComputerChoice();
    console.log("Comp Choice = ", compChoice)

    if(userChoice === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if(userChoice === 'rock') {
            userWin = compChoice === 'paper' ? false : true;
        }
        else if (userChoice === 'paper') {
            userWin = compChoice === 'scissor' ? false : true;
        }
        else if (userChoice === 'scissor') {
            userWin = compChoice === 'rock' ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log("Choice clicked",userChoice);
        playGame(userChoice);
    })
})