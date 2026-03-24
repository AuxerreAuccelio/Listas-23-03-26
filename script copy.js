import { produtos } from "./produtos.js";

const elemento = {
  btnCurva: document.querySelectorAll(".btnCurva"),
  containerDisplay: document.querySelector("#containerDisplay"),
};

console.log(elemento.containerDisplay);

elemento.btnCurva.forEach((item) => {
  item.addEventListener("click", (evento) => {
    // console.log(evento.target.id);
    listarProdutosPorCurvaABC(evento.target.id);
  });
});

function listarProdutosPorCurvaABC(curva) {
  let produtosFiltrados = produtos.filter(
    (produto) => produto.curva_abc === curva,
  );
  //   console.table(produtosFiltrados);
  inserirDadosCurvaABC(produtosFiltrados);
}

function inserirDadosCurvaABC(dados) {
  elemento.containerDisplay.innerHTML = ""; //comando que limpa o html
  // Cria um objeto para gerar os paragrafos (Ainda sem dados - PURO!)
  let colunasGRID = {
    id: document.createElement("p"),
    nome: document.createElement("p"),
    preco_venda: document.createElement("p"),
    estoque: document.createElement("p"),
  };

  // Definindo o valor que cada paragrafo terá (Exemplo: ID, NOME, PREÇO, ESTOQUE)
  colunasGRID.id.innerText = "ID";
  colunasGRID.nome.innerText = "NOME";
  colunasGRID.preco_venda.innerText = "PREÇO VENDA";
  colunasGRID.estoque.innerText = "ESTOQUE";

  elemento.containerDisplay.append(
    colunasGRID.id,
    colunasGRID.nome,
    colunasGRID.preco_venda,
    colunasGRID.estoque,
  );
}
