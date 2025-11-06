const prod12 = document.getElementById("prod12");
const qtd12 = document.getElementById("qtd12");
const add12 = document.getElementById("add12");
const tb12 = document.getElementById("tb12");

function adicionarLinha() {
    const p = prod12.value.trim();
    const q = Number(qtd12.value || 1);
    if (!p) return;

    const linha = tb12.insertRow();
    const c1 = linha.insertCell(0);
    const c2 = linha.insertCell(1);
    c1.textContent = p;
    c2.textContent = q;

    prod12.value = "";
    qtd12.value = 1;
    prod12.focus();
}

add12.onclick = adicionarLinha;