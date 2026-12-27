const btn1 = document.getElementById("startbutton");
const screen = document.getElementById("screen");
const topscore = document.getElementById("besttimebanner");


// here is set the ids in js so i can access them easier, or whatever 


let light = "waiting";
// by default the screen has red light that means the game hasnt started \


let time_rn;









btn1.addEventListener("click", function () {

    if (light == "waiting") {
        screen.textContent = "Wait for the color to go Green !!";
        screen.style.backgroundColor = "red";
        light = "red";
        let waitTime = Math.floor(Math.random() * 3000) + 1500;
        // alright this is important remember this is for random start of game ofc after clicking start 




        setTimeout(function () {
            screen.textContent = "";
            screen.style.backgroundColor = "#48A860";
            btn1.textContent = "Stop";
            light = "go";
            time_rn = Date.now();
            // what this does is it sets the current time in this variable 

        }, waitTime);

    }
    else if (light === "go") {
        let reaction = Date.now() - time_rn;
        screen.textContent = "Hurray Your Reaction Time Is :" + reaction;

        btn1.textContent = "Start Game !";

        screen.style.backgroundColor = "gold";


        light = "waiting";

    }



});

// when the button is clicked this code runs which is inside the function

// click turns red and shows msg in screen




