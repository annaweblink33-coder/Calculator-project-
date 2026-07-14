let display=document.getElementById("display");
let history = [];
function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value="";
}
function deleteLast() {
    display.value = display.value.slice(0, -1);
}
function percentage() {
    display.value = Number(display.value) / 100;
}
function squareRoot() {
    if (display.value !== "") {
        display.value = Math.sqrt(Number(display.value));
    }
}
function square() {
    if (display.value !== "") {
        display.value = Math.pow(Number(display.value), 2);
    }
}
function reciprocal() {
    if (display.value !== "" && Number(display.value) !== 0) {
        display.value = 1 / Number(display.value);
    } else {
        display.value = "Error";
    }
}
function toggleSign() {
    if (display.value !== "") {
        display.value = String(Number(display.value) * -1);
    }
}
function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);

        history.push(expression + " = " + result);

        display.value = result;
    } catch {
        display.value = "Error";
    }
}
  function showHistory() {
    if (history.length === 0) {
        alert("No History");
    } else {
        alert(history.join("\n"));
    }
  }
