const vol14 = document.getElementById("vol14");
const o14 = document.getElementById("o14");

vol14.oninput = function() {
    const val = Number(vol14.value);

    if (val < 30) {
        o14.style.color = "red";
    } else if (val < 70) {
        o14.style.color = "orange";
    } else {
        o14.style.color = "green";
    }
}