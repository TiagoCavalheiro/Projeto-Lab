const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_PERFIL = "gamelens_session";
const CHAVE_EM_CURSO = "gamelens_em_curso";
const CHAVE_JOGADORES = "gamelens_jogadores";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

let dados = null;
let cenariosSessao = [];
let indiceCenario = 0;
let classificacao = null;
let registosSessao = [];
let idSessaoAtual = null;
let perfilAtual = null;
let estadoRetomar = null;
const sessoesDaVisita = [];

function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Le perfil opcional ou partida a retomar vindos no hash (para funcionar em file://)
function processarEntrada() {
  const hash = window.location.hash || "";

  try {
    if (hash.startsWith("#retomar=")) {
      const pacote = JSON.parse(decodeURIComponent(hash.slice(9)));
      if (pacote && pacote.perfil && pacote.perfil.nickname) {
        perfilAtual = pacote.perfil;
        guardarPerfilLocal(perfilAtual);
      }
      if (pacote && pacote.emCurso) {
        estadoRetomar = pacote.emCurso;
      }
      limparHash();
    } else if (hash.startsWith("#perfil=")) {
      const p = JSON.parse(decodeURIComponent(hash.slice(8)));
      if (p && p.nickname) {
        perfilAtual = p;
        guardarPerfilLocal(perfilAtual);
      }
      limparHash();
    }
  } catch (erro) {}

  if (!perfilAtual) {
    try {
      const lido = JSON.parse(
        localStorage.getItem(CHAVE_PERFIL) ||
        sessionStorage.getItem(CHAVE_PERFIL) ||
        "null"
      );
      if (lido && lido.nickname) perfilAtual = lido;
    } catch (erro) {}
  }

  if (!estadoRetomar && window.location.search.includes("retomar=1")) {
    try {
      estadoRetomar = JSON.parse(localStorage.getItem(CHAVE_EM_CURSO) || "null");
    } catch (erro) {}
  }
}

function limparHash() {
  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  } catch (erro) {}
}

function guardarPerfilLocal(perfil) {
  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
    const storage = perfil.remember === false ? sessionStorage : localStorage;
    storage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
  } catch (erro) {}
}

function atualizarCabecalho() {
  const label = document.querySelector("#profileLabel");
  if (!label) return;
  label.textContent = perfilAtual ? "Bem-vindo, " + perfilAtual.nickname : "Jogador convidado";
}

function construirEstadoEmCurso() {
  if (!dados || !classificacao || cenariosSessao.length === 0) return null;
  if (!document.querySelector("#resultsStage").classList.contains("d-none")) return null;
  if (registosSessao.length === 0 && classificacao.passos.length === 0) return null;

  return {
    idSessaoAtual: idSessaoAtual,
    idsCenarios: cenariosSessao.map(function (c) { return c.id; }),
    indiceCenario: indiceCenario,
    classificacao: classificacao,
    registosSessao: registosSessao
  };
}

function guardarProgressoEmCurso() {
  const emCurso = construirEstadoEmCurso();
  try {
    if (emCurso) {
      localStorage.setItem(CHAVE_EM_CURSO, JSON.stringify(emCurso));
    } else {
      localStorage.removeItem(CHAVE_EM_CURSO);
    }
  } catch (erro) {}
  atualizarLinksInicio();
}

function limparProgressoEmCurso() {
  try {
    localStorage.removeItem(CHAVE_EM_CURSO);
  } catch (erro) {}
  atualizarLinksInicio();
}

function atualizarLinksInicio() {
  const pacote = {
    perfil: perfilAtual,
    sessoes: sessoesDaVisita,
    emCurso: construirEstadoEmCurso()
  };
  const hash = "#volta=" + encodeURIComponent(JSON.stringify(pacote));
  const links = document.querySelectorAll('a[href^="index.html"]');
  for (let i = 0; i < links.length; i++) {
    links[i].setAttribute("href", "index.html" + hash);
  }
}

async function carregarDados() {
  try {
    const resposta = await fetch("dados.json");
    if (!resposta.ok) throw new Error();
    return await resposta.json();
  } catch (erro) {
    return window.DADOS_PADRAO;
  }
}

