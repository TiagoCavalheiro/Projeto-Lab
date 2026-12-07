const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_REGRAS_JSON = "gamelens_dados_json";
const CHAVE_PERFIL = "gamelens_session";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

let historicoAtual = [];
let abaHistorico = "pessoal";
let sessaoAberta = null;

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

function atualizarCabecalhoPerfil(perfil) {
  const profileName = document.querySelector("#profileName");
  const profileLink = document.querySelector("#profileLink");
  const profileDot = document.querySelector("#profileDot");
  if (!profileName || !profileLink || !perfil) return;

  profileName.textContent = "Bem-vindo, " + perfil.nickname;
  profileLink.title = perfil.name + " (" + perfil.nickname + ")";
  profileLink.classList.add("is-logged");
  if (profileDot) profileDot.classList.add("is-online");
}

async function carregarDados() {
  try {
    const guardado = localStorage.getItem(CHAVE_REGRAS_JSON);
    if (guardado) {
      const jsonGuardado = JSON.parse(guardado);
      if (Logica.validarDados(jsonGuardado).valido) return jsonGuardado;
      localStorage.removeItem(CHAVE_REGRAS_JSON);
    }
  } catch (erro) {}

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

    const ilustracao = cenario ? cenario.ilustracao : "assets/ilustracoes/c01.svg";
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
  const corpo = document.querySelector("#creditsTableBody");
  if (!corpo) return;

  const lista = dados.creditos || [];
  let html = "";
  for (let i = 0; i < lista.length; i++) {
    html +=
      "<tr><td>" + escaparHtml(lista[i].recurso) + "</td>" +
      "<td>" + escaparHtml(lista[i].autoria) + "</td>" +
      "<td>" + escaparHtml(lista[i].licenca) + "</td></tr>";
  }
  corpo.innerHTML = html;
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
  const controls = document.querySelector("#historyControls");
  const clearBtn = document.querySelector("#clearHistoryButton");
  if (!container) return;

  historicoAtual = lerHistoricoSeguro(sessaoNova);
  desenharRanking();

  const visivel = obterHistoricoVisivel();

  if (clearBtn) {
    clearBtn.hidden = abaHistorico !== "pessoal";
  }

  if (visivel.length === 0) {
    container.className = "history-empty";
    container.innerHTML =
      abaHistorico === "pessoal"
        ? "<p>Ainda não tens sessões guardadas nesta conta.</p>"
        : "<p>Ainda não existem sessões guardadas neste dispositivo.</p>";
    if (comparison) comparison.textContent = "";
    if (controls) controls.hidden = true;
    return;
  }

  if (controls) controls.hidden = false;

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
const deleteSessionBtn = document.querySelector("#deleteSessionModalButton");

function abrirDetalheSessao(sessao) {
  if (!sessao || !sessionModal) return;

  sessaoAberta = sessao;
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

  deleteSessionBtn.hidden = !pertenceAoUtilizadorAtual(sessao);

  sessionModal.classList.add("is-open");
  sessionModal.setAttribute("aria-hidden", "false");
}

function fecharDetalheSessao() {
  if (!sessionModal) return;
  sessaoAberta = null;
  sessionModal.classList.remove("is-open");
  sessionModal.setAttribute("aria-hidden", "true");
}

function eliminarSessaoAberta() {
  if (!sessaoAberta || !pertenceAoUtilizadorAtual(sessaoAberta)) return;
  const idx = historicoAtual.indexOf(sessaoAberta);
  if (idx >= 0) {
    historicoAtual.splice(idx, 1);
    guardarHistorico(historicoAtual);
  }
  fecharDetalheSessao();
  desenharHistorico();
}

const logoutModal = document.querySelector("#logoutModal");
const logoutPassword = document.querySelector("#logoutPassword");
const logoutError = document.querySelector("#logoutError");

function abrirModalLogout() {
  const perfil = lerPerfilAtual();
  if (!perfil || !logoutModal) return;
  document.querySelector("#logoutModalText").textContent =
    "Confirma a palavra-passe da conta " + perfil.nickname + " para sair.";
  logoutPassword.value = "";
  logoutError.hidden = true;
  logoutModal.classList.add("is-open");
  logoutModal.setAttribute("aria-hidden", "false");
  logoutPassword.focus();
}

function fecharModalLogout() {
  if (!logoutModal) return;
  logoutModal.classList.remove("is-open");
  logoutModal.setAttribute("aria-hidden", "true");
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

document.querySelector("#logoutButton").addEventListener("click", abrirModalLogout);
document.querySelector("#closeLogoutModal").addEventListener("click", fecharModalLogout);
document.querySelector("#cancelLogoutButton").addEventListener("click", fecharModalLogout);
logoutModal.addEventListener("click", function (event) {
  if (event.target === logoutModal) fecharModalLogout();
});

document.querySelector("#logoutForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const perfil = lerPerfilAtual();
  if (!perfil) {
    window.location.replace("login.html?logout=1");
    return;
  }

  if (perfil.password && logoutPassword.value !== perfil.password) {
    logoutError.textContent = "Palavra-passe incorreta.";
    logoutError.hidden = false;
    return;
  }

  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
  } catch (erro) {}

  window.location.replace("login.html?logout=1");
});

