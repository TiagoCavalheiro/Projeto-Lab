const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_EM_CURSO = "gamelens_em_curso";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

let historicoAtual = [];

function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Em file://, os navegadores isolam o localStorage entre ficheiros HTML diferentes.
// Por isso recebemos as sessoes concluidas e o estado em curso atraves do hash do URL.
function processarHashInicial() {
  const hash = window.location.hash || "";
  let sessaoDoHash = null;

  try {
    if (hash.startsWith("#volta=")) {
      const pacote = JSON.parse(decodeURIComponent(hash.slice(7)));
      if (pacote && pacote.sessoes) {
        sessaoDoHash = pacote.sessoes;
      } else if (pacote && pacote.sessao) {
        sessaoDoHash = pacote.sessao;
      }
      if (pacote && "emCurso" in pacote) {
        guardarEmCursoLocal(pacote.emCurso);
      }
      limparHashUrl();
    } else if (hash.startsWith("#hist=")) {
      sessaoDoHash = JSON.parse(decodeURIComponent(hash.slice(6)));
      limparHashUrl();
    }
  } catch (erro) {}

  return sessaoDoHash;
}

function limparHashUrl() {
  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  } catch (erro) {}
}

function guardarEmCursoLocal(emCurso) {
  try {
    if (emCurso && Array.isArray(emCurso.idsCenarios) && emCurso.idsCenarios.length > 0) {
      localStorage.setItem(CHAVE_EM_CURSO, JSON.stringify(emCurso));
    } else {
      localStorage.removeItem(CHAVE_EM_CURSO);
    }
  } catch (erro) {}
}

function lerEmCursoAtual() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_EM_CURSO) || "null");
    if (salvo && Array.isArray(salvo.idsCenarios) && salvo.idsCenarios.length > 0) {
      return salvo;
    }
  } catch (erro) {}
  return null;
}

