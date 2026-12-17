"use strict";

class RechteckGefuelt extends Rechteck {
    constructor(posx, posy, width, height, fuellung, rahmenfarbe, rahmendicke) {
        super(posx, posy, width, height);
        this.fuellung = fuellung;
        this.rahmenfarbe = rahmenfarbe;
        this.rahmendicke = rahmendicke;

    }
    fuellungFaerben(farbe) {
        this.fuellung = farbe;
    }
    rahmenFaerben(farbe) {
        this.rahmenfarbe = farbe;
    }
    rahmenSkalieren(faktor) {
        this.rahmendicke *= faktor;
    }

    toString() {
        return `${super.toString()}, Füllung: ${this.fuellung}, Rahmen: ${this.rahmenfarbe}, Dicke: ${this.rahmendicke}`;
    }
}