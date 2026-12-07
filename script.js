// ============================================================================
// script.js
// Controla a pagina inicial (index.html):
// 1. Gere o perfil obrigatorio (nome e alcunha) e mostra "Bem-vindo, ..."
// 2. Carrega os 16 generos e creditos a partir de dados.json
// 3. Mostra o historico clicavel (com modal de detalhes) e exportacao global
// 4. Permite carregar e validar um ficheiro JSON de regras (RF.13)
// ============================================================================

const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_REGRAS_JSON = "gamelens_dados_json";
const CHAVE_PERFIL = "gamelens_session";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

let historicoAtual = [];

function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// 1. Processar dados vindos do URL (#volta=..., #perfil=... ou #hist=...)
// Garante que perfil e historico funcionam entre paginas mesmo em file://
function processarHashInicial() {
  const hash = window.location.hash || "";
  let sessaoVindaDoHash = null;

  try {
    if (hash.indexOf("#volta=") === 0) {
      const pacote = JSON.parse(decodeURIComponent(hash.slice(7)));
      if (pacote && pacote.perfil && pacote.perfil.name && pacote.perfil.nickname) {
        guardarPerfilLocal(pacote.perfil);
      }
      if (pacote && pacote.sessao) {
        sessaoVindaDoHash = pacote.sessao;
      }
      limparHashUrl();
    } else if (hash.indexOf("#perfil=") === 0) {
      const perfil = JSON.parse(decodeURIComponent(hash.slice(8)));
      if (perfil && perfil.name && perfil.nickname) {
        guardarPerfilLocal(perfil);
      }
      limparHashUrl();
    } else if (hash.indexOf("#hist=") === 0) {
      sessaoVindaDoHash = JSON.parse(decodeURIComponent(hash.slice(6)));
      limparHashUrl();
    }
  } catch (erro) {
    // Ignorar se o hash nao for um JSON nosso
  }

  return sessaoVindaDoHash;
}

function limparHashUrl() {
  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  } catch (erro) {
    // Ignorar
  }
}

function guardarPerfilLocal(perfil) {
  try {
    const storage = perfil.remember === false ? sessionStorage : localStorage;
    storage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
  } catch (erro) {
    // Ignorar
  }
}

function lerPerfilAtual() {
  try {
    const perfil = JSON.parse(
      localStorage.getItem(CHAVE_PERFIL) ||
      sessionStorage.getItem(CHAVE_PERFIL) ||
      "null"
    );
    if (perfil && perfil.name && perfil.nickname) {
      return perfil;
    }
  } catch (erro) {
    // Ignorar
  }
  return null;
}

function atualizarCabecalhoPerfil() {
  const perfil = lerPerfilAtual();
  const profileName = document.querySelector("#profileName");
  const profileLink = document.querySelector("#profileLink");
  const profileDot = document.querySelector("#profileDot");

  if (!profileName || !profileLink) return;

  if (perfil) {
    profileName.textContent = "Bem-vindo, " + perfil.nickname;
    profileLink.title = perfil.name + " · Clica para editar o perfil";
    profileLink.classList.add("is-logged");
    if (profileDot) profileDot.classList.add("is-online");
  } else {
    profileName.textContent = "Entrar";
    profileLink.title = "Cria o teu perfil com nome e alcunha para jogar";
    profileLink.classList.remove("is-logged");
    if (profileDot) profileDot.classList.remove("is-online");
  }
}

// Botao principal exige perfil criado (nome e alcunha)
const startQuizButton = document.querySelector("#startQuizButton");
if (startQuizButton) {
  startQuizButton.addEventListener("click", function () {
    const perfil = lerPerfilAtual();
    if (!perfil) {
      window.location.href = "login.html?next=quiz.html";
      return;
    }
    const perfilHash = "#perfil=" + encodeURIComponent(JSON.stringify(perfil));
    window.location.href = "quiz.html" + perfilHash;
  });
}

// 2. Carregar dados.json (ou regras personalizadas guardadas no navegador)
async function carregarDados() {
  try {
    const guardado = localStorage.getItem(CHAVE_REGRAS_JSON);
    if (guardado) {
      const jsonGuardado = JSON.parse(guardado);
      if (Logica.validarDados(jsonGuardado).valido) {
        return jsonGuardado;
      }
      localStorage.removeItem(CHAVE_REGRAS_JSON);
    }
  } catch (erro) {
    // Ignorar
  }

  try {
    const resposta = await fetch("dados.json");
    if (!resposta.ok) throw new Error("Erro ao ler dados.json");
    return await resposta.json();
  } catch (erro) {
    return window.DADOS_PADRAO;
  }
}

