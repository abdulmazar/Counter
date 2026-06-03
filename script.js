var counter = 0;
let display = document.getElementById("display");

document.getElementById("increase").onclick = function () {
  counter++;
  display.textContent = counter;
};

document.getElementById("decrease").onclick = function () {
  if (counter > 0) {
    counter--;
    display.textContent = counter;
  } else {
    alert("Counter cannot go below zero!");
  }
};

document.getElementById("reset").onclick = function () {
  counter = 0;
  display.textContent = counter;
};
