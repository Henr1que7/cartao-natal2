
const botao = document.getElementById("abrir");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {
    mensagem.classList.remove("escondida");
    botao.style.display = "none";
});

const areaNeve = document.getElementById("neve");

for (let i = 0; i < 45; i++) {
    const floco = document.createElement("span");

    floco.classList.add("floco");
    floco.textContent = "❄";

    floco.style.left = Math.random() * 100 + "%";
    floco.style.fontSize = (Math.random() * 12 + 8) + "px";
    floco.style.animationDuration = (Math.random() * 8 + 5) + "s";
    floco.style.animationDelay = (Math.random() * 8) + "s";

    areaNeve.appendChild(floco);
}
