"use strict";

const feld = document.querySelector("#eingabe");
const antwort = document.querySelector("#antwort");

feld.onkeydown = event => {
    antwort.textContent = `Taste -> ${event.key}`;
    if (event.key.toLowerCase() === "h") {
        antwort.textContent += "- Hallo!";
    }
}