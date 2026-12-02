"use strict";

// LABORATOR 15 — Toate instrucțiunile rulează la încărcarea paginii.
// Nu este necesară utilizarea evenimentelor JavaScript.

// ETAPA I — analiza documentului și a arborelui DOM
// TODO 1: document.title, document.body.tagName, children și childNodes
    console.log(document.title);
    console.log(document.body.tagName);
    console.log(document.body.children);
    console.log(document.body.childNodes);
// ETAPA II — accesarea elementelor și modificarea textului
// TODO 2: getElementById("titluPagina") și textContent
    document.getElementById("titluPagina").textContent = "Catalog JavaScript — 2026";
// TODO 3: getElementsByClassName("curs") — număr și denumiri
    const curs = document.getElementsByClassName("curs");
    [...curs].forEach( (article, i) => {
        const title = article.querySelector("h2").textContent;
        console.log(i + 1, title);
    } );
// TODO 4: getElementsByTagName("h2") — prefixul „Modul: ”
// TODO 5: querySelectorAll pentru [data-nivel="incepator"]

// ETAPA III — stiluri, clase și atribute
// TODO 6: style.color și style.fontSize pentru #subtitlu
// TODO 7: classList.add("recomandat") și classList.add("incepator")
// TODO 8: setAttribute("title", ...) pentru linkurile .detalii
// TODO 9: modificați data-nivel pentru #curs-react

// ETAPA IV — relații între noduri și colecții
// TODO 10: closest(".curs") pornind de la un h2
// TODO 11: firstElementChild și nextElementSibling
// TODO 12: colecția live HTMLCollection și lista statică NodeList

// ETAPA V — prelucrarea automată și afișarea rezultatelor
// TODO 13: classList.add("evidentiat") pentru cardurile intermediare
// TODO 14: actualizați #rezultat prin textContent: N cursuri, M evidențiate
