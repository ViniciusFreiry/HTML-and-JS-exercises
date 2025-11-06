const uf4 = document.getElementById("uf4");
const o4 = document.getElementById("o4");

uf4.onchange = function () {
    const escolha = uf4.value || "-";

    o4.value = escolha;
    o4.textContent = escolha;
}