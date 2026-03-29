const OPTIONS = ['rock', 'paper', 'scissors'];

// Randomly return a choice
function getComputerChoice() {
  // GET a random index from available choices
  const selectedOption = OPTIONS[Math.floor(Math.random() * OPTIONS.length)]
  // RETURN the randomly selected choice
  return selectedOption;
}

// Get the human choice
function getHumanChoice() {
  // DECLARE user choice variable
  let userChoice;
  // WHILE user choice is not in list of options
  while (!OPTIONS.includes(userChoice)) {
    // PROMPT the player to make a choice.
    userChoice = prompt("rock, paper, or scissors? You must select one and it must be one of the options provided.");
    // FORMAT user choice to lower case
    userChoice = userChoice.toLowerCase();

    // ENDWHILE
  }
  // RETURN the user's choice
  return userChoice;
}



function playGame() {

  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    //IF human choice is rock
    if (humanChoice === "rock") {
      // IF computer choice is paper THEN
      if (computerChoice === "paper") {
        // PRINT computer wins
        console.log(`Computer wins :( Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // INCREMENT computer score
        computerScore++;
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ELSEIF computer choice is scissors THEN
      else if (computerChoice === "scissors") {
        // PRINT player wins
        console.log(`Player wins :) Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // INCREMENT player score
        humanScore++;
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ELSE
      else {
        // PRINT it's a tie
        console.log(`It's a tie! Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ENDIF
    }
    //ELSEIF human choice is paper
    else if (humanChoice === 'paper') {
      // IF computer choice is rock THEN
      if (computerChoice === 'rock') {
        // PRINT player wins
        console.log(`Player wins :) Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // INCREMENT player score
        humanScore++;
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ELSEIF computer choice is scissors
      else if (computerChoice === "scissors") {
        // PRINT computer wins
        console.log(`Computer wins :( Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // INCREMENT computer score
        computerScore++;
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ELSE
      else {
        // PRINT it's a tie
        console.log(`It's a tie! Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
    }
    //ELSE
    else {
      // IF computer choice is paper THEN
      if (computerChoice === 'paper') {
        // PRINT player wins
        console.log(`Player wins :) Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // INCREMENT player score
        humanScore++;
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ELSEIF computer choice is rock THEN
      else if (computerChoice === 'rock') {
        // PRINT computer wins
        console.log(`Computer wins :( Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // INCREMENT computer score
        computerScore++;
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
      }
      // ELSE
      else {
        // PRINT it's a tie
        console.log(`It's a tie! Player picked ${humanChoice} and Computer picked ${computerChoice}.`);
        // PRINT scores
        console.log(`Player: ${humanScore} - Computer: ${computerScore}`);
        // ENDIF
      }
      //ENDIF
    }
  }
  for (let i = 0; i < 5; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }
}

playGame();