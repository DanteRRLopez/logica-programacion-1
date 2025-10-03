// *Nombre: Dante Roberto Reyna López

/*
* SA-PLD1 - Práctica de Comparación de Números

1. Debe solicitar al usuario 3 números por prompt y guardarlos en sus respectivas variables.
2. Debe analizar los números, identificar cual es el número mayor, el número del centro y el número menor.
3. Debe imprimir los números por consola o por el DOM ordenados de mayor a menor, y de menor a mayor.
4. Debe ser capaz de identificar si los números son iguales e imprimir un mensaje por consola o por el DOM diciendo que los números son iguales.
*/

const salida = document.getElementById("salida");

// 1. Pedir los números
const n1 = Number(prompt("Introduce el primer número"));
const n2 = Number(prompt("Introduce el segundo número"));
const n3 = Number(prompt("Introduce el tercer número"));

function imprimir(mensaje) {
    console.log(mensaje);
    salida.innerHTML += mensaje + "<br>";

}


// 2. Analizar los números
if (Number.isNaN(n1) || Number.isNaN(n2) || Number.isNaN(n3)) {
    imprimir('Error: Debes ingresar solo números; usa punto para decimales');
} else {
    imprimir('Los números son: ' + n1 + ', ' + n2 + ' y ' + n3);


// 3. Ver si los números son iguales
    if (n1 === n2 && n2 === n3) {
        imprimir('Los números son iguales');
    } else {
        imprimir('Los números no son iguales');

    // Ordenar los números de mayor a menor
    const ascendente = [n1, n2, n3].sort((a, b) => b - a);
    imprimir('Los números ordenados de mayor a menor son: ' + ascendente);

    // Ordenar los números de menor a mayor
    
    const descendente = ascendente.slice().reverse();
    imprimir('Los números ordenados de menor a mayor son: ' + descendente);

    // Encontrar el número menor, el del centro y el mayor
    const menor = Math.min(n1, n2, n3);
    const mayor = Math.max(n1, n2, n3);
    const centro = ascendente[1];

    // Imprimir los números
    imprimir('El número menor es: ' + menor);
    imprimir('El número del centro es: ' + centro);
    imprimir('El número mayor es: ' + mayor);


    }

}
