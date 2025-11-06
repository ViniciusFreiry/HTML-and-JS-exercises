const a13 = document.getElementById("a13");
const b13 = document.getElementById("b13");
const s13 = document.getElementById("s13");

function validarSoma() {
    const va = Number(a13.value || 0);
    const vb = Number(b13.value || 0);
    const soma = va + vb;

    s13.value = soma;
    s13.textContent = soma;
}

a13.oninput = validarSoma;
b13.oninput = validarSoma;