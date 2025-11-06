const a3 = document.getElementById("a3");
const b3 = document.getElementById("b3");
const s3 = document.getElementById("s3");

function recalcularSoma() {
    const va = Number(a3.value || 0);
    const vb = Number(b3.value || 0);
    const soma = va + vb;

    s3.value = soma;
    s3.textContent = soma;
}

a3.oninput = recalcularSoma;
b3.oninput = recalcularSoma;

recalcularSoma();