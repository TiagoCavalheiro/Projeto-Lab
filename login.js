const loginForm = document.querySelector("#loginForm");
const nameInput = document.querySelector("#name");
const nicknameInput = document.querySelector("#nickname");
const loginAlert = document.querySelector("#loginAlert");
const loginButton = document.querySelector("#loginButton");
const loginReason = document.querySelector("#loginReason");

const params = new URLSearchParams(window.location.search);
const nextTarget = params.get("next") === "quiz.html" ? "quiz.html" : "index.html";
if (params.get("next") === "quiz.html" && loginReason) {
    loginReason.classList.remove("d-none");
}

let previousSession = null;
try {
    previousSession = JSON.parse(
        localStorage.getItem("gamelens_session") ||
        sessionStorage.getItem("gamelens_session") ||
        "null"
    );
} catch (erro) {
    previousSession = null;
}

if (previousSession && previousSession.name) nameInput.value = previousSession.name;
if (previousSession && previousSession.nickname) nicknameInput.value = previousSession.nickname;

if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const nickname = nicknameInput.value.trim();

        loginAlert.className = "alert d-none";
        nameInput.classList.remove("is-invalid");
        nicknameInput.classList.remove("is-invalid");

        if (!name) nameInput.classList.add("is-invalid");
        if (!nickname) nicknameInput.classList.add("is-invalid");
        if (!name || !nickname) return;

        loginButton.disabled = true;
        loginButton.querySelector("span").textContent = "A entrar...";

        const profile = {
            name,
            nickname,
            remember: document.querySelector("#rememberMe").checked
        };

        try {
            localStorage.removeItem("gamelens_session");
            sessionStorage.removeItem("gamelens_session");
            const storage = profile.remember ? localStorage : sessionStorage;
            storage.setItem("gamelens_session", JSON.stringify(profile));
        } catch (erro) {
            // Ignorar se localStorage estiver restrito em file://
        }

        loginAlert.className = "alert alert-success";
        loginAlert.textContent = "Bem-vindo, " + nickname + ".";

        const perfilHash = "#perfil=" + encodeURIComponent(JSON.stringify(profile));
        window.setTimeout(() => {
            window.location.href = nextTarget + perfilHash;
        }, 350);
    });
}
