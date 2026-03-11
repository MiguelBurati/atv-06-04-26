const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('Servidor Rodando');
});

let livros = [
    {id: 1, titulo: 'O Senhor dos Anéis'},
    {id: 2, titulo: 'Harry Potter'},
    {id: 3, titulo: 'O Hobbit'},
];

app.get('/', (req, res) => res.send('Testeeeee'));

app.get('/livros', (req, res) => {
    res.json(livros);
});

app.post('/livros', (req, res) => {
    const livro = req.body;
    livros.push(livro);
    res.json(livros);
});