
const assentos = document.querySelectorAll(".assento");
const quantidade = document.getElementById("quantidade");

for (const assento of assentos) {

    if (assento.classList.contains("ocupado")) {
        assento.disabled = true;
        continue;
    }

    assento.onclick = function () {
        assento.classList.toggle("selecionado");

        quantidade.textContent =
            document.querySelectorAll(".selecionado").length;
    };
}
