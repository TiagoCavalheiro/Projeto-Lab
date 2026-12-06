(() => {
    const storage = localStorage;
    const theme = storage.getItem("gamelens_theme") || "dark";
    document.documentElement.dataset.theme = theme;

    const overlay = document.createElement("div");
    overlay.className = "settings-overlay";
    overlay.innerHTML = `
        <aside class="settings-panel" role="dialog" aria-label="Definições">
            <button type="button" class="settings-close" aria-label="Fechar">×</button>
            <h2>Definições</h2>
            <div class="settings-row">
                <div class="settings-label"><strong>Tema claro</strong><span>Alternar a aparência do site</span></div>
                <button type="button" class="theme-switch" id="themeSwitch" aria-label="Alternar tema"><span></span></button>
            </div>
            <div class="settings-row">
                <div class="settings-label"><strong>Importar respostas</strong><span>JSON ou CSV exportado pelo GameLens</span></div>
                <label class="settings-import-label">Escolher<input id="importAnswers" type="file" accept=".json,.csv,application/json,text/csv"></label>
            </div>
            <div class="settings-row">
                <div class="settings-label"><strong>Sair da conta</strong><span>Remove o perfil deste dispositivo</span></div>
                <button type="button" class="settings-action settings-danger" id="logoutButton">Sair</button>
            </div>
        </aside>`;
    document.body.appendChild(overlay);

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "settings-trigger";
    trigger.setAttribute("aria-label", "Abrir definições");
    trigger.textContent = "⚙";

    const header = document.querySelector(".site-header") || document.querySelector(".quiz-header") || document.body;
    if (header.classList.contains("site-header") || header.classList.contains("quiz-header")) {
        header.appendChild(trigger);
    } else {
        trigger.style.position = "fixed";
        trigger.style.top = "18px";
        trigger.style.right = "18px";
        trigger.style.zIndex = "100";
        header.appendChild(trigger);
    }

    const panel = overlay.querySelector(".settings-panel");
    if (theme === "light") panel.classList.add("light-theme");

    const close = () => overlay.classList.remove("is-open");
    trigger.addEventListener("click", () => overlay.classList.add("is-open"));
    overlay.querySelector(".settings-close").addEventListener("click", close);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });

    document.querySelector("#themeSwitch").addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        document.documentElement.dataset.theme = next;
        storage.setItem("gamelens_theme", next);
        panel.classList.toggle("light-theme", next === "light");
    });

    document.querySelector("#logoutButton").addEventListener("click", () => {
        storage.removeItem("gamelens_session");
        sessionStorage.removeItem("gamelens_session");
        window.location.href = "login.html";
    });

    document.querySelector("#importAnswers").addEventListener("change", async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const text = await file.text();
        let items = [];

        if (file.name.toLowerCase().endsWith(".json")) {
            try {
                const data = JSON.parse(text);
                items = (data.questions || []).map((item) => ({
                    question: item.question,
                    answer: item.answer
                }));
            } catch (_) {}
        } else {
            items = text.split(/\r?\n/).flatMap((line) => {
                const match = line.match(/^"Questão ([^"]+)","(.+) — (Não|Provavelmente não|Não sei|Provavelmente|Sim)"$/);
                if (!match) return [];
                return [{ question: match[2], answer: match[3] }];
            });
        }

        if (!items.length) {
            alert("Não foi possível encontrar respostas neste ficheiro.");
            return;
        }

        storage.setItem("gamelens_imported_answers", JSON.stringify(items));
        window.location.href = "quiz.html";
    });
})();
