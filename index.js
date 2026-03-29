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
    //  PROMPT the player to make a choice.
    userChoice = prompt("rock, paper, or scissors? You must select one and it must be one of the options provided.");
    //  FORMAT user choice to lower case
    userChoice = userChoice.toLowerCase();

    // ENDWHILE
  }
  // RETURN the user's choice
  return userChoice;
}

console.log(`${getComputerChoice()}`);
console.log(`${getHumanChoice()}`);