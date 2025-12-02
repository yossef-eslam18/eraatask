let input1 = document.getElementById("inchInput");
let button = document.getElementById("convertButton");
let resultDiv = document.getElementById("result");

button.addEventListener("click", function() {
 let inches = input1.value;
 let meters = inches * 0.0254;
 resultDiv.textContent = meters + "m";

});