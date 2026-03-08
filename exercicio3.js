let salarioBruto = 2000.00;
let adicionalNoturno = 500.00;
let horasExtras = 100.00;
let descontos = 200.00;

let salarioLiquido = salarioBruto + adicionalNoturno + (horasExtras * 5) - descontos;

console.log("Salário Bruto: R$", salarioBruto.toFixed(2));
console.log("Adicional Noturno: R$", adicionalNoturno.toFixed(2));
console.log("Horas Extras: R$", horasExtras.toFixed(2));
console.log("Descontos: R$", descontos.toFixed(2));
console.log("Salário Líquido: R$", salarioLiquido.toFixed(2));