function mostrarDestaques(){
  const box = document.getElementById("destaques");
  box.innerHTML = "";
  ler(CH.mat, []).sort((a, b) => b.util - a.util).slice(0, 3)
    .forEach((m) => box.appendChild(criarCartao(m, mostrarDestaques)));
}
mostrarDestaques();
