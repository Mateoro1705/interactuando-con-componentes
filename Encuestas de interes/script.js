let votosWeb = 0;
let votosJs = 0;
let votosBd = 0;
let totalVotos = 0;

function votarWeb() {
    votosWeb++;
    totalVotos++;
    document.getElementById("votos-web").textContent = votosWeb;
    alert("Gracias por tu voto 🥳");
    verificarTotal();
}

function votarJs() {
    votosJs++;
    totalVotos++;
    document.getElementById("votos-js").textContent = votosJs;
    alert("Gracias por tu voto 🥳");
    verificarTotal();
}

function votarBd() {
    votosBd++;
    totalVotos++;
    document.getElementById("votos-bd").textContent = votosBd;
    alert("Gracias por tu voto 🥳");
    verificarTotal();
}

// Muestra total acumulado cada 5 votos en consola
function verificarTotal() {
    if (totalVotos % 5 === 0) {
        console.log(`Total acumulado de votos: ${totalVotos}`);
    }
}
