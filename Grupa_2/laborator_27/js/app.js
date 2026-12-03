const distanta = document.getElementById("distanta");
const tipulLivrarii = document.getElementById("tipul_livrarii");
const greutate = document.getElementById("greutate");
const reset = document.getElementById("reset");

const tarifResult = document.getElementById("tarif");
const distantaResult = document.getElementById("distanta-cost");
const greutateResult = document.getElementById("greutate-cost");
const suplimentResult = document.getElementById("supliment");
const cost = document.getElementById("cost");
const livrare = {
    "tarif" : 25,
    "distanta" : 2,
    "greutate" : 4,
    "supliment" : 0,
    "tipulLivrarii": [
        {"nume": "Standard", "cost" : 0},
        {"nume": "Express", "cost" : 30},
    ]
}
let costTotal = livrare.tarif;
//Evenimente
//Distanta
distanta.addEventListener("blur", (event) =>{
    let value = livrare.distanta * event.target.value;
    distantaResult.textContent = value.toFixed(2) + " MDL";
    costTotal += value;
    cost.textContent = costTotal + " MDL";
});
//Greutate
greutate.addEventListener("blur", (event) =>{
    let value = livrare.greutate * event.target.value;
    greutateResult.textContent = value.toFixed(2) + " MDL";
    costTotal += value;
    cost.textContent = costTotal + " MDL";
});
//Tipul Livrarii
tipulLivrarii.addEventListener("change", (event) => {
    let value = (event.target.value === "Standard") ? 0 : 30;
    let total = distanta.value * livrare.distanta + greutate.value * livrare.greutate + 25;
    suplimentResult.textContent = value.toFixed(2) + " MDL";
    costTotal = value + total;
    cost.textContent = costTotal + " MDL";
});