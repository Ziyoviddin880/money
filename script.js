let money = document.getElementById("money");
let number = document.getElementById("number");

let result = document.getElementById("result");

function calculate() {
  result.innerHTML = money.value * number.value;
}

money.addEventListener("input", calculate);
number.addEventListener("input", calculate);
