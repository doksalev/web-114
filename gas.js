/*Daniela Velasco 11/13/26*/
"use strict";

let Name = prompt("Enter your name:");

if (Name !== null) {
    Name = Name.trim();

    if (Name === "") {
        alert("You must enter a name.");
    } else {
        calcGasAvg(Name);
    }
} else {
    alert("You pressed Cancel.");
}

function calcGasAvg(Name) 
{
    let count = 0;
    let total = 0;
    let average = 0;

    let gasAmount = parseFloat(
        prompt("Enter a weekly gas amount (-1 to finish):")
    );

    while (gasAmount !== -1) {
    count++;
    total += gasAmount;

    gasAmount = parseFloat(
        prompt("Enter another week's gas total (-1 to quit):")
    );
}

    if (count > 0) {
        average = total / count;
    } else {
        average = 0;
    }

    if (count === 0) {
        alert(
            Name +
            ", no gas entries were entered\nGas Entries: " +
            count
        );
    }
    else if (count === 1) {
        alert(
            Name +
            "'s gas total is $" +
            total.toFixed(2) +
            ".\nGas Entries: " +
            count
        );
    }
    else {
        alert(
            Name +
            "'s average weekly gas bill is $" +
            average.toFixed(2) +
            ".\nGas Entries: " +
            count
        );
    }
}