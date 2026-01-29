var cristal = 4;
var alianza = 2;
function jugar(equipo1, equipo2) {
    if (equipo1 > equipo2) {
        console.log("Gana el equipo el equipo 1");
    }
    else if (equipo1 < equipo2) {
        console.log("Gana el equipo 2");
    }
    else {
        console.log("Empate");
    }
}
jugar(alianza, cristal);
