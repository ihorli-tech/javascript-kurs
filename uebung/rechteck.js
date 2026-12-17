"use strict";

class Rechteck {
    constructor(posx, posy, width, height) {
        this.posx = posx;
        this.posy = posy;
        this.width = width;
        this.height = height;

    }
    verbreitern(wert) {
        this.width += wert;
    }
    erhoehen(wert) {
        this.height += wert;
    }
    skalieren(faktor) {
        this.width *= faktor;
        this.height *= faktor;
    }
    verschieben(dx, dy) {
        this.posx += dx;
        this.posy += dy;
    }
    toString() {
        return `Ort: (${this.posx}/${this.posy}, Größe: ${this.width}/${this.height} )`;
    }
}