const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_PERFIL = "gamelens_session";
const CHAVE_EM_CURSO = "gamelens_em_curso";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

let historicoAtual = [];
let abaHistorico = "geral";

function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Em file://, os navegadores isolam o localStorage entre ficheiros HTML diferentes.
// Por isso recebemos o perfil e as sessoes concluidas atraves do hash do URL.
function processarHashInicial() {
  const hash = window.location.hash || "";
  let sessaoDoHash = null;

  try {
    if (hash.startsWith("#volta=")) {
      const pacote = JSON.parse(decodeURIComponent(hash.slice(7)));
      if (pacote && pacote.perfil && pacote.perfil.name && pacote.perfil.nickname) {
        guardarPerfilLocal(pacote.perfil);
      }
      if (pacote && pacote.sessoes) {
        sessaoDoHash = pacote.sessoes;
      } else if (pacote && pacote.sessao) {
        sessaoDoHash = pacote.sessao;
      }
      if (pacote && "emCurso" in pacote) {
        guardarEmCursoLocal(pacote.emCurso);
      }
      limparHashUrl();
    } else if (hash.startsWith("#perfil=")) {
      const perfil = JSON.parse(decodeURIComponent(hash.slice(8)));
      if (perfil && perfil.name && perfil.nickname) {
        guardarPerfilLocal(perfil);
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

function guardarPerfilLocal(perfil) {
  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
    const storage = perfil.remember === false ? sessionStorage : localStorage;
    storage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
  } catch (erro) {}
}

function lerPerfilAtual() {
  try {
    const perfil = JSON.parse(
      localStorage.getItem(CHAVE_PERFIL) ||
      sessionStorage.getItem(CHAVE_PERFIL) ||
      "null"
    );
    if (perfil && perfil.name && perfil.nickname) return perfil;
  } catch (erro) {}
  return null;
}

function pertenceAoUtilizadorAtual(sessao) {
  const perfil = lerPerfilAtual();
  if (!perfil || !sessao) return false;
  return sessao.utilizador.trim().toLowerCase() === perfil.nickname.trim().toLowerCase();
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

function atualizarCabecalhoPerfil(perfil) {
  const profileName = document.querySelector("#profileName");
  const profileLink = document.querySelector("#profileLink");
  const profileDot = document.querySelector("#profileDot");
  const logoutButton = document.querySelector("#logoutButton");
  if (!profileName || !profileLink) return;

  if (perfil) {
    profileName.textContent = "Bem-vindo, " + perfil.nickname;
    profileLink.title = perfil.name + " (" + perfil.nickname + ")";
    profileLink.classList.add("is-logged");
    if (profileDot) profileDot.classList.add("is-online");
    if (logoutButton) logoutButton.hidden = false;
  } else {
    profileName.textContent = "Escolher jogador";
    profileLink.title = "Escolhe ou troca de jogador (opcional antes de jogar)";
    profileLink.classList.remove("is-logged");
    if (profileDot) profileDot.classList.remove("is-online");
    if (logoutButton) logoutButton.hidden = true;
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
      const percentagem =
        typeof item.percentagemAcerto === "number"
          ? item.percentagemAcerto
          : Math.round((corretos / total) * 100);

      const entrada = {
        id: item.id || null,
        utilizador: item.utilizador || "Jogador",
        nomeCompleto: item.nomeCompleto || "",
        data: item.data || "",
        total: total,
        corretos: corretos,
        percentagemAcerto: percentagem,
        porFamilia: Array.isArray(item.porFamilia) ? item.porFamilia : [],
        registos: Array.isArray(item.registos) ? item.registos : []
      };

      const chave = entrada.id || (entrada.data + "|" + entrada.utilizador + "|" + total + "|" + corretos);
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

function obterHistoricoVisivel() {
  if (abaHistorico === "pessoal") {
    return historicoAtual.filter(pertenceAoUtilizadorAtual);
  }
  return historicoAtual;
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
      porJogador[chave] = { nome: s.utilizador, corretos: 0, total: 0, partidas: 0 };
    }
    porJogador[chave].corretos += s.corretos;
    porJogador[chave].total += s.total;
    porJogador[chave].partidas += 1;
  }

  const lista = Object.values(porJogador).map(function (j) {
    return {
      nome: j.nome,
      corretos: j.corretos,
      total: j.total,
      partidas: j.partidas,
      percentagem: j.total > 0 ? Math.round((j.corretos / j.total) * 100) : 0
    };
  });

  lista.sort(function (a, b) {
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
        "<small>" + j.corretos + "/" + j.total + " corretos · " + textoPartidas + "</small>" +
        "</div></div>" +
        '<div class="ranking-score"><strong>' + j.corretos + "</strong><small>" + j.percentagem + "%</small></div>" +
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

  const visivel = obterHistoricoVisivel();

  if (visivel.length === 0) {
    container.className = "history-empty";
    container.innerHTML =
      abaHistorico === "pessoal"
        ? "<p>Ainda não tens sessões guardadas nesta conta.</p>"
        : "<p>Ainda não existem sessões guardadas neste dispositivo.</p>";
    if (comparison) comparison.textContent = "";
    if (exportGroup) exportGroup.hidden = true;
    return;
  }

  if (exportGroup) exportGroup.hidden = false;

  if (comparison) {
    if (visivel.length >= 2) {
      const diff = visivel[0].percentagemAcerto - visivel[1].percentagemAcerto;
      let textoDiff = "igual à sessão anterior";
      if (diff > 0) textoDiff = "+" + diff + " pontos percentuais face à sessão anterior";
      if (diff < 0) textoDiff = diff + " pontos percentuais face à sessão anterior";
      comparison.textContent =
        "Última sessão: " + visivel[0].percentagemAcerto + "% de acerto (" + textoDiff + "). Clica numa sessão para abrir o resumo.";
    } else {
      comparison.textContent = "Clica numa sessão abaixo para abrir o resumo completo.";
    }
  }

  container.className = "history-list";
  let html = "";
  for (let i = 0; i < visivel.length; i++) {
    const item = visivel[i];
    const numero = String(i + 1).padStart(2, "0");
    html +=
      '<button type="button" class="history-item" data-index="' + i + '">' +
      '<div class="history-item-main">' +
      '<span class="history-number">' + numero + "</span>" +
      '<div class="history-meta">' +
      "<strong>" + escaparHtml(item.utilizador) + " · " + item.corretos + "/" + item.total + " corretos</strong>" +
      "<small>" + escaparHtml(item.data) + "</small>" +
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
      abrirDetalheSessao(visivel[Number(this.getAttribute("data-index"))]);
    });
  }
}

function definirAbaHistorico(aba) {
  abaHistorico = aba;
  const tabPessoal = document.querySelector("#historyTabPersonal");
  const tabGeral = document.querySelector("#historyTabGlobal");
  tabPessoal.classList.toggle("is-active", aba === "pessoal");
  tabPessoal.setAttribute("aria-selected", String(aba === "pessoal"));
  tabGeral.classList.toggle("is-active", aba === "geral");
  tabGeral.setAttribute("aria-selected", String(aba === "geral"));
  desenharHistorico();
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
    '<div class="modal-stat"><span>Acerto</span><strong>' + sessao.percentagemAcerto + "%</strong></div>" +
    '<div class="modal-stat"><span>Corretos</span><strong>' + sessao.corretos + " / " + sessao.total + "</strong></div>";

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
      rows +=
        "<tr><td>" + escaparHtml(r.cenarioTitulo) + "</td>" +
        "<td>" + escaparHtml(r.generoIdentificadoNome) + "</td>" +
        "<td>" + escaparHtml(r.generoCorretoNome) + "</td>" +
        '<td class="' + (r.correto ? "text-ok" : "text-wrong") + '">' + (r.correto ? "Correto" : "Incorreto") + "</td></tr>";
    }
    tableWrap.innerHTML =
      '<div class="modal-section-title">Cenários classificados</div>' +
      '<table class="extra-table"><thead><tr><th>Cenário</th><th>Identificado</th><th>Correto</th><th>Resultado</th></tr></thead>' +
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

function exportarHistoricoVisivel() {
  const lista = obterHistoricoVisivel();
  if (lista.length === 0) return;

  const formato = document.querySelector("#historyExportFormat").value;
  const sufixo = abaHistorico === "pessoal" ? "pessoal" : "geral";

  if (formato === "json") {
    const pacote = {
      tipo: sufixo,
      exportadoEm: new Date().toISOString(),
      totalSessoes: lista.length,
      sessoes: lista
    };
    descarregarFicheiro("gamelens-historico-" + sufixo + ".json", JSON.stringify(pacote, null, 2), "application/json");
    return;
  }

  if (formato === "csv") {
    const linhas = [["Sessao", "Data", "Utilizador", "Nome", "Corretos", "Total", "Acerto (%)"]];
    for (let i = 0; i < lista.length; i++) {
      const s = lista[i];
      linhas.push([i + 1, s.data, s.utilizador, s.nomeCompleto || "", s.corretos, s.total, s.percentagemAcerto]);
    }
    const csv = linhas
      .map(function (linha) {
        return linha.map(function (v) { return '"' + String(v).replaceAll('"', '""') + '"'; }).join(",");
      })
      .join("\n");
    descarregarFicheiro("gamelens-historico-" + sufixo + ".csv", "\uFEFF" + csv, "text/csv;charset=utf-8");
    return;
  }

  const janela = window.open("", "_blank", "width=920,height=700");
  if (!janela) {
    alert("Permite pop-ups no navegador para guardar o histórico em PDF.");
    return;
  }

  let linhasHtml = "";
  for (let i = 0; i < lista.length; i++) {
    const s = lista[i];
    linhasHtml +=
      "<tr><td>" + (i + 1) + "</td>" +
      "<td>" + escaparHtml(s.data) + "</td>" +
      "<td>" + escaparHtml(s.utilizador) + "</td>" +
      "<td>" + s.corretos + " / " + s.total + "</td>" +
      "<td>" + s.percentagemAcerto + "%</td></tr>";
  }

  janela.document.write(
    '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Histórico GameLens</title>' +
    "<style>body{font-family:Arial,sans-serif;color:#111827;padding:36px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{padding:8px;border:1px solid #cbd5e1;text-align:left}th{background:#f1f5f9}</style>" +
    "</head><body><h1>Histórico " + (abaHistorico === "pessoal" ? "Pessoal" : "Geral") + " GameLens</h1>" +
    "<p><strong>Total de sessões:</strong> " + lista.length + "</p>" +
    "<table><thead><tr><th>#</th><th>Data</th><th>Utilizador</th><th>Corretos</th><th>Acerto</th></tr></thead>" +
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
    return [{
      id: "imp_" + Date.now(),
      data: dados.data ? new Date(dados.data).toLocaleString("pt-PT") : new Date().toLocaleString("pt-PT"),
      utilizador: dados.utilizador || "Jogador",
      nomeCompleto: "",
      total: Number(dados.estatisticas.total) || dados.registos.length,
      corretos: Number(dados.estatisticas.corretos) || 0,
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
    const idxData = cabecalho.indexOf("data");
    const idxUser = cabecalho.indexOf("utilizador");
    const idxNome = cabecalho.indexOf("nome");
    const idxCorretos = cabecalho.indexOf("corretos");
    const idxTotal = cabecalho.indexOf("total");
    const idxAcerto = cabecalho.findIndex(function (c) { return c.startsWith("acerto"); });

    for (let i = 1; i < linhas.length; i++) {
      const col = linhas[i];
      const total = Number(col[idxTotal]);
      if (!(total > 0)) continue;
      const corretos = Number(col[idxCorretos]) || 0;
      const acerto = idxAcerto >= 0 && col[idxAcerto] !== "" ? Number(col[idxAcerto]) : Math.round((corretos / total) * 100);
      sessoes.push({
        id: "imp_csv_" + Date.now() + "_" + i,
        data: idxData >= 0 ? col[idxData] : "",
        utilizador: idxUser >= 0 && col[idxUser] ? col[idxUser] : "Jogador",
        nomeCompleto: idxNome >= 0 ? col[idxNome] : "",
        corretos: corretos,
        total: total,
        percentagemAcerto: acerto,
        porFamilia: [],
        registos: []
      });
    }
    return sessoes;
  }

  if (cabecalho.includes("cenario") && cabecalho.includes("correto")) {
    const perfil = lerPerfilAtual();
    const registos = [];
    let corretos = 0;

    for (let i = 1; i < linhas.length; i++) {
      const col = linhas[i];
      if (col.length < 5) continue;
      const acertou = col[4].toLowerCase() === "sim" || col[4].toLowerCase() === "correto";
      if (acertou) corretos++;
      registos.push({
        cenarioTitulo: col[0],
        familiaNome: col[1],
        generoIdentificadoNome: col[2],
        generoCorretoNome: col[3],
        correto: acertou,
        hora: col[5] || ""
      });
    }

    if (registos.length > 0) {
      sessoes.push({
        id: "imp_csv_sessao_" + Date.now(),
        data: new Date().toLocaleString("pt-PT"),
        utilizador: perfil ? perfil.nickname : "Jogador",
        nomeCompleto: perfil ? perfil.name : "",
        corretos: corretos,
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
  const regexHistorico = /(\d{2}\/\d{2}\/\d{4},?\s*\d{2}:\d{2}:\d{2})\s+(.+?)\s+(\d+)\s*\/\s*(\d+)\s+(\d+)%/g;
  let match;
  let idx = 0;

  while ((match = regexHistorico.exec(textoCompleto)) !== null) {
    const total = Number(match[4]);
    if (!(total > 0)) continue;
    sessoes.push({
      id: "imp_pdf_" + Date.now() + "_" + idx++,
      data: match[1].trim(),
      utilizador: match[2].trim(),
      nomeCompleto: "",
      corretos: Number(match[3]) || 0,
      total: total,
      percentagemAcerto: Number(match[5]) || 0,
      porFamilia: [],
      registos: []
    });
  }

  if (sessoes.length === 0) {
    const regexResumo = /Utilizador:\s*(.+?)\s*\|\s*Classificados:\s*(\d+)\s*\|\s*Corretos:\s*(\d+)\s*\|\s*Acerto:\s*(\d+)%/i;
    const resumo = textoCompleto.match(regexResumo);
    if (resumo && Number(resumo[2]) > 0) {
      sessoes.push({
        id: "imp_pdf_resumo_" + Date.now(),
        data: new Date().toLocaleString("pt-PT"),
        utilizador: resumo[1].trim(),
        nomeCompleto: "",
        total: Number(resumo[2]),
        corretos: Number(resumo[3]) || 0,
        percentagemAcerto: Number(resumo[4]) || 0,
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
    mostrarFeedbackImportacao(
      adicionadas > 0
        ? "Histórico importado: " + adicionadas + (adicionadas === 1 ? " sessão adicionada." : " sessões adicionadas.")
        : "As sessões desse ficheiro já estavam guardadas no histórico.",
      true
    );
  } catch (erro) {
    mostrarFeedbackImportacao("Erro ao importar o ficheiro. Verifica se foi exportado pelo GameLens.", false);
  } finally {
    event.target.value = "";
  }
});

document.querySelector("#logoutButton").addEventListener("click", function () {
  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
  } catch (erro) {}
  window.location.replace("login.html?logout=1");
});

document.querySelector("#resumeQuizButton").addEventListener("click", function () {
  const emCurso = lerEmCursoAtual();
  if (!emCurso) {
    window.location.href = "quiz.html";
    return;
  }
  const pacote = { perfil: lerPerfilAtual(), emCurso: emCurso };
  window.location.href = "quiz.html?retomar=1#retomar=" + encodeURIComponent(JSON.stringify(pacote));
});

document.querySelector("#startQuizButton").addEventListener("click", function () {
  guardarEmCursoLocal(null);
  const perfil = lerPerfilAtual();
  if (perfil) {
    window.location.href = "quiz.html#perfil=" + encodeURIComponent(JSON.stringify(perfil));
  } else {
    window.location.href = "quiz.html";
  }
});

document.querySelector("#historyTabPersonal").addEventListener("click", function () { definirAbaHistorico("pessoal"); });
document.querySelector("#historyTabGlobal").addEventListener("click", function () { definirAbaHistorico("geral"); });

document.querySelector("#closeSessionModal").addEventListener("click", fecharDetalheSessao);
sessionModal.addEventListener("click", function (event) {
  if (event.target === sessionModal) fecharDetalheSessao();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") fecharDetalheSessao();
});

document.querySelector("#exportHistoryButton").addEventListener("click", exportarHistoricoVisivel);

window.addEventListener("DOMContentLoaded", async function () {
  const sessaoDoHash = processarHashInicial();
  const perfil = lerPerfilAtual();

  atualizarCabecalhoPerfil(perfil);
  atualizarBotaoContinuar();
  definirAbaHistorico(perfil ? "pessoal" : "geral");

  const dados = await carregarDados();
  desenharGeneros(dados);
  desenharCreditos(dados);
  desenharHistorico(sessaoDoHash);
});

window.addEventListener("pageshow", function () {
  atualizarCabecalhoPerfil(lerPerfilAtual());
  atualizarBotaoContinuar();
  desenharHistorico();
});

window.addEventListener("storage", function (event) {
  if (event.key === CHAVE_HISTORICO) desenharHistorico();
  if (event.key === CHAVE_EM_CURSO) atualizarBotaoContinuar();
  if (event.key === CHAVE_PERFIL) {
    atualizarCabecalhoPerfil(lerPerfilAtual());
    desenharHistorico();
  }
});
