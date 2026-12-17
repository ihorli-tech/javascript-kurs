"use strict"

class Mitarbeiter extends Person {
    constructor(name, alter, geschlecht, id) {
        super(name, alter, geschlecht);
        this.id = id;
    }
    toString() {
        return super.toString() + ", Nummer: " + this.id + ".";
    }
}