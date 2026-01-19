function add(a, b) {
    return a + b;
};

function subtract(a, b) {
    return a - b;
};

function multiply(a, b) {
    return a * b;
};

function divide(a, b) {
    if (a === 0 || b === 0) {
        alert("Can't divide by nothing, returning 0.")
        return 0;
    }
    else {
    return a / b;
    }
};

function operate(operand1, operator, operand2) {
    switch (operator) {
        case "+":
            return add(operand1, operand2);
        case "-":
            return subtract(operand1, operand2);
        case "*":
            return multiply(operand1, operand2);
        case "/":
            return divide(operand1, operand2);
        default:
            return "";
    };
};

const display = document.querySelector(".display");
const numberKeys = document.querySelectorAll(".number-key");
const operatorKeys = document.querySelectorAll(".operator-key");
const equalKey = document.querySelector(".equal-key");
const clearKey = document.querySelector(".clear-key");

let firstNumber = null;
let secondNumber = null;
let operator = null;
let lastSecondNumber = null;
let shouldResetDisplay = false;

numberKeys.forEach((key) =>
    key.addEventListener("click", () => {
        if (shouldResetDisplay) {
            display.textContent = "";
            shouldResetDisplay = false;
        };
        display.textContent += key.dataset.value;
    })
);

operatorKeys.forEach((key) => {
    key.addEventListener("click", () => {
        if (shouldResetDisplay) {
            firstNumber = Number(display.textContent);
            operator = key.dataset.value;
        }
        else if (firstNumber === null) {
            firstNumber = Number(display.textContent);
            operator = key.dataset.value;
            shouldResetDisplay = true;
        }
        else {
            secondNumber = Number(display.textContent);
            firstNumber = operate(Number(firstNumber), operator, Number(secondNumber));
            operator = key.dataset.value;
            display.textContent = firstNumber;
            shouldResetDisplay = true;
        };
    });
});

equalKey.addEventListener("click", () => {
    if (firstNumber !== null && operator !== null) {

        if (!shouldResetDisplay) {
            secondNumber = Number(display.textContent);
            lastSecondNumber = secondNumber;
        }
        else {
            secondNumber = lastSecondNumber;
        }

        const result = operate(Number(firstNumber), operator, Number(secondNumber));
        display.textContent = Number(result.toFixed(6));
        firstNumber = result;
        shouldResetDisplay = true;
    }
});

clearKey.addEventListener("click", () => {
    firstNumber = null;
    operator = null;
    secondNumber = null;
    display.textContent = "";
});