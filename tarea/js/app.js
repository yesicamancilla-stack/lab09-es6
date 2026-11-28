// Importación de módulos
import { curso, estudiantes } from "./datos.js";
import reporte from "./calculos.js";

// Spread de objeto
const nuevo = {
    ...estudiantes[0],
    nombre: "Ana María"
};

// Spread de arreglo
const todos = [...estudiantes, nuevo];

// Mostrar el curso
console.log(`Curso: ${curso}`);

document.querySelector("#curso").textContent = `Curso: ${curso}`;

// Mostrar los reportes
const lista = document.querySelector("#reportes");

todos.forEach(estudiante => {
    const resultado = reporte(estudiante);

    console.log(resultado);

    const li = document.createElement("li");
    li.textContent = resultado;
    lista.appendChild(li);
});