# Lógica de Programación 1 – Ordenar tres números

Este proyecto pide tres números al usuario mediante `prompt`, valida que sean numéricos y:
- Identifica el **menor**, **centro** y **mayor**.
- Muestra los números **de mayor a menor** y **de menor a mayor**.
- Detecta si **los tres números son iguales**.
- Imprime los resultados **en la consola** y también **en el DOM**.


## 🧠 Algoritmo (explicado fácil)
1. Pedir 3 valores con `prompt`.
2. Convertir cada valor a número con `Number(...)`.
3. Si alguno no es número (`Number.isNaN(...)`), mostrar error.
4. Si los tres son iguales, informarlo y mostrar los órdenes (serán iguales).
5. Si no:
   - Ordenar de **mayor a menor** con `.sort((a,b) => b - a)`.
   - **Invertir** para obtener **menor a mayor**.
   - Tomar:
     - `const menor = Math.min(n1, n2, n3)`
     - `const mayor = Math.max(n1, n2, n3)`
     - `const centro = asc[1]`
   - Imprimir resultados.

## Generation México CH59
Nombre: Dante Roberto Reyna López