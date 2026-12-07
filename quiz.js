// ============================================================================
// quiz.js
// Controla a sessao de classificacao em quiz.html usando as funcoes de logica.js.
// ============================================================================

const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_REGRAS_JSON = "gamelens_dados_json";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

let dados = null;
let cenariosSessao = [];
let indiceCenario = 0;
let classificacao = null;
let registosSessao = [];
let idSessaoAtual = null;

// Ler perfil obrigatorio (nome e alcunha) via hash (#perfil=...) ou armazenamento local
function lerPerfilObrigatorio() {
  let perfil = null;

  try {
    if (window.location.hash && window.location.hash.indexOf("#perfil=") === 0) {
      perfil = JSON.parse(decodeURIComponent(window.location.hash.slice(8)));
      if (perfil && perfil.name && perfil.nickname) {
        const storage = perfil.remember === false ? sessionStorage : localStorage;
        storage.setItem("gamelens_session", JSON.stringify(perfil));
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
  } catch (erro) {
    perfil = null;
  }

  if (!perfil) {
    try {
      perfil = JSON.parse(
        localStorage.getItem("gamelens_session") ||
        sessionStorage.getItem("gamelens_session") ||
        "null"
      );
    } catch (erro) {
      perfil = null;
    }
  }

  if (!perfil || !perfil.name || !perfil.nickname) {
    window.location.replace("login.html?next=quiz.html");
    return null;
  }

  return perfil;
}

const perfilAtual = lerPerfilObrigatorio();
const nomeUtilizador = perfilAtual ? perfilAtual.nickname : "";
const nomeCompletoUtilizador = perfilAtual ? perfilAtual.name : "";

if (perfilAtual) {
  document.querySelector("#profileLabel").textContent = "Bem-vindo, " + nomeUtilizador;
  try {
    const hashPerfil = "#perfil=" + encodeURIComponent(JSON.stringify(perfilAtual));
    const linksInicio = document.querySelectorAll('a[href^="index.html"]');
    for (let i = 0; i < linksInicio.length; i++) {
      linksInicio[i].setAttribute("href", "index.html" + hashPerfil);
    }
  } catch (erro) {
    // Ignorar
  }
}

function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Carregar dados.json (ou regras personalizadas validadas)
async function carregarDados() {
  const guardado = localStorage.getItem(CHAVE_REGRAS_JSON);
  if (guardado) {
    try {
      const jsonGuardado = JSON.parse(guardado);
      if (Logica.validarDados(jsonGuardado).valido) {
        return jsonGuardado;
      }
    } catch (erro) {
      localStorage.removeItem(CHAVE_REGRAS_JSON);
    }
  }

  try {
    const resposta = await fetch("dados.json");
    if (!resposta.ok) throw new Error("Erro ao ler dados.json");
    return await resposta.json();
  } catch (erro) {
    return window.DADOS_PADRAO;
  }
}

// Iniciar uma nova sessao baralhando os 16 cenarios (RF.3)
function iniciarSessao() {
  cenariosSessao = Logica.baralharLista(dados.cenarios);
  indiceCenario = 0;
  registosSessao = [];
  idSessaoAtual = "sessao_" + Date.now();
  classificacao = Logica.criarClassificacao(dados);

  document.querySelector("#resultsStage").classList.add("d-none");
  document.querySelector("#quizStage").classList.remove("d-none");

  mostrarCenarioAtual();
}

function mostrarCenarioAtual() {
  const cenario = cenariosSessao[indiceCenario];
  const numero = indiceCenario + 1;
  const total = cenariosSessao.length;

  document.querySelector("#scenarioCount").textContent = "Jogo misterioso " + numero + " de " + total;
  document.querySelector("#progressBar").style.width = Math.round((numero / total) * 100) + "%";

  document.querySelector("#scenarioTitle").textContent = "Jogo misterioso #" + numero;
  document.querySelector("#scenarioText").textContent = cenario.texto;

  document.querySelector("#candidatesBar").classList.remove("d-none");
  document.querySelector("#questionCard").classList.remove("d-none");
  document.querySelector("#scenarioResultCard").classList.add("d-none");

  mostrarPerguntaAtual();
}

function mostrarPerguntaAtual() {
  const noAtual = dados.arvore.nos[classificacao.noAtualId];
  const numeroDecisao = classificacao.passos.length + 1;
  const textoPergunta = Logica.obterPerguntaDoNo(dados, classificacao, classificacao.noAtualId);

  document.querySelector("#stepCount").textContent = "Pergunta " + numeroDecisao;
  document.querySelector("#questionStep").textContent = "Pergunta " + numeroDecisao;
  document.querySelector("#questionText").textContent = textoPergunta;
  document.querySelector("#hintText").textContent = noAtual.dica || "Observa com atenção o objetivo principal descrito no cenário.";
  document.querySelector("#hintBox").open = false;

  // Mostrar os generos que ainda sao possiveis (16 -> 8 -> 4 -> 2)
  const possiveis = Logica.obterGenerosPossiveis(dados, classificacao.noAtualId);
  document.querySelector("#candidatesCount").textContent = possiveis.length + " restantes";
  let htmlChips = "";
  for (let i = 0; i < possiveis.length; i++) {
    htmlChips += '<span class="candidate-chip">' + escaparHtml(possiveis[i].nome) + "</span>";
  }
  document.querySelector("#candidatesChips").innerHTML = htmlChips;

  const semPassos = classificacao.passos.length === 0;
  document.querySelector("#backButton").disabled = semPassos;
  document.querySelector("#restartButton").disabled = semPassos;
}

function responder(valor) {
  if (classificacao.generoFinalId !== null) return;

  Logica.responderPasso(dados, classificacao, valor);

  if (classificacao.generoFinalId !== null) {
    guardarRegistoDoCenario();
    mostrarResultadoDoCenario();
  } else {
    mostrarPerguntaAtual();
  }
}

function guardarRegistoDoCenario() {
  const cenario = cenariosSessao[indiceCenario];
  const identificado = Logica.encontrarGenero(dados, classificacao.generoFinalId);
  const correto = Logica.encontrarGenero(dados, cenario.generoCorreto);
  const acertou = identificado.id === correto.id;

  const hora = new Date().toLocaleTimeString("pt-PT", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  registosSessao.push({
    cenarioId: cenario.id,
    cenarioTitulo: cenario.titulo,
    generoIdentificadoId: identificado.id,
    generoIdentificadoNome: identificado.nome,
    generoCorretoId: correto.id,
    generoCorretoNome: correto.nome,
    familiaNome: Logica.nomeDaFamilia(dados, correto.familia),
    percurso: classificacao.passos.slice(),
    correto: acertou,
    hora: hora
  });

  guardarSessaoNoHistorico();
}

// Guarda ou atualiza a sessao atual em localStorage e window.name (funciona tambem em file://)
function lerHistoricoAtual() {
  const mapa = {};
  const resultado = [];

  function juntar(lista) {
    if (!Array.isArray(lista)) return;
    for (let i = 0; i < lista.length; i++) {
      const item = lista[i];
      if (!item || typeof item !== "object" || !(Number(item.total) > 0)) continue;
      const chave = item.id || (item.data + "|" + item.utilizador + "|" + item.total + "|" + item.corretos);
      if (!mapa[chave]) {
        mapa[chave] = true;
        resultado.push(item);
      }
    }
  }

  try {
    juntar(JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]"));
  } catch (erro) {
    // Ignorar se localStorage nao estiver acessivel
  }

  try {
    if (typeof window.name === "string" && window.name.indexOf(PREFIXO_WINDOW_NAME) === 0) {
      juntar(JSON.parse(window.name.slice(PREFIXO_WINDOW_NAME.length)));
    }
  } catch (erro) {
    // Ignorar se window.name tiver outro conteudo
  }

  return resultado;
}

function guardarSessaoNoHistorico() {
  if (registosSessao.length === 0) return;

  const est = Logica.calcularEstatisticas(dados, registosSessao);
  const registosCompactos = registosSessao.map(function (r) {
    return {
      cenarioTitulo: r.cenarioTitulo,
      familiaNome: r.familiaNome,
      generoIdentificadoNome: r.generoIdentificadoNome,
      generoCorretoNome: r.generoCorretoNome,
      correto: r.correto,
      hora: r.hora
    };
  });

  const entrada = {
    id: idSessaoAtual,
    data: new Date().toLocaleString("pt-PT"),
    utilizador: nomeUtilizador,
    nomeCompleto: nomeCompletoUtilizador,
    total: est.total,
    corretos: est.corretos,
    percentagemAcerto: est.percentagemAcerto,
    porFamilia: est.porFamilia,
    registos: registosCompactos
  };

  const historico = lerHistoricoAtual();
  const indiceExistente = historico.findIndex(function (item) {
    return item && item.id === idSessaoAtual;
  });

  if (indiceExistente >= 0) {
    historico[indiceExistente] = entrada;
  } else {
    historico.unshift(entrada);
  }

  const listaFinal = historico.slice(0, 30);

  try {
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(listaFinal));
  } catch (erro) {
    // Ignorar se o navegador bloquear localStorage
  }

  try {
    window.name = PREFIXO_WINDOW_NAME + JSON.stringify(listaFinal);
  } catch (erro) {
    // Ignorar
  }

  // Atualizar links de regresso ao inicio com a sessao e o perfil no hash (funciona sempre, mesmo em file://)
  try {
    const pacoteHash = {
      sessao: entrada,
      perfil: perfilAtual
    };
    const hashVolta = "#volta=" + encodeURIComponent(JSON.stringify(pacoteHash));
    const linksInicio = document.querySelectorAll('a[href^="index.html"]');
    for (let i = 0; i < linksInicio.length; i++) {
      linksInicio[i].setAttribute("href", "index.html" + hashVolta);
    }
  } catch (erro) {
    // Ignorar
  }
}

function mostrarResultadoDoCenario() {
  const registo = registosSessao[registosSessao.length - 1];
  const genero = Logica.encontrarGenero(dados, registo.generoIdentificadoId);

  document.querySelector("#candidatesBar").classList.add("d-none");
  document.querySelector("#questionCard").classList.add("d-none");
  document.querySelector("#scenarioResultCard").classList.remove("d-none");

  const feedback = document.querySelector("#scenarioFeedback");
  if (registo.correto) {
    feedback.className = "scenario-feedback is-correct";
    feedback.textContent = "Correto. O género identificado coincide com o cenário.";
  } else {
    feedback.className = "scenario-feedback is-wrong";
    feedback.textContent =
      "Não coincide. Identificaste " + registo.generoIdentificadoNome +
      ", mas este cenário é " + registo.generoCorretoNome + ".";
  }

  document.querySelector("#resultFamilyLabel").textContent =
    "Família: " + Logica.nomeDaFamilia(dados, genero.familia);
  document.querySelector("#resultGenreName").textContent = genero.nome;
  document.querySelector("#resultGenreDescription").textContent = genero.descricao;

  let htmlCarac = "";
  for (let i = 0; i < genero.caracteristicas.length; i++) {
    htmlCarac += "<li>" + escaparHtml(genero.caracteristicas[i]) + "</li>";
  }
  document.querySelector("#resultCharacteristics").innerHTML = htmlCarac;

  let htmlEx = "";
  for (let i = 0; i < genero.exemplos.length; i++) {
    htmlEx += "<li>" + escaparHtml(genero.exemplos[i]) + "</li>";
  }
  document.querySelector("#resultExamples").innerHTML = htmlEx;

  const ultimo = indiceCenario >= cenariosSessao.length - 1;
  document.querySelector("#nextScenarioButton").textContent = ultimo ? "Ver resumo final" : "Próximo cenário";
}

function proximoCenario() {
  if (indiceCenario >= cenariosSessao.length - 1) {
    terminarSessao();
    return;
  }
  indiceCenario++;
  classificacao = Logica.criarClassificacao(dados);
  mostrarCenarioAtual();
}

// Mostrar resumo, grafico e tabela (RF.2, RF.10, RF.11)
function terminarSessao() {
  const est = Logica.calcularEstatisticas(dados, registosSessao);
  guardarSessaoNoHistorico();

  document.querySelector("#quizStage").classList.add("d-none");
  document.querySelector("#resultsStage").classList.remove("d-none");

  document.querySelector("#summaryScoreTitle").textContent = est.percentagemAcerto + "% de acerto";
  document.querySelector("#resultSummary").textContent =
    "Utilizador: " + nomeUtilizador + " | " + est.corretos + " corretos em " + est.total + " cenários classificados.";
  document.querySelector("#summaryCorrectCount").textContent = est.corretos + " / " + est.total + " corretos";
  document.querySelector("#summaryPercent").textContent = est.percentagemAcerto + "%";
  document.querySelector("#answeredCount").textContent = est.total + " cenários";
  document.querySelector("#topResultBar").style.width = est.percentagemAcerto + "%";

  // Grafico por familia de generos
  let htmlGrafico = "";
  for (let i = 0; i < est.porFamilia.length; i++) {
    const fam = est.porFamilia[i];
    htmlGrafico +=
      '<div class="ranking-row">' +
      '<span class="ranking-name" title="' + escaparHtml(fam.nome) + '">' + escaparHtml(fam.nome) + " (" + fam.corretos + "/" + fam.total + ")</span>" +
      '<div class="ranking-track"><div style="width:' + fam.percentagemTotal + '%"></div></div>' +
      '<span class="ranking-value">' + fam.percentagemTotal + "%</span>" +
      "</div>";
  }
  document.querySelector("#familyChartList").innerHTML = htmlGrafico;

  // Tabela de observacoes
  const tbody = document.querySelector("#observationsTableBody");
  if (registosSessao.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">Nenhum cenário foi classificado nesta sessão.</td></tr>';
    return;
  }

  let htmlObs = "";
  for (let i = 0; i < registosSessao.length; i++) {
    const reg = registosSessao[i];
    htmlObs +=
      "<tr>" +
      "<td>" + escaparHtml(reg.cenarioTitulo) + "</td>" +
      "<td>" + escaparHtml(reg.generoIdentificadoNome) + "</td>" +
      "<td>" + escaparHtml(reg.generoCorretoNome) + "</td>" +
      '<td class="' + (reg.correto ? "text-ok" : "text-wrong") + '">' + (reg.correto ? "Correto" : "Incorreto") + "</td>" +
      "<td>" + escaparHtml(reg.hora) + "</td>" +
      "</tr>";
  }
  tbody.innerHTML = htmlObs;
}

// Exportacao em PDF, JSON ou CSV (RF.12)
function descarregarFicheiro(nome, conteudo, tipo) {
  const blob = new Blob([conteudo], { type: tipo });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = nome;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportarResultados() {
  const formato = document.querySelector("#exportFormat").value;
  const est = Logica.calcularEstatisticas(dados, registosSessao);

  if (formato === "json") {
    const pacote = {
      utilizador: nomeUtilizador,
      data: new Date().toISOString(),
      estatisticas: est,
      registos: registosSessao
    };
    descarregarFicheiro("gamelens-resultados.json", JSON.stringify(pacote, null, 2), "application/json");
    return;
  }

  if (formato === "csv") {
    const linhas = [
      ["Cenario", "Familia", "Genero identificado", "Genero correto", "Correto", "Hora", "Percurso"]
    ];
    for (let i = 0; i < registosSessao.length; i++) {
      const reg = registosSessao[i];
      const percurso = reg.percurso
        .map(function (p) { return p.pergunta + " (" + p.resposta + ")"; })
        .join(" > ");
      linhas.push([
        reg.cenarioTitulo,
        reg.familiaNome,
        reg.generoIdentificadoNome,
        reg.generoCorretoNome,
        reg.correto ? "Sim" : "Nao",
        reg.hora,
        percurso
      ]);
    }
    const csv = linhas
      .map(function (linha) {
        return linha.map(function (v) { return '"' + String(v).replaceAll('"', '""') + '"'; }).join(",");
      })
      .join("\n");
    descarregarFicheiro("gamelens-resultados.csv", "\uFEFF" + csv, "text/csv;charset=utf-8");
    return;
  }

  // PDF via impressao limpa
  const janela = window.open("", "_blank", "width=900,height=700");
  if (!janela) {
    alert("Permite pop-ups no navegador para guardar o resumo em PDF.");
    return;
  }

  let linhasObs = "";
  for (let i = 0; i < registosSessao.length; i++) {
    const reg = registosSessao[i];
    linhasObs +=
      "<tr><td>" + escaparHtml(reg.cenarioTitulo) + "</td>" +
      "<td>" + escaparHtml(reg.generoIdentificadoNome) + "</td>" +
      "<td>" + escaparHtml(reg.generoCorretoNome) + "</td>" +
      "<td>" + (reg.correto ? "Correto" : "Incorreto") + "</td>" +
      "<td>" + escaparHtml(reg.hora) + "</td></tr>";
  }

  janela.document.write(
    '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Resultado GameLens</title>' +
    "<style>body{font-family:Arial,sans-serif;color:#111827;padding:36px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{padding:8px;border:1px solid #cbd5e1;text-align:left}th{background:#f1f5f9}</style>" +
    "</head><body><h1>Resumo da Sessão GameLens</h1>" +
    "<p><strong>Utilizador:</strong> " + escaparHtml(nomeUtilizador) +
    " | <strong>Classificados:</strong> " + est.total +
    " | <strong>Corretos:</strong> " + est.corretos +
    " | <strong>Acerto:</strong> " + est.percentagemAcerto + "%</p>" +
    "<table><thead><tr><th>Cenário</th><th>Identificado</th><th>Correto</th><th>Resultado</th><th>Hora</th></tr></thead>" +
    "<tbody>" + linhasObs + "</tbody></table></body></html>"
  );
  janela.document.close();
  janela.focus();
  janela.print();
}

// Ligar eventos dos botoes
document.querySelector("#yesButton").addEventListener("click", function () { responder("sim"); });
document.querySelector("#noButton").addEventListener("click", function () { responder("nao"); });
document.querySelector("#backButton").addEventListener("click", function () {
  if (Logica.recuarPasso(classificacao)) mostrarPerguntaAtual();
});
document.querySelector("#restartButton").addEventListener("click", function () {
  classificacao = Logica.criarClassificacao(dados);
  mostrarPerguntaAtual();
});
document.querySelector("#finishButton").addEventListener("click", terminarSessao);
document.querySelector("#nextScenarioButton").addEventListener("click", proximoCenario);
document.querySelector("#finishAfterResultButton").addEventListener("click", terminarSessao);
document.querySelector("#restartResultsButton").addEventListener("click", iniciarSessao);
document.querySelector("#exportButton").addEventListener("click", exportarResultados);

window.addEventListener("DOMContentLoaded", async function () {
  if (!perfilAtual) return;
  dados = await carregarDados();
  iniciarSessao();
});
