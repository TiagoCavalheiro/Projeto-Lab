# GameLens - Chave Dicotómica de Géneros de Videojogos

Aplicação web desenvolvida pelo Grupo 3 para identificar géneros de videojogos através de uma chave dicotómica binária.

## Como abrir e testar

- **Abrir diretamente**: abre `index.html` no navegador.
- **Servidor local (opcional)**:
  ```bash
  python3 -m http.server 8000
  ```
  Depois abre `http://localhost:8000` no navegador.
- **Correr os testes automáticos** (Node.js, sem dependências):
  ```bash
  node tests/testes.js
  ```

## Estrutura do projeto

- `index.html`, `style.css`, `script.js`: página inicial com os 16 géneros (4 famílias), ranking de jogadores, histórico clicável (Pessoal e Geral), importação/exportação em PDF, JSON e CSV, e créditos.
- `login.html`, `login.css`, `login.js`: seleção de jogador em modo arcade (nome, alcunha e jogadores recentes guardados localmente).
- `quiz.html`, `quiz.css`, `quiz.js`: ecrã da chave dicotómica (jogo misterioso, perguntas variadas de Sim/Não, dica opcional, lista de géneros restantes, recuar/reiniciar, resumo com gráfico por família, tabela de observações e exportação).
- `dados.json`: dados da aplicação separados do código (4 famílias, 16 géneros, 16 cenários e árvore dicotómica).
- `dados-padrao.js`: cópia automática de `dados.json` usada como alternativa ao abrir `index.html` diretamente sem servidor.
- `logica.js`: regras puras sem HTML (validação, baralhar cenários, percorrer/recuar na árvore e estatísticas).
- `ajuda.js`: janela de ajuda ("?") presente na página inicial e no jogo.
- `assets/`: logótipo, fundo principal e imagens dos 16 géneros.
- `tests/testes.js`: 9 testes automáticos para a lógica de classificação, validação e estatísticas.
