function operate(a,b,caculator) {
    return caculator(a,b)
}

function add(a,b) {
    return a + b;
}

function subtract(a,b) {
    return a - b;
}

function multiply(a,b) {
    return a * b;
}

function divide(a,b) {
    return a/b;
}

console.log("addition", operate(67,32, add));
console.log("subtraction", operate(74,17, subtract));
console.log("multiplytion", operate(94,22, multiply));
console.log("dividetion", operate(50,20, divide));