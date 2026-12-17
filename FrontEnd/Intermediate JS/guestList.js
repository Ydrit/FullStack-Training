var guestList = ["Daniela", "Marcelo", "Wito", "Itzel", "Diana"];

var guestName = prompt("What's your name?");

if (guestList.includes(guestName)) {
    alert("Welcome!");
} else {
    alert("Sorry, maybe next time.")
}