function atualizarBotaoContinuar() {
  const resumeBtn = document.querySelector("#resumeQuizButton");
  const startBtn = document.querySelector("#startQuizButton");
  if (!resumeBtn || !startBtn) return;

  const emCurso = lerEmCursoAtual();
  if (emCurso) {
    const feitos = Array.isArray(emCurso.registosSessao) ? emCurso.registosSessao.length : 0;
    const total = emCurso.idsCenarios.length;
    resumeBtn.hidden = false;
    resumeBtn.innerHTML = "Continuar partida (" + feitos + "/" + total + ") <span>→</span>";
    startBtn.innerHTML = "Nova partida <span>→</span>";
    startBtn.classList.add("is-secondary-action");
  } else {
    resumeBtn.hidden = true;
    startBtn.innerHTML = "Começar partida <span>→</span>";
    startBtn.classList.remove("is-secondary-action");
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

function desenharGeneros(dados) {
  const divCards = document.querySelector("#divCards");
  const genreCount = document.querySelector("#genreCount");
  if (!divCards) return;

  if (genreCount) genreCount.textContent = dados.generos.length + " categorias";

  let html = "";
  for (let i = 0; i < dados.generos.length; i++) {
    const genero = dados.generos[i];
    const numero = String(i + 1).padStart(2, "0");
    const familia = Logica.nomeDaFamilia(dados, genero.familia);
    const cenario = dados.cenarios.find(function (c) {
      return c.generoCorreto === genero.id;
    });

    const ilustracao = cenario ? cenario.ilustracao : "assets/generos/01-tiro.jpg";
    const alt = cenario ? cenario.alt : genero.nome;

    html +=
      '<article class="card">' +
      '<img src="' + escaparHtml(ilustracao) + '" alt="' + escaparHtml(alt) + '">' +
      '<div class="card-content">' +
      "<span>" + numero + " · " + escaparHtml(familia) + "</span>" +
      "<h3>" + escaparHtml(genero.nome) + "</h3>" +
      "</div></article>";
  }
  divCards.innerHTML = html;
}

function desenharCreditos(dados) {
  const box = document.querySelector("#creditsBox");
  if (!box || !dados.creditos) return;

  const grupo = dados.creditos.grupo || "";
  const alunos = Array.isArray(dados.creditos.alunos) ? dados.creditos.alunos : [];
  const nomes = alunos.length > 1
    ? alunos.slice(0, -1).join(", ") + " e " + alunos[alunos.length - 1]
    : alunos.join("");

  box.innerHTML =
    "<strong>" + escaparHtml(grupo) + "</strong>" +
    "<span>" + escaparHtml(nomes) + "</span>";
}

function guardarHistorico(lista) {
  try {
    if (lista.length > 0) {
      localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(lista));
    } else {
      localStorage.removeItem(CHAVE_HISTORICO);
    }
  } catch (erro) {}

  try {
    window.name = lista.length > 0 ? PREFIXO_WINDOW_NAME + JSON.stringify(lista) : "";
  } catch (erro) {}
}

function lerHistoricoSeguro(sessaoNova) {
  const vistos = {};
  const resultado = [];

  function juntar(lista) {
    if (!Array.isArray(lista)) return;
    for (let i = 0; i < lista.length; i++) {
      const item = lista[i];
      if (!item || typeof item !== "object" || !(Number(item.total) > 0)) continue;

      const total = Number(item.total) || 0;
      const corretos = Number(item.corretos) || 0;
      const pontos = typeof item.pontos === "number" ? item.pontos : corretos * 100;
      const percentagem =
        typeof item.percentagemAcerto === "number"
          ? item.percentagemAcerto
          : Math.round((corretos / total) * 100);
      const playId = item.playId || item.id || null;

      const entrada = {
        id: playId,
        playId: playId,
        utilizador: item.utilizador || "Jogador",
        nomeCompleto: item.nomeCompleto || "",
        data: item.data || "",
        total: total,
        corretos: corretos,
        pontos: pontos,
        percentagemAcerto: percentagem,
        porFamilia: Array.isArray(item.porFamilia) ? item.porFamilia : [],
        registos: Array.isArray(item.registos) ? item.registos : []
      };

      const chave = playId
        ? "pid:" + String(playId).trim()
        : "sig:" + entrada.data + "|" + total + "|" + corretos + "|" + pontos;
      if (!vistos[chave]) {
        vistos[chave] = true;
        resultado.push(entrada);
      }
    }
  }

  if (sessaoNova) {
    juntar(Array.isArray(sessaoNova) ? sessaoNova : [sessaoNova]);
  }

  try {
    if (typeof window.name === "string" && window.name.startsWith(PREFIXO_WINDOW_NAME)) {
      juntar(JSON.parse(window.name.slice(PREFIXO_WINDOW_NAME.length)));
    }
  } catch (erro) {}

  try {
    juntar(JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]"));
  } catch (erro) {}

  const listaFinal = resultado.slice(0, 50);
  if (listaFinal.length > 0) guardarHistorico(listaFinal);
  return listaFinal;
}

function desenharRanking() {
  const container = document.querySelector("#rankingContainer");
  if (!container) return;

  if (historicoAtual.length === 0) {
    container.className = "history-empty";
    container.innerHTML = "<p>Joga uma partida para aparecer no ranking.</p>";
    return;
  }

  const porJogador = {};
  for (let i = 0; i < historicoAtual.length; i++) {
    const s = historicoAtual[i];
    const chave = s.utilizador.trim().toLowerCase();
    if (!porJogador[chave]) {
      porJogador[chave] = { nome: s.utilizador, pontos: 0, corretos: 0, total: 0, partidas: 0 };
    }
    porJogador[chave].pontos += typeof s.pontos === "number" ? s.pontos : s.corretos * 100;
    porJogador[chave].corretos += s.corretos;
    porJogador[chave].total += s.total;
    porJogador[chave].partidas += 1;
  }

  const lista = Object.values(porJogador).map(function (j) {
    return {
      nome: j.nome,
      pontos: j.pontos,
      corretos: j.corretos,
      total: j.total,
      partidas: j.partidas,
      percentagem: j.total > 0 ? Math.round((j.corretos / j.total) * 100) : 0
    };
  });

  lista.sort(function (a, b) {
    if (b.pontos !== a.pontos) return b.pontos - a.pontos;
    if (b.corretos !== a.corretos) return b.corretos - a.corretos;
    return b.percentagem - a.percentagem;
  });

  container.className = "ranking-list";
  container.innerHTML = lista
    .map(function (j, idx) {
      const destaque = idx === 0 ? " is-first" : "";
      const textoPartidas = j.partidas === 1 ? "1 partida" : j.partidas + " partidas";
      return (
        '<div class="ranking-item' + destaque + '">' +
        '<div class="history-item-main">' +
        '<span class="ranking-pos">#' + (idx + 1) + "</span>" +
        '<div class="history-meta">' +
        "<strong>" + escaparHtml(j.nome) + "</strong>" +
        "<small>" + j.corretos + "/" + j.total + " corretos (" + j.percentagem + "%) · " + textoPartidas + "</small>" +
        "</div></div>" +
        '<div class="ranking-score"><strong>' + j.pontos + "</strong><small>pts</small></div>" +
        "</div>"
      );
    })
    .join("");
}

function desenharHistorico(sessaoNova) {
  const container = document.querySelector("#historyEmpty");
  const comparison = document.querySelector("#historyComparison");
  const exportGroup = document.querySelector("#historyExportGroup");
  if (!container) return;

  historicoAtual = lerHistoricoSeguro(sessaoNova);
  desenharRanking();

  if (historicoAtual.length === 0) {
    container.className = "history-empty";
    container.innerHTML = "<p>Ainda não existem sessões guardadas neste dispositivo.</p>";
    if (comparison) comparison.textContent = "";
    if (exportGroup) exportGroup.hidden = true;
    return;
  }

  if (exportGroup) exportGroup.hidden = false;

  if (comparison) {
    if (historicoAtual.length >= 2) {
      const diff = historicoAtual[0].percentagemAcerto - historicoAtual[1].percentagemAcerto;
      let textoDiff = "igual à sessão anterior";
      if (diff > 0) textoDiff = "+" + diff + " pontos percentuais face à sessão anterior";
      if (diff < 0) textoDiff = diff + " pontos percentuais face à sessão anterior";
      comparison.textContent =
        "Última sessão: " + historicoAtual[0].percentagemAcerto + "% de acerto (" + textoDiff + "). Clica numa sessão para abrir o resumo.";
    } else {
      comparison.textContent = "Clica numa sessão abaixo para abrir o resumo completo.";
    }
  }

  container.className = "history-list";
  let html = "";
  for (let i = 0; i < historicoAtual.length; i++) {
    const item = historicoAtual[i];
    const numero = String(i + 1).padStart(2, "0");
    html +=
      '<button type="button" class="history-item" data-index="' + i + '">' +
      '<div class="history-item-main">' +
      '<span class="history-number">' + numero + "</span>" +
      '<div class="history-meta">' +
      "<strong>" + escaparHtml(item.utilizador) + " · " + item.pontos + " pts</strong>" +
      "<small>" + item.corretos + "/" + item.total + " corretos · " + escaparHtml(item.data) + "</small>" +
      "</div></div>" +
      '<div class="history-right">' +
      '<span class="history-percent">' + item.percentagemAcerto + "%</span>" +
      '<span class="history-open-hint">Abrir →</span>' +
      "</div></button>";
  }
  container.innerHTML = html;

  const botoesAbrir = container.querySelectorAll(".history-item");
  for (let i = 0; i < botoesAbrir.length; i++) {
    botoesAbrir[i].addEventListener("click", function () {
      abrirDetalheSessao(historicoAtual[Number(this.getAttribute("data-index"))]);
    });
  }
}

const sessionModal = document.querySelector("#sessionModal");

function abrirDetalheSessao(sessao) {
  if (!sessao || !sessionModal) return;

  const nomeMostrar = sessao.nomeCompleto
    ? sessao.utilizador + " (" + sessao.nomeCompleto + ")"
    : sessao.utilizador;

  document.querySelector("#sessionModalTitle").textContent = "Sessão de " + sessao.utilizador;
  document.querySelector("#sessionModalMeta").textContent = nomeMostrar + (sessao.data ? " · " + sessao.data : "");
  document.querySelector("#sessionModalStats").innerHTML =
    '<div class="modal-stat"><span>Pontos</span><strong>' + sessao.pontos + " pts</strong></div>" +
    '<div class="modal-stat"><span>Acerto</span><strong>' + sessao.percentagemAcerto + "% (" + sessao.corretos + "/" + sessao.total + ")</strong></div>";

  const familiesEl = document.querySelector("#sessionModalFamilies");
  if (sessao.porFamilia.length > 0) {
    let famHtml = '<div class="modal-section-title">Por família de géneros</div>';
    for (let i = 0; i < sessao.porFamilia.length; i++) {
      const f = sessao.porFamilia[i];
      famHtml +=
        '<div class="modal-fam-row">' +
        "<span>" + escaparHtml(f.nome) + " (" + f.corretos + "/" + f.total + ")</span>" +
        '<div class="modal-fam-track"><div style="width:' + f.percentagemTotal + '%"></div></div>' +
        "<strong>" + f.percentagemTotal + "%</strong></div>";
    }
    familiesEl.innerHTML = famHtml;
  } else {
    familiesEl.innerHTML = "";
  }

  const tableWrap = document.querySelector("#sessionModalTableWrap");
  if (sessao.registos.length > 0) {
    let rows = "";
    for (let i = 0; i < sessao.registos.length; i++) {
      const r = sessao.registos[i];
      const pts = typeof r.pontos === "number" ? r.pontos : (r.correto ? (r.usouDica ? 50 : 100) : 0);
      rows +=
        "<tr><td>" + escaparHtml(r.cenarioTitulo) + "</td>" +
        "<td>" + escaparHtml(r.generoIdentificadoNome) + "</td>" +
        "<td>" + escaparHtml(r.generoCorretoNome) + "</td>" +
        '<td class="' + (r.correto ? "text-ok" : "text-wrong") + '">' + (r.correto ? "Correto" : "Incorreto") + "</td>" +
        "<td>" + pts + " pts</td></tr>";
    }
    tableWrap.innerHTML =
      '<div class="modal-section-title">Cenários classificados</div>' +
      '<table class="extra-table"><thead><tr><th>Cenário</th><th>Identificado</th><th>Correto</th><th>Resultado</th><th>Pontos</th></tr></thead>' +
      "<tbody>" + rows + "</tbody></table>";
  } else {
    tableWrap.innerHTML = '<p class="extra-note">Sem detalhe por cenário guardado nesta sessão.</p>';
  }

  sessionModal.classList.add("is-open");
  sessionModal.setAttribute("aria-hidden", "false");
}

function fecharDetalheSessao() {
  if (!sessionModal) return;
  sessionModal.classList.remove("is-open");
  sessionModal.setAttribute("aria-hidden", "true");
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

function exportarHistorico() {
  if (historicoAtual.length === 0) return;
  const formato = document.querySelector("#historyExportFormat").value;

  if (formato === "json") {
    const pacote = {
      exportadoEm: new Date().toISOString(),
      totalSessoes: historicoAtual.length,
      sessoes: historicoAtual
    };
    descarregarFicheiro("gamelens-historico.json", JSON.stringify(pacote, null, 2), "application/json");
    return;
  }

  if (formato === "csv") {
    const linhas = [["PlayID", "Sessao", "Data", "Utilizador", "Nome", "Pontos", "Corretos", "Total", "Acerto (%)"]];
    for (let i = 0; i < historicoAtual.length; i++) {
      const s = historicoAtual[i];
      linhas.push([s.playId || s.id || "", i + 1, s.data, s.utilizador, s.nomeCompleto || "", s.pontos, s.corretos, s.total, s.percentagemAcerto]);
    }
    const csv = linhas
      .map(function (linha) {
        return linha.map(function (v) { return '"' + String(v).replaceAll('"', '""') + '"'; }).join(",");
      })
      .join("\n");
    descarregarFicheiro("gamelens-historico.csv", "\uFEFF" + csv, "text/csv;charset=utf-8");
    return;
  }

  const janela = window.open("", "_blank", "width=920,height=700");
  if (!janela) {
    alert("Permite pop-ups no navegador para guardar o histórico em PDF.");
    return;
  }

  let linhasHtml = "";
  for (let i = 0; i < historicoAtual.length; i++) {
    const s = historicoAtual[i];
    linhasHtml +=
      "<tr><td>" + (i + 1) + "</td>" +
      "<td>" + escaparHtml(s.data) + "</td>" +
      "<td>" + escaparHtml(s.utilizador) + "</td>" +
      "<td>" + s.pontos + " pts</td>" +
      "<td>" + s.corretos + " / " + s.total + "</td>" +
      "<td>" + s.percentagemAcerto + "%</td>" +
      "<td>" + escaparHtml(s.playId || s.id || "") + "</td></tr>";
  }

  janela.document.write(
    '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Histórico GameLens</title>' +
    "<style>body{font-family:Arial,sans-serif;color:#111827;padding:36px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{padding:8px;border:1px solid #cbd5e1;text-align:left}th{background:#f1f5f9}</style>" +
    "</head><body><h1>Histórico de Sessões GameLens</h1>" +
    "<p><strong>Total de sessões:</strong> " + historicoAtual.length + "</p>" +
    "<table><thead><tr><th>#</th><th>Data</th><th>Utilizador</th><th>Pontos</th><th>Corretos</th><th>Acerto</th><th>PlayID</th></tr></thead>" +
    "<tbody>" + linhasHtml + "</tbody></table></body></html>"
  );
  janela.document.close();
  janela.focus();
  janela.print();
}

function mostrarFeedbackImportacao(texto, ok) {
  const box = document.querySelector("#importFeedback");
  if (!box) return;
  box.className = "validation-box " + (ok ? "is-ok" : "is-error");
  box.textContent = texto;
}

function lerLinhasCsv(texto) {
  const limpo = texto.replace(/^\uFEFF/, "").trim();
  if (!limpo) return [];

  const linhas = [];
  let linhaAtual = [];
  let campo = "";
  let dentroAspas = false;

  for (let i = 0; i < limpo.length; i++) {
    const ch = limpo[i];
    if (dentroAspas) {
      if (ch === '"' && limpo[i + 1] === '"') {
        campo += '"';
        i++;
      } else if (ch === '"') {
        dentroAspas = false;
      } else {
        campo += ch;
      }
    } else if (ch === '"') {
      dentroAspas = true;
    } else if (ch === ",") {
      linhaAtual.push(campo.trim());
      campo = "";
    } else if (ch === "\n") {
      linhaAtual.push(campo.trim());
      linhas.push(linhaAtual);
      linhaAtual = [];
      campo = "";
    } else if (ch !== "\r") {
      campo += ch;
    }
  }
  linhaAtual.push(campo.trim());
  linhas.push(linhaAtual);
  return linhas;
}

function extrairSessoesDeJson(texto) {
  const dados = JSON.parse(texto);
  if (Array.isArray(dados)) return dados;
  if (dados && Array.isArray(dados.sessoes)) return dados.sessoes;

  if (dados && dados.estatisticas && Array.isArray(dados.registos)) {
    const playId = dados.playId || dados.id || null;
    return [{
      id: playId,
      playId: playId,
      data: dados.data ? new Date(dados.data).toLocaleString("pt-PT") : "",
      utilizador: dados.utilizador || "Jogador",
      nomeCompleto: "",
      total: Number(dados.estatisticas.total) || dados.registos.length,
      corretos: Number(dados.estatisticas.corretos) || 0,
      pontos: typeof dados.estatisticas.pontos === "number"
        ? dados.estatisticas.pontos
        : (Number(dados.estatisticas.corretos) || 0) * 100,
      percentagemAcerto: Number(dados.estatisticas.percentagemAcerto) || 0,
      porFamilia: Array.isArray(dados.estatisticas.porFamilia) ? dados.estatisticas.porFamilia : [],
      registos: dados.registos
    }];
  }
  return [];
}

function extrairSessoesDeCsv(texto) {
  const linhas = lerLinhasCsv(texto);
  if (linhas.length < 2) return [];

  const cabecalho = linhas[0].map(function (c) { return c.toLowerCase(); });
  const sessoes = [];

  if (cabecalho.includes("utilizador") && cabecalho.includes("corretos") && cabecalho.includes("total")) {
    const idxPlayId = cabecalho.indexOf("playid");
    const idxData = cabecalho.indexOf("data");
    const idxUser = cabecalho.indexOf("utilizador");
    const idxNome = cabecalho.indexOf("nome");
    const idxPontos = cabecalho.indexOf("pontos");
    const idxCorretos = cabecalho.indexOf("corretos");
    const idxTotal = cabecalho.indexOf("total");
    const idxAcerto = cabecalho.findIndex(function (c) { return c.startsWith("acerto"); });

    for (let i = 1; i < linhas.length; i++) {
      const col = linhas[i];
      const total = Number(col[idxTotal]);
      if (!(total > 0)) continue;
      const corretos = Number(col[idxCorretos]) || 0;
      const pontos = idxPontos >= 0 && col[idxPontos] !== "" ? Number(col[idxPontos]) : corretos * 100;
      const acerto = idxAcerto >= 0 && col[idxAcerto] !== "" ? Number(col[idxAcerto]) : Math.round((corretos / total) * 100);
      const playId = idxPlayId >= 0 && col[idxPlayId] ? col[idxPlayId] : null;
      sessoes.push({
        id: playId,
        playId: playId,
        data: idxData >= 0 ? col[idxData] : "",
        utilizador: idxUser >= 0 && col[idxUser] ? col[idxUser] : "Jogador",
        nomeCompleto: idxNome >= 0 ? col[idxNome] : "",
        corretos: corretos,
        pontos: pontos,
        total: total,
        percentagemAcerto: acerto,
        porFamilia: [],
        registos: []
      });
    }
    return sessoes;
  }

  if (cabecalho.includes("cenario") && cabecalho.includes("correto")) {
    const idxPlayId = cabecalho.indexOf("playid");
    const idxUser = cabecalho.indexOf("utilizador");
    const idxCenario = cabecalho.indexOf("cenario");
    const idxFamilia = cabecalho.indexOf("familia");
    const idxIdent = cabecalho.indexOf("genero identificado");
    const idxCorretoNome = cabecalho.indexOf("genero correto");
    const idxCorreto = cabecalho.indexOf("correto");
    const idxPontos = cabecalho.indexOf("pontos");
    const idxHora = cabecalho.indexOf("hora");
    const registos = [];
    let corretos = 0;
    let totalPontos = 0;
    let playId = null;
    let utilizador = "Jogador";

    for (let i = 1; i < linhas.length; i++) {
      const col = linhas[i];
      if (col.length < 5) continue;
      if (!playId && idxPlayId >= 0 && col[idxPlayId]) playId = col[idxPlayId];
      if (idxUser >= 0 && col[idxUser]) utilizador = col[idxUser];
      const valCorreto = idxCorreto >= 0 ? col[idxCorreto] : col[4];
      const acertou = valCorreto.toLowerCase() === "sim" || valCorreto.toLowerCase() === "correto";
      const pts = idxPontos >= 0 && col[idxPontos] !== "" ? Number(col[idxPontos]) : (acertou ? 100 : 0);
      if (acertou) corretos++;
      totalPontos += pts;
      registos.push({
        cenarioTitulo: idxCenario >= 0 ? col[idxCenario] : col[0],
        familiaNome: idxFamilia >= 0 ? col[idxFamilia] : col[1],
        generoIdentificadoNome: idxIdent >= 0 ? col[idxIdent] : col[2],
        generoCorretoNome: idxCorretoNome >= 0 ? col[idxCorretoNome] : col[3],
        correto: acertou,
        pontos: pts,
        hora: idxHora >= 0 ? (col[idxHora] || "") : (col[5] || "")
      });
    }

    if (registos.length > 0) {
      sessoes.push({
        id: playId,
        playId: playId,
        data: registos[0].hora || "",
        utilizador: utilizador,
        nomeCompleto: "",
        corretos: corretos,
        pontos: totalPontos,
        total: registos.length,
        percentagemAcerto: Math.round((corretos / registos.length) * 100),
        porFamilia: [],
        registos: registos
      });
    }
  }

  return sessoes;
}

function carregarPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return new Promise(function (resolve, reject) {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";
    script.onload = function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
      resolve(window.pdfjsLib);
    };
    script.onerror = function () {
      reject(new Error("Sem ligação para carregar o leitor de PDF."));
    };
    document.head.appendChild(script);
  });
}

