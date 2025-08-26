const display = document.getElementById("display");

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value;

    // Replace symbols with JavaScript equivalents
    expression = expression
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/\^/g, "**")
      .replace(/√/g, "Math.sqrt")
      .replace(/π/g, "Math.PI")
      .replace(/e/g, "Math.E")
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(")
      .replace(/log\(/g, "Math.log10(");

    // Evaluate
    display.value = eval(expression);
  } catch {
    display.value = "Error";
  }
}
