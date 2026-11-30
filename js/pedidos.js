const form = document.getElementById("form-pedido");
const campoDisc = document.getElementById("disciplina");
const campoTitulo = document.getElementById("titulo");
const campoAutor = document.getElementById("autor");
const box = document.getElementById("lista-pedidos");

preencherSelect(campoDisc, DISCIPLINAS, "Selecione");

function renderPedidos(){
  box.innerHTML = "";
  const pedidos = ler(CH.ped, []).sort((a, b) => b.id - a.id);
  if (pedidos.length === 0) {
    box.appendChild(criar("div", "vazio", "Nenhum pedido ainda. Seja o primeiro a pedir."));
    return;
  }
  pedidos.forEach((p) => {
    const art = criar("article", "pedido");
    art.appendChild(criar("h3", "", p.titulo));
    art.appendChild(criar("p", "info", p.disciplina + " | pedido por " + p.autor + " em " + formatarData(p.data)));

    if (p.respostas.length > 0) {
      const ul = criar("ul", "respostas");
      p.respostas.forEach((r) => ul.appendChild(criar("li", "", r.autor + ": " + r.texto)));
      art.appendChild(ul);
    } else {
      art.appendChild(criar("p", "dica", "Ainda sem respostas."));
    }

    const det = document.createElement("details");
    det.appendChild(criar("summary", "", "Responder"));
    const fr = document.createElement("form");
    fr.noValidate = true;
    const nome = document.createElement("input");
    nome.placeholder = "Seu nome"; nome.setAttribute("aria-label", "Seu nome");
    const texto = document.createElement("input");
    texto.placeholder = "Sua resposta ou link do material"; texto.setAttribute("aria-label", "Sua resposta");
    const msg = criar("span", "erro");
    const btn = criar("button", "botao pequeno", "Enviar resposta");
    btn.type = "submit";
    fr.append(nome, texto, msg, btn);
    fr.addEventListener("submit", (e) => {
      e.preventDefault();
      if (nome.value.trim().length < 2 || texto.value.trim().length < 5) {
        msg.textContent = "Preencha seu nome e uma resposta com pelo menos 5 letras.";
        return;
      }
      const todos = ler(CH.ped, []);
      todos.find((x) => x.id === p.id).respostas.push({autor: nome.value.trim(), texto: texto.value.trim()});
      gravar(CH.ped, todos);
      renderPedidos();
    });
    det.appendChild(fr);
    art.appendChild(det);
    box.appendChild(art);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  const checar = (id, campo, falha, msg) => { setErro(id, falha ? msg : "", campo); if (falha) ok = false; };
  checar("disciplina", campoDisc, !campoDisc.value, "Escolha a disciplina.");
  checar("titulo", campoTitulo, campoTitulo.value.trim().length < 10, "Descreva o que você procura (mínimo 10 letras).");
  checar("autor", campoAutor, campoAutor.value.trim().length < 2, "Digite seu nome.");
  if (!ok) return;
  const pedidos = ler(CH.ped, []);
  pedidos.push({id: proximoId(pedidos), titulo: campoTitulo.value.trim(), disciplina: campoDisc.value, autor: campoAutor.value.trim(), data: hojeISO(), respostas: []});
  gravar(CH.ped, pedidos);
  form.reset();
  renderPedidos();
});
renderPedidos();
