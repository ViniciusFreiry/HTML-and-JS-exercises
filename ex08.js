const bio8 = document.getElementById("bio8");
const c8 = document.getElementById("c8");

bio8.oninput = function () {
    const restantes = 80 - bio8.value.length;
    c8.textContent = restantes;
}