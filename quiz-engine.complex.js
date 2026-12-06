(function(root, factory) {
    const Engine = factory();
    if (typeof module === "object" && module.exports) module.exports = Engine;
    root.GameLensEngine = Engine;
})(typeof window !== "undefined" ? window : globalThis, function() {
    "use strict";

    const genres = [
        "Tiros FPS/TPS", "Shoot 'em up", "Luta", "Hack & Slash", "RPG de ação",
        "RPG por turnos", "Survival horror", "Aventura narrativa", "Construção e gestão",
        "Simulação de vida", "Card game", "Estratégia militar", "Corrida", "Desportos", "Ritmo", "Puzzle"
    ];

    const question = (text, positiveIndexes) => {
        const positive = new Set(positiveIndexes);
        return { text, weights: genres.map((_, index) => positive.has(index) ? 0.95 : 0.05) };
    };

    const questions = [
        question("Controla diretamente um personagem durante a maior parte do jogo?", [0,1,2,3,4,5,6,7,13]),
        question("O combate acontece em tempo real com reflexos rápidos?", [0,1,2,3,4,6,11]),
        question("Existem armas de fogo usadas frequentemente?", [0,1,6,11]),
        question("A mira e a precisão dos disparos são mecânicas essenciais?", [0,11]),
        question("O jogo usa ataques corpo a corpo como elemento central?", [2,3,4]),
        question("Vences derrotando adversários em sucessão rápida?", [1,2,3,4,6]),
        question("Existem hordas ou ondas numerosas de inimigos?", [1,3]),
        question("Há saltos, plataformas ou esquiva precisa de obstáculos?", [1,3,8,14,15]),
        question("Existem vida, munições ou recursos escassos para sobreviver?", [0,6,8,9]),
        question("A tensão, o medo ou a ameaça constante são elementos principais?", [6,7]),
        question("Existe desenvolvimento profundo do personagem?", [3,4,5,7,10]),
        question("A progressão depende de níveis, equipamento e atributos?", [3,4,5,10]),
        question("O combate acontece em tempo real com movimento livre?", [2,3,4]),
        question("Escolhes ações em turnos e esperas pela reação dos adversários?", [5,10,11]),
        question("O mundo é persistente e partilhado por milhares de jogadores?", [4,9]),
        question("A história e as decisões do protagonista são mais importantes que o combate?", [7,9]),
        question("O jogo usa diálogos ramificados?", [5,7]),
        question("Existe exploração de um mundo amplo e interligado?", [3,4,5,6,7]),
        question("O objetivo principal é construir ou gerir uma base e uma cidade?", [8,9,11]),
        question("A administração de recursos é essencial para avançar?", [8,9,10,11,15]),
        question("Comandas unidades ou exércitos numa visão tática?", [11]),
        question("Precisas de planear antes de executar ações?", [5,8,10,11,15]),
        question("O jogo decorre em tempo real e exige multitasking?", [8,11]),
        question("Existe combate organizado por turnos ou fases?", [5,11]),
        question("A vitória depende de controlar território ou conquistar objetivos?", [11,12]),
        question("O jogo simula vida cotidiana, trabalho, relações ou finanças?", [9]),
        question("Personalizas ou decoras personagens e espaços?", [8,9,15]),
        question("Existe um ciclo longo sem objetivo obrigatório ou final linear?", [8,9,11]),
        question("O principal objetivo é vencer corridas a alta velocidade?", [12]),
        question("Controlas veículos, bicicletas, kart ou aeronaves?", [12]),
        question("O jogo reproduz uma modalidade desportiva real?", [13]),
        question("A competição envolve pontuação, temporadas ou equipas?", [12,13,14]),
        question("Existe sincronização entre tempo, música e batidas?", [14]),
        question("A precisão temporal das ações define o sucesso?", [14,15]),
        question("A partida consiste em resolver problemas ou reconhecer padrões?", [15]),
        question("Há lógica, correspondência, organização ou combinação de peças?", [10,15]),
        question("O jogo usa cartas, baralhos ou recursos em sequência?", [5,10,11]),
        question("Constróis um baralho e melhoras sinergias entre cartas?", [10]),
        question("O desafio vem mais da destreza do que da tomada de decisão?", [0,1,2,3,12,14,15]),
        question("Há chefes com padrões previsíveis e grande dificuldade?", [1,2,3,4,6,14]),
        question("As ações têm consequências permanentes na história?", [4,5,7,9]),
        question("A narrativa avança principalmente por exploração e observação?", [6,7,15]),
        question("O nível adquirido altera significativamente o poder do personagem?", [3,4,5]),
        question("A vitória depende de prever os movimentos do adversário à distância?", [0,5,10,11]),
        question("O objetivo é manter pessoas ou entidades satisfeitas e produtivas?", [8,9]),
        question("Há corridas contra relógio ou comparação direta de tempos?", [12,13]),
        question("O desenlace vem da combinação inteligente de regras simples?", [5,10,11,15]),
        question("A competição é mais importante que uma história principal?", [0,1,2,12,13,14])
    ].map((item, index) => ({ id: `q${index + 1}`, family: "geral", ...item }));

    class GameLensEngine {
        constructor(options = {}) {
            this.maxQuestions = options.maxQuestions || 24;
            this.minQuestions = options.minQuestions || 10;
            this.reset();
        }

        reset() {
            this.scores = Object.fromEntries(genres.map((genre) => [genre, 1 / genres.length]));
            this.history = [];
        }

        get answered() { return this.history.map((item) => item.id); }

        answerQuestion(questionId, answer) {
            const item = questions.find((entry) => entry.id === questionId);
            if (!item) throw new Error("Pergunta desconhecida.");
            if (this.history.some((entry) => entry.id === questionId)) throw new Error("Pergunta já respondida.");

            const levels = {
                "definitely-no": [-1, "Não"], "probably-no": [-0.5, "Provavelmente não"],
                "dont-know": [0, "Não sei"], "probably-yes": [0.5, "Provavelmente"],
                "definitely-yes": [1, "Sim"], "true": [1, "Sim"], "false": [-1, "Não"]
            };
            const key = typeof answer === "string" ? answer : String(answer);
            const [strength, label] = levels[key] || [0, "Não sei"];

            genres.forEach((genre, index) => {
                const evidence = 0.5 + ((item.weights[index] - 0.5) * strength);
                this.scores[genre] = Math.max(0.001, this.scores[genre] + (evidence - 0.5) * 0.16);
            });

            this.history.push({ id: questionId, text: item.text, answer: label, answerKey: key });
        }

        undo() {
            if (!this.history.length) return false;
            const previous = this.history.slice(0, -1);
            this.reset();
            previous.forEach((item) => this.answerQuestion(item.id, item.answerKey));
            return true;
        }

        restoreAnswers(items) {
            this.reset();
            items.forEach((item) => {
                const match = questions.find((entry) => entry.text === item.question || entry.text === item.text);
                if (match) {
                    const answerMap = {
                        "Não": "definitely-no", "Provavelmente não": "probably-no", "Não sei": "dont-know",
                        "Provavelmente": "probably-yes", "Sim": "definitely-yes"
                    };
                    this.answerQuestion(match.id, answerMap[item.answer] || "dont-know");
                }
            });
        }

        getPercentages() {
            const total = Object.values(this.scores).reduce((sum, value) => sum + value, 0);
            const raw = Object.fromEntries(genres.map((genre) => [genre, (this.scores[genre] / total) * 100]));
            let remaining = 100;
            const result = {};
            Object.entries(raw).sort((a, b) => b[1] - a[1]).forEach(([genre, value], index, list) => {
                const rounded = index === list.length - 1 ? remaining : Number(value.toFixed(1));
                result[genre] = Number(rounded.toFixed(1));
                if (index !== list.length - 1) remaining = Number((remaining - rounded).toFixed(1));
            });
            return result;
        }

        getRanking() { return Object.entries(this.getPercentages()).sort((a, b) => b[1] - a[1]); }
        getTopGenre() { return this.getRanking()[0]; }

        getNextQuestion() {
            const unanswered = questions.filter((item) => !this.history.some((entry) => entry.id === item.id));
            if (!unanswered.length) return null;
            const top = this.getRanking().slice(0, 5).map(([genre]) => genres.indexOf(genre));

            return unanswered
                .map((item) => {
                    const values = top.map((index) => item.weights[index]);
                    const spread = Math.max(...values) - Math.min(...values);
                    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
                    const variation = values.reduce((sum, value) => sum + Math.abs(value - average), 0) / values.length;
                    return { item, score: spread * 0.7 + variation * 0.3 };
                })
                .sort((a, b) => b.score - a.score)[0].item;
        }

        getCertainty() {
            if (!this.history.length) return 0;
            const ranking = this.getRanking();
            const top = ranking[0][1];
            const gap = top - ranking[1][1];
            const progress = Math.min(1, this.history.length / this.minQuestions);
            const certainty = progress * 42 + gap * 1.35 + (top - 6.25) * 0.45;
            return this.history.length >= this.maxQuestions ? 100 : Math.max(0, Math.min(100, Math.round(certainty)));
        }

        shouldStop() { return this.getCertainty() >= 100 || this.history.length >= this.maxQuestions; }
    }

    GameLensEngine.genres = genres;
    GameLensEngine.questions = questions;
    GameLensEngine.create = (options) => new GameLensEngine(options);
    return GameLensEngine;
});
