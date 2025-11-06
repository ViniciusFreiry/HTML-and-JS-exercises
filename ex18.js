const email18 = document.getElementById("email18");
const validar18 = document.getElementById("validar18");
const msg18 = document.getElementById("msg18");

function validarEmail() {
    if (email18.checkValidity()) {
        msg18.textContent = "Email válido";
        msg18.style.color = "green";
    } else {
        msg18.textContent = "Email inválido!";
        msg18.style.color = "red";

        email18.reportValidity();
    }
}

validar18.onclick = validarEmail;