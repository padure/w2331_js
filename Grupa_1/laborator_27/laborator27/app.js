const produsCos = document.querySelector("#table > .produs");
const addToCart = document.querySelectorAll(".add-to-cart");
const clear = document.getElementById("clear");
const buget = document.getElementById("buget");

Array.from(addToCart).forEach( btn => {
    btn.addEventListener("click", (e) =>{
        let nume = e.target.parentElement.querySelector(".info > h5").textContent;
        let pret = e.target.parentElement.querySelector(".price").textContent;
        const element = document.createElement("div");
        element.classList.add("card");
        const numeProdus = document.createElement("div");
        numeProdus.textContent = nume;
        const pretProdus = document.createElement("div");
        pretProdus.textContent = pret;
        const group = document.createElement("div");
        group.classList.add("group");
        const plusElement = document.createElement("button");
        plusElement.textContent = "+";
        const minusElement = document.createElement("button");
        minusElement.textContent = "-";
        const valoare = document.createElement("div");
        valoare.textContent = 0;
        group.appendChild(minusElement);
        group.appendChild(valoare);
        group.appendChild(plusElement);
        element.appendChild(numeProdus);
        element.appendChild(group);
        element.appendChild(pretProdus);
        produsCos.appendChild(element);
    });
} );

