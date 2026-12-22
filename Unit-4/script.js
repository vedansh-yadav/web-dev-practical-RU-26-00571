// Practical 4: Interactive Simple Calculator using JavaScript

// Selecting DOM elements
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");

// Separate functions for each arithmetic operation
function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    // Conditional statement to prevent division by zero
    if (b === 0) {
        return null;
    } else {
        return a / b;
    }
}

// Helper function to read and validate both inputs
function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);

    if (isNaN(a) || isNaN(b)) {
        showMessage("Please enter both numbers.", true);
        return null;
    }
    return { a: a, b: b };
}

// Helper function to update result on the webpage using DOM methods
function showMessage(text, isError) {
    resultDisplay.textContent = text;
    if (isError) {
        resultDisplay.classList.add("error");
    } else {
        resultDisplay.classList.remove("error");
    }
}

// Event listeners for button clicks using addEventListener()
addBtn.addEventListener("click", function () {
    const nums = getNumbers();
    if (nums !== null) {
        const answer = addNumbers(nums.a, nums.b);
        showMessage(nums.a + " + " + nums.b + " = " + answer, false);
    }
});

subBtn.addEventListener("click", function () {
    const nums = getNumbers();
    if (nums !== null) {
        const answer = subtractNumbers(nums.a, nums.b);
        showMessage(nums.a + " - " + nums.b + " = " + answer, false);
    }
});

mulBtn.addEventListener("click", function () {
    const nums = getNumbers();
    if (nums !== null) {
        const answer = multiplyNumbers(nums.a, nums.b);
        showMessage(nums.a + " × " + nums.b + " = " + answer, false);
    }
});

divBtn.addEventListener("click", function () {
    const nums = getNumbers();
    if (nums !== null) {
        const answer = divideNumbers(nums.a, nums.b);
        if (answer === null) {
            showMessage("Error: Cannot divide by zero!", true);
        } else {
            showMessage(nums.a + " ÷ " + nums.b + " = " + answer, false);
        }
    }
});

clearBtn.addEventListener("click", function () {
    num1Input.value = "";
    num2Input.value = "";
    showMessage("Enter two numbers and click an operation.", false);
});