// 3. Desenhar os 16 cartoes de generos e a tabela de creditos
function desenharGeneros(dados) {
  const divCards = document.querySelector("#divCards");
  const genreCount = document.querySelector("#genreCount");
  if (!divCards) return;

  if (genreCount) {
    genreCount.textContent = dados.generos.length + " categorias";
  }

  let html = "";
  for (let i = 0; i < dados.generos.length; i++) {
    const genero = dados.generos[i];
    const numero = String(i + 1).padStart(2, "0");
    const familia = Logica.nomeDaFamilia(dados, genero.familia);

    let ilustracao = "assets/ilustracoes/c01.svg";
    let alt = genero.nome;
    for (let j = 0; j < dados.cenarios.length; j++) {
      if (dados.cenarios[j].generoCorreto === genero.id) {
        ilustracao = dados.cenarios[j].ilustracao;
        alt = dados.cenarios[j].alt;
        break;
      }
    }

    html +=
      '<article class="card">' +
      '<img src="' + escaparHtml(ilustracao) + '" alt="' + escaparHtml(alt) + '">' +
      '<div class="card-content">' +
      "<span>" + numero + " · " + escaparHtml(familia) + "</span>" +
      "<h3>" + escaparHtml(genero.nome) + "</h3>" +
      "</div>" +
      "</article>";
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
      "<tr>" +
      "<td>" + escaparHtml(lista[i].recurso) + "</td>" +
      "<td>" + escaparHtml(lista[i].autoria) + "</td>" +
      "<td>" + escaparHtml(lista[i].licenca) + "</td>" +
      "</tr>";
  }
  corpo.innerHTML = html;
}

// 4. Historico de sessoes (leitura, cartoes clicaveis, modal de detalhe e exportacao global)
function lerHistoricoSeguro(sessaoNova) {
  const mapa = {};
  const combinado = [];

  function juntar(bruto) {
    if (!Array.isArray(bruto)) return;
    for (let i = 0; i < bruto.length; i++) {
      const item = bruto[i];
      if (!item || typeof item !== "object" || !(Number(item.total) > 0)) continue;
      const total = Number(item.total) || 0;
      const corretos = Number(item.corretos) || 0;
      const percentagem =
        typeof item.percentagemAcerto === "number"
          ? item.percentagemAcerto
          : Math.round((corretos / total) * 100);
      const normalizado = {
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
      const chave = normalizado.id || (normalizado.data + "|" + normalizado.utilizador + "|" + total + "|" + corretos);
      if (!mapa[chave]) {
        mapa[chave] = true;
        combinado.push(normalizado);
      }
    }
  }

  if (sessaoNova) {
    juntar(Array.isArray(sessaoNova) ? sessaoNova : [sessaoNova]);
  }

  try {
    if (typeof window.name === "string" && window.name.indexOf(PREFIXO_WINDOW_NAME) === 0) {
      juntar(JSON.parse(window.name.slice(PREFIXO_WINDOW_NAME.length)));
    }
  } catch (erro) {
    // Ignorar
  }

  try {
    juntar(JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]"));
  } catch (erro) {
    // Ignorar
  }

  const listaFinal = combinado.slice(0, 30);

  if (listaFinal.length > 0) {
    try {
      localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(listaFinal));
    } catch (erro) {
      // Ignorar
    }
    try {
      window.name = PREFIXO_WINDOW_NAME + JSON.stringify(listaFinal);
    } catch (erro) {
      // Ignorar
    }
  }

  return listaFinal;
}

