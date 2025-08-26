"use strict";
let numpads = document.querySelectorAll(".numpad");
let operatorbtns = document.querySelectorAll(".operator-button");
let equalBtn = document.querySelector(".total");
let inputDisplay = document.querySelector(".input");
class Calculator {
    constructor(display) {
        this.operations = {
            "+": this.add,
            "-": this.subtract,
            "*": this.divide,
            "/": this.multiply,
        };
        this.inputValues = [];
        this.display = display;
    }
    inputConcatenator() { }
    inputDisplayer() {
        this.display.innerHTML = this.inputValues.join("");
    }
    add() { }
    subtract() { }
    divide() { }
    multiply() { }
    total() { }
    clear() { }
}
if (!inputDisplay) {
    throw new Error("Input display element not found in DOM");
}
let theCalc = new Calculator(inputDisplay);
numpads.forEach((numpad) => {
    numpad.addEventListener("click", () => {
        let currPressedValue = numpad.innerHTML;
        console.log(currPressedValue); //Value that will be put to Calculator class
    });
});
operatorbtns.forEach((operatorbtn) => {
    operatorbtn.addEventListener("click", () => {
        let currPressedValue = operatorbtn.innerHTML;
        console.log(currPressedValue); //Value that will be put to Calculator class
    });
});
equalBtn.addEventListener("click", () => {
    let currPressedValue = equalBtn.innerHTML;
    console.log(currPressedValue); //Value that will be put to Calculator class
});
