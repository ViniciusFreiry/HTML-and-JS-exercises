const r7 = document.getElementById("r7");
const box7s = document.querySelectorAll(".tec7");

function atualizarSelecionados() {
    const selecionados = [];
    box7s.forEach(cb => { if (cb.checked) selecionados.push(cb.value); });
    r7.textContent = selecionados.length ? selecionados.join(", ") : "(nenhum)";
}

box7s.forEach(cb => cb.onchange = atualizarSelecionados);

atualizarSelecionados();