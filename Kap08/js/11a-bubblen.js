"use strict";

const propokoll = document.querySelector("#Antwort");
const elemente = document.querySelectorAll("#wrapper, #klickbereich, #klickmich");

function propokollieren(event) {
    const phasen = ["", "Capture", "Ziel", "Bubble"];
    const phase = phase[event.eventPhase];
    propokoll.textContent += `${phase} -> ${event.currentTarget.id} (Ziel: ${event.target.id})` + "\n";
}

for (const element of elemente) {
    element.addEventListener("click", propokollieren);
}
document.querySelector("#leeren").addEventListener("click", () => {
    propokoll.textContent = "";
})