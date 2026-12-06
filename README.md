# GameLens - Chave Dicotómica de Géneros de Videojogos

Ferramenta web desenvolvida em Laboratórios de Informática (Licenciatura em Engenharia Informática Aplicada, ESTGA-UA, Grupo 3) para identificar géneros de videojogos através de uma chave dicotómica binária.

## Como abrir e testar

- **Abrir diretamente**: abre `index.html` no navegador.
- **Servidor local (recomendado para ler `dados.json` diretamente)**:
  ```bash
  python3 -m http.server 8000
  ```
  Depois abre `http://localhost:8000` no navegador.
- **Correr os testes automáticos** (Node.js, sem dependências):
  ```bash
  node tests/testes.js
  ```

## Estrutura do projeto (guia rápido para explicar)

- `index.html`, `style.css`, `script.js`: página inicial do GameLens com os 16 géneros (4 famílias), histórico de sessões, carregador/validador de ficheiros JSON e tabela de créditos.
- `login.html`, `login.css`, `login.js`: criação de perfil opcional (nome e alcunha guardados apenas no dispositivo).
- `quiz.html`, `quiz.css`, `quiz.js`: ecrã da chave dicotómica (cenário de jogabilidade, perguntas de Sim/Não, dica opcional, recuar/reiniciar, resumo com gráfico por família, tabela de observações e exportação em PDF, JSON e CSV).
- `dados.json`: ficheiro de dados separado do código com as 4 famílias, os 16 géneros, os 16 cenários e a árvore dicotómica.
- `dados-padrao.js`: cópia automática de `dados.json` usada apenas como alternativa se `index.html` for aberto diretamente sem servidor local.
- `logica.js`: regras puras sem HTML (validador de JSON, baralhar cenários, percorrer/recuar na árvore e calcular estatísticas).
- `assets/ilustracoes/`: 16 ilustrações SVG originais para os cenários.
- `tests/testes.js`: 8 testes automáticos para a lógica de classificação, validação e estatísticas.
