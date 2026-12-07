function encontrarGenero(dados, idGenero) {
  for (let i = 0; i < dados.generos.length; i++) {
    if (dados.generos[i].id === idGenero) return dados.generos[i];
  }
  return null;
}

function nomeDaFamilia(dados, idFamilia) {
  for (let i = 0; i < dados.familias.length; i++) {
    if (dados.familias[i].id === idFamilia) return dados.familias[i].nome;
  }
  return idFamilia;
}

function validarDados(dados) {
  const erros = [];

  if (!dados || typeof dados !== "object") {
    return { valido: false, erros: ["O ficheiro nao contem um objeto JSON valido."] };
  }

  if (!Array.isArray(dados.familias) || dados.familias.length === 0) {
    erros.push("Falta a lista de familias de generos.");
  }
  if (!Array.isArray(dados.generos) || dados.generos.length === 0) {
    erros.push("Falta a lista de generos.");
  }
  if (!Array.isArray(dados.cenarios) || dados.cenarios.length === 0) {
    erros.push("Falta a lista de cenarios de jogabilidade.");
  }
  if (!dados.arvore || !dados.arvore.raiz || !dados.arvore.nos) {
    erros.push("Falta a arvore de decisao (raiz e nos).");
  }
  if (erros.length > 0) {
    return { valido: false, erros: erros };
  }

  const idsGeneros = {};
  for (let i = 0; i < dados.generos.length; i++) {
    idsGeneros[dados.generos[i].id] = true;
  }

  for (let i = 0; i < dados.cenarios.length; i++) {
    const cenario = dados.cenarios[i];
    if (!idsGeneros[cenario.generoCorreto]) {
      erros.push("O cenario " + cenario.id + " aponta para um genero inexistente (" + cenario.generoCorreto + ").");
    }
  }

  const nos = dados.arvore.nos;
  if (!nos[dados.arvore.raiz]) {
    erros.push("O no raiz (" + dados.arvore.raiz + ") nao existe na arvore.");
    return { valido: false, erros: erros };
  }

  const generosAlcancaveis = {};
  const nosVisitados = {};

  // Pesquisa em profundidade na arvore para garantir 2 ramos por no, sem ciclos e com folhas validas
  function verificarNo(idNo, caminhoAtual) {
    if (caminhoAtual[idNo]) {
      erros.push("Foi detetado um ciclo na arvore no no " + idNo + ".");
      return;
    }

    const no = nos[idNo];
    if (!no) {
      erros.push("Um ramo aponta para o no inexistente " + idNo + ".");
      return;
    }

    if (nosVisitados[idNo]) return;
    nosVisitados[idNo] = true;

    if (!no.pergunta || !no.sim || !no.nao) {
      erros.push("O no " + idNo + " tem de ter uma pergunta e exatamente duas respostas (sim e nao).");
      return;
    }

    const novoCaminho = Object.assign({}, caminhoAtual);
    novoCaminho[idNo] = true;

    const ramos = [no.sim, no.nao];
    for (let i = 0; i < ramos.length; i++) {
      const destino = ramos[i];
      const temNo = Boolean(destino.no);
      const temGenero = Boolean(destino.genero);

      if (temNo === temGenero) {
        erros.push("O no " + idNo + " tem uma resposta invalida (deve apontar para um no ou para um genero).");
      } else if (temNo) {
        verificarNo(destino.no, novoCaminho);
      } else if (!idsGeneros[destino.genero]) {
        erros.push("Uma folha do no " + idNo + " aponta para um genero inexistente (" + destino.genero + ").");
      } else {
        generosAlcancaveis[destino.genero] = true;
      }
    }
  }

  verificarNo(dados.arvore.raiz, {});

  for (let i = 0; i < dados.generos.length; i++) {
    const genero = dados.generos[i];
    if (!generosAlcancaveis[genero.id]) {
      erros.push("O genero '" + genero.nome + "' (" + genero.id + ") nao e alcancavel na arvore.");
    }
  }

  return { valido: erros.length === 0, erros: erros };
}

