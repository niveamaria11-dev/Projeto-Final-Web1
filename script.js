
const assentos = document.querySelectorAll(".assento");
const quantidade = document.getElementById("quantidade");
const lista = document.getElementById("lista-assentos");
const total = document.getElementById("total");
const confirmar = document.getElementById("confirmar");
const limpar = document.getElementById("limpar");

const preco = 20;

function atualizarResumo() {
    const selecionados = document.querySelectorAll(".selecionado");

    quantidade.textContent = selecionados.length;
    total.textContent = (selecionados.length * preco)
        .toFixed(2).replace(".", ",");

    lista.innerHTML = "";

    for (const assento of selecionados) {
        const item = document.createElement("li");
        item.textContent = assento.textContent;
        lista.appendChild(item);
    }
}

for (const assento of assentos) {
    if (assento.classList.contains("ocupado")) {
        assento.disabled = true;
        continue;
    }

    assento.onclick = function () {
        assento.classList.toggle("selecionado");
        atualizarResumo();
    };
}

limpar.onclick = function () {
    for (const assento of assentos) {
        assento.classList.remove("selecionado");
    }

    atualizarResumo();
};

confirmar.onclick = function () {
    const selecionados = document.querySelectorAll(".selecionado");

    if (selecionados.length === 0) {
        alert("Selecione pelo menos um assento.");
        return;
    }

    for (const assento of selecionados) {
        assento.classList.remove("selecionado");
        assento.classList.add("ocupado");
        assento.disabled = true;
    }

    atualizarResumo();
    alert("Reserva confirmada!");
};
