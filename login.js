const loginForm = document.querySelector("#loginForm");
const nameInput = document.querySelector("#name");
const nicknameInput = document.querySelector("#nickname");
const loginAlert = document.querySelector("#loginAlert");
const loginButton = document.querySelector("#loginButton");

const previousSession = JSON.parse(
    localStorage.getItem("gamelens_session") ||
    sessionStorage.getItem("gamelens_session") ||
    "null"
);

if (previousSession?.name) nameInput.value = previousSession.name;
if (previousSession?.nickname) nicknameInput.value = previousSession.nickname;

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
        loginButton.querySelector("span").textContent = "A preparar…";

        const profile = {
            name,
            nickname,
            remember: document.querySelector("#rememberMe").checked
        };

        localStorage.removeItem("gamelens_session");
        sessionStorage.removeItem("gamelens_session");

        const storage = profile.remember ? localStorage : sessionStorage;
        storage.setItem("gamelens_session", JSON.stringify(profile));

        loginAlert.className = "alert alert-success";
        loginAlert.textContent = `Bem-vindo, ${nickname}!`;

        window.setTimeout(() => {
            window.location.href = "index.html";
        }, 450);
    });
}
