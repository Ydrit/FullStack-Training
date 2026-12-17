prompt("What's your name?");
prompt("What's their name?");
// && means and; || means or

var loveScore = Math.random() * 100;
loveScore = Math.floor(loveScore) + 1; // 1-100

// If the love score is greater than 70
if (loveScore > 70) {
    alert("Your love score is " + loveScore + "%" + ", Your love is as strong as a Charizard");

// If the love score is between 31 and 70
} else if (loveScore > 30) {
    alert("Your love score is " + loveScore + "%");

// If the love score is 30 or below
} else {
    alert("Your love score is " + loveScore + "%, Your love is meh");
}