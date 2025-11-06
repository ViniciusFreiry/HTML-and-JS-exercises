const f9 = document.getElementById("f9");
const n9 = document.getElementById("n9");

f9.onchange = function () {
    const nome = f9.files[0] ? f9.files[0].name : "";
    n9.textContent = nome;
}