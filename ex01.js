const t1 = document.getElementById("t1");
const out1 = document.getElementById("out1");

t1.oninput = function () {
    const resultado = t1.value.toUpperCase();

    out1.textContent = resultado;
}