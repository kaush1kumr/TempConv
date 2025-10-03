

const Temperature = document.getElementById("tempInput");
const cToF = document.getElementById("cToF");
const fToC = document.getElementById("fToC");
const submit = document.getElementById("convertBtn");
const result = document.getElementById("result");


let temp;
let convTemp;

function convert() {
    if (cToF.checked) {
        temp = Number(Temperature.value);
        convTemp = (9/5)*temp + 32;
        result.textContent = temp + "°C in Fahreinheit is: " + convTemp.toFixed(1) + "°F";
    }
    else if (fToC.checked) {
        temp = Number(Temperature.value);
        convTemp = (5/9)*(temp - 32);
        result.textContent = temp + "°F in Celsius is: " + convTemp.toFixed(1) + "°C";

    }
    else {
        result.textContent = "Please select Unit!!";

    }
}
