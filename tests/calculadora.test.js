const assert = require('assert');
const { somar } = require('../src/calculadora');

function testSomar() {
    try {
        assert.strictEqual(somar(5, 5), 10, 'Teste 1: 5 + 5 deve ser 10');
        assert.strictEqual(somar(-1, 1), 0, 'Teste 2: -1 + 1 deve ser 0');
        assert.strictEqual(somar(0, 0), 0, 'Teste 3: 0 + 0 deve ser 0');
        console.log('✔ Todos os testes de soma passaram!');
    } catch (error) {
        console.error('✖ Teste de soma falhou:');
        console.error(error.message);
        process.exit(1); // Encerra o processo com erro
    }
}

// Roda os testes
testSomar();
