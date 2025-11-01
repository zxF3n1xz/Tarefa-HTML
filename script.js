// Seleciona a nossa UL com a lista de cadastros no HTML
const cadastros = document.getElementById("listaCadastro");

fetch("https://crudcrud.com/api/79cbf6f249c24880b68c713f369b2ee1/cadastros")

.then(resposta => resposta.json())
.then((listaCadastro) => {
    listaCadastro.forEach(cadastro => {

        const item = document.createElement("li");
        item.id = cadastro._id;

        item.innerHTML = `${cadastro.nome}<br>${cadastro.email} <button onclick="removeCadastro('${cadastro._id}', this)">X</button>`;
        cadastros.appendChild(item);

    })
})

document.getElementById("add").addEventListener("click", () => {
    
    const nomeUsuario = document.getElementById("nome");
    const emailUsuario = document.getElementById("email");

    fetch("https://crudcrud.com/api/79cbf6f249c24880b68c713f369b2ee1/cadastros", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: nomeUsuario.value,
            email: emailUsuario.value
        })
    })
    .then (resposta => resposta.json())
    .then((cadastro) => {
        const item = document.createElement("li");
        item.id = cadastro._id;

        item.innerHTML = `${cadastro.nome}<br>${cadastro.email} <button onclick="removeCadastro('${cadastro._id}', this)">X</button>`;
        cadastros.appendChild(item);
    })
})

function removeCadastro(id) {
    fetch(`https://crudcrud.com/api/79cbf6f249c24880b68c713f369b2ee1/cadastros/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        const item = document.getElementById(id);
        if (item) item.remove();
    })
    .catch((erro) => console.error("Erro ao remover tarefa:", erro));
}