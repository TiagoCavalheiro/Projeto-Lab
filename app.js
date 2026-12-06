// ============================================================================
// app.js
// Liga a pagina (index.html) as regras de logica.js.
// Cada funcao trata apenas de uma tarefa concreta para ser facil de explicar.
// ============================================================================

const CHAVE_HISTORICO = "chave_videojogos_historico";
const CHAVE_DADOS_PERSONALIZADOS = "chave_videojogos_dados_json";

// Estado atual da aplicacao
let dadosAtivos = null;
let sessao = null;

// --- 1. Utilitarios simples ---

function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function mostrarEcra(nomeEcra) {
  const ecras = ["inicio", "sessao", "resumo", "historico"];
  for (let i = 0; i < ecras.length; i++) {
    const elemento = document.getElementById("ecra-" + ecras[i]);
    if (ecras[i] === nomeEcra) {
      elemento.classList.remove("escondido");
    } else {
      elemento.classList.add("escondido");
    }
  }

  const botoesNav = document.querySelectorAll(".nav-link");
  for (let i = 0; i < botoesNav.length; i++) {
    const botao = botoesNav[i];
    if (botao.dataset.ecra === nomeEcra) {
      botao.classList.add("ativo");
    } else {
      botao.classList.remove("ativo");
    }
  }

  if (nomeEcra === "historico") {
    desenharHistorico();
  }
}

// --- 2. Carregamento de dados (dados.json separado do codigo - RNF.5) ---

async function carregarDadosIniciais() {
  // Primeiro verifica se o gestor de conteudos carregou um JSON personalizado
  const guardado = localStorage.getItem(CHAVE_DADOS_PERSONALIZADOS);
  if (guardado) {
    try {
      const jsonGuardado = JSON.parse(guardado);
      const validacao = Logica.validarDados(jsonGuardado);
      if (validacao.valido) {
        dadosAtivos = jsonGuardado;
        atualizarInterfaceComDados("Regras personalizadas (JSON)");
        return;
      }
    } catch (erro) {
      localStorage.removeItem(CHAVE_DADOS_PERSONALIZADOS);
    }
  }

  // Tenta carregar dados.json diretamente
  try {
    const resposta = await fetch("dados.json");
    if (!resposta.ok) {
      throw new Error("Nao foi possivel ler dados.json");
    }
    dadosAtivos = await resposta.json();
    atualizarInterfaceComDados("Regras padrão (dados.json)");
  } catch (erro) {
    // Alternativa automatica quando index.html e aberto por file:// sem servidor
    dadosAtivos = window.DADOS_PADRAO;
    atualizarInterfaceComDados("Regras padrão");
  }
}

function atualizarInterfaceComDados(etiquetaOrigem) {
  document.getElementById("badgeConjuntoDados").textContent = etiquetaOrigem;
  desenharCatalogoInicio();
  desenharCreditos();
}

function desenharCatalogoInicio() {
  const contentor = document.getElementById("listaFamiliasInicio");
  let html = "";

  for (let i = 0; i < dadosAtivos.familias.length; i++) {
    const familia = dadosAtivos.familias[i];
    let itens = "";

    for (let j = 0; j < dadosAtivos.generos.length; j++) {
      const genero = dadosAtivos.generos[j];
      if (genero.familia === familia.id) {
        itens += "<li>" + escaparHtml(genero.nome) + "</li>";
      }
    }

    html +=
      '<div class="caixa-familia">' +
      "<h3>" + escaparHtml(familia.nome) + "</h3>" +
      "<ul>" + itens + "</ul>" +
      "</div>";
  }

  contentor.innerHTML = html;
}

