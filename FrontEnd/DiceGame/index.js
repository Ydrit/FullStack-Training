// Generate random number between 1-6 for Player 1
var randomNumber1 = Math.floor(Math.random() * 6) + 1;

// Create the dice image filename
var randomDiceImage = "dice" + randomNumber1 + ".png";

// Create the image path
var randomImageSource = "images/" + randomDiceImage;

// Select Player 1's image
var image1 = document.querySelectorAll("img")[0];

// Display Player 1's random dice
image1.setAttribute("src", randomImageSource);


// Generate random number between 1-6 for Player 2
var randomNumber2 = Math.floor(Math.random() * 6) + 1;

// Create and display Player 2's random dice
var randomImageSource2 = "images/dice" + randomNumber2 + ".png";

document.querySelectorAll("img")[1].setAttribute("src", randomImageSource2);


// Compare both numbers to determine the winner
if (randomNumber1 > randomNumber2) {

  document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";

}

else if (randomNumber2 > randomNumber1) {

  document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";

}

else {

  document.querySelector("h1").innerHTML = "Draw!";

}