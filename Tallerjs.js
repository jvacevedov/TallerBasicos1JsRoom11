const prompt = require('prompt-sync')();
// Integrantes: Nathaly Pulido Garzón, Jhan Carlos Aldana , Jessica Acevedo
// LABORATORIO JAVASCRIPT
// ROOM -11
// Ejercicio 1
function calcularPropina(total, porcentaje) {
let propina = total * porcentaje / 100;
return total + propina;
}
let cuenta = prompt("Ingrese el valor de la cuenta:");
let porcentaje = prompt("Ingrese el porcentaje de la propina:");
cuenta = parseFloat(cuenta);
porcentaje = parseFloat(porcentaje);
console.log("El total a pagar es: $" + calcularPropina(cuenta, porcentaje));

// Ejercicio 2
function validarContraseña(contraseña) {
if (contraseña.length < 8) {
return false;
}
let tieneNumero = false;
let tieneMayuscula = false;
for (let i = 0; i < contraseña.length; i++) {
let caracter = contraseña[i];
// Verificar si es número
if (caracter >= '0' && caracter <= '9') {
tieneNumero = true;
}
// Verificar si es mayúscula
if (caracter >= 'A' && caracter <= 'Z') {
tieneMayuscula = true;
}
}
return tieneNumero && tieneMayuscula;
}
contraseña="12A"
console.log(validarContraseña(contraseña))

// Ejercicio 3
const inventario = [ 
{ nombre: "Camisa", precio: 20 }, 
{ nombre: "Zapatos", precio: 50 }
];

let producto = prompt("Ingrese su producto:");
function buscarProducto(producto,inventario){
    for (let i = 0; i < inventario.length; i++){
        if (inventario[i].nombre==producto){
            return inventario[i]
        }    
    }
    return null
}
console.log(buscarProducto(producto,inventario))

// Ejercicio 4
let entrada = prompt("Ingresa las notas separadas por comas: ");
let notas = entrada.split(",");
function promedioNotas(notas){
  let sumatoriaNotas = 0;
  for (let i = 0; i < notas.length; i++) {
    sumatoriaNotas += parseFloat(notas[i]);
  }
  let promedio = sumatoriaNotas / notas.length;
  return promedio.toFixed(2);
}
console.log("Promedio:", promedioNotas(notas));
// Ejercicio 5
const usuarios = [ 
{ nombre: "Ana", edad: 25 }, 
{ nombre: "Rosa", edad: 50 }
];

edadMinima=18
function filtrarUsuarios(usuarios,edadMinima){
    let resultado=[];
    for (let i=0; i < usuarios.length; i++){
        if(usuarios[i].edad>=edadMinima){
            resultado.push(usuarios[i]);
        }
    }
    return resultado;
}
let filtrados = filtrarUsuarios(usuarios, edadMinima);
console.log("Usuarios que cumplen:");
console.log(filtrados);
//Ejercicio 6
//Crea una función contarPalabras(texto) que retorne el número de palabras en un string (separadas por espacios).
function contarPalabras(texto) {
  let contador = 0;
  let enPalabra = false;
 
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] !== " " && enPalabra === false) {
      contador++;
      enPalabra = true;
    } else if (texto[i] === " ") {
      enPalabra = false;
    }
  }
  return contador;
}
//Ejercicio 7
function retirarDinero() {
  let saldo = parseFloat(prompt("Ingresa tu saldo actual: "));
  let monto = parseFloat(prompt("Ingresa el monto a retirar: "));
  if (monto <= saldo) {
    let nuevoSaldo = saldo - monto;
    console.log("Retiro exitoso. Nuevo saldo: " + nuevoSaldo);
  } else {
    console.log("Fondos insuficientes");
  }
}
retirarDinero();
//Ejercicio 8

function convertirMoneda() {
  let monto = parseFloat(prompt("Ingresa el monto en COP: "));
  let monedaDestino = prompt("¿A qué moneda deseas convertir? (USD/EUR): ");
 
  let resultado;
 
  if (monedaDestino === "USD") {
    resultado = monto / 4000; // tasa ejemplo
    console.log("Equivale a USD: " + resultado.toFixed(2));
  } 
  else if (monedaDestino === "EUR") {
    resultado = monto / 4500; // tasa ejemplo
    console.log("Equivale a EUR: " + resultado.toFixed(2));
  } 
  else {
    console.log("Moneda no válida");
  }
}
 
convertirMoneda();