function desenharHistorico(sessaoNova) {
  const historyEmpty = document.querySelector("#historyEmpty");
  const comparison = document.querySelector("#historyComparison");
  const controls = document.querySelector("#historyControls");
  if (!historyEmpty) return;

  historicoAtual = lerHistoricoSeguro(sessaoNova);

  if (!historicoAtual.length) {
    historyEmpty.className = "history-empty";
    historyEmpty.innerHTML = "<p>Ainda não existem sessões guardadas neste dispositivo.</p>";
    if (comparison) comparison.textContent = "";
    if (controls) controls.hidden = true;
    return;
  }

  if (controls) controls.hidden = false;

  if (comparison && historicoAtual.length >= 2) {
    const diff = historicoAtual[0].percentagemAcerto - historicoAtual[1].percentagemAcerto;
    let textoDiff = "igual à sessão anterior";
    if (diff > 0) textoDiff = "+" + diff + " pontos percentuais face à sessão anterior";
    if (diff < 0) textoDiff = diff + " pontos percentuais face à sessão anterior";
    comparison.textContent =
      "Última sessão: " + historicoAtual[0].percentagemAcerto + "% de acerto (" + textoDiff + "). Clica numa sessão para ver os detalhes.";
  } else if (comparison) {
    comparison.textContent = "Clica numa sessão abaixo para abrir o resumo completo ou faz outra partida para comparar a tua evolução.";
  }

  historyEmpty.className = "history-list";
  let html = "";
  for (let i = 0; i < historicoAtual.length; i++) {
    const item = historicoAtual[i];
    const numero = String(i + 1).padStart(2, "0");
    html +=
      '<button type="button" class="history-item" data-index="' + i + '">' +
      '<div class="history-item-main">' +
      '<span class="history-number">' + numero + "</span>" +
      '<div class="history-meta">' +
      "<strong>" + escaparHtml(item.utilizador) + " · " + item.corretos + "/" + item.total + " corretos</strong>" +
      "<small>" + escaparHtml(item.data) + "</small>" +
      "</div>" +
      "</div>" +
      '<div class="history-right">' +
      '<span class="history-percent">' + item.percentagemAcerto + "%</span>" +
      '<span class="history-open-hint">Abrir →</span>' +
      "</div>" +
      "</button>";
  }
  historyEmpty.innerHTML = html;

  const botoesSessao = historyEmpty.querySelectorAll(".history-item");
  for (let i = 0; i < botoesSessao.length; i++) {
    botoesSessao[i].addEventListener("click", function () {
      const idx = Number(this.getAttribute("data-index"));
      abrirDetalheSessao(historicoAtual[idx]);
    });
  }
}

// Modal de detalhe de uma sessao clicada no historico
const sessionModal = document.querySelector("#sessionModal");
const closeSessionModalBtn = document.querySelector("#closeSessionModal");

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
  if (sessao.porFamilia && sessao.porFamilia.length > 0) {
    let famHtml = '<div class="modal-section-title">Por família de géneros</div>';
    for (let i = 0; i < sessao.porFamilia.length; i++) {
      const f = sessao.porFamilia[i];
      famHtml +=
        '<div class="modal-fam-row">' +
        '<span>' + escaparHtml(f.nome) + " (" + f.corretos + "/" + f.total + ")</span>" +
        '<div class="modal-fam-track"><div style="width:' + f.percentagemTotal + '%"></div></div>' +
        '<strong>' + f.percentagemTotal + "%</strong>" +
        "</div>";
    }
    familiesEl.innerHTML = famHtml;
  } else {
    familiesEl.innerHTML = "";
  }

  const tableWrap = document.querySelector("#sessionModalTableWrap");
  if (sessao.registos && sessao.registos.length > 0) {
    let rows = "";
    for (let i = 0; i < sessao.registos.length; i++) {
      const r = sessao.registos[i];
      rows +=
        "<tr>" +
        "<td>" + escaparHtml(r.cenarioTitulo) + "</td>" +
        "<td>" + escaparHtml(r.generoIdentificadoNome) + "</td>" +
        "<td>" + escaparHtml(r.generoCorretoNome) + "</td>" +
        '<td class="' + (r.correto ? "text-ok" : "text-wrong") + '">' + (r.correto ? "Correto" : "Incorreto") + "</td>" +
        "</tr>";
    }
    tableWrap.innerHTML =
      '<div class="modal-section-title">Cenários classificados</div>' +
      '<table class="extra-table">' +
      "<thead><tr><th>Cenário</th><th>Identificado</th><th>Correto</th><th>Resultado</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table>";
  } else {
    tableWrap.innerHTML =
      '<p class="extra-note">Esta sessão foi guardada antes dos detalhes por cenário ficarem ativos.</p>';
  }

  sessionModal.classList.add("is-open");
  sessionModal.setAttribute("aria-hidden", "false");
}

function fecharDetalheSessao() {
  if (!sessionModal) return;
  sessionModal.classList.remove("is-open");
  sessionModal.setAttribute("aria-hidden", "true");
}

