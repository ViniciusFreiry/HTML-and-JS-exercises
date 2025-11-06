const d10 = document.getElementById("d10");
const o10 = document.getElementById("o10");

d10.onchange = function () {
    if (!d10.value) {
        o10.textContent = "-";
        return;
    }

    const nasc = new Date(d10.value);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();

    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
    o10.value = idade;
    o10.textContent = idade;
}