function desenharCreditos() {
  const corpo = document.getElementById("tabelaCreditos");
  const lista = dadosAtivos.creditos || [];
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

// --- 3. Fluxo da sessao de classificacao (RF.1 a RF.9) ---

function iniciarSessao(event) {
  event.preventDefault();

  const nomeDigitado = document.getElementById("inputNome").value.trim();
  const utilizador = nomeDigitado !== "" ? nomeDigitado : "Convidado";

  sessao = {
    utilizador: utilizador,
    inicioIso: new Date().toISOString(),
    cenarios: Logica.baralharLista(dadosAtivos.cenarios),
    indiceAtual: 0,
    classificacaoAtual: Logica.criarClassificacao(dadosAtivos),
    registos: [],
    guardadaNoHistorico: false
  };

  document.getElementById("navSessao").disabled = false;
  document.getElementById("navResumo").disabled = true;

  desenharCenarioAtual();
  mostrarEcra("sessao");
}

function desenharCenarioAtual() {
  const cenario = sessao.cenarios[sessao.indiceAtual];
  const numeroAtual = sessao.indiceAtual + 1;
  const totalCenarios = sessao.cenarios.length;

  document.getElementById("textoProgressoSessao").textContent =
    "Cenário " + numeroAtual + " de " + totalCenarios;
  document.getElementById("textoUtilizadorSessao").textContent = sessao.utilizador;

  const barra = document.getElementById("barraProgresso");
  barra.setAttribute("aria-valuemax", String(totalCenarios));
  barra.setAttribute("aria-valuenow", String(numeroAtual));
  document.getElementById("barraProgressoFill").style.width =
    Math.round((numeroAtual / totalCenarios) * 100) + "%";

  const img = document.getElementById("imgCenario");
  img.src = cenario.ilustracao;
  img.alt = cenario.alt;

  document.getElementById("etiquetaCenario").textContent = cenario.titulo;
  document.getElementById("textoCenario").textContent = cenario.texto;

  document.getElementById("blocoPergunta").classList.remove("escondido");
  document.getElementById("blocoResultadoCenario").classList.add("escondido");

  desenharPerguntaAtual();
}

function desenharPerguntaAtual() {
  const estado = sessao.classificacaoAtual;
  const noAtual = dadosAtivos.arvore.nos[estado.noAtualId];
  const numeroDecisao = estado.passos.length + 1;

  document.getElementById("textoPassoAtual").textContent = "Decisão " + numeroDecisao;
  document.getElementById("textoPassosDados").textContent =
    estado.passos.length + " resposta(s) neste cenário";
  document.getElementById("textoPergunta").textContent = noAtual.pergunta;
  document.getElementById("textoDica").textContent = noAtual.dica || "Observa com atenção o objetivo principal descrito no cenário.";
  document.getElementById("caixaDica").open = false;

  const semPassos = estado.passos.length === 0;
  document.getElementById("btnRecuar").disabled = semPassos;
  document.getElementById("btnReiniciarCenario").disabled = semPassos;
}

function responder(valor) {
  if (!sessao || sessao.classificacaoAtual.generoFinalId !== null) {
    return;
  }

  Logica.responderPasso(dadosAtivos, sessao.classificacaoAtual, valor);

  if (sessao.classificacaoAtual.generoFinalId !== null) {
    registarResultadoDoCenario();
    desenharResultadoDoCenario();
  } else {
    desenharPerguntaAtual();
  }
}

function recuarDecisao() {
  if (!sessao) {
    return;
  }
  if (Logica.recuarPasso(sessao.classificacaoAtual)) {
    desenharPerguntaAtual();
  }
}

function reiniciarCenarioAtual() {
  if (!sessao) {
    return;
  }
  sessao.classificacaoAtual = Logica.criarClassificacao(dadosAtivos);
  desenharPerguntaAtual();
}

function registarResultadoDoCenario() {
  const cenario = sessao.cenarios[sessao.indiceAtual];
  const generoIdentificado = Logica.encontrarGenero(dadosAtivos, sessao.classificacaoAtual.generoFinalId);
  const generoCorreto = Logica.encontrarGenero(dadosAtivos, cenario.generoCorreto);
  const acertou = generoIdentificado.id === generoCorreto.id;

  const agora = new Date();
  const horaTexto = agora.toLocaleTimeString("pt-PT", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  // Guarda o registo na lista da sessao (RF.8)
  sessao.registos.push({
    cenarioId: cenario.id,
    cenarioTitulo: cenario.titulo,
    generoIdentificadoId: generoIdentificado.id,
    generoIdentificadoNome: generoIdentificado.nome,
    generoCorretoId: generoCorreto.id,
    generoCorretoNome: generoCorreto.nome,
    familiaNome: Logica.nomeDaFamilia(dadosAtivos, generoCorreto.familia),
    percurso: sessao.classificacaoAtual.passos.slice(),
    correto: acertou,
    hora: horaTexto
  });
}

function desenharResultadoDoCenario() {
  const ultimoRegisto = sessao.registos[sessao.registos.length - 1];
  const generoIdentificado = Logica.encontrarGenero(dadosAtivos, ultimoRegisto.generoIdentificadoId);

  document.getElementById("blocoPergunta").classList.add("escondido");
  document.getElementById("blocoResultadoCenario").classList.remove("escondido");

  const alerta = document.getElementById("alertaResultado");
  if (ultimoRegisto.correto) {
    alerta.className = "alerta-resultado alerta-correto";
    alerta.textContent = "Correto. O género identificado coincide com o do cenário.";
  } else {
    alerta.className = "alerta-resultado alerta-incorreto";
    alerta.textContent =
      "Não coincide. Identificaste " +
      ultimoRegisto.generoIdentificadoNome +
      ", mas este cenário pertence a " +
      ultimoRegisto.generoCorretoNome +
      ".";
  }

  document.getElementById("resultadoFamilia").textContent =
    "Família: " + Logica.nomeDaFamilia(dadosAtivos, generoIdentificado.familia);
  document.getElementById("resultadoNomeGenero").textContent = generoIdentificado.nome;
  document.getElementById("resultadoDescricao").textContent = generoIdentificado.descricao;

  let htmlCaracteristicas = "";
  for (let i = 0; i < generoIdentificado.caracteristicas.length; i++) {
    htmlCaracteristicas += "<li>" + escaparHtml(generoIdentificado.caracteristicas[i]) + "</li>";
  }
  document.getElementById("resultadoCaracteristicas").innerHTML = htmlCaracteristicas;

  let htmlExemplos = "";
  for (let i = 0; i < generoIdentificado.exemplos.length; i++) {
    htmlExemplos += "<li>" + escaparHtml(generoIdentificado.exemplos[i]) + "</li>";
  }
  document.getElementById("resultadoExemplos").innerHTML = htmlExemplos;

  let htmlPercurso = "";
  for (let i = 0; i < ultimoRegisto.percurso.length; i++) {
    const passo = ultimoRegisto.percurso[i];
    htmlPercurso +=
      "<li>" + escaparHtml(passo.pergunta) + " <strong>(" + escaparHtml(passo.resposta) + ")</strong></li>";
  }
  document.getElementById("resultadoPercurso").innerHTML = htmlPercurso;

  const eUltimo = sessao.indiceAtual >= sessao.cenarios.length - 1;
  const btnProximo = document.getElementById("btnProximoCenario");
  btnProximo.textContent = eUltimo ? "Ver resumo final da sessão" : "Próximo cenário";
}

function avancarParaProximoCenario() {
  if (!sessao) {
    return;
  }

  if (sessao.indiceAtual >= sessao.cenarios.length - 1) {
    terminarSessao();
    return;
  }

  sessao.indiceAtual++;
  sessao.classificacaoAtual = Logica.criarClassificacao(dadosAtivos);
  desenharCenarioAtual();
}

// --- 4. Resumo, estatisticas e grafico (RF.2, RF.10, RF.11) ---

function terminarSessao() {
  if (!sessao) {
    return;
  }

  const estatisticas = Logica.calcularEstatisticas(dadosAtivos, sessao.registos);

  // Guarda no historico apenas uma vez se tiver pelo menos 1 cenario classificado
  if (!sessao.guardadaNoHistorico && sessao.registos.length > 0) {
    guardarSessaoNoHistorico(estatisticas);
    sessao.guardadaNoHistorico = true;
  }

  document.getElementById("navResumo").disabled = false;
  desenharResumo(estatisticas);
  mostrarEcra("resumo");
}

function desenharResumo(estatisticas) {
  const dataFormatada = new Date(sessao.inicioIso).toLocaleString("pt-PT");
  document.getElementById("resumoMeta").textContent =
    "Utilizador: " + sessao.utilizador + " | Sessão iniciada em " + dataFormatada;

  document.getElementById("metricaTotal").textContent = String(estatisticas.total);
  document.getElementById("metricaCorretos").textContent = String(estatisticas.corretos);
  document.getElementById("metricaAcerto").textContent = estatisticas.percentagemAcerto + "%";

  // Grafico de barras por familia (RF.11)
  let htmlGrafico = "";
  let htmlTabelaFamilias = "";

  for (let i = 0; i < estatisticas.porFamilia.length; i++) {
    const fam = estatisticas.porFamilia[i];
    htmlGrafico +=
      '<div class="barra-item">' +
      '<div class="barra-item-topo">' +
      "<span>" + escaparHtml(fam.nome) + "</span>" +
      "<strong>" + fam.percentagemTotal + "% da sessão (" + fam.corretos + "/" + fam.total + " corretos)</strong>" +
      "</div>" +
      '<div class="barra-trilho">' +
      '<div class="barra-valor" style="width:' + fam.percentagemTotal + '%"></div>' +
      "</div>" +
      "</div>";

    htmlTabelaFamilias +=
      "<tr>" +
      "<td>" + escaparHtml(fam.nome) + "</td>" +
      "<td>" + fam.total + "</td>" +
      "<td>" + fam.percentagemTotal + "%</td>" +
      "<td>" + fam.corretos + "</td>" +
      "<td>" + (fam.total > 0 ? fam.percentagemAcerto + "%" : "-") + "</td>" +
      "</tr>";
  }

  document.getElementById("graficoFamilias").innerHTML = htmlGrafico;
  document.getElementById("tabelaFamilias").innerHTML = htmlTabelaFamilias;

  // Tabela de observacoes (RF.8 e RF.11)
  const corpoObs = document.getElementById("tabelaObservacoes");
  if (sessao.registos.length === 0) {
    corpoObs.innerHTML = '<tr><td colspan="5">Ainda não classificaste nenhum cenário nesta sessão.</td></tr>';
    return;
  }

  let htmlObs = "";
  for (let i = 0; i < sessao.registos.length; i++) {
    const reg = sessao.registos[i];
    const classeEstado = reg.correto ? "badge-ok" : "badge-erro";
    const textoEstado = reg.correto ? "Correto" : "Incorreto";

    htmlObs +=
      "<tr>" +
      "<td>" + escaparHtml(reg.cenarioTitulo) + "</td>" +
      "<td>" + escaparHtml(reg.generoIdentificadoNome) + "</td>" +
      "<td>" + escaparHtml(reg.generoCorretoNome) + "</td>" +
      '<td class="' + classeEstado + '">' + textoEstado + "</td>" +
      "<td>" + escaparHtml(reg.hora) + "</td>" +
      "</tr>";
  }
  corpoObs.innerHTML = htmlObs;
}

// --- 5. Exportacao em PDF, JSON e CSV (RF.12) ---

function descarregarFicheiro(nomeFicheiro, conteudo, tipoMime) {
  const blob = new Blob([conteudo], { type: tipoMime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = nomeFicheiro;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportarResultados() {
  if (!sessao) {
    return;
  }

  const formato = document.getElementById("selectFormato").value;
  const estatisticas = Logica.calcularEstatisticas(dadosAtivos, sessao.registos);

  if (formato === "json") {
    const conteudoJson = {
      utilizador: sessao.utilizador,
      dataSessao: sessao.inicioIso,
      estatisticas: estatisticas,
      registos: sessao.registos
    };
    descarregarFicheiro(
      "resultados-chave-videojogos.json",
      JSON.stringify(conteudoJson, null, 2),
      "application/json"
    );
    return;
  }

  if (formato === "csv") {
    const linhas = [
      ["Cenario", "Familia", "Genero identificado", "Genero correto", "Correto", "Hora", "Percurso"]
    ];

    for (let i = 0; i < sessao.registos.length; i++) {
      const reg = sessao.registos[i];
      const percursoTexto = reg.percurso
        .map(function (p) { return p.pergunta + " (" + p.resposta + ")"; })
        .join(" > ");

      linhas.push([
        reg.cenarioTitulo,
        reg.familiaNome,
        reg.generoIdentificadoNome,
        reg.generoCorretoNome,
        reg.correto ? "Sim" : "Nao",
        reg.hora,
        percursoTexto
      ]);
    }

    let textoCsv = "";
    for (let i = 0; i < linhas.length; i++) {
      const colunasEscapadas = linhas[i].map(function (valor) {
        return '"' + String(valor).replaceAll('"', '""') + '"';
      });
      textoCsv += colunasEscapadas.join(",") + "\n";
    }

    descarregarFicheiro(
      "resultados-chave-videojogos.csv",
      "\uFEFF" + textoCsv,
      "text/csv;charset=utf-8"
    );
    return;
  }

  // Exportacao em PDF atraves da janela de impressao do navegador
  const janela = window.open("", "_blank", "width=900,height=700");
  if (!janela) {
    alert("O navegador bloqueou a janela de impressão. Permite pop-ups para guardar em PDF.");
    return;
  }

  let linhasTabela = "";
  for (let i = 0; i < sessao.registos.length; i++) {
    const reg = sessao.registos[i];
    linhasTabela +=
      "<tr>" +
      "<td>" + escaparHtml(reg.cenarioTitulo) + "</td>" +
      "<td>" + escaparHtml(reg.generoIdentificadoNome) + "</td>" +
      "<td>" + escaparHtml(reg.generoCorretoNome) + "</td>" +
      "<td>" + (reg.correto ? "Correto" : "Incorreto") + "</td>" +
      "<td>" + escaparHtml(reg.hora) + "</td>" +
      "</tr>";
  }

  let linhasFamilias = "";
  for (let i = 0; i < estatisticas.porFamilia.length; i++) {
    const fam = estatisticas.porFamilia[i];
    linhasFamilias +=
      "<tr>" +
      "<td>" + escaparHtml(fam.nome) + "</td>" +
      "<td>" + fam.total + "</td>" +
      "<td>" + fam.percentagemTotal + "%</td>" +
      "<td>" + fam.corretos + "</td>" +
      "</tr>";
  }

  janela.document.write(
    '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8">' +
    "<title>Relatório de Sessão</title>" +
    "<style>" +
    "body{font-family:Arial,sans-serif;color:#1c242b;padding:32px;line-height:1.5;}" +
    "h1{margin-bottom:4px;} p{margin:4px 0 12px 0;}" +
    "table{width:100%;border-collapse:collapse;margin-top:14px;margin-bottom:24px;}" +
    "th,td{border:1px solid #ccc;padding:8px;text-align:left;font-size:13px;}" +
    "th{background:#f2f2f2;}" +
    "</style></head><body>" +
    "<h1>Resumo da Sessão de Classificação</h1>" +
    "<p><strong>Utilizador:</strong> " + escaparHtml(sessao.utilizador) +
    " | <strong>Total:</strong> " + estatisticas.total +
    " | <strong>Corretos:</strong> " + estatisticas.corretos +
    " | <strong>Acerto:</strong> " + estatisticas.percentagemAcerto + "%</p>" +
    "<h2>Estatísticas por família</h2>" +
    "<table><thead><tr><th>Família</th><th>Classificados</th><th>% da sessão</th><th>Corretos</th></tr></thead>" +
    "<tbody>" + linhasFamilias + "</tbody></table>" +
    "<h2>Tabela de observações</h2>" +
    "<table><thead><tr><th>Cenário</th><th>Identificado</th><th>Correto</th><th>Resultado</th><th>Hora</th></tr></thead>" +
    "<tbody>" + linhasTabela + "</tbody></table>" +
    "</body></html>"
  );
  janela.document.close();
  janela.focus();
  janela.print();
}

// --- 6. Historico de sessoes anteriores no navegador (RF.14) ---

function lerHistorico() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]");
  } catch (erro) {
    return [];
  }
}

function guardarSessaoNoHistorico(estatisticas) {
  const historico = lerHistorico();
  historico.unshift({
    data: new Date().toLocaleString("pt-PT"),
    utilizador: sessao.utilizador,
    total: estatisticas.total,
    corretos: estatisticas.corretos,
    percentagemAcerto: estatisticas.percentagemAcerto
  });
  localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(historico.slice(0, 30)));
}

function desenharHistorico() {
  const historico = lerHistorico();
  const corpo = document.getElementById("tabelaHistorico");
  const blocoComp = document.getElementById("blocoComparacao");

  if (historico.length === 0) {
    blocoComp.classList.add("escondido");
    corpo.innerHTML = '<tr><td colspan="5">Ainda não existem sessões guardadas neste navegador.</td></tr>';
    return;
  }

  // Comparacao entre a sessao mais recente e a anterior (RF.14)
  if (historico.length >= 2) {
    const ultima = historico[0];
    const anterior = historico[1];
    const diferenca = ultima.percentagemAcerto - anterior.percentagemAcerto;
    let textoDiferenca = "igual à sessão anterior";
    if (diferenca > 0) {
      textoDiferenca = "+" + diferenca + " pontos percentuais acima da sessão anterior";
    } else if (diferenca < 0) {
      textoDiferenca = diferenca + " pontos percentuais abaixo da sessão anterior";
    }

    blocoComp.classList.remove("escondido");
    blocoComp.textContent =
      "Comparação recente: na última sessão acertaste " +
      ultima.percentagemAcerto + "% (" + ultima.corretos + " em " + ultima.total + "), " +
      textoDiferenca + ".";
  } else {
    blocoComp.classList.remove("escondido");
    blocoComp.textContent =
      "Realiza mais uma sessão para comparar a tua evolução ao longo do tempo.";
  }

  let html = "";
  for (let i = 0; i < historico.length; i++) {
    const item = historico[i];
    html +=
      "<tr>" +
      "<td>" + escaparHtml(item.data) + "</td>" +
      "<td>" + escaparHtml(item.utilizador) + "</td>" +
      "<td>" + item.total + "</td>" +
      "<td>" + item.corretos + "</td>" +
      "<td><strong>" + item.percentagemAcerto + "%</strong></td>" +
      "</tr>";
  }
  corpo.innerHTML = html;
}

// --- 7. Gestor de conteudos: carregar e validar JSON (RF.13 e RNF.8) ---

async function carregarFicheiroRegras(event) {
  const ficheiro = event.target.files[0];
  if (!ficheiro) {
    return;
  }

  const caixaMensagem = document.getElementById("mensagemValidacao");

  try {
    const texto = await ficheiro.text();
    const novoJson = JSON.parse(texto);
    const resultado = Logica.validarDados(novoJson);

    if (!resultado.valido) {
      // Rejeita sem alterar os dados ativos (RNF.8)
      let listaErros = "";
      for (let i = 0; i < resultado.erros.length; i++) {
        listaErros += "<li>" + escaparHtml(resultado.erros[i]) + "</li>";
      }
      caixaMensagem.className = "mensagem-validacao alerta-incorreto";
      caixaMensagem.innerHTML =
        "<strong>Ficheiro rejeitado.</strong> As regras atuais mantiveram-se inalteradas:<ul>" +
        listaErros + "</ul>";
      return;
    }

    dadosAtivos = novoJson;
    localStorage.setItem(CHAVE_DADOS_PERSONALIZADOS, JSON.stringify(novoJson));
    atualizarInterfaceComDados("Personalizado: " + ficheiro.name);

    caixaMensagem.className = "mensagem-validacao alerta-correto";
    caixaMensagem.textContent =
      "Ficheiro validado e carregado com sucesso (" +
      novoJson.generos.length + " géneros e " + novoJson.cenarios.length + " cenários).";
  } catch (erro) {
    caixaMensagem.className = "mensagem-validacao alerta-incorreto";
    caixaMensagem.textContent =
      "Erro ao ler o ficheiro JSON. Confirma se a sintaxe está correta.";
  } finally {
    event.target.value = "";
  }
}

async function reporRegrasOriginais() {
  localStorage.removeItem(CHAVE_DADOS_PERSONALIZADOS);
  await carregarDadosIniciais();

  const caixaMensagem = document.getElementById("mensagemValidacao");
  caixaMensagem.className = "mensagem-validacao alerta-correto";
  caixaMensagem.textContent = "Foram repostas as regras originais do projeto.";
}

// --- 8. Ligar eventos dos botoes quando a pagina abre ---

function iniciarAplicacao() {
  carregarDadosIniciais();

  document.getElementById("formInicio").addEventListener("submit", iniciarSessao);
  document.getElementById("btnMarca").addEventListener("click", function (e) {
    e.preventDefault();
    mostrarEcra("inicio");
  });

  const botoesNav = document.querySelectorAll(".nav-link");
  for (let i = 0; i < botoesNav.length; i++) {
    botoesNav[i].addEventListener("click", function () {
      mostrarEcra(this.dataset.ecra);
    });
  }

  document.getElementById("btnSim").addEventListener("click", function () { responder("sim"); });
  document.getElementById("btnNao").addEventListener("click", function () { responder("nao"); });
  document.getElementById("btnRecuar").addEventListener("click", recuarDecisao);
  document.getElementById("btnReiniciarCenario").addEventListener("click", reiniciarCenarioAtual);
  document.getElementById("btnProximoCenario").addEventListener("click", avancarParaProximoCenario);
  document.getElementById("btnTerminarSessao").addEventListener("click", terminarSessao);
  document.getElementById("btnVerResumoAgora").addEventListener("click", terminarSessao);
  document.getElementById("btnNovaSessao").addEventListener("click", function () { mostrarEcra("inicio"); });
  document.getElementById("btnExportar").addEventListener("click", exportarResultados);

  document.getElementById("btnLimparHistorico").addEventListener("click", function () {
    localStorage.removeItem(CHAVE_HISTORICO);
    desenharHistorico();
  });

  document.getElementById("inputJsonRegras").addEventListener("change", carregarFicheiroRegras);
  document.getElementById("btnReporRegras").addEventListener("click", reporRegrasOriginais);
}

window.addEventListener("DOMContentLoaded", iniciarAplicacao);
