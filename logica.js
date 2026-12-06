// ============================================================================
// logica.js
// Contem as regras principais da aplicacao, sem mexer no HTML:
// 1. Validar o ficheiro de dados (JSON)
// 2. Baralhar os cenarios sem repeticao
// 3. Percorrer a arvore dicotomica (Sim / Nao, recuar e reiniciar)
// 4. Calcular as estatisticas da sessao a partir da lista de resultados
// ============================================================================

// Procura um genero pelo seu id dentro da lista de generos
function encontrarGenero(dados, idGenero) {
  for (let i = 0; i < dados.generos.length; i++) {
    if (dados.generos[i].id === idGenero) {
      return dados.generos[i];
    }
  }
  return null;
}

// Procura o nome de uma familia pelo seu id
function nomeDaFamilia(dados, idFamilia) {
  for (let i = 0; i < dados.familias.length; i++) {
    if (dados.familias[i].id === idFamilia) {
      return dados.familias[i].nome;
    }
  }
  return idFamilia;
}

// Verifica se um ficheiro JSON de regras e valido (RF.13 e RNF.8).
// Devolve { valido: true, erros: [] } ou { valido: false, erros: [...] }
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

  // Guardar todos os ids de generos existentes para verificar rapidamente
  const idsGeneros = {};
  for (let i = 0; i < dados.generos.length; i++) {
    idsGeneros[dados.generos[i].id] = true;
  }

  // Verificar se todos os cenarios apontam para um genero existente
  for (let i = 0; i < dados.cenarios.length; i++) {
    const cenario = dados.cenarios[i];
    if (!idsGeneros[cenario.generoCorreto]) {
      erros.push("O cenario " + cenario.id + " aponta para um genero inexistente (" + cenario.generoCorreto + ").");
    }
  }

  // Verificar se o no raiz existe
  const nos = dados.arvore.nos;
  if (!nos[dados.arvore.raiz]) {
    erros.push("O no raiz (" + dados.arvore.raiz + ") nao existe na arvore.");
    return { valido: false, erros: erros };
  }

  // Percorrer a arvore a partir da raiz para verificar:
  // - se cada no tem exatamente duas respostas (sim e nao)
  // - se todas as folhas apontam para generos existentes
  // - se nao existem ciclos infinitos
  // - quais os generos alcancaveis
  const generosAlcancaveis = {};
  const nosVisitados = {};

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

    if (nosVisitados[idNo]) {
      return;
    }
    nosVisitados[idNo] = true;

    // Verificar se o no tem exatamente as duas respostas (sim e nao)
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
      } else if (temGenero) {
        if (!idsGeneros[destino.genero]) {
          erros.push("Uma folha do no " + idNo + " aponta para um genero inexistente (" + destino.genero + ").");
        } else {
          generosAlcancaveis[destino.genero] = true;
        }
      }
    }
  }

  verificarNo(dados.arvore.raiz, {});

  // Verificar se todos os generos da lista sao alcancaveis na arvore
  for (let i = 0; i < dados.generos.length; i++) {
    const genero = dados.generos[i];
    if (!generosAlcancaveis[genero.id]) {
      erros.push("O genero '" + genero.nome + "' (" + genero.id + ") nao e alcancavel na arvore.");
    }
  }

  return {
    valido: erros.length === 0,
    erros: erros
  };
}

// Cria uma copia baralhada da lista de cenarios (algoritmo de Fisher-Yates).
// Garante ordem aleatoria sem repeticao (RF.3).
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

// Cria o estado de uma classificacao para um cenario (RF.5, RF.6, RF.7)
function criarClassificacao(dados) {
  return {
    noAtualId: dados.arvore.raiz,
    passos: [],           // Lista de decisoes: { noId, pergunta, resposta }
    textosEscolhidos: {}, // Guarda a variacao sorteada por no para nao mudar ao recuar
    generoFinalId: null   // Fica preenchido quando chega a uma folha
  };
}

// Escolhe uma formulacao da pergunta (de no.perguntas se existir, ou no.pergunta)
function obterPerguntaDoNo(dados, estado, idNo) {
  const no = dados.arvore.nos[idNo];
  if (!no) return "";

  if (estado && estado.textosEscolhidos && estado.textosEscolhidos[idNo]) {
    return estado.textosEscolhidos[idNo];
  }

  let texto = no.pergunta;
  if (Array.isArray(no.perguntas) && no.perguntas.length > 0) {
    const indice = Math.floor(Math.random() * no.perguntas.length);
    texto = no.perguntas[indice];
  }

  if (estado && estado.textosEscolhidos) {
    estado.textosEscolhidos[idNo] = texto;
  }
  return texto;
}

// Aplica uma resposta ("sim" ou "nao") na arvore dicotomica
function responderPasso(dados, estado, resposta) {
  if (estado.generoFinalId !== null) {
    return estado;
  }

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

// Recua uma decisao (RF.6)
function recuarPasso(estado) {
  if (estado.passos.length === 0) {
    return false;
  }
  const ultimoPasso = estado.passos.pop();
  estado.noAtualId = ultimoPasso.noId;
  estado.generoFinalId = null;
  return true;
}

// Calcula todas as estatisticas da sessao a partir da lista de registos (RF.8 e RF.10).
// A lista de registos e a unica fonte para os graficos, tabelas e exportacoes.
function calcularEstatisticas(dados, registos) {
  const total = registos.length;
  let corretos = 0;

  // Preparar contadores por familia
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

  // Contar cada cenario classificado
  for (let i = 0; i < registos.length; i++) {
    const reg = registos[i];
    if (reg.correto) {
      corretos++;
    }

    const generoCorreto = encontrarGenero(dados, reg.generoCorretoId);
    if (generoCorreto && mapaFamilias[generoCorreto.familia]) {
      mapaFamilias[generoCorreto.familia].total++;
      if (reg.correto) {
        mapaFamilias[generoCorreto.familia].corretos++;
      }
    }
  }

  // Converter contagens em percentagens
  const porFamilia = [];
  for (let i = 0; i < dados.familias.length; i++) {
    const item = mapaFamilias[dados.familias[i].id];
    if (total > 0) {
      item.percentagemTotal = Math.round((item.total / total) * 100);
    }
    if (item.total > 0) {
      item.percentagemAcerto = Math.round((item.corretos / item.total) * 100);
    }
    porFamilia.push(item);
  }

  const percentagemAcerto = total > 0 ? Math.round((corretos / total) * 100) : 0;

  return {
    total: total,
    corretos: corretos,
    incorretos: total - corretos,
    percentagemAcerto: percentagemAcerto,
    porFamilia: porFamilia
  };
}

// Devolve a lista de generos que ainda sao possiveis a partir do no atual.
// Permite mostrar ao utilizador como a chave vai eliminando opcoes (16 -> 8 -> 4 -> 2).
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

  if (idNo) {
    explorar(idNo);
  }
  return resultado;
}

// Disponibiliza as funcoes tanto no navegador como nos testes em Node.js
const Logica = {
  encontrarGenero: encontrarGenero,
  nomeDaFamilia: nomeDaFamilia,
  validarDados: validarDados,
  baralharLista: baralharLista,
  criarClassificacao: criarClassificacao,
  obterPerguntaDoNo: obterPerguntaDoNo,
  responderPasso: responderPasso,
  recuarPasso: recuarPasso,
  calcularEstatisticas: calcularEstatisticas,
  obterGenerosPossiveis: obterGenerosPossiveis
};

if (typeof window !== "undefined") {
  window.Logica = Logica;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = Logica;
}
