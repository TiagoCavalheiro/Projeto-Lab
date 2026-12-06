const engine = window.GameLensEngine.create({ minQuestions: 10, maxQuestions: 24 });
let selectedFinalGenre = null;

const elements = {
    quizStage: document.querySelector("#quizStage"),
    resultsStage: document.querySelector("#resultsStage"),
    questionCount: document.querySelector("#questionCount"),
    progressPercent: document.querySelector("#progressPercent"),
    progressBar: document.querySelector("#progressBar"),
    questionStep: document.querySelector("#questionStep"),
    questionText: document.querySelector("#questionText"),
    backButton: document.querySelector("#backButton"),
    restartButton: document.querySelector("#restartButton"),
    restartResultsButton: document.querySelector("#restartResultsButton"),
    profileLabel: document.querySelector("#profileLabel"),
    topGenre: document.querySelector("#topGenre"),
    topPercentage: document.querySelector("#topPercentage"),
    topResultBar: document.querySelector("#topResultBar"),
    rankingList: document.querySelector("#rankingList"),
    answeredCount: document.querySelector("#answeredCount"),
    resultSummary: document.querySelector("#resultSummary"),
    finishButton: document.querySelector("#finishButton"),
    topGenreSummary: document.querySelector("#topGenreSummary"),
    detailsButton: document.querySelector("#detailsButton"),
    resultsDetails: document.querySelector("#resultsDetails"),
    exportFormat: document.querySelector("#exportFormat"),
    exportButton: document.querySelector("#exportButton"),
    otherResultButton: document.querySelector("#otherResultButton"),
};

const storedSession = JSON.parse(
    localStorage.getItem("gamelens_session") ||
    sessionStorage.getItem("gamelens_session") ||
    "null"
);

if (storedSession?.nickname) {
    elements.profileLabel.textContent = storedSession.nickname;
}

const importedAnswers = JSON.parse(localStorage.getItem("gamelens_imported_answers") || "[]");
if (importedAnswers.length) {
    engine.restoreAnswers(importedAnswers);
    localStorage.removeItem("gamelens_imported_answers");
}

function renderQuestion() {
    const question = engine.getNextQuestion();

    if (!question || engine.shouldStop()) {
        renderResults();
        return;
    }

    const certainty = engine.getCertainty();
    elements.questionCount.textContent = `Pergunta ${engine.answered.length + 1}`;
    elements.progressPercent.textContent = `${certainty}% certo`;
    elements.progressBar.style.width = `${certainty}%`;
    elements.questionStep.textContent = "Pergunta " + (engine.answered.length + 1);
    elements.questionText.textContent = question.text;
    elements.backButton.disabled = engine.history.length === 0;
    elements.finishButton.disabled = engine.answered.length === 0;

    document.querySelectorAll(".answer-button").forEach((button) => {
        button.disabled = false;
    });
}

function answerQuestion(answer) {
    const question = engine.getNextQuestion();
    if (!question) {
        renderResults();
        return;
    }

    document.querySelectorAll(".answer-button").forEach((button) => {
        button.disabled = true;
    });

    engine.answerQuestion(question.id, answer);

    const certainty = engine.getCertainty();
    elements.progressPercent.textContent = `${certainty}% certo`;
    elements.progressBar.style.width = `${certainty}%`;

    window.setTimeout(renderQuestion, 220);
}

function goBack() {
    if (!engine.undo()) return;
    renderQuestion();
}

function renderResults() {
    const ranking = engine.getRanking();
    const [topGenre, topPercentage] = ranking[0];

    elements.quizStage.classList.add("d-none");
    elements.resultsStage.classList.remove("d-none");

    elements.topGenre.textContent = topGenre;
    elements.topGenreSummary.textContent = topGenre;
    elements.topPercentage.textContent = `${topPercentage.toFixed(1)}%`;
    elements.answeredCount.textContent = `${engine.answered.length} respostas`;
    elements.resultSummary.textContent = `Com base em ${engine.answered.length} respostas.`;
    elements.resultsDetails.classList.add("d-none");
    elements.detailsButton.setAttribute("aria-expanded", "false");
    elements.detailsButton.textContent = "Ver detalhes";

    window.requestAnimationFrame(() => {
        elements.topResultBar.style.width = `${topPercentage}%`;
    });

    elements.rankingList.innerHTML = ranking.map(([genre, percentage]) => `
        <div class="ranking-row">
            <span class="ranking-name" title="${genre}">${genre}</span>
            <div class="ranking-track"><div style="width:${percentage}%"></div></div>
            <span class="ranking-value">${percentage.toFixed(1)}%</span>
        </div>
    `).join("");

    const currentSession = storedSession || { name: "Convidado", nickname: "Convidado" };
    localStorage.setItem("gamelens_last_result", JSON.stringify({
        guess: topGenre,
        certainty: 100,
        ranking,
        answers: engine.history,
        player: {
            name: currentSession.name,
            nickname: currentSession.nickname
        },
        date: new Date().toISOString()
    }));

    const history = JSON.parse(localStorage.getItem("gamelens_history") || "[]");
    history.unshift({
        guess: topGenre,
        percentage: topPercentage,
        ranking,
        answers: engine.history,
        player: {
            name: currentSession.name,
            nickname: currentSession.nickname
        },
        date: new Date().toISOString()
    });
    localStorage.setItem("gamelens_history", JSON.stringify(history.slice(0, 50)));
}

