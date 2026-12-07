const CHAVE_PERFIL = "gamelens_session";

const loginForm = document.querySelector("#loginForm");
const nameInput = document.querySelector("#name");
const nicknameInput = document.querySelector("#nickname");
const loginAlert = document.querySelector("#loginAlert");
const loginButton = document.querySelector("#loginButton");
const loginReason = document.querySelector("#loginReason");

const params = new URLSearchParams(window.location.search);
const nextParam = params.get("next");
const nextTarget = nextParam === "quiz.html" ? "quiz.html" : "index.html";
const pediuLogout = params.get("logout") === "1";

if (pediuLogout) {
  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
  } catch (erro) {}
}

if (nextParam && loginReason) {
  loginReason.classList.remove("d-none");
}

function lerPerfilExistente() {
  if (pediuLogout) return null;

  try {
    if (window.location.hash.startsWith("#perfil=")) {
      const doHash = JSON.parse(decodeURIComponent(window.location.hash.slice(8)));
      if (doHash && doHash.name && doHash.nickname) return doHash;
    }
  } catch (erro) {}

  try {
    return JSON.parse(
      localStorage.getItem(CHAVE_PERFIL) ||
      sessionStorage.getItem(CHAVE_PERFIL) ||
      "null"
    );
  } catch (erro) {
    return null;
  }
}

const perfilExistente = lerPerfilExistente();
if (perfilExistente) {
  if (perfilExistente.name) nameInput.value = perfilExistente.name;
  if (perfilExistente.nickname) nicknameInput.value = perfilExistente.nickname;
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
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

    const perfil = {
      name: name,
      nickname: nickname,
      remember: document.querySelector("#rememberMe").checked
    };

    try {
      localStorage.removeItem(CHAVE_PERFIL);
      sessionStorage.removeItem(CHAVE_PERFIL);
      const storage = perfil.remember ? localStorage : sessionStorage;
      storage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
    } catch (erro) {}

    loginAlert.className = "alert alert-success";
    loginAlert.textContent = "Bem-vindo, " + nickname + ".";

    // Passamos o perfil no hash para funcionar entre paginas mesmo quando aberto via file://
    const perfilHash = "#perfil=" + encodeURIComponent(JSON.stringify(perfil));
    window.setTimeout(function () {
      window.location.href = nextTarget + perfilHash;
    }, 300);
  });
}
