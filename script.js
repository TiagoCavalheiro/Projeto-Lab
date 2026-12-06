// é um objeto pronto javascript

// todo objeto tem métodos

// o método é uma função

// função é uma ação



// TIPOS DE DADOS EM JAVASCRIPT
//1 -> String = texto
//2 -> Number = numeros


// Sempre mapear os elementos que serão ulilizados



// Eventos -> clique, passar o rato

// Variável -> caixinha onde armazenamos algo

let Botaoprimario = document.querySelector(".Botaoprimario")

console.log(document.querySelector("img.ativo").classList)

Botaoprimario.onclick = function entrar(){
    document.querySelector("img.ativo").classList.remove("ativo")
}

const botaoPrimario = document.querySelector(".Botaoprimario");

if (botaoPrimario) {
    botaoPrimario.addEventListener("click", () => {
        document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
    });
}

const startQuizButton = document.querySelector("#startQuizButton");
if (startQuizButton) {
    startQuizButton.addEventListener("click", () => window.location.href = "quiz.html");
}

const session = JSON.parse(localStorage.getItem("gamelens_session") || sessionStorage.getItem("gamelens_session") || "null");
const profileName = document.querySelector("#profileName");
if (profileName && session?.nickname) profileName.textContent = session.nickname;

const history = JSON.parse(localStorage.getItem("gamelens_history") || "[]");
const historyEmpty = document.querySelector("#historyEmpty");

if (historyEmpty) {
    if (!history.length) {
        historyEmpty.className = "history-empty";
        historyEmpty.innerHTML = "<span>—</span><p>Ainda não existem classificações neste dispositivo.</p>";
    } else {
        historyEmpty.className = "history-list";
        historyEmpty.innerHTML = history.map((item, index) => `
            <article class="history-item">
                <div class="history-item-main">
                    <span class="history-number">${String(index + 1).padStart(2, "0")}</span>
                    <div>
                        <strong>${item.finalGenre || item.guess}</strong>
                        <small>${item.player?.nickname || "Convidado"}</small>
                    </div>
                </div>
                <span class="history-percent">${Number(item.percentage || 0).toFixed(1)}%</span>
            </article>
        `).join("");
    }
}
