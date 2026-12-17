const kd = new Kunde("Meier", "Frank", 24, "männlich");

console.log(kd.vorname);

//delete kd.vorname;
kd.vorname = undefined;
console.log(kd);