# 🎬 API de Filmes

API simples para gerenciar filmes, permitindo **listar, buscar, adicionar, atualizar e remover filmes**.  
Formato de dados: **JSON**. Inclui **validação** e **status HTTP** adequados.

---

## 🚀 Como rodar

1. Clone o repositório:
```bash
git clone https://github.com/Guilherme202151/API-filmes.git

🛣️ Rotas da API
1️⃣ Listar todos os filmes

GET /filmes

200 OK — Exemplo:

[
  { "id": 1, "titulo": "Matrix", "ano": 1999, "genero": "Ação" },
  { "id": 2, "titulo": "Titanic", "ano": 1997, "genero": "Romance" }
]

2️⃣ Buscar filme por ID

GET /filmes/:id

200 OK — Exemplo:

{ "id": 1, "titulo": "Matrix", "ano": 1999, "genero": "Ação" }


404 Not Found:

{ "erro": "Filme não encontrado" }

3️⃣ Adicionar novo filme

POST /filmes

Body (JSON):

{ "titulo": "Avatar", "ano": 2009, "genero": "Ficção" }


201 Created — Exemplo:

{ "id": 3, "titulo": "Avatar", "ano": 2009, "genero": "Ficção" }


400 Bad Request (validação):

{ "erros": ["Campo 'titulo' é obrigatório (mín. 2 caracteres)."] }

4️⃣ Atualizar filme

PUT /filmes/:id

Body (JSON):

{ "titulo": "Matrix Reloaded", "ano": 2003, "genero": "Ação" }


200 OK — Exemplo:

{ "id": 1, "titulo": "Matrix Reloaded", "ano": 2003, "genero": "Ação" }


404 Not Found:

{ "erro": "Filme não encontrado" }


400 Bad Request (validação):

{ "erros": ["Campo 'titulo' é obrigatório (mín. 2 caracteres)."] }

5️⃣ Remover filme

DELETE /filmes/:id

200 OK:

{ "mensagem": "Filme removido com sucesso" }


404 Not Found:

{ "erro": "Filme não encontrado" }

## 📌 Endpoints da API

### 1️⃣ Listar todos os filmes
- **GET** `http://localhost:3000/filmes`
- Retorna todos os filmes cadastrados.

### 2️⃣ Buscar filme por ID
- **GET** `http://localhost:3000/filmes/:id`
- Exemplo: `http://localhost:3000/filmes/1`

### 3️⃣ Adicionar novo filme
- **POST** `http://localhost:3000/filmes`
- Corpo da requisição (JSON):
```json
{
  "titulo": "Avatar",
  "ano": 2009,
  "genero": "Ficção"
}
4️⃣ Atualizar filme
PUT http://localhost:3000/filmes/:id

Exemplo: http://localhost:3000/filmes/1

5️⃣ Remover filme
DELETE http://localhost:3000/filmes/:id

Exemplo: http://localhost:3000/filmes/2

