// Somar dois números
function somarDoisNumeros(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;
}

// Calcular média de dois números usando a função de soma
function calcularMediaDeDoisNumeros(valor1, valor2) {
    // 1. Soma todos os valores
    const resultadoDaSoma = somarDoisNumeros(valor1, valor2);

    // 2. Divide pela quantidade de números passados
    const resultadoDaMedia = resultadoDaSoma / 2;

    // 3. Retorna o resultado
    return resultadoDaMedia;
}

// Exportar funções
module.exports = {
    somarDoisNumeros,
    calcularMediaDeDoisNumeros
};
