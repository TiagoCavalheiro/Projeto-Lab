const CHAVE_PERFIL = "gamelens_session";
const CHAVE_JOGADORES = "gamelens_jogadores";

const loginForm = document.querySelector("#loginForm");
const nameInput = document.querySelector("#name");
const nicknameInput = document.querySelector("#nickname");
const loginAlert = document.querySelector("#loginAlert");
const loginButton = document.querySelector("#loginButton");
const loginReason = document.querySelector("#loginReason");
const recentBox = document.querySelector("#recentPlayersBox");
const recentList = document.querySelector("#recentPlayersList");

const params = new URLSearchParams(window.location.search);
const nextParam = params.get("next");
const nextTarget = nextParam === "quiz.html" ? "quiz.html" : "index.html";

if (params.get("logout") === "1") {
  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
  } catch (erro) {}
}

if (nextParam && loginReason) {
  loginReason.classList.remove("d-none");
}

function lerJogadoresRecentes() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_JOGADORES) || "[]");
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    return [];
  }
}

function guardarJogadorRecente(perfil) {
  const atuais = lerJogadoresRecentes().filter(function (j) {
    return j.nickname.trim().toLowerCase() !== perfil.nickname.trim().toLowerCase();
  });
  atuais.unshift({ name: perfil.name, nickname: perfil.nickname });
  try {
    localStorage.setItem(CHAVE_JOGADORES, JSON.stringify(atuais.slice(0, 8)));
  } catch (erro) {}
}

function entrarComPerfil(perfil) {
  loginButton.disabled = true;
  loginButton.querySelector("span").textContent = "A entrar...";

  guardarJogadorRecente(perfil);

  try {
    localStorage.removeItem(CHAVE_PERFIL);
    sessionStorage.removeItem(CHAVE_PERFIL);
    const storage = perfil.remember ? localStorage : sessionStorage;
    storage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
  } catch (erro) {}

  loginAlert.className = "alert alert-success";
  loginAlert.textContent = "Bem-vindo, " + perfil.nickname + ".";

  // Passamos o perfil no hash para funcionar entre paginas mesmo quando aberto via file://
  const perfilHash = "#perfil=" + encodeURIComponent(JSON.stringify(perfil));
  window.setTimeout(function () {
    window.location.replace(nextTarget + perfilHash);
  }, 200);
}

const recentes = lerJogadoresRecentes();
if (recentes.length > 0 && recentBox && recentList) {
  recentBox.classList.remove("d-none");
  for (let i = 0; i < recentes.length; i++) {
    const j = recentes[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "recent-chip";
    btn.textContent = j.nickname;
    btn.title = j.name;
    btn.addEventListener("click", function () {
      entrarComPerfil({
        name: j.name,
        nickname: j.nickname,
        remember: document.querySelector("#rememberMe").checked
      });
    });
    recentList.appendChild(btn);
  }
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

    entrarComPerfil({
      name: name,
      nickname: nickname,
      remember: document.querySelector("#rememberMe").checked
    });
  });
}