function iniciarSessao() {
  cenariosSessao = Logica.baralharLista(dados.cenarios);
  indiceCenario = 0;
  registosSessao = [];
  idSessaoAtual = "sessao_" + Date.now();
  classificacao = Logica.criarClassificacao(dados);

  document.querySelector("#resultsStage").classList.add("d-none");
  document.querySelector("#quizStage").classList.remove("d-none");
  limparProgressoEmCurso();
  mostrarCenarioAtual();
}

function retomarSessao(salva) {
  const mapaCenarios = {};
  for (let i = 0; i < dados.cenarios.length; i++) {
    mapaCenarios[dados.cenarios[i].id] = dados.cenarios[i];
  }

  const restaurados = (salva.idsCenarios || [])
    .map(function (id) { return mapaCenarios[id]; })
    .filter(Boolean);

  if (restaurados.length === 0) {
    iniciarSessao();
    return;
  }

  cenariosSessao = restaurados;
  indiceCenario = Math.min(Number(salva.indiceCenario) || 0, cenariosSessao.length - 1);
  registosSessao = Array.isArray(salva.registosSessao) ? salva.registosSessao : [];
  idSessaoAtual = salva.idSessaoAtual || "sessao_" + Date.now();
  classificacao = salva.classificacao || Logica.criarClassificacao(dados);

  document.querySelector("#resultsStage").classList.add("d-none");
  document.querySelector("#quizStage").classList.remove("d-none");

  if (classificacao.generoFinalId !== null) {
    mostrarCenarioAtual();
    mostrarResultadoDoCenario();
  } else {
    mostrarCenarioAtual();
  }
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

  const possiveis = Logica.obterGenerosPossiveis(dados, classificacao.noAtualId);
  document.querySelector("#candidatesCount").textContent = possiveis.length + " restantes";
  document.querySelector("#candidatesChips").innerHTML = possiveis
    .map(function (g) { return '<span class="candidate-chip">' + escaparHtml(g.nome) + "</span>"; })
    .join("");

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
  guardarProgressoEmCurso();
}

function guardarRegistoDoCenario() {
  const cenario = cenariosSessao[indiceCenario];
  const identificado = Logica.encontrarGenero(dados, classificacao.generoFinalId);
  const correto = Logica.encontrarGenero(dados, cenario.generoCorreto);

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
    correto: identificado.id === correto.id,
    hora: hora
  });

  if (perfilAtual) {
    guardarSessaoNoHistorico(perfilAtual);
  }
}

function guardarSessaoNoHistorico(jogador) {
  if (registosSessao.length === 0 || !jogador || !jogador.nickname) return;

  const est = Logica.calcularEstatisticas(dados, registosSessao);
  const entrada = {
    id: idSessaoAtual,
    data: new Date().toLocaleString("pt-PT"),
    utilizador: jogador.nickname,
    nomeCompleto: jogador.name || "",
    total: est.total,
    corretos: est.corretos,
    percentagemAcerto: est.percentagemAcerto,
    porFamilia: est.porFamilia,
    registos: registosSessao.map(function (r) {
      return {
        cenarioTitulo: r.cenarioTitulo,
        familiaNome: r.familiaNome,
        generoIdentificadoNome: r.generoIdentificadoNome,
        generoCorretoNome: r.generoCorretoNome,
        correto: r.correto,
        hora: r.hora
      };
    })
  };

  let historico = [];
  try {
    const lido = JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]");
    if (Array.isArray(lido)) historico = lido;
  } catch (erro) {}

  const idx = historico.findIndex(function (item) { return item && item.id === idSessaoAtual; });
  if (idx >= 0) {
    historico[idx] = entrada;
  } else {
    historico.unshift(entrada);
  }

  const listaFinal = historico.slice(0, 50);
  try {
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(listaFinal));
  } catch (erro) {}
  try {
    window.name = PREFIXO_WINDOW_NAME + JSON.stringify(listaFinal);
  } catch (erro) {}

  const idxVisita = sessoesDaVisita.findIndex(function (item) { return item.id === idSessaoAtual; });
  if (idxVisita >= 0) {
    sessoesDaVisita[idxVisita] = entrada;
  } else {
    sessoesDaVisita.unshift(entrada);
  }

  atualizarLinksInicio();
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

  document.querySelector("#resultFamilyLabel").textContent = "Família: " + Logica.nomeDaFamilia(dados, genero.familia);
  document.querySelector("#resultGenreName").textContent = genero.nome;
  document.querySelector("#resultGenreDescription").textContent = genero.descricao;

  document.querySelector("#resultCharacteristics").innerHTML = genero.caracteristicas
    .map(function (c) { return "<li>" + escaparHtml(c) + "</li>"; })
    .join("");
  document.querySelector("#resultExamples").innerHTML = genero.exemplos
    .map(function (e) { return "<li>" + escaparHtml(e) + "</li>"; })
    .join("");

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
  guardarProgressoEmCurso();
}

