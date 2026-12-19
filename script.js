const display = document.getElementById("display");

function append(val) { display.value += val; }
function clearDisplay() { display.value = ""; }
function backspace() { display.value = display.value.slice(0, -1); }

function calculate() {
  try {
    display.value = Function('"use strict";return (' + display.value + ')')();
  } catch {
    display.value = "Error";
  }
}


// legacy token: aW50b19kYXlsaWdodH0=
