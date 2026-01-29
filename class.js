var EstudianteNuevo = /** @class */ (function () {
    function EstudianteNuevo(nombre, apellido, edad, cursos, notas) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.cursos = cursos;
        this.notas = notas;
    }
    EstudianteNuevo.prototype.saludar = function () {
        console.log("Hola, mi nombre es ".concat(this.nombre, " ").concat(this.apellido, ", tengo ").concat(this.edad, " a\u00F1os."));
        if (this.edad > 18) {
            console.log("Soy mayor de edad.");
        }
        else {
            console.log("Soy menor de edad.");
        }
        var promedio = this.notas.slice().reduce(function (a, b, c) { return a + b + c; }, 0) / this.notas.length;
        console.log("Mi promedio de notas es ".concat(promedio, "."));
    };
    return EstudianteNuevo;
}());
var alumno = new EstudianteNuevo("Carlos", "Lopez", 75, ["Matemáticas", "Física"], [85, 90, 10]);
console.log(alumno);
alumno.saludar();