async function extrairSessoesDePdf(ficheiro) {
  const pdfjsLib = await carregarPdfJs();
  const buffer = await ficheiro.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

  let textoCompleto = "";
  for (let p = 1; p <= pdf.numPages; p++) {
    const pagina = await pdf.getPage(p);
    const conteudo = await pagina.getTextContent();
    textoCompleto += conteudo.items.map(function (it) { return it.str; }).join(" ") + "\n";
  }

  const sessoes = [];
  const regexHistorico = /(\d{2}\/\d{2}\/\d{4},?\s*\d{2}:\d{2}:\d{2})\s+(.+?)\s+(?:(\d+)\s*pts\s+)?(\d+)\s*\/\s*(\d+)\s+(\d+)%(?:\s+(play_[a-zA-Z0-9_-]+|sessao_\d+))?/g;
  let match;

  while ((match = regexHistorico.exec(textoCompleto)) !== null) {
    const total = Number(match[5]);
    if (!(total > 0)) continue;
    const corretos = Number(match[4]) || 0;
    const pontos = match[3] ? Number(match[3]) : corretos * 100;
    const playId = match[7] ? match[7].trim() : null;
    sessoes.push({
      id: playId,
      playId: playId,
      data: match[1].trim(),
      utilizador: match[2].trim(),
      nomeCompleto: "",
      pontos: pontos,
      corretos: corretos,
      total: total,
      percentagemAcerto: Number(match[6]) || 0,
      porFamilia: [],
      registos: []
    });
  }

  if (sessoes.length === 0) {
    const regexResumo = /Utilizador:\s*(.+?)\s*\|\s*(?:Pontos:\s*(\d+)\s*\|\s*)?Classificados:\s*(\d+)\s*\|\s*Corretos:\s*(\d+)\s*\|\s*Acerto:\s*(\d+)%/i;
    const resumo = textoCompleto.match(regexResumo);
    const playMatch = textoCompleto.match(/PlayID:\s*(play_[a-zA-Z0-9_-]+|sessao_\d+)/i);
    if (resumo && Number(resumo[3]) > 0) {
      const corretos = Number(resumo[4]) || 0;
      const playId = playMatch ? playMatch[1].trim() : null;
      sessoes.push({
        id: playId,
        playId: playId,
        data: "",
        utilizador: resumo[1].trim(),
        nomeCompleto: "",
        pontos: resumo[2] ? Number(resumo[2]) : corretos * 100,
        total: Number(resumo[3]),
        corretos: corretos,
        percentagemAcerto: Number(resumo[5]) || 0,
        porFamilia: [],
        registos: []
      });
    }
  }

  return sessoes;
}

