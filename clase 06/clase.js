//ejercicio 1


let edad= 18;
let edadMinima= 18;

console.log("es mayor de edad", edad >= edadMinima);
console.log("es menor de edad", edad < edadMinima);

//ejercico 2

let temperatura= 30;

let tempMinima= 25;

console.log("activar aire acondiconado?", temperatura < tempMinima);
console.log("activar calefaccion?", temperatura > tempMinima);

//ejercicio 3

//captura fecha de ingreso

let fechaIngreso= new Date(`2018-07-18`);

//captura fecha actual

let fechaActual= new Date();

//creamos fecha de referencia de 5 años

let hace5años= new Date();

//setFullYear cambiara el valor de año, que se ha extraido de fecha actual usando el metodo de getFullYear -5 años (2025-5)

hace5años.setFullYear(fechaActual.getFullYear()-5);

//toDateString convierte un objeto Date a una cadena de texto 

console.log("Fecha de ingreso: ", fechaIngreso.toDateString());
console.log("Fecha de ingreso: ", fechaActual.toDateString());

console.log("fecha hace 5 años ", hace5años.toDateString());

console.log("Tienes mas de 5 años trabajando para la empresa? ", fechaIngreso < hace5años);


//ejercicio 4

let precio1=10;

let precio2=25;

let presupuesto= 100;

console.log( "precio 1 es mayor que precio 2? ", precio1 > precio2);
console.log("precio 2 es menor que precio 1? ",  precio2 < precio1);
console.log("precio 2 excede el presupuesto ", precio2 > presupuesto);
console.log("precio 1 excede el presupuesto ", precio1 > presupuesto);

//ejercicio 5

console.log("5 == 5´", 5 == "5");

//ejercicio 6

console.log("5 === 5´", 5 === "5");

//ejercicio 7

let edad1= 16;

let mensaje = edad1 >= 18? "Usted puede votar": "Usted no puede votar";

console.log(mensaje);

//ejercicio 8

let temp1=30;

let temp1Min=26;

let mensaje1= temp1 > temp1Min? "Activar calefaccion":"Activar Aire acondicionado";
console.log(mensaje1);