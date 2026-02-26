// Operações básicas
const somar = (a, b) => a + b;
const subtrair = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => {
    if (b === 0) throw new Error("Divisão por zero");
    return a / b;
};

// Operações científicas
const raiz = (a) => {
    if (a < 0) throw new Error("Raiz negativa");
    return Math.sqrt(a);
};
const potencia = (a, b) => Math.pow(a, b);
const seno = (ang) => Math.sin(ang * Math.PI / 180);

module.exports = {
    somar,
    subtrair,
    multiplicar,
    dividir,
    raiz,
    potencia,
    seno
};