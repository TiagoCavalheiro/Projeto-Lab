// ============================================================================
// script.js
// Controla a pagina inicial (index.html):
// 1. Liga o botao de comecar e mostra o nome do perfil
// 2. Carrega os 16 generos e creditos a partir de dados.json
// 3. Mostra e compara o historico de sessoes anteriores
// 4. Permite carregar e validar um ficheiro JSON de regras (RF.13)
// ============================================================================

const CHAVE_HISTORICO = "gamelens_sessoes";
const CHAVE_REGRAS_JSON = "gamelens_dados_json";
const PREFIXO_WINDOW_NAME = "GAMELENS_HIST:";

// Evita problemas ao colocar texto vindo do JSON dentro do HTML
function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// 1. Botao principal e nome do perfil
const startQuizButton = document.querySelector("#startQuizButton");
if (startQuizButton) {
  startQuizButton.addEventListener("click", function () {
    window.location.href = "quiz.html";
  });
}

let session = null;
try {
  session = JSON.parse(
    localStorage.getItem("gamelens_session") ||
    sessionStorage.getItem("gamelens_session") ||
    "null"
  );
} catch (erro) {
  session = null;
}
const profileName = document.querySelector("#profileName");
if (profileName && session && session.nickname) {
  profileName.textContent = session.nickname;
}

// 2. Carregar dados.json (ou regras personalizadas guardadas no navegador)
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
    // Alternativa automatica quando index.html e aberto por file://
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

    // Procura a ilustracao do cenario correspondente a este genero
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

// 4. Desenhar o historico de sessoes anteriores e comparacao (RF.14)
function lerHistoricoSeguro() {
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
        utilizador: item.utilizador || "Convidado",
        data: item.data || "",
        total: total,
        corretos: corretos,
        percentagemAcerto: percentagem
      };
      const chave = normalizado.id || (normalizado.data + "|" + normalizado.utilizador + "|" + total + "|" + corretos);
      if (!mapa[chave]) {
        mapa[chave] = true;
        combinado.push(normalizado);
      }
    }
  }

  // Primeiro le uma sessao vinda pelo hash do URL (#hist=...) ao voltar de quiz.html
  try {
    if (window.location.hash && window.location.hash.indexOf("#hist=") === 0) {
      const textoHash = decodeURIComponent(window.location.hash.slice(6));
      const entradaHash = JSON.parse(textoHash);
      juntar(Array.isArray(entradaHash) ? entradaHash : [entradaHash]);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
  } catch (erro) {
    // Ignorar se o hash nao for valido
  }

  // Depois le o que veio pela aba (window.name)
  try {
    if (typeof window.name === "string" && window.name.indexOf(PREFIXO_WINDOW_NAME) === 0) {
      juntar(JSON.parse(window.name.slice(PREFIXO_WINDOW_NAME.length)));
    }
  } catch (erro) {
    // Ignorar
  }

  // Depois junta com o localStorage desta pagina
  try {
    juntar(JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]"));
  } catch (erro) {
    // Ignorar
  }

  const listaFinal = combinado.slice(0, 30);

  // Sincronizar de volta para ambos os lados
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

function desenharHistorico() {
  const historyEmpty = document.querySelector("#historyEmpty");
  const comparison = document.querySelector("#historyComparison");
  const clearBtn = document.querySelector("#clearHistoryButton");
  if (!historyEmpty) return;

  const history = lerHistoricoSeguro();

  if (!history.length) {
    historyEmpty.className = "history-empty";
    historyEmpty.innerHTML = "<p>Ainda não existem sessões guardadas neste dispositivo.</p>";
    if (comparison) comparison.textContent = "";
    if (clearBtn) clearBtn.hidden = true;
    return;
  }

  if (clearBtn) clearBtn.hidden = false;

  if (comparison && history.length >= 2) {
    const diff = history[0].percentagemAcerto - history[1].percentagemAcerto;
    let textoDiff = "igual à sessão anterior";
    if (diff > 0) textoDiff = "+" + diff + " pontos percentuais face à sessão anterior";
    if (diff < 0) textoDiff = diff + " pontos percentuais face à sessão anterior";
    comparison.textContent = "Última sessão: " + history[0].percentagemAcerto + "% de acerto (" + textoDiff + ").";
  } else if (comparison) {
    comparison.textContent = "Faz mais uma sessão para comparar a tua evolução.";
  }

  historyEmpty.className = "history-list";
  let html = "";
  for (let i = 0; i < history.length; i++) {
    const item = history[i];
    const numero = String(i + 1).padStart(2, "0");
    html +=
      '<article class="history-item">' +
      '<div class="history-item-main">' +
      '<span class="history-number">' + numero + "</span>" +
      '<div class="history-meta">' +
      "<strong>" + escaparHtml(item.utilizador) + " · " + item.corretos + "/" + item.total + " corretos</strong>" +
      "<small>" + escaparHtml(item.data) + "</small>" +
      "</div>" +
      "</div>" +
      '<span class="history-percent">' + item.percentagemAcerto + "%</span>" +
      "</article>";
  }
  historyEmpty.innerHTML = html;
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

// Iniciar pagina e atualizar historico sempre que regressa de quiz.html
window.addEventListener("DOMContentLoaded", async function () {
  const dados = await carregarDados();
  desenharGeneros(dados);
  desenharCreditos(dados);
  desenharHistorico();
});

window.addEventListener("pageshow", function () {
  desenharHistorico();
});

window.addEventListener("storage", function (event) {
  if (event.key === CHAVE_HISTORICO) {
    desenharHistorico();
  }
});
