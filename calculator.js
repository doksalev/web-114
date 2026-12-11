/*Daniela Velasco, October 29,2026-->*/
"use strict";
/*README
So I chose to create a Magic Calculator because it is a fun
way to practice JavaScript and I also like calculators and making them. 
This Calculator uses all the requiremets asked like
variables, functions, event listeners,
conditionals, loops, and DOM manipulation.*/
const addButton = document.getElementById("addButton");
const subtractButton = document.getElementById("subtractButton");
const multiplyButton = document.getElementById("multiplyButton");
const divideButton = document.getElementById("divideButton");
const clearButton = document.getElementById("clearButton");
const result = document.getElementById("result");
//This will connect the add button to the add number function//
addButton.addEventListener("click", addNumbers);
// Connects the substract button to the substract function//
subtractButton.addEventListener("click", subtractNumbers);
//Connects the multiply button to multiply function//
multiplyButton.addEventListener("click", multiplyNumbers);
//Connnects the divide button to the divide function//
divideButton.addEventListener("click", divideNumbers);
//Connects the Clear button to Clear function//
clearButton.addEventListener("click", clearCalculator);

function addNumbers(){
//This runs the countdown loop//
    MagicCountdown();
//This would get the first number from the input box//
    let num1 = parseFloat(document.getElementById("num1").value);
//And this will get the second input//
    let num2 = parseFloat(document.getElementById("num2").value);
//This adds the two numbers together//
    let answer = num1 + num2;
//This would show the result on the page//
    result.textContent = "Magic Result: " + answer.toFixed(2);
//This shows the message//
    showMagicMessage();

}
//Same thing for all functions//
function subtractNumbers(){
     MagicCountdown();
    let num1 = parseFloat(document.getElementById("num1").value);

    let num2 = parseFloat(document.getElementById("num2").value);

    let answer = num1 - num2;

    result.textContent = "Magic Result: " + answer.toFixed(2);

    showMagicMessage();
}

function multiplyNumbers() {
      MagicCountdown();
    let num1 = parseFloat(document.getElementById("num1").value);

    let num2 = parseFloat(document.getElementById("num2").value);

    let answer = num1 * num2;

    result.textContent = "Magic Result: " + answer.toFixed(2);

    showMagicMessage();
}

function divideNumbers() {
     MagicCountdown();
    let num1 = parseFloat(document.getElementById("num1").value);

    let num2 = parseFloat(document.getElementById("num2").value);
//This checks if the user tries to divide by zero and if so it will display a warning//
if (num2 === 0) {

        result.textContent =
            "An Error! Magic is not working, You can't divide by zero ";

    } else {
//But if that's not the case then it will divide the numbers normally//
    let answer = num1 / num2;

    result.textContent = "Magic Result Is: " + answer.toFixed(2);

    showMagicMessage();
}
}
function clearCalculator() {
   
    document.getElementById("num1").value = "";

    document.getElementById("num2").value = "";

    result.textContent = "Magic needs to be reloaded...";
}

const MagicMessage =
    document.getElementById("MagicMessage");
function showMagicMessage() {

    let spellNumber =
        Math.floor(Math.random() * 3) + 1;

    if (spellNumber === 1) {

        MagicMessage.textContent =
            "Let magic do the math!";   

    } else if (spellNumber === 2) {

        wizardMessage.textContent =
            "Result is coming, Abracadabra!";

    } else {

        wizardMessage.textContent =
            "math is magicying!";
    }
}
//This is a loop that repeats three times to show that "magic is working"//
function MagicCountdown() {

    for (let spell = 1; spell <= 3; spell++) {

        console.log("Magic is working " + spell);
    }
}