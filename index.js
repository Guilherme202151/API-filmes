// Importando o Express
const express = require("express");
const app = express();

// Middleware para entender JSON
app.use(express.json());

// Banco de dados temporário (array em memória)
let filmes = [
  { id: 1, nome: "Matrix", ano: 1999, genero: "Ficção Científica" },
  { id: 2, nome: "Vingadores", ano: 2012, genero: "Ação" },
  { id: 3, nome: "Titanic", ano: 1997, genero: "Romance" }
];


// GET - Listar todos os filmes
app.get("/filmes", (req, res) => {
  res.status(200).json(filmes);
});

// GET - Buscar filme por ID
app.get("/filmes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const filme = filmes.find(f => f.id === id);

  if (!filme) {
    return res.status(404).json({ erro: "Filme não encontrado" });
  }

  res.status(200).json(filme);
});

// POST - Adicionar novo filme (com validação)
app.post("/filmes", (req, res) => {
  const { nome, ano, genero } = req.body;

  // Validação simples
  if (!nome || typeof ano !== "number") {
    return res.status(400).json({ erro: "Nome é obrigatório e ano deve ser número" });
  }

  const novoFilme = {
    id: filmes.length + 1,
    nome,
    ano,
    genero
  };

  filmes.push(novoFilme);
  res.status(201).json(novoFilme);
});

// PUT - Atualizar um filme por ID
app.put("/filmes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, ano, genero } = req.body;
  const filme = filmes.find(f => f.id === id);

  if (!filme) {
    return res.status(404).json({ erro: "Filme não encontrado" });
  }

  // Atualiza os dados
  if (nome) filme.nome = nome;
  if (ano) filme.ano = ano;
  if (genero) filme.genero = genero;

  res.status(200).json(filme);
});

// DELETE - Remover um filme por ID
app.delete("/filmes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = filmes.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Filme não encontrado" });
  }

  filmes.splice(index, 1);
  res.status(200).json({ mensagem: "Filme removido com sucesso" });
});

// ---------------- SERVIDOR ----------------
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000 🚀");
});
