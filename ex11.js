const cor11 = document.getElementById("cor11");
const hex11 = document.getElementById("hex11");

function mostrarCor() {
    hex11.textContent = cor11.value;
}

cor11.oninput = mostrarCor;

mostrarCor();