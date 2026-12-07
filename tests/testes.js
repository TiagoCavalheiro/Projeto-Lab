// ============================================================================
// tests/testes.js
// Testes automaticos da logica de classificacao, validacao e estatisticas (RNF.11).
// Correr com: node tests/testes.js
// ============================================================================

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const Logica = require("../logica.js");

const caminhoDados = path.join(__dirname, "..", "dados.json");
const dados = JSON.parse(fs.readFileSync(caminhoDados, "utf-8"));

let totalTestes = 0;

function testar(nome, funcao) {
  totalTestes++;
  funcao();
  console.log("OK - " + nome);
}

// 1. Validar dados.json oficial
testar("dados.json oficial e valido e alcanca todos os 16 generos", function () {
  const resultado = Logica.validarDados(dados);
  assert.strictEqual(resultado.valido, true, "Erros: " + resultado.erros.join("; "));
  assert.strictEqual(dados.familias.length, 4);
  assert.strictEqual(dados.generos.length, 16);
  assert.strictEqual(dados.cenarios.length, 16);
});

// 2. Testar caminhos na arvore dicotomica
testar("caminho Sim -> Nao -> Nao -> Nao -> Sim chega a Tiros (FPS e TPS) em 5 passos", function () {
  const estado = Logica.criarClassificacao(dados);
  Logica.responderPasso(dados, estado, "sim");
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "sim");
  assert.strictEqual(estado.generoFinalId, "tiros");
  assert.strictEqual(estado.passos.length, 5);
});

testar("caminho Nao -> Nao -> Nao -> Nao -> Nao chega a Sandbox em 5 passos", function () {
  const estado = Logica.criarClassificacao(dados);
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "nao");
  Logica.responderPasso(dados, estado, "nao");
  assert.strictEqual(estado.generoFinalId, "sandbox");
  assert.strictEqual(estado.passos.length, 5);
});

testar("variacoes de perguntas mantem coerencia ao recuar no mesmo cenario", function () {
  const estado = Logica.criarClassificacao(dados);
  const texto1 = Logica.obterPerguntaDoNo(dados, estado, "n1");
  assert.ok(dados.arvore.nos.n1.perguntas.includes(texto1));
  Logica.responderPasso(dados, estado, "sim");
  Logica.recuarPasso(estado);
  const textoDepois = Logica.obterPerguntaDoNo(dados, estado, "n1");
  assert.strictEqual(textoDepois, texto1);
});

// 3. Testar recuar decisao (RF.6)
testar("recuar decisao volta exatamente ao no anterior", function () {
  const estado = Logica.criarClassificacao(dados);
  Logica.responderPasso(dados, estado, "sim");
  assert.strictEqual(estado.noAtualId, "n2");
  const recuou = Logica.recuarPasso(estado);
  assert.strictEqual(recuou, true);
  assert.strictEqual(estado.noAtualId, "n1");
  assert.strictEqual(estado.passos.length, 0);
});

// 4. Testar baralhar sem repeticao (RF.3)
testar("baralharLista mantem os 16 cenarios sem repeticao", function () {
  const baralhados = Logica.baralharLista(dados.cenarios);
  assert.strictEqual(baralhados.length, dados.cenarios.length);
  const idsUnicos = new Set(baralhados.map(function (c) { return c.id; }));
  assert.strictEqual(idsUnicos.size, dados.cenarios.length);
});

// 5. Testar rejeicao de JSON invalido (RF.13 e RNF.8)
testar("validador rejeita folha que aponta para genero inexistente", function () {
  const copia = JSON.parse(JSON.stringify(dados));
  copia.arvore.nos.n4_a.sim = { genero: "genero-inventado" };
  const resultado = Logica.validarDados(copia);
  assert.strictEqual(resultado.valido, false);
  assert.ok(resultado.erros.length > 0);
});

testar("validador rejeita no sem duas respostas", function () {
  const copia = JSON.parse(JSON.stringify(dados));
  delete copia.arvore.nos.n1.nao;
  const resultado = Logica.validarDados(copia);
  assert.strictEqual(resultado.valido, false);
});

// 6. Testar calculo de estatisticas e pontuacao (RF.10)
testar("calcularPontosCenario da 100 sem dicas, tira 30 por dica (minimo 0) e 0 ao errar", function () {
  assert.strictEqual(Logica.calcularPontosCenario(true, 0), 100);
  assert.strictEqual(Logica.calcularPontosCenario(true, 1), 70);
  assert.strictEqual(Logica.calcularPontosCenario(true, 2), 40);
  assert.strictEqual(Logica.calcularPontosCenario(true, 3), 10);
  assert.strictEqual(Logica.calcularPontosCenario(true, 4), 0);
  assert.strictEqual(Logica.calcularPontosCenario(false, 0), 0);
  assert.strictEqual(Logica.calcularPontosCenario(false, 2), 0);
});

testar("calcularEstatisticas calcula totais, pontos e percentagens por familia corretamente", function () {
  const registos = [
    { generoCorretoId: "tiros", correto: true, dicasUsadas: 0 },
    { generoCorretoId: "luta", correto: false, dicasUsadas: 0 },
    { generoCorretoId: "puzzle", correto: true, dicasUsadas: 2 },
    { generoCorretoId: "sandbox", correto: true, dicasUsadas: 1 }
  ];

  const est = Logica.calcularEstatisticas(dados, registos);
  assert.strictEqual(est.total, 4);
  assert.strictEqual(est.corretos, 3);
  assert.strictEqual(est.pontos, 210);
  assert.strictEqual(est.percentagemAcerto, 75);

  const acao = est.porFamilia.find(function (f) { return f.id === "acao"; });
  const desportoOutros = est.porFamilia.find(function (f) { return f.id === "desporto-outros"; });
  assert.strictEqual(acao.total, 2);
  assert.strictEqual(acao.percentagemTotal, 50);
  assert.strictEqual(acao.percentagemAcerto, 50);
  assert.strictEqual(desportoOutros.total, 2);
  assert.strictEqual(desportoOutros.percentagemTotal, 50);
  assert.strictEqual(desportoOutros.percentagemAcerto, 100);
});

console.log("\nTodos os " + totalTestes + " testes passaram.");
