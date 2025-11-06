const n2 = document.getElementById("n2");
const out2 = document.getElementById("out2");

n2.oninput = function () {
    const dobro = Number(n2.value || 0) * 2;

    out2.value = dobro;
    out2.textContent = out2.value;
}