fetch("eventos.csv")
.then(response => response.text())
.then(texto => {
    const linhas = texto.split("\n");
    const lista = document.getElementById("lista");

    for (let i = 1; i < linhas.length; i++) {
        const colunas = linhas[i].split(",");

        if (colunas.length >= 4) {
            const nome = colunas[0];
            const data = colunas[1];
            const estilo = colunas[2];
            const horario = colunas[3];

            const div = document.createElement("div");
            div.className = "evento";
            div.innerHTML = `
                <h3>${nome}</h3>
                <p>${data}</p>
                <p>${estilo}</p>
                <p>${horario}</p>
                <hr>
            `;

            lista.appendChild(div);
        }
    }
});