function terminarSessao() {
  const est = Logica.calcularEstatisticas(dados, registosSessao);

  document.querySelector("#quizStage").classList.add("d-none");
  document.querySelector("#resultsStage").classList.remove("d-none");

  limparProgressoEmCurso();

  if (perfilAtual && registosSessao.length > 0) {
    guardarSessaoNoHistorico(perfilAtual);
  }

  const nomeMostrar = perfilAtual ? perfilAtual.nickname : "Jogador convidado";
  document.querySelector("#summaryScoreTitle").textContent = est.percentagemAcerto + "% de acerto";
  document.querySelector("#resultSummary").textContent =
    "Jogador: " + nomeMostrar + " | " + est.corretos + " corretos em " + est.total + " cenários classificados.";
  document.querySelector("#summaryCorrectCount").textContent = est.corretos + " / " + est.total + " corretos";
  document.querySelector("#summaryPercent").textContent = est.percentagemAcerto + "%";
  document.querySelector("#answeredCount").textContent = est.total + " cenários";
  document.querySelector("#topResultBar").style.width = est.percentagemAcerto + "%";

  const saveCard = document.querySelector("#saveScoreCard");
  if (saveCard) {
    saveCard.classList.toggle("d-none", registosSessao.length === 0);
    const nameInput = document.querySelector("#scoreNameInput");
    const nickInput = document.querySelector("#scoreNicknameInput");
    const status = document.querySelector("#saveScoreStatus");
    const feedback = document.querySelector("#saveScoreFeedback");
    feedback.hidden = true;

    if (perfilAtual) {
      nameInput.value = perfilAtual.name || "";
      nickInput.value = perfilAtual.nickname || "";
      status.textContent = "Guardado para " + perfilAtual.nickname + " · podes atribuir a outro jogador";
    } else {
      nameInput.value = "";
      nickInput.value = "";
      status.textContent = "Indica o teu nome e alcunha para entrar no ranking";
    }
  }

  document.querySelector("#familyChartList").innerHTML = est.porFamilia
    .map(function (fam) {
      return (
        '<div class="ranking-row">' +
        '<span class="ranking-name" title="' + escaparHtml(fam.nome) + '">' + escaparHtml(fam.nome) + " (" + fam.corretos + "/" + fam.total + ")</span>" +
        '<div class="ranking-track"><div style="width:' + fam.percentagemTotal + '%"></div></div>' +
        '<span class="ranking-value">' + fam.percentagemTotal + "%</span></div>"
      );
    })
    .join("");

  const tbody = document.querySelector("#observationsTableBody");
  if (registosSessao.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">Nenhum cenário foi classificado nesta sessão.</td></tr>';
    return;
  }

  tbody.innerHTML = registosSessao
    .map(function (reg) {
      return (
        "<tr><td>" + escaparHtml(reg.cenarioTitulo) + "</td>" +
        "<td>" + escaparHtml(reg.generoIdentificadoNome) + "</td>" +
        "<td>" + escaparHtml(reg.generoCorretoNome) + "</td>" +
        '<td class="' + (reg.correto ? "text-ok" : "text-wrong") + '">' + (reg.correto ? "Correto" : "Incorreto") + "</td>" +
        "<td>" + escaparHtml(reg.hora) + "</td></tr>"
      );
    })
    .join("");
}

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
  const nome = perfilAtual ? perfilAtual.nickname : "Jogador";

  if (formato === "json") {
    const pacote = {
      utilizador: nome,
      data: new Date().toISOString(),
      estatisticas: est,
      registos: registosSessao
    };
    descarregarFicheiro("gamelens-resultados.json", JSON.stringify(pacote, null, 2), "application/json");
    return;
  }

  if (formato === "csv") {
    const linhas = [["Cenario", "Familia", "Genero identificado", "Genero correto", "Correto", "Hora", "Percurso"]];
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

  const janela = window.open("", "_blank", "width=900,height=700");
  if (!janela) {
    alert("Permite pop-ups no navegador para guardar o resumo em PDF.");
    return;
  }

  const linhasObs = registosSessao
    .map(function (reg) {
      return (
        "<tr><td>" + escaparHtml(reg.cenarioTitulo) + "</td>" +
        "<td>" + escaparHtml(reg.generoIdentificadoNome) + "</td>" +
        "<td>" + escaparHtml(reg.generoCorretoNome) + "</td>" +
        "<td>" + (reg.correto ? "Correto" : "Incorreto") + "</td>" +
        "<td>" + escaparHtml(reg.hora) + "</td></tr>"
      );
    })
    .join("");

  janela.document.write(
    '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Resultado GameLens</title>' +
    "<style>body{font-family:Arial,sans-serif;color:#111827;padding:36px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{padding:8px;border:1px solid #cbd5e1;text-align:left}th{background:#f1f5f9}</style>" +
    "</head><body><h1>Resumo da Sessão GameLens</h1>" +
    "<p><strong>Utilizador:</strong> " + escaparHtml(nome) +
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

document.querySelector("#saveScoreForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const nome = document.querySelector("#scoreNameInput").value.trim();
  const alcunha = document.querySelector("#scoreNicknameInput").value.trim();
  const feedback = document.querySelector("#saveScoreFeedback");

  if (!nome || !alcunha) {
    feedback.className = "save-score-feedback is-error";
    feedback.textContent = "Preenche o nome e a alcunha para guardar no placar.";
    feedback.hidden = false;
    return;
  }

  perfilAtual = { name: nome, nickname: alcunha, remember: true };
  guardarPerfilLocal(perfilAtual);
  atualizarCabecalho();
  guardarSessaoNoHistorico(perfilAtual);

  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_JOGADORES) || "[]");
    const filtrada = Array.isArray(lista)
      ? lista.filter(function (j) { return j.nickname.trim().toLowerCase() !== alcunha.toLowerCase(); })
      : [];
    filtrada.unshift({ name: nome, nickname: alcunha });
    localStorage.setItem(CHAVE_JOGADORES, JSON.stringify(filtrada.slice(0, 8)));
  } catch (erro) {}

  const est = Logica.calcularEstatisticas(dados, registosSessao);
  document.querySelector("#resultSummary").textContent =
    "Jogador: " + alcunha + " | " + est.corretos + " corretos em " + est.total + " cenários classificados.";
  document.querySelector("#saveScoreStatus").textContent = "Atribuído a " + alcunha;
  feedback.className = "save-score-feedback";
  feedback.textContent = "Pontuação guardada no placar para " + alcunha + ".";
  feedback.hidden = false;
});

