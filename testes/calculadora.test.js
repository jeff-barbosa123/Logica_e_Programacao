// Importa as funções do arquivo Calculadora.js
const { somarDoisNumeros, calcularMediaDeDoisNumeros } = require('../src/calculadora');

// Usa a função de soma
const resultadoDaSoma = somarDoisNumeros(5, 3);
console.log("Resultado da soma:", resultadoDaSoma); // Esperado: 8

// Usa a função de média
const resultadoDaMedia = calcularMediaDeDoisNumeros(10, 20);
console.log("Resultado da média:", resultadoDaMedia); // Esperado: 4