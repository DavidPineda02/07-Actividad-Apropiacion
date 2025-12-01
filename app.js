import { ejercicio1 } from "./js/app1.js";
import promptSync from "prompt-sync";
const prompt = promptSync();

let continuar = true;

while (continuar) {
    let opcion = parseInt(prompt(`
1. Gestión de pedidos con rest y destructuración.
2. Control de inventario con inmutabilidad y spread.
3. Registro de actividades con manejo de errores.
4. Mezcla de configuraciones con spread y destructuración.  
5. Actualización de perfiles con inmutabilidad + rest.
6. Análisis de ventas con destructuración profunda.
7. Evaluación de datos con try…catch + spread.
8. Fusión de colecciones y validación final.
0. Salir.

Digite la opción del ejercicio que desea: `));

    switch (opcion) {
        case 1:
            console.log("\n--- Ejecutando Ejercicio 1 ---\n");
            ejercicio1();
            console.log("\nEjercicio 1 completado.");
            prompt("Presione Enter para volver al menú...");
            break;

        case 2:
            console.log("\n--- Ejercicio 2 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 3:
            console.log("\n--- Ejercicio 3 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 4:
            console.log("\n--- Ejercicio 4 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 5:
            console.log("\n--- Ejercicio 5 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 6:
            console.log("\n--- Ejercicio 6 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 7:
            console.log("\n--- Ejercicio 7 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 8:
            console.log("\n--- Ejercicio 8 aún no implementado ---\n");
            prompt("Presione Enter para volver al menú...");
            break;

        case 0:
            console.log("\nGracias por usar el sistema. ¡Hasta luego!");
            continuar = false;
            break;

        default:
            console.log("\nOpción no válida. Por favor, elija una opción entre 0 y 8.");
            prompt("Presione Enter para intentar nuevamente...");
    }
}