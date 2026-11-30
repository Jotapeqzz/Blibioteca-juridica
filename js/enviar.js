const form = document.getElementById("form-envio");
const f = {
  titulo: document.getElementById("titulo"),
  disciplina: document.getElementById("disciplina"),
  periodo: document.getElementById("periodo"),
  tipo: document.getElementById("tipo"),
  autor: document.getElementById("autor"),
  link: document.getElementById("link"),
  descricao: document.getElementById("descricao")
};
const aviso = document.getElementById("aviso");

preencherSelect(f.disciplina, DISCIPLINAS, "Selecione");
preencherSelect(f.periodo, PERIODOS, "Selecione");
preencherSelect(f.tipo, TIPOS, "Selecione");

function validar(){
  let ok = true;
  const checar = (id, falha, msg) => { setErro(id, falha ? msg : "", f[id]); if (falha) ok = false; };
  checar("titulo", f.titulo.value.trim().length < 5, "Digite um título com pelo menos 5 letras.");
  checar("disciplina", !f.disciplina.value, "Escolha a disciplina.");
  checar("periodo", !f.periodo.value, "Escolha o período.");
  checar("tipo", !f.tipo.value, "Escolha o tipo de material.");
  checar("autor", f.autor.value.trim().length < 2, "Digite seu nome.");
  const link = f.link.value.trim();
  checar("link", link !== "" && !/^https?:\/\//i.test(link), "O link deve começar com http:// ou https://");
  const d = f.descricao.value.trim().length;
  checar("descricao", d < 10 || d > 300, "A descrição deve ter entre 10 e 300 caracteres.");
  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validar()) return;
  const mats = ler(CH.mat, []);
  mats.push({
    id: proximoId(mats),
    titulo: f.titulo.value.trim(),
    disciplina: f.disciplina.value,
    periodo: f.periodo.value,
    tipo: f.tipo.value,
    autor: f.autor.value.trim(),
    link: f.link.value.trim(),
    descricao: f.descricao.value.trim(),
    util: 0,
    data: hojeISO()
  });
  gravar(CH.mat, mats);
  form.reset();
  aviso.hidden = false;
  aviso.scrollIntoView({behavior: "smooth", block: "nearest"});
});