document.querySelector("#importHistoryButton").addEventListener("click", function () {
  document.querySelector("#importHistoryInput").click();
});

document.querySelector("#importHistoryInput").addEventListener("change", async function (event) {
  const ficheiro = event.target.files[0];
  if (!ficheiro) return;

  try {
    const nome = ficheiro.name.toLowerCase();
    let importadas = [];

    if (nome.endsWith(".json")) {
      importadas = extrairSessoesDeJson(await ficheiro.text());
    } else if (nome.endsWith(".csv")) {
      importadas = extrairSessoesDeCsv(await ficheiro.text());
    } else if (nome.endsWith(".pdf")) {
      importadas = await extrairSessoesDePdf(ficheiro);
    } else {
      mostrarFeedbackImportacao("Formato não suportado. Usa ficheiros JSON, CSV ou PDF exportados pelo GameLens.", false);
      return;
    }

    if (importadas.length === 0) {
      mostrarFeedbackImportacao("Não foram encontradas sessões válidas nesse ficheiro.", false);
      return;
    }

    const antes = historicoAtual.length;
    desenharHistorico(importadas);
    const adicionadas = Math.max(0, historicoAtual.length - antes);
    const ignoradas = Math.max(0, importadas.length - adicionadas);
    let mensagem = "";
    if (adicionadas > 0 && ignoradas > 0) {
      mensagem = "Histórico importado: " + adicionadas + " adicionada(s) e " + ignoradas + " repetida(s) ignorada(s).";
    } else if (adicionadas > 0) {
      mensagem = "Histórico importado: " + adicionadas + (adicionadas === 1 ? " sessão adicionada." : " sessões adicionadas.");
    } else {
      mensagem = "Nenhuma jogada adicionada: esses IDs de partida já existem no histórico.";
    }
    mostrarFeedbackImportacao(mensagem, adicionadas > 0);
  } catch (erro) {
    mostrarFeedbackImportacao("Erro ao importar o ficheiro. Verifica se foi exportado pelo GameLens.", false);
  } finally {
    event.target.value = "";
  }
});

document.querySelector("#resumeQuizButton").addEventListener("click", function () {
  const emCurso = lerEmCursoAtual();
  if (!emCurso) {
    window.location.href = "quiz.html";
    return;
  }
  const pacote = { emCurso: emCurso };
  window.location.href = "quiz.html?retomar=1#retomar=" + encodeURIComponent(JSON.stringify(pacote));
});

document.querySelector("#startQuizButton").addEventListener("click", function () {
  guardarEmCursoLocal(null);
  window.location.href = "quiz.html";
});

document.querySelector("#closeSessionModal").addEventListener("click", fecharDetalheSessao);
sessionModal.addEventListener("click", function (event) {
  if (event.target === sessionModal) fecharDetalheSessao();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") fecharDetalheSessao();
});

document.querySelector("#exportHistoryButton").addEventListener("click", exportarHistorico);

window.addEventListener("DOMContentLoaded", async function () {
  const sessaoDoHash = processarHashInicial();
  atualizarBotaoContinuar();

  const dados = await carregarDados();
  desenharGeneros(dados);
  desenharCreditos(dados);
  desenharHistorico(sessaoDoHash);
});

window.addEventListener("pageshow", function () {
  atualizarBotaoContinuar();
  desenharHistorico();
});

window.addEventListener("storage", function (event) {
  if (event.key === CHAVE_HISTORICO) desenharHistorico();
  if (event.key === CHAVE_EM_CURSO) atualizarBotaoContinuar();
});