document.querySelector("#yesButton").addEventListener("click", function () { responder("sim"); });
document.querySelector("#noButton").addEventListener("click", function () { responder("nao"); });
document.querySelector("#backButton").addEventListener("click", function () {
  if (Logica.recuarPasso(classificacao)) {
    mostrarPerguntaAtual();
    guardarProgressoEmCurso();
  }
});
document.querySelector("#restartButton").addEventListener("click", function () {
  classificacao = Logica.criarClassificacao(dados);
  mostrarPerguntaAtual();
  guardarProgressoEmCurso();
});
document.querySelector("#finishButton").addEventListener("click", terminarSessao);
document.querySelector("#nextScenarioButton").addEventListener("click", proximoCenario);
document.querySelector("#newMatchAfterResultButton").addEventListener("click", iniciarSessao);
document.querySelector("#finishAfterResultButton").addEventListener("click", terminarSessao);
document.querySelector("#restartResultsButton").addEventListener("click", iniciarSessao);
document.querySelector("#exportButton").addEventListener("click", exportarResultados);

window.addEventListener("DOMContentLoaded", async function () {
  processarEntrada();
  atualizarCabecalho();
  dados = await carregarDados();

  if (estadoRetomar) {
    retomarSessao(estadoRetomar);
  } else {
    iniciarSessao();
  }
  atualizarLinksInicio();
});
