let calculation = localStorage.getItem("calc") || "";

function calcDataOutput() {
  let calcOutput = document.querySelector(".calc-output");
  calcOutput.innerHTML = `${calculation}`;
}

calcDataOutput();

function makeEquation() {
  calculation = Number(eval(calculation).toFixed(3));
  console.log(`${calculation}`);

  localStorage.setItem("calc", calculation);
  calcDataOutput();
}

function updateCalc(num) {
  calculation += num;
  console.log(calculation);

  localStorage.setItem("calc", calculation);
  calcDataOutput();
}

function clearCalc() {
  calculation = "";
  console.log("Cleared");

  localStorage.removeItem("calc");
  calcDataOutput();
}
