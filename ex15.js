const txt15 = document.getElementById("txt15");
const cnt15 = document.getElementById("cnt15");

function contarCaracteres() {
    const total = txt15.value.length;
    cnt15.value = total;
    cnt15.textContent = total;
}

txt15.oninput = contarCaracteres;

contarCaracteres();