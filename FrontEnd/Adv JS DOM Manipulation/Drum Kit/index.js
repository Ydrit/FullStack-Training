// Get the number of drum buttons on the page
var numberOfDrumButtons = document.querySelectorAll(".drum").length;

// Add a click event listener to each drum button
for (var i = 0; i < numberOfDrumButtons; i++) {

  document.querySelectorAll(".drum")[i].addEventListener("click", function() {

    // Get the letter/text inside the clicked button
    var buttonInnerHTML = this.innerHTML;

    // Play the corresponding sound
    makeSound(buttonInnerHTML);

    // Animate the clicked button
    buttonAnimation(buttonInnerHTML);

  });

}

// Listen for keyboard key presses
document.addEventListener("keypress", function(event) {

  // Play the sound for the pressed key
  makeSound(event.key);

  // Animate the corresponding button
  buttonAnimation(event.key);

});


// Play a sound based on the key received
function makeSound(key) {

  switch (key) {
    case "w":
      var tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();
      break;

    case "a":
      var tom2 = new Audio("sounds/tom-2.mp3");
      tom2.play();
      break;

    case "s":
      var tom3 = new Audio('sounds/tom-3.mp3');
      tom3.play();
      break;

    case "d":
      var tom4 = new Audio('sounds/tom-4.mp3');
      tom4.play();
      break;

    case "j":
      var snare = new Audio('sounds/snare.mp3');
      snare.play();
      break;

    case "k":
      var crash = new Audio('sounds/crash.mp3');
      crash.play();
      break;

    case "l":
      var kick = new Audio('sounds/kick-bass.mp3');
      kick.play();
      break;

    default:
      console.log(key);

  }
}


// Add a pressed animation to the corresponding button
function buttonAnimation(currentKey) {

  var activeButton = document.querySelector("." + currentKey);

  activeButton.classList.add("pressed");

  // Remove the animation after 100 milliseconds
  setTimeout(function() {
    activeButton.classList.remove("pressed");
  }, 100);

}