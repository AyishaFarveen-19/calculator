function displayValue(val) {
  document.getElementById("display").value = document.getElementById("display").value + val;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  var userInput = document.getElementById("display").value;
  var result = eval(userInput);

  document.getElementById("display").value = result;
}

function backspace() {
  let value = document.getElementById("display").value;
  document.getElementById("display").value = value.slice(0, -1);
}