// Algoritmo Fisher-Yates para baralhar os cenarios sem repeticao
function baralharLista(listaOriginal) {
  const copia = listaOriginal.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

function criarClassificacao(dados) {
  return {
    noAtualId: dados.arvore.raiz,
    passos: [],
    textosEscolhidos: {},
    dicasAbertas: {},
    usouDica: false,
    generoFinalId: null
  };
}

function calcularPontosCenario(correto, dicasUsadas) {
  if (!correto) return 0;
  const quantidade = typeof dicasUsadas === "number" ? dicasUsadas : (dicasUsadas ? 1 : 0);
  return Math.max(0, 100 - quantidade * 30);
}

function obterPerguntaDoNo(dados, estado, idNo) {
  const no = dados.arvore.nos[idNo];
  if (!no) return "";

  if (estado && estado.textosEscolhidos && estado.textosEscolhidos[idNo]) {
    return estado.textosEscolhidos[idNo];
  }

  let texto = no.pergunta;
  if (Array.isArray(no.perguntas) && no.perguntas.length > 0) {
    texto = no.perguntas[Math.floor(Math.random() * no.perguntas.length)];
  }

  if (estado && estado.textosEscolhidos) {
    estado.textosEscolhidos[idNo] = texto;
  }
  return texto;
}

function responderPasso(dados, estado, resposta) {
  if (estado.generoFinalId !== null) return estado;

  const noAtual = dados.arvore.nos[estado.noAtualId];
  const destino = resposta === "sim" ? noAtual.sim : noAtual.nao;

  estado.passos.push({
    noId: estado.noAtualId,
    pergunta: obterPerguntaDoNo(dados, estado, estado.noAtualId),
    resposta: resposta === "sim" ? "Sim" : "Nao"
  });

  if (destino.genero) {
    estado.generoFinalId = destino.genero;
    estado.noAtualId = null;
  } else {
    estado.noAtualId = destino.no;
  }

  return estado;
}

function recuarPasso(estado) {
  if (estado.passos.length === 0) return false;
  const ultimoPasso = estado.passos.pop();
  estado.noAtualId = ultimoPasso.noId;
  estado.generoFinalId = null;
  return true;
}

function calcularEstatisticas(dados, registos) {
  const total = registos.length;
  let corretos = 0;
  let pontos = 0;

  const mapaFamilias = {};
  for (let i = 0; i < dados.familias.length; i++) {
    const fam = dados.familias[i];
    mapaFamilias[fam.id] = {
      id: fam.id,
      nome: fam.nome,
      total: 0,
      corretos: 0,
      percentagemTotal: 0,
      percentagemAcerto: 0
    };
  }

  for (let i = 0; i < registos.length; i++) {
    const reg = registos[i];
    if (reg.correto) corretos++;
    pontos += typeof reg.pontos === "number"
      ? reg.pontos
      : calcularPontosCenario(reg.correto, typeof reg.dicasUsadas === "number" ? reg.dicasUsadas : Boolean(reg.usouDica));

    const generoCorreto = encontrarGenero(dados, reg.generoCorretoId);
    if (generoCorreto && mapaFamilias[generoCorreto.familia]) {
      mapaFamilias[generoCorreto.familia].total++;
      if (reg.correto) mapaFamilias[generoCorreto.familia].corretos++;
    }
  }

  const porFamilia = [];
  for (let i = 0; i < dados.familias.length; i++) {
    const item = mapaFamilias[dados.familias[i].id];
    if (total > 0) item.percentagemTotal = Math.round((item.total / total) * 100);
    if (item.total > 0) item.percentagemAcerto = Math.round((item.corretos / item.total) * 100);
    porFamilia.push(item);
  }

  return {
    total: total,
    corretos: corretos,
    incorretos: total - corretos,
    pontos: pontos,
    pontosMaximos: total * 100,
    percentagemAcerto: total > 0 ? Math.round((corretos / total) * 100) : 0,
    porFamilia: porFamilia
  };
}

function obterGenerosPossiveis(dados, idNo) {
  const resultado = [];

  function explorar(atual) {
    const no = dados.arvore.nos[atual];
    if (!no) return;

    const destinos = [no.sim, no.nao];
    for (let i = 0; i < destinos.length; i++) {
      if (destinos[i].genero) {
        const g = encontrarGenero(dados, destinos[i].genero);
        if (g) resultado.push(g);
      } else if (destinos[i].no) {
        explorar(destinos[i].no);
      }
    }
  }

  if (idNo) explorar(idNo);
  return resultado;
}

const Logica = {
  encontrarGenero: encontrarGenero,
  nomeDaFamilia: nomeDaFamilia,
  validarDados: validarDados,
  baralharLista: baralharLista,
  criarClassificacao: criarClassificacao,
  calcularPontosCenario: calcularPontosCenario,
  obterPerguntaDoNo: obterPerguntaDoNo,
  responderPasso: responderPasso,
  recuarPasso: recuarPasso,
  calcularEstatisticas: calcularEstatisticas,
  obterGenerosPossiveis: obterGenerosPossiveis
};

if (typeof window !== "undefined") window.Logica = Logica;
if (typeof module !== "undefined" && module.exports) module.exports = Logica;
