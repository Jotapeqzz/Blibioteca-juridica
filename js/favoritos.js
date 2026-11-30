const lista = document.getElementById("lista");
function render(){
  lista.innerHTML = "";
  const favs = ler(CH.fav, []);
  const mats = ler(CH.mat, []).filter((m) => favs.includes(m.id));
  if (mats.length === 0) {
    const v = criar("div", "vazio");
    v.appendChild(criar("p", "", "Você ainda não salvou nenhum material."));
    const a = criar("a", "botao", "Ver materiais");
    a.href = "materiais.html";
    v.appendChild(a);
    lista.appendChild(v);
    return;
  }
  mats.forEach((m) => lista.appendChild(criarCartao(m, render)));
}
render();
