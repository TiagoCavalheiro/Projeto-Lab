(function(root, factory) {
    const Engine = factory();
    if (typeof module === "object" && module.exports) module.exports = Engine;
    root.GameLensEngine = Engine;
})(typeof window !== "undefined" ? window : globalThis, function() {
    "use strict";

    const genres = [
        "Tiros FPS/TPS", "Shoot 'em up", "Luta", "Hack & Slash",
        "RPG de ação", "RPG por turnos", "Survival horror", "Aventura narrativa",
        "Construção e gestão", "Simulação de vida", "Card game", "Estratégia militar",
        "Corrida", "Desportos", "Ritmo", "Puzzle"
    ];

    const questions = [
        ["Controlas diretamente um personagem?", [0,1,2,3,4,5,6,7,12,13]],
        ["O combate é em tempo real?", [0,1,2,3,4,6,11]],
        ["Usas armas de fogo?", [0,1,6,11]],
        ["Mirar e disparar é essencial?", [0,11]],
        ["Usas ataques corpo a corpo?", [2,3,4]],
        ["Derrotas muitos inimigos seguidos?", [1,2,3,4]],
        ["Há hordas ou ondas de inimigos?", [1,3]],
        ["Há saltos e plataformas?", [1,3,14,15]],
        ["A sobrevivência depende de recursos escassos?", [6,8,9]],
        ["O medo e a tensão são fundamentais?", [6,7]],
        ["O personagem desenvolve níveis e atributos?", [3,4,5,10]],
        ["O combate ocorre por turnos?", [5,10,11]],
        ["Exploras um mundo persistente com outros jogadores?", [4,9]],
        ["A história é mais importante que o combate?", [7,9]],
        ["Usas diálogos e decisões?", [5,7]],
        ["Constróis ou geres uma base?", [8,9,11]],
        ["Comandas unidades ou exércitos?", [11]],
        ["Planear recursos é essencial?", [8,9,10,11,15]],
        ["Simulas vida cotidiana ou relações?", [9]],
        ["Corres em veículos ou contra o relógio?", [12]],
        ["Reproduz uma modalidade desportiva real?", [13]],
        ["Usas música e ritmo preciso?", [14]],
        ["Resolves padrões ou combinações?", [10,15]],
        ["Usas cartas e constróis um baralho?", [10]],
        ["Usas armas pesadas, granadas ou explosivos?", [0,6,11]],
        ["Jogas numa perspetiva em primeira ou terceira pessoa?", [0,2,3,4,6]],
        ["O mapa é pequeno e a partida é curta?", [0,1,2,13,14]],
        ["Há adversários controlados por jogadores reais?", [0,1,2,12,13,11]],
        ["Há equipas de jogadores a trabalhar juntas?", [11,13]],
        ["A pontuação depende da precisão dos tiros?", [0,13,14]],
        ["A vitória vem de dominar uma arena?", [0,1,2,11]],
        ["A navegação depende de uma vista aérea ou isométrica?", [11,3,5]],
        ["Há disparos contínuos contra padrões complexos?", [1]],
        ["Evitas centenas de projéteis ao mesmo tempo?", [1]],
        ["A personagem tem várias armas corpo a corpo?", [2,3]],
        ["Os golpes exigem timing e combinação de teclas?", [2]],
        ["Há combos ou defesa perfeita?", [2]],
        ["Os adversários são principalmente humanos?", [2,13]],
        ["Cortas grandes grupos de inimigos continuamente?", [3]],
        ["A ação privilegia velocidade e combate espetacular?", [3,14]],
        ["O equipamento muda a aparência e o poder?", [3,4,5]],
        ["Há chefes grandes e encontros memoráveis?", [3,4,6]],
        ["O mundo é aberto e explorável?", [4,7,9,12]],
        ["As decisões afetam diretamente a progressão?", [4,5,7,9]],
        ["O combate usa magia, perícias ou classes?", [4,5]],
        ["Há encontros aleatórios?", [5]],
        ["A história depende de texto e escolhas?", [5,7]],
        ["A personagem ganha novas habilidades ao subir de nível?", [4,5]],
        ["O jogo possui missões secundárias numerosas?", [4,5,7]],
        ["O cenário é assustador e isolado?", [6]],
        ["Há monstros difíceis de enfrentar diretamente?", [6]],
        ["A resolução de puzzles ajuda a sobreviver?", [6,15]],
        ["Existe gestão de inventário e munições limitadas?", [6,0]],
        ["A investigação é mais importante que a luta?", [7,15]],
        ["Há finais diferentes conforme as escolhas?", [7,9]],
        ["Conversas com personagens fazem avançar a história?", [7]],
        ["Observas ambientes para descobrir pistas?", [7,15]],
        ["A cidade ou base evolui ao longo do tempo?", [8]],
        ["Produzes materiais e estruturas?", [8,11]],
        ["Gerindo trabalhadores é parte importante do jogo?", [8,9]],
        ["Há economia, impostos ou comércio?", [8]],
        ["Construir uma aldeia é o objetivo principal?", [8,9]],
        ["Controlas tarefas diárias de personagens?", [9]],
        ["Há necessidades como fome, sono e relações?", [9]],
        ["A personagem vive uma rotina longa e aberta?", [9]],
        ["Personalizas vestuário e casa?", [9]],
        ["O jogo usa um baralho com pontos de mana ou energia?", [10]],
        ["Compras, descatas ou jogas cartas em batalha?", [10]],
        ["A vitória vem de sinergias entre cartas?", [10]],
        ["Há modo para um jogador contra inteligência artificial?", [10,11]],
        ["Controlas unidades em hexágonos ou grelhas?", [11]],
        ["A posição das unidades afeta o combate?", [11]],
        ["Planeias vários turnos à frente?", [11,5]],
        ["Há diferentes facções com vantagens únicas?", [11]],
        ["A partida termina ao conquistar objetivos estratégicos?", [11]],
        ["Usas mapas grandes com vários tipos de terreno?", [11]],
        ["A condução exige curvas e controlo preciso?", [12]],
        ["Há tempos de volta e melhores recordes?", [12]],
        ["Existem tuning, upgrades ou personalização de veículos?", [12]],
        ["A vitória depende de ultrapassagens ou posições finais?", [12,13]],
        ["Há circuitos oficiais ou campeonatos?", [12,13]],
        ["Controlas jogadores numa modalidade real?", [13]],
        ["Há regras oficiais de futebol, ténis ou basquetebol?", [13]],
        ["Usas batidas para acertar ações no momento certo?", [14]],
        ["A música serve como mecanismo principal do jogo?", [14]],
        ["Falhar o ritmo reduz a pontuação ou a vida?", [14]],
        ["Há sequências visuais que seguem a música?", [14]],
        ["Organizas peças para completar linhas ou grupos?", [15]],
        ["A regra principal é combinar formas ou padrões?", [15]],
        ["A dificuldade aumenta com o tamanho ou velocidade da grelha?", [15]],
        ["O jogo não precisa de narrativa extensa?", [15,8,10,11]],
        ["O objetivo é alcançar uma pontuação elevada?", [1,12,13,14,15]],
        ["A partida é curta e pode ser repetida várias vezes?", [1,2,12,13,14,15]],
        ["Há rankings locais ou online?", [0,1,12,13,14]],
        ["O principal desafio é melhorar a tua própria pontuação?", [12,13,14,15]],
        ["Há criação de personagens ou personalização?", [2,3,4,9,13]],
        ["Usas telemóvel ou computador para jogar em ecrã?", [8,10,15]],
        ["A sessão termina numa vitória clara ou derrota clara?", [0,1,2,11,12,13]],
        ["O jogo tem modo sandbox sem objetivos obrigatórios?", [8,9,12,15]],
    ].map(([text, indexes], index) => ({
        id: `q${index + 1}`,
        text,
        likes: indexes
    }));

    const answerStrength = {
        "definitely-no": -1,
        "probably-no": -0.5,
        "dont-know": 0,
        "probably-yes": 0.5,
        "definitely-yes": 1
    };

    class GameLensEngine {
        constructor({ maxQuestions = 20, minQuestions = 8 } = {}) {
            this.maxQuestions = maxQuestions;
            this.minQuestions = minQuestions;
            this.reset();
        }

        reset() {
            this.history = [];
            this.scores = Object.fromEntries(genres.map((genre) => [genre, 1]));
        }

        get answered() {
            return this.history.map((item) => item.id);
        }

        answerQuestion(id, answer) {
            const question = questions.find((item) => item.id === id);
            if (!question || this.history.some((item) => item.id === id)) return;

            const strength = answerStrength[answer] ?? 0;
            genres.forEach((genre, index) => {
                if (question.likes.includes(index)) this.scores[genre] += strength;
                else this.scores[genre] -= strength * 0.25;
                if (this.scores[genre] < 0.1) this.scores[genre] = 0.1;
            });

            const labels = {
                "definitely-no": "Não",
                "probably-no": "Provavelmente não",
                "dont-know": "Não sei",
                "probably-yes": "Provavelmente",
                "definitely-yes": "Sim"
            };
            this.history.push({ id, text: question.text, answer: labels[answer] || "Não sei", answerKey: answer });
        }

        answerYes(id) { this.answerQuestion(id, "definitely-yes"); }
        answerNo(id) { this.answerQuestion(id, "definitely-no"); }

        undo() {
            if (!this.history.length) return false;
            const previous = this.history.slice(0, -1);
            this.reset();
            previous.forEach((item) => this.answerQuestion(item.id, item.answerKey));
            return true;
        }

        restoreAnswers(items) {
            const labels = {
                "Não": "definitely-no", "Provavelmente não": "probably-no", "Não sei": "dont-know",
                "Provavelmente": "probably-yes", "Sim": "definitely-yes"
            };
            this.reset();
            items.forEach((item) => {
                const question = questions.find((entry) => entry.text === item.question);
                if (question) this.answerQuestion(question.id, labels[item.answer] || "dont-know");
            });
        }

        getRanking() {
            const total = genres.reduce((sum, genre) => sum + this.scores[genre], 0);
            return genres
                .map((genre) => [genre, this.scores[genre] / total * 100])
                .sort((a, b) => b[1] - a[1]);
        }

        getPercentages() {
            const result = {};
            let remaining = 100;
            const ranking = this.getRanking();

            ranking.forEach(([genre, value], index) => {
                const percentage = index === ranking.length - 1
                    ? remaining
                    : Number(value.toFixed(1));
                result[genre] = percentage;
                remaining = Number((remaining - percentage).toFixed(1));
            });
            return result;
        }

        getTopGenre() { return this.getRanking()[0]; }

        getNextQuestion() {
            const top = this.getRanking().slice(0, 5).map(([genre]) => genres.indexOf(genre));
            return questions
                .filter((question) => !this.history.some((item) => item.id === question.id))
                .sort((a, b) => {
                    const scoreA = a.likes.filter((index) => top.includes(index)).length;
                    const scoreB = b.likes.filter((index) => top.includes(index)).length;
                    return scoreB - scoreA;
                })[0] || null;
        }

        getCertainty() {
            return this.history.length >= this.maxQuestions
                ? 100
                : Math.round(this.getRanking()[0][1]);
        }

        shouldStop() {
            return this.history.length >= this.maxQuestions
                || (this.history.length >= this.minQuestions && this.getCertainty() >= 55);
        }

        getState() {
            return {
                certainty: this.getCertainty(),
                ranking: this.getRanking(),
                history: [...this.history]
            };
        }
    }

    GameLensEngine.genres = genres;
    GameLensEngine.questions = questions;
    GameLensEngine.create = (options) => new GameLensEngine(options);
    return GameLensEngine;
});
