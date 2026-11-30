const campos = {
  busca: document.getElementById("busca"),
  disciplina: document.getElementById("disciplina"),
  periodo: document.getElementById("periodo"),
  tipo: document.getElementById("tipo"),
  ordem: document.getElementById("ordem")
};
const lista = document.getElementById("lista");
const contagem = document.getElementById("contagem");

function render(){
  const termo = campos.busca.value.trim().toLowerCase();
  const achados = ler(CH.mat, []).filter((m) => {
    if (campos.disciplina.value && m.disciplina !== campos.disciplina.value) return false;
    if (campos.periodo.value && m.periodo !== campos.periodo.value) return false;
    if (campos.tipo.value && m.tipo !== campos.tipo.value) return false;
    if (termo && !(m.titulo + " " + m.descricao + " " + m.disciplina + " " + m.autor).toLowerCase().includes(termo)) return false;
    return true;
  });
  achados.sort(campos.ordem.value === "recentes"
    ? (a, b) => b.data.localeCompare(a.data) || b.id - a.id
    : (a, b) => b.util - a.util);

  lista.innerHTML = "";
  contagem.textContent = achados.length === 1 ? "1 material encontrado" : achados.length + " materiais encontrados";

  if (achados.length === 0) {
    const v = criar("div", "vazio");
    v.appendChild(criar("p", "", "Nenhum material com esses filtros."));
    const a = criar("a", "botao", "Pedir esse material à turma");
    a.href = "pedidos.html";
    v.appendChild(a);
    lista.appendChild(v);
    return;
  }
  achados.forEach((m) => lista.appendChild(criarCartao(m, render)));
}

preencherSelect(campos.disciplina, DISCIPLINAS, "Todas as disciplinas");
preencherSelect(campos.periodo, PERIODOS, "Todos os períodos");
preencherSelect(campos.tipo, TIPOS, "Todos os tipos");
campos.busca.value = new URLSearchParams(location.search).get("busca") || "";

Object.values(campos).forEach((c) => c.addEventListener("input", render));
document.getElementById("limpar").addEventListener("click", () => {
  campos.busca.value = ""; campos.disciplina.value = ""; campos.periodo.value = ""; campos.tipo.value = ""; campos.ordem.value = "uteis";
  render();
});
render();
