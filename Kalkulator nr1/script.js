const display = document.getElementById("display");

function appendValue(value) {
if (display.value === "Error") {
display.value = "0";
}

if (display.value === "0") {
    display.value = value;
} else {
    display.value += value;
}
}

function clearDisplay() {
display.value = "0";
}

function deleteNumber() {
display.value = display.value.slice(0, -1) || "0";
}

function calculate() {
try {
const expression = display.value;

    const allowed = "0123456789+-*/.() ";

    if (![...expression].every(char => allowed.includes(char))) {
        throw new Error("Invalid expression");
    }

    const result = Function(
        '"use strict"; return (' + expression + ')'
    )();

    if (!Number.isFinite(result)) {
        throw new Error("Invalid result");
    }

    display.value = Number(result.toPrecision(12));

} catch (error) {
    display.value = "Error";
}
}
