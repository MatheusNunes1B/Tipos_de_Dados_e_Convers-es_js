let array = [String, Number, Boolean, BigInt, undefined, Symbol, null];
console.log(array)

let string = String;
let numero = Number;
let booleano = Boolean;
let bigInt = BigInt;
let indefinido = undefined;
let symboll = Symbol("");
let nulo = null;

console.log(string);
console.log(numero);
console.log(booleano);
console.log(bigInt);
console.log(indefinido);
console.log(symboll);
console.log(nulo);

if (typeof symboll === "symbol") {
  console.log("É um símbolo!");
}