// Adds the "big-title" class, changes the text color to green,
// and sets the font size to 5rem.
$("h1").addClass("big-title").css("color", "green").css("font-size", "5rem");

// Updates the text of all <button> elements.
$("button").text("Don't Click");

// Gets the "src" attribute from the first <img> element.
// You could also use .attr("src", "new-image.png") to change it.
$("img").attr("src");

// Changes the href attribute of all <a> elements.
$("a").attr("href", "https://www.yahoo.com");

// Runs when an <h1> is clicked and changes its color to purple.
$("h1").click(function(){
    $("h1").css("color", "purple");
});

// Adds a click event listener to each of the first 5 buttons.
// When clicked, the <h1> color changes to purple.
for (var i = 0; i<5; i++) {
    document.querySelectorAll("button")[i].addEventListener("click", function() {
        document.querySelector("h1").style.color = "purple";
    });
}

// Adds a click event to all buttons.
// When clicked, the <h1> color changes to blue.
$("button").click(function() {
    $("h1").css("color", "blue");
});

// Detects keyboard presses anywhere on the document
// and changes the <h1> text to the key that was pressed.
$(document).on("keydown", function(event) {
    $("h1").text(event.key);
});

// Inserts a new button BEFORE the <h1>.
$("h1").before("<button>Before</button>");

// Inserts a new button AFTER the <h1>.
$("h1").after("<button>After</button>");

// Inserts a new button at the BEGINNING inside the <h1>.
$("h1").prepend("<button>Prepend</button>");

// Inserts a new button at the END inside the <h1>.
$("h1").append("<button>Append</button>");

// Hides the <h2> when any button is clicked.
$("button").on("click", function(){
    $("h2").hide();
});

// Hides the <h2> when any button is clicked.
// Same functionality as the previous example.
$("button").on("click", function(){
    $("h2").hide();
});

// Toggles the <h3> between hidden and visible.
$("button").on("click", function(){
    $("h3").toggle();
});

// Fades out the <h4> when a button is clicked.
// .fadeIn() does the opposite and makes it visible again.
$("button").on("click", function(){
    $("h4").fadeOut();
});

// Slides the <p> up, then back down,
// and finally changes its opacity to 0.5.
$("button").on("click", function(){
    $("p").slideUp().slideDown().animate({opacity: 0.5});
});

// jQuery effects documentation:
// https://api.jquery.com/slideDown/