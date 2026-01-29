let cristal:number = 4;
let alianza:number = 4;


function jugar(equipo1:number, equipo2:number): void {

   
    if(equipo1 > equipo2){
        console.log(`Gana el equipo el equipo 1`);
    }
    else if(equipo1 < equipo2){
        console.log("Gana el equipo 2");
    }
    else{
        console.log("Empate");
    }   

}

jugar(cristal, alianza);