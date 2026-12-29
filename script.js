const btn1 = document.getElementById("startbutton");
const screen = document.getElementById("screen");
const topscore = document.getElementById("besttimebanner");


const musicbtn = document.getElementById("musicbtn");

const music = document.getElementById("verstapin");


// here is set the ids in js so i can access them easier, or whatever 


let light = "waiting";
// by default the screen has red light that means the game hasnt started \


let time_rn;
// this is made for the counting time later 


let best_time = 99999999999;
// this part is tricky we are taking this so big because we want the first time to be the best automatically for the first time 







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

        if (reaction < best_time) {
            best_time = reaction ;
            topscore.textContent = "TOP SCORE IS : " + best_time + "MS" + "!!!" ;
        } 

        screen.textContent = "Hurray Your Reaction Time Is :" + reaction + "MS"; 

        btn1.textContent = "Start Game !";

        screen.style.backgroundColor = "gold";


        light = "waiting";

    }



});


musicbtn.addEventListener("click", function(){
    if (music.paused) {
        music.play();
        musicbtn.textContent = "🎶";
    }

    else {
        music.pause();
        musicbtn.textContent = "⏸️" ;
    }
})

// this is the music play and pause code and it works for god sake !!