document.querySelector("#startQuizButton").addEventListener("click", function () {
  const perfil = lerPerfilAtual();
  if (!perfil) {
    window.location.replace("login.html?next=quiz.html");
    return;
  }
  window.location.href = "quiz.html#perfil=" + encodeURIComponent(JSON.stringify(perfil));
});

document.querySelector("#historyTabPersonal").addEventListener("click", function () { definirAbaHistorico("pessoal"); });
document.querySelector("#historyTabGlobal").addEventListener("click", function () { definirAbaHistorico("geral"); });

document.querySelector("#closeSessionModal").addEventListener("click", fecharDetalheSessao);
deleteSessionBtn.addEventListener("click", eliminarSessaoAberta);
sessionModal.addEventListener("click", function (event) {
  if (event.target === sessionModal) fecharDetalheSessao();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    fecharDetalheSessao();
    fecharModalLogout();
  }
});

document.querySelector("#exportHistoryButton").addEventListener("click", exportarHistoricoVisivel);
document.querySelector("#clearHistoryButton").addEventListener("click", function () {
  const restantes = historicoAtual.filter(function (s) { return !pertenceAoUtilizadorAtual(s); });
  guardarHistorico(restantes);
  desenharHistorico();
});

const validationFeedback = document.querySelector("#validationFeedback");

document.querySelector("#jsonFileInput").addEventListener("change", async function (event) {
  const ficheiro = event.target.files[0];
  if (!ficheiro) return;

  try {
    const novoJson = JSON.parse(await ficheiro.text());
    const validacao = Logica.validarDados(novoJson);

    if (!validacao.valido) {
      const listaErros = validacao.erros.map(function (e) { return "<li>" + escaparHtml(e) + "</li>"; }).join("");
      validationFeedback.className = "validation-box is-error";
      validationFeedback.innerHTML = "<strong>Ficheiro rejeitado.</strong> As regras atuais mantiveram-se:<ul>" + listaErros + "</ul>";
      return;
    }

    localStorage.setItem(CHAVE_REGRAS_JSON, JSON.stringify(novoJson));
    desenharGeneros(novoJson);
    desenharCreditos(novoJson);
    validationFeedback.className = "validation-box is-ok";
    validationFeedback.textContent = "Ficheiro JSON validado e carregado com sucesso.";
  } catch (erro) {
    validationFeedback.className = "validation-box is-error";
    validationFeedback.textContent = "Erro ao ler o ficheiro JSON. Verifica a sintaxe.";
  } finally {
    event.target.value = "";
  }
});

document.querySelector("#resetRulesButton").addEventListener("click", async function () {
  localStorage.removeItem(CHAVE_REGRAS_JSON);
  const dados = await carregarDados();
  desenharGeneros(dados);
  desenharCreditos(dados);
  validationFeedback.className = "validation-box is-ok";
  validationFeedback.textContent = "Foram repostas as regras originais (dados.json).";
});

window.addEventListener("DOMContentLoaded", async function () {
  const sessaoDoHash = processarHashInicial();
  const perfil = lerPerfilAtual();

  if (!perfil) {
    window.location.replace("login.html?next=index.html");
    return;
  }

  atualizarCabecalhoPerfil(perfil);
  const dados = await carregarDados();
  desenharGeneros(dados);
  desenharCreditos(dados);
  desenharHistorico(sessaoDoHash);
});

window.addEventListener("pageshow", function () {
  const perfil = lerPerfilAtual();
  if (!perfil) {
    window.location.replace("login.html?next=index.html");
    return;
  }
  atualizarCabecalhoPerfil(perfil);
  desenharHistorico();
});

window.addEventListener("storage", function (event) {
  if (event.key === CHAVE_HISTORICO) desenharHistorico();
  if (event.key === CHAVE_PERFIL) {
    const perfil = lerPerfilAtual();
    if (!perfil) {
      window.location.replace("login.html?next=index.html");
    } else {
      atualizarCabecalhoPerfil(perfil);
      desenharHistorico();
    }
  }
});
