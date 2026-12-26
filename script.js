const btn1 = document.getElementById("startbutton")
const screen = document.getElementById("screen")
const topscore = document.getElementById("besttimebanner")


// here is set the ids in js so i can access them easier, or whatever 


let light = "red" ;
// by default the screen has red light that means the game hasnt started \


btn1.addEventListener("click", function(){
    screen.textContent = "Wait for the color to go Green !!"
    screen.style.backgroundColor = "red";
    

});

// when the button is clicked this code runs which is inside the function

// click turns red and shows msg in screen

setTimeout(function(){
    screen.textContent = "";
    screen.style.backgroundColor = "#48A860";
    btn1.textContent = "Stop"

},3000);


// what this does is creates a timer(setTimeout) and after the 3000 milliseconds which is 3 seconds, it starts the function 
// and in the function we are erasing the text i put the w8 for green thiung and turning it to green
