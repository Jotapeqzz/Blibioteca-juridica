# Biblioteca Jurídica

Biblioteca colaborativa de material de estudo para o curso de Direito. Projeto da disciplina de Desenvolvimento Front-End: um site que resolve uma necessidade real de outro curso (não-TI).

## O problema

Os alunos de Direito têm dificuldade para encontrar material de estudo confiável. Resumos ficam espalhados em grupos de WhatsApp, arquivos se perdem, ninguém sabe qual material é bom e quem entra no curso começa do zero.

## A solução

Um site onde a própria turma reúne, avalia e pede material de estudo:

- **Busca e filtros** por disciplina, período e tipo de material.
- **Envio de material** por qualquer aluno (resumo, vídeo, modelo de peça, prova antiga, legislação ou link).
- **Avaliação:** o botão "Útil" faz os melhores materiais subirem na lista.
- **Favoritos:** o aluno salva os materiais que quer revisar depois.
- **Pedidos:** quem não achou o que precisa pede à turma, e os colegas respondem.

## Páginas

| Página | O que faz |
| --- | --- |
| `index.html` | Início com campo de busca, os 3 materiais mais úteis e explicação de como funciona |
| `materiais.html` | Catálogo completo com busca, filtros e ordenação (mais úteis ou mais recentes) |
| `enviar.html` | Formulário para cadastrar um novo material |
| `pedidos.html` | Quadro de pedidos de material, com respostas |
| `favoritos.html` | Materiais salvos pelo aluno |

## Estrutura do projeto

```
biblioteca-juridica
|-- index.html
|-- materiais.html
|-- enviar.html
|-- pedidos.html
|-- favoritos.html
|-- css
|   |-- base.css          cores, tipografia, menu, botões e formulários
|   |-- componentes.css   cards, filtros, avisos e estado vazio
|   |-- paginas.css       estilos específicos (início, pedidos, formulários)
|-- js
|   |-- exemplos.js       materiais e pedidos de exemplo
|   |-- comum.js          funções compartilhadas (armazenamento, cards, útil e favoritos)
|   |-- home.js           destaques da página inicial
|   |-- materiais.js      busca, filtros e ordenação
|   |-- enviar.js         validação e cadastro de material
|   |-- pedidos.js        pedidos e respostas
|   |-- favoritos.js      lista de salvos
|-- README.md
```

Tecnologias: HTML, CSS e JavaScript puros, sem framework e sem dependências.

## Acesso online

O site está hospedado no **GitHub Pages**, então pode ser acessado direto pelo navegador, sem baixar nada:

- Endereço: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` (troque pelo link real do grupo)

Como os dados ficam no `localStorage`, cada pessoa vê apenas o que cadastrou no próprio navegador, mesmo no site publicado.

## Como abrir no computador

1. Baixe e extraia a pasta do projeto.
2. Dê dois cliques no `index.html` (ou abra no navegador).

Não precisa de instalação nem de servidor.

## Como os dados são guardados

Não há banco de dados nem servidor. Tudo fica no `localStorage` do navegador:

| Chave | Conteúdo |
| --- | --- |
| `bib_materiais` | Lista de materiais (com contagem de "útil") |
| `bib_pedidos` | Pedidos de material e respostas |
| `bib_favoritos` | Ids dos materiais salvos |
| `bib_uteis` | Ids dos materiais que o aluno já marcou como úteis |

Na primeira vez que o site abre, ele carrega 8 materiais e 2 pedidos de exemplo (`js/exemplos.js`). Os materiais de legislação têm link oficial do Planalto; os demais são exemplos sem link.

Para voltar ao estado inicial, abra o console do navegador (F12) e rode `localStorage.clear()`, depois recarregue a página.

## Regras de validação

- **Material:** título com pelo menos 5 letras, disciplina, período, tipo e nome do autor obrigatórios, descrição de 10 a 300 caracteres e link opcional (se preenchido, deve começar com `http://` ou `https://`).
- **Pedido:** disciplina, nome e descrição do que procura (mínimo de 10 letras).
- **Resposta:** nome e resposta com pelo menos 5 letras.
- Cada material pode ser marcado como "Útil" uma vez por navegador; clicar de novo desfaz.

## Design e acessibilidade

- Paleta verde-escuro com amarelo de marca-texto, inspirada em quem estuda com marcador na mão.
- Layout responsivo: grades que se reorganizam sozinhas e menu que quebra de linha em telas pequenas.
- Campos com `label`, foco visível, mensagens de erro em texto e botões de estado com `aria-pressed`.

## Limitações

- Os dados ficam apenas no navegador de quem usa: um aluno não vê o que outro cadastrou.
- Não há login, então qualquer pessoa pode enviar material e responder pedidos.
- Não há envio de arquivos; o material é compartilhado por link ou pela descrição.

## Próximos passos

- Login para os alunos.
- Envio de arquivos (PDF).
- Banco de dados para compartilhar o conteúdo entre todos os alunos.
- Moderação de materiais pelos professores.

## Equipe

* Iago Vinicius Bandeira dos Santos – 01902233
* Iasmim Sales Rodrigues – 01908397
* João Pedro Gonçalves de Lima – 01898161
* Marcos Gabriel Rocha Galvão – 01893934
* Miguel Victor de Oliveira Santos – 01886134
