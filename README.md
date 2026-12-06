# Chave Dicotómica de Géneros de Videojogos

Ferramenta web desenvolvida em Laboratórios de Informática (Licenciatura em Engenharia Informática Aplicada, ESTGA-UA, Grupo 3) para identificar géneros de videojogos através de uma chave dicotómica binária.

## Como abrir e testar

- **Abrir diretamente**: abre `index.html` no navegador.
- **Servidor local (recomendado para ler `dados.json` diretamente)**:
  ```bash
  python3 -m http.server 8000
  ```
  Depois abre `http://localhost:8000` no navegador.
- **Correr os testes automáticos** (Node.js, sem dependências externas):
  ```bash
  node tests/testes.js
  ```

## Como o projeto está organizado (guia rápido para explicar)

O código foi dividido em poucos ficheiros simples, cada um com uma única responsabilidade:

- `index.html`: estrutura da página com 4 secções que aparecem uma de cada vez (Início, Sessão de classificação, Resumo com estatísticas e Histórico/Regras).
- `estilo.css`: aparência limpa e responsiva (pensada primeiro para telemóvel), com alto contraste e navegação por teclado.
- `dados.json`: ficheiro de dados separado do código com as 4 famílias, os 16 géneros, os 16 cenários de jogabilidade, a árvore dicotómica (4 perguntas de Sim ou Não por género) e os créditos das ilustrações.
- `dados-padrao.js`: cópia automática de `dados.json` usada apenas como alternativa quando `index.html` é aberto diretamente sem servidor local.
- `logica.js`: regras puras sem HTML, incluindo baralhar cenários, percorrer a árvore (Sim, Não e recuar), validar ficheiros JSON e calcular estatísticas.
- `app.js`: liga os botões do HTML às funções de `logica.js`, guarda o histórico no navegador e exporta os resultados em PDF, JSON ou CSV.
- `assets/ilustracoes/`: 16 ilustrações SVG originais feitas para os cenários.
- `tests/testes.js`: testes automáticos para a árvore dicotómica, o validador de JSON e as estatísticas.
