const express = require('express');
const app = express(); 

app.use(express.json()); //necessario para ler json

app.listen(3000, () => {
    console.log('Servidor Rodando');
});

let livros = [
    {id: 1, titulo: 'O Senhor dos Anéis', autor: 'Sla 1'},
    {id: 2, titulo: 'Harry Potter', autor: 'Sla 2'},
    {id: 3, titulo: 'O Hobbit', autor: 'Sla 3'},
];

app.get('/', (req, res) => res.send('Testeeeee'));

//listar todos
app.get('/livros', (req, res) => {
    res.json(livros);
});

//busca por id
app.get('/livros/:id', (req, res) => {
    const id = req.params.id;
    const livro = livros.find(l => l.id == id);
    res.json(livro);
});

//adicionar livros
app.post('/livros', (req, res) => {
    const livro = req.body;
    livros.push(livro);
    res.json(livros);
});

//atualizar livro
app.put('/livros/:id', (req, res) => {
    const id = req.params.id;
    const livro = livros.find(l => l.id == id);
    livro.titulo = req.body.titulo
    livro.autor = req.body.autor

    res.json(livro);
});

//deletar livro
app.delete('/livros/:id', (req, res) => {
    const id = req.params.id;
    const livro = livros.find(l => l.id == id);
    livros = livros.filter(l => l.id != id);
    res.send(`Livro ${livro.titulo} foi removido.`);
});