class EstudianteNuevo {

    nombre: string;
    apellido: string;
    edad: number;
    cursos: string[];
    notas: number[];

     constructor(nombre:string, apellido:string, edad:number, cursos:string[],notas:number[]){
        this.nombre = nombre;       
        this.apellido = apellido;
        this.edad = edad;
        this.cursos = cursos;
        this.notas = notas;
    }

    saludar() {
        console.log(`Hola, mi nombre es ${this.nombre} ${this.apellido}, tengo ${this.edad} años.`);

        if(this.edad > 18){  
            console.log("Soy mayor de edad.");
        
    }
        else{
        console.log("Soy menor de edad.");
    }

    let promedio = this.notas.reduce((acc, nota) => acc + nota, 0) / this.notas.length;
    console.log(`Mi promedio de notas es ${promedio}.`);
}


}

let alumno = new EstudianteNuevo("Beto", "Lopez", 15 ,["Matemáticas", "Física"], [85, 90, 10]);

console.log(alumno);

alumno.saludar();


 