if (closeSessionModalBtn) {
  closeSessionModalBtn.addEventListener("click", fecharDetalheSessao);
}
if (sessionModal) {
  sessionModal.addEventListener("click", function (event) {
    if (event.target === sessionModal) fecharDetalheSessao();
  });
}
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") fecharDetalheSessao();
});

// Exportar todo o historico (PDF, JSON ou CSV)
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

function exportarHistoricoCompleto() {
  if (!historicoAtual.length) return;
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
    const linhas = [["Sessao", "Data", "Utilizador", "Nome", "Corretos", "Total", "Acerto (%)"]];
    for (let i = 0; i < historicoAtual.length; i++) {
      const s = historicoAtual[i];
      linhas.push([
        i + 1,
        s.data,
        s.utilizador,
        s.nomeCompleto || "",
        s.corretos,
        s.total,
        s.percentagemAcerto
      ]);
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
      "<td>" + s.corretos + " / " + s.total + "</td>" +
      "<td>" + s.percentagemAcerto + "%</td></tr>";
  }

  janela.document.write(
    '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Histórico GameLens</title>' +
    "<style>body{font-family:Arial,sans-serif;color:#111827;padding:36px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{padding:8px;border:1px solid #cbd5e1;text-align:left}th{background:#f1f5f9}</style>" +
    "</head><body><h1>Histórico de Sessões GameLens</h1>" +
    "<p><strong>Total de sessões:</strong> " + historicoAtual.length + "</p>" +
    "<table><thead><tr><th>#</th><th>Data</th><th>Utilizador</th><th>Corretos</th><th>Acerto</th></tr></thead>" +
    "<tbody>" + linhasHtml + "</tbody></table></body></html>"
  );
  janela.document.close();
  janela.focus();
  janela.print();
}

const exportHistoryButton = document.querySelector("#exportHistoryButton");
if (exportHistoryButton) {
  exportHistoryButton.addEventListener("click", exportarHistoricoCompleto);
}

const clearHistoryButton = document.querySelector("#clearHistoryButton");
if (clearHistoryButton) {
  clearHistoryButton.addEventListener("click", function () {
    try {
      localStorage.removeItem(CHAVE_HISTORICO);
    } catch (erro) {
      // Ignorar
    }
    try {
      window.name = "";
    } catch (erro) {
      // Ignorar
    }
    desenharHistorico();
  });
}

// 5. Carregar e validar ficheiro JSON de regras (RF.13 e RNF.8)
const jsonFileInput = document.querySelector("#jsonFileInput");
const resetRulesButton = document.querySelector("#resetRulesButton");
const validationFeedback = document.querySelector("#validationFeedback");

if (jsonFileInput) {
  jsonFileInput.addEventListener("change", async function (event) {
    const ficheiro = event.target.files[0];
    if (!ficheiro) return;

    try {
      const texto = await ficheiro.text();
      const novoJson = JSON.parse(texto);
      const validacao = Logica.validarDados(novoJson);

      if (!validacao.valido) {
        let errosHtml = "<ul>";
        for (let i = 0; i < validacao.erros.length; i++) {
          errosHtml += "<li>" + escaparHtml(validacao.erros[i]) + "</li>";
        }
        errosHtml += "</ul>";
        validationFeedback.className = "validation-box is-error";
        validationFeedback.innerHTML = "<strong>Ficheiro rejeitado.</strong> As regras atuais mantiveram-se:" + errosHtml;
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
}

if (resetRulesButton) {
  resetRulesButton.addEventListener("click", async function () {
    localStorage.removeItem(CHAVE_REGRAS_JSON);
    const dados = await carregarDados();
    desenharGeneros(dados);
    desenharCreditos(dados);
    if (validationFeedback) {
      validationFeedback.className = "validation-box is-ok";
      validationFeedback.textContent = "Foram repostas as regras originais (dados.json).";
    }
  });
}

// Iniciar pagina
window.addEventListener("DOMContentLoaded", async function () {
  const sessaoDoHash = processarHashInicial();
  atualizarCabecalhoPerfil();
  const dados = await carregarDados();
  desenharGeneros(dados);
  desenharCreditos(dados);
  desenharHistorico(sessaoDoHash);
});

window.addEventListener("pageshow", function () {
  atualizarCabecalhoPerfil();
  desenharHistorico();
});

window.addEventListener("storage", function (event) {
  if (event.key === CHAVE_HISTORICO) desenharHistorico();
  if (event.key === CHAVE_PERFIL) atualizarCabecalhoPerfil();
});
