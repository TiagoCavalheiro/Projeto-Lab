const CHAVE_PERFIL = "gamelens_session";
const CHAVE_CONTAS = "gamelens_contas";

const loginForm = document.querySelector("#loginForm");
const loginTitle = document.querySelector("#loginTitle");
const loginReason = document.querySelector("#loginReason");
const tabLogin = document.querySelector("#tabLogin");
const tabRegister = document.querySelector("#tabRegister");
const nameGroup = document.querySelector("#nameGroup");
const nameInput = document.querySelector("#name");
const nicknameInput = document.querySelector("#nickname");
const passwordInput = document.querySelector("#password");
const loginAlert = document.querySelector("#loginAlert");
const loginButton = document.querySelector("#loginButton");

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

function lerContas() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_CONTAS) || "[]");
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    return [];
  }
}

function guardarContas(lista) {
  try {
    localStorage.setItem(CHAVE_CONTAS, JSON.stringify(lista));
  } catch (erro) {}
}

function procurarConta(alcunha) {
  const chave = alcunha.trim().toLowerCase();
  const contas = lerContas();
  for (let i = 0; i < contas.length; i++) {
    if (contas[i].nickname.trim().toLowerCase() === chave) {
      return contas[i];
    }
  }
  return null;
}

let modoAtual = lerContas().length > 0 ? "login" : "register";

function definirModo(modo) {
  modoAtual = modo;
  const criar = modo === "register";

  tabLogin.classList.toggle("is-active", !criar);
  tabLogin.setAttribute("aria-selected", String(!criar));
  tabRegister.classList.toggle("is-active", criar);
  tabRegister.setAttribute("aria-selected", String(criar));

  nameGroup.classList.toggle("d-none", !criar);
  loginTitle.textContent = criar ? "Criar conta" : "Entrar na conta";
  loginButton.querySelector("span").textContent = criar ? "Criar conta e entrar" : "Entrar";
  passwordInput.setAttribute("autocomplete", criar ? "new-password" : "current-password");
  loginAlert.className = "alert d-none";
}

tabLogin.addEventListener("click", function () { definirModo("login"); });
tabRegister.addEventListener("click", function () { definirModo("register"); });
definirModo(modoAtual);

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const nickname = nicknameInput.value.trim();
    const password = passwordInput.value;

    loginAlert.className = "alert d-none";
    nameInput.classList.remove("is-invalid");
    nicknameInput.classList.remove("is-invalid");
    passwordInput.classList.remove("is-invalid");

    if (modoAtual === "register" && !name) nameInput.classList.add("is-invalid");
    if (!nickname) nicknameInput.classList.add("is-invalid");
    if (password.length < 4) passwordInput.classList.add("is-invalid");

    if ((modoAtual === "register" && !name) || !nickname || password.length < 4) {
      return;
    }

    let perfil = null;
    const remember = document.querySelector("#rememberMe").checked;

    if (modoAtual === "register") {
      if (procurarConta(nickname)) {
        loginAlert.className = "alert alert-danger";
        loginAlert.textContent = "Essa alcunha já está registada. Usa o separador Entrar.";
        return;
      }

      const contas = lerContas();
      const novaConta = { name: name, nickname: nickname, password: password };
      contas.push(novaConta);
      guardarContas(contas);

      perfil = { name: name, nickname: nickname, password: password, remember: remember };
    } else {
      const conta = procurarConta(nickname);
      if (!conta || conta.password !== password) {
        loginAlert.className = "alert alert-danger";
        loginAlert.textContent = "Alcunha ou palavra-passe incorretas.";
        return;
      }

      perfil = { name: conta.name, nickname: conta.nickname, password: conta.password, remember: remember };
    }

    loginButton.disabled = true;
    loginButton.querySelector("span").textContent = "A entrar...";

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
    }, 250);
  });
}
