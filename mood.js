//*Daniela Velasco 11/18/2026 *//
"use strict";
//SelectElements
const quote = document.querySelector("#quote");
const title = document.querySelector("#title");
const buttons = document.querySelector("#buttons");
//Object storing the mood data
const moods= {
    happy:{
        name : "Happy",
        bg: "#FFD700",
        text:"#bd26b0",
        message: 'Warm smiles and the suns kisses!'
    },
    calm: {
        name: "Calm",
        bg:" #ADD8E6",
        text:"#000080",
        message :"You're good! enjoy the moment and just relax "     
    },
angry: {
    name : "Angry",
    bg: "#FF4500",
    text:"#FFFFFF",
    message : "You're fine, just take a deep breathe "
},
sleepy : {
    name: "Sleepy",
    bg: "#2F4F4F",
    text: "#FFFFFF",
    message : "It's time to go to bed !"
}
};
//Event handler function
function handleMoodButtonClick(moodClick)
{
    if (moodClick.target.classList.contains("mood-btn"))
    
{
    const mood = moodClick.target.getAttribute("data-mood");

    const moodSettings = moods [mood];

    document.body.style.backgroundColor = moodSettings.bg;

    document.body.style.color = moodSettings.text;

    quote.textContent = moodSettings.message;

    title.textContent = moodSettings.name;

    console.log ("Mood selected :", moodSettings);
}
}  
//Event listner
buttons.addEventListener ("click", handleMoodButtonClick);