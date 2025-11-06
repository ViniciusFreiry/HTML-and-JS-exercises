const prod17 = document.getElementById("prod17");
const qtd17 = document.getElementById("qtd17");
const total17 = document.getElementById("total17");

function calcularTotal() {
    const preco = Number(prod17.value || 0);
    const qtd = Number(qtd17.value || 1);
    const total = preco * qtd;
    
    const formatado = `R$ ${total.toFixed(2)}`;
    total17.value = formatado;
    total17.textContent = formatado;
}

prod17.onchange = calcularTotal;
qtd17.onchange = calcularTotal;

calcularTotal();