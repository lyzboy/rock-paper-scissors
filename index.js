// Randomly return a choice
function getComputerChoice() {
  // SET a list of choices using "rock", "paper", "scissors"
  const OPTIONS = ['rock', 'paper', 'scissors'];
  // GET a random index from available choices
  const selectedOption = OPTIONS[Math.floor(Math.random() * OPTIONS.length)]
  // RETURN the randomly selected choice
  return selectedOption;
}

