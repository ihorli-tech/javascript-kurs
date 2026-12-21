"use strict";
const ausgabe = document.querySelector("#asgabe");

function lesen(id) {
    try {
        const absatz = document.getElementById(id);
        if (!absatz) {
            throw new Error(`Di ID ${id} fehlt im Dokument.`);
        }
    } catch (fehler) {
        console.log(fehler);
        ausgabe.textContent = "catch -> " + fehler.message;
    } finally {
        ausgabe.textContent += "\nfinally -> Suche abgeschlossen.";
    }
}
document.querySelector('#finden').addEventListener("click", () => lesen("quelle"));
document.querySelector('#finden').addEventListener("click", () => lesen("brd"));