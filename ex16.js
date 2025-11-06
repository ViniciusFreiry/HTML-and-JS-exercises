const cell16 = document.getElementById("cell16");
const fah16 = document.getElementById("fah16");

function converterTemperatura() {
    const c = Number(cell16.value || 0);
    const f = (c * 9/5) + 32;
    const resultado = f.toFixed(1);

    fah16.value = resultado;
    fah16.textContent = resultado;
}

cell16.oninput = converterTemperatura;

converterTemperatura();