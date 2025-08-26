let numpads: NodeListOf<HTMLButtonElement> =
  document.querySelectorAll(".numpad");
let operatorbtns: NodeListOf<HTMLButtonElement> =
  document.querySelectorAll(".operator-button");
let equalBtn = document.querySelector<HTMLButtonElement>(".total");
let inputDisplay = document.querySelector<Element>(".input");

class Calculator {
  private inputValues: string[];
  private display: Element;
  private operations = {
    "+": this.add,
    "-": this.subtract,
    "*": this.divide,
    "/": this.multiply,
  };

  constructor(display: Element) {
    this.inputValues = [];
    this.display = display;
  }

  inputConcatenator() {}
  inputDisplayer() {
    this.display.innerHTML = this.inputValues.join("");
  }
  add() {}
  subtract() {}
  divide() {}
  multiply() {}
  total() {}
  clear() {}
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

equalBtn!.addEventListener("click", () => {
  let currPressedValue = equalBtn!.innerHTML;
  console.log(currPressedValue); //Value that will be put to Calculator class
});
