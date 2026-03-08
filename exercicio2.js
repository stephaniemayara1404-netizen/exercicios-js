let nota1 = parseFloat(prompt("Digite a Nota 1:"));
let nota2 = parseFloat(prompt("Digite a Nota 2:"));
let nota3 = parseFloat(prompt("Digite a Nota 3:"));
let nota4 = parseFloat(prompt("Digite a Nota 4:"));

let mediaFinal = (nota1 + nota2 + nota3 + nota4) / 4;

alert("Média final: " + mediaFinal.toFixed(1));
console.log("Média final:", mediaFinal.toFixed(1));