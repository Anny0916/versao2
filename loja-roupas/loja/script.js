let contador = 0;

function adicionar(nomeProduto) {
    contador++;
    document.getElementById("contador").innerText = contador;

    let lista = document.getElementById("listaCarrinho");
    let item = document.createElement("li");
    item.innerText = nomeProduto;
    lista.appendChild(item);
}

function abrirCarrinho() {
    document.getElementById("menuCarrinho").classList.add("ativo");
}

function fecharCarrinho() {
    document.getElementById("menuCarrinho").classList.remove("ativo");
}