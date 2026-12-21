"use strict";

function leseZahlOderNull(element) {
    const text = element.value.trim().replace(",", ".");
    if (text === "") {
        return 0;
    }
    const wert = Number(text);
    return Number.isFinite(wert) ? wert : 0;
}

const formular = document.getElementById("calc");
const feldZahl1 = document.getElementById("zahl1");
const feldZahl2 = document.getElementById("zahl2");
const feldSumme = document.getElementById("ergebnis");

formular.addEventListener('submit', function (event) {
    event.preventDefault();

    const a = leseZahlOderNull(feldZahl1);
    const b = leseZahlOderNull(feldZahl2);
    feldSumme.value = String(a + b);




});
