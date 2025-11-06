const out6 = document.getElementById("out6");

document.onchange = function (e) {
    if (e.target && e.target.name === "turno6") {
        out6.textContent = e.target.value;
    }
}