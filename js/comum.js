// ===== Listas fixas =====
const DISCIPLINAS = ["Direito Administrativo","Direito Civil","Direito Constitucional","Direito do Trabalho","Direito Empresarial","Direito Penal","Direito Tributário","Processo Civil"];
const TIPOS = ["Resumo","Vídeo","Modelo de peça","Prova antiga","Legislação","Link"];
const PERIODOS = Array.from({length:10}, (_, i) => (i + 1) + "º período");
const CH = {mat:"bib_materiais", ped:"bib_pedidos", fav:"bib_favoritos", util:"bib_uteis"};

// ===== Armazenamento =====
function ler(chave, padrao){
  try { const v = JSON.parse(localStorage.getItem(chave)); return v === null ? padrao : v; }
  catch (e) { return padrao; }
}
function gravar(chave, valor){ localStorage.setItem(chave, JSON.stringify(valor)); }
function iniciarDados(){
  if (localStorage.getItem(CH.mat) === null) gravar(CH.mat, EXEMPLO_MATERIAIS);
  if (localStorage.getItem(CH.ped) === null) gravar(CH.ped, EXEMPLO_PEDIDOS);
}

// ===== Utilidades =====
function criar(tag, classe, texto){
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto) el.textContent = texto;
  return el;
}
function hojeISO(){ return new Date().toISOString().slice(0, 10); }
function formatarData(iso){ const [a, m, d] = iso.split("-"); return d + "/" + m + "/" + a; }
function proximoId(lista){ return lista.reduce((max, x) => Math.max(max, x.id), 0) + 1; }
function preencherSelect(sel, lista, padrao){
  if (padrao) { const o = criar("option", "", padrao); o.value = ""; sel.appendChild(o); }
  lista.forEach((item) => { const o = criar("option", "", item); o.value = item; sel.appendChild(o); });
}
function setErro(id, msg, campo){
  const e = document.getElementById("erro-" + id);
  if (e) e.textContent = msg;
  if (campo) campo.classList.toggle("invalido", msg !== "");
}

// ===== Útil e favoritos =====
function alternarUtil(id){
  const mats = ler(CH.mat, []), uteis = ler(CH.util, []);
  const m = mats.find((x) => x.id === id);
  if (!m) return;
  if (uteis.includes(id)) { m.util = Math.max(0, m.util - 1); gravar(CH.util, uteis.filter((x) => x !== id)); }
  else { m.util += 1; uteis.push(id); gravar(CH.util, uteis); }
  gravar(CH.mat, mats);
}
function alternarFavorito(id){
  const favs = ler(CH.fav, []);
  gravar(CH.fav, favs.includes(id) ? favs.filter((x) => x !== id) : favs.concat(id));
}

// ===== Cartão de material (usado em várias páginas) =====
function criarCartao(m, aoMudar){
  const art = criar("article", "cartao");
  const topo = criar("div", "cartao-topo");
  topo.appendChild(criar("span", "etiqueta", m.tipo));
  topo.appendChild(criar("span", "info", m.periodo));
  art.appendChild(topo);
  art.appendChild(criar("h3", "", m.titulo));
  art.appendChild(criar("p", "info", m.disciplina + " | enviado por " + m.autor));
  art.appendChild(criar("p", "descricao", m.descricao));

  const acoes = criar("div", "acoes");
  if (m.link) {
    const a = criar("a", "botao pequeno", "Abrir material");
    a.href = m.link; a.target = "_blank"; a.rel = "noopener";
    acoes.appendChild(a);
  } else {
    acoes.appendChild(criar("span", "info", "Sem link, veja a descrição"));
  }

  const bUtil = criar("button", "botao pequeno claro", "Útil (" + m.util + ")");
  bUtil.type = "button";
  bUtil.setAttribute("aria-pressed", String(ler(CH.util, []).includes(m.id)));
  bUtil.addEventListener("click", () => { alternarUtil(m.id); aoMudar(); });

  const salvo = ler(CH.fav, []).includes(m.id);
  const bFav = criar("button", "botao pequeno claro", salvo ? "Salvo" : "Salvar");
  bFav.type = "button";
  bFav.setAttribute("aria-pressed", String(salvo));
  bFav.addEventListener("click", () => { alternarFavorito(m.id); aoMudar(); });

  acoes.appendChild(bUtil);
  acoes.appendChild(bFav);
  art.appendChild(acoes);
  return art;
}

iniciarDados();