function restart() {
    engine.reset();
    selectedFinalGenre = null;
    if (elements.otherResultButton) {
        elements.otherResultButton.classList.remove("is-selected");
    }
    elements.resultsStage.classList.add("d-none");
    elements.quizStage.classList.remove("d-none");
    renderQuestion();
}

function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function getExportData() {
    const ranking = engine.getRanking();
    const [genre, percentage] = ranking[0];
    const questions = engine.history.map((answer, index) => ({
        questionNumber: index + 1,
        question: answer.text,
        answer: answer.answer
    }));

    return {
        generatedAt: new Date().toISOString(),
        player: {
            name: storedSession?.name || "Convidado",
            nickname: storedSession?.nickname || "Convidado"
        },
        profileType: "local",
        answeredQuestions: engine.answered.length,
        estimatedGenre: selectedFinalGenre || genre,
        estimatedPercentage: selectedFinalGenre ? null : percentage,
        ranking,
        questions
    };
}

function exportJson() {
    const data = getExportData();
    downloadFile("gamelens-resultado.json", JSON.stringify(data, null, 2), "application/json");
}

function exportCsv() {
    const data = getExportData();
    const lines = [
        ["Campo", "Valor"],
        ["Gerado em", data.generatedAt],
        ["Nome", data.player.name],
        ["Alcunha", data.player.nickname],
        ["Perguntas respondidas", data.answeredQuestions],
        ["Género estimado", data.estimatedGenre],
        ["Percentagem estimada", data.estimatedPercentage]
    ];

    data.ranking.forEach(([genre, percentage], index) => {
        lines.push([`Género ${index + 1}`, `${genre}: ${percentage.toFixed(1)}%`]);
    });

    data.questions.forEach((item) => {
        lines.push([`Questão ${item.questionNumber}`, `${item.question} — ${item.answer}`]);
    });

    const csv = lines.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
    downloadFile("gamelens-resultado.csv", "\uFEFF" + csv, "text/csv;charset=utf-8");
}

function exportPdf() {
    const data = getExportData();
    const printWindow = window.open("", "_blank", "width=900,height=700");
    const rankingRows = data.ranking.map(([genre, percentage]) => `
        <tr><td>${genre}</td><td>${percentage.toFixed(1)}%</td></tr>
    `).join("");
    const questionRows = data.questions.map((item) => `
        <tr><td>Questão ${item.questionNumber}</td><td>${item.question}</td><td>${item.answer}</td></tr>
    `).join("");

    printWindow.document.write(`<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Resultado GameLens</title>
        <style>body{font-family:Arial,sans-serif;color:#111827;padding:40px}h1{margin-bottom:8px}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{padding:10px;border-bottom:1px solid #ddd;text-align:left}th{background:#f1f5f9}</style>
        </head><body><h1>Resultado GameLens</h1><p>Género estimado: <strong>${data.estimatedGenre}</strong></p><p>Perguntas respondidas: ${data.answeredQuestions}</p>
        <table><thead><tr><th>Género</th><th>Percentagem</th></tr></thead><tbody>${rankingRows}</tbody></table>
        <h2 style="margin-top:32px">Perguntas respondidas</h2>
        <table><thead><tr><th>Pergunta</th><th>Texto</th><th>Resposta</th></tr></thead><tbody>${questionRows}</tbody></table>
        </body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
}

document.querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(button.dataset.answer));
});

elements.backButton.addEventListener("click", goBack);
elements.finishButton.addEventListener("click", renderResults);
elements.restartButton.addEventListener("click", restart);
elements.restartResultsButton.addEventListener("click", restart);

elements.detailsButton.addEventListener("click", () => {
    const isHidden = elements.resultsDetails.classList.toggle("d-none");
    elements.detailsButton.setAttribute("aria-expanded", String(!isHidden));
    elements.detailsButton.textContent = isHidden ? "Ver detalhes" : "Ocultar detalhes";
});

elements.exportButton.addEventListener("click", () => {
    const format = elements.exportFormat.value;
    if (format === "json") exportJson();
    else if (format === "csv") exportCsv();
    else exportPdf();
});

elements.otherResultButton.addEventListener("click", () => {
    selectedFinalGenre = selectedFinalGenre === "Outro género" ? null : "Outro género";
    elements.otherResultButton.classList.toggle("is-selected", selectedFinalGenre === "Outro género");
    elements.topGenreSummary.textContent = selectedFinalGenre || engine.getTopGenre()[0];

    const finalName = selectedFinalGenre || engine.getTopGenre()[0];
    const last = JSON.parse(localStorage.getItem("gamelens_last_result") || "null");
    if (last) {
        last.finalGenre = finalName;
        localStorage.setItem("gamelens_last_result", JSON.stringify(last));
    }
    const history = JSON.parse(localStorage.getItem("gamelens_history") || "[]");
    if (history[0]) {
        history[0].finalGenre = finalName;
        localStorage.setItem("gamelens_history", JSON.stringify(history));
    }
});

window.addEventListener("DOMContentLoaded", renderQuestion);
