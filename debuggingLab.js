"use strict";
// Task 1: Debugging a Faulty Code Snippet

function greetUser(name) {
    // Fixed: changed Name to name because JavaScript is case-sensitive
    console.log("Hello, " + name);
}

function divideNumbers(a, b) {
    // Fixed: changed assignment operator = to comparison operator ===
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}

greetUser("Alice");
console.log("Division result: " + divideNumbers(10, 0));
console.log("Division result: " + divideNumbers(10, 2));

// Task 2: Implementing Exception Handling with try...catch

function safeDivide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }

    return a / b;
}

// Example that triggers the error
try {
    let result = safeDivide(10, 0);
    console.log("Result is: " + result);
} catch (error) {
    console.error("Error encountered: " + error.message);
}

// Example that runs successfully
try {
    let result = safeDivide(10, 2);
    console.log("Result is: " + result);
} catch (error) {
    console.error("Error encountered: " + error.message);
}