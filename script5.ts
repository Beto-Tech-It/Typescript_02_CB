type Estudiante = {
    nombre: string;
    apellido: string;
    edad: number;
    estado?: boolean | null;
}

let estudiante1: Estudiante = {
    nombre: "Juan",
    apellido: "Perez",
    edad: 20,
    estado: null
};

console.log(estudiante1);