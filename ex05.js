const vol5 = document.getElementById("vol5");
const o5 = document.getElementById("o5");

function mostraValorSlider() {
    o5.value = vol5.value;
    o5.textContent = o5.value;
}

vol5.oninput = mostraValorSlider;

mostraValorSlider();