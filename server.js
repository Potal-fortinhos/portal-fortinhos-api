const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Banco de dados simulado
let usuarios = [
    { id: 1, name: "João Aluno", email: "aluno@teste.com", senha: "123", perfil: "aluno" },
    { id: 2, name: "Maria Professora", email: "prof@teste.com", senha: "123", perfil: "professor" }
];
let notas = [];

// Login
app.post('/auth/login', (req, res) => {
    const { email, senha } = req.body;
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);
    if (usuario) res.json(usuario);
    else res.status(401).json({ error: "Credenciais inválidas" });
});

// Cadastro
app.post('/auth/register', (req, res) => {
    const novoUsuario = { id: usuarios.length + 1, ...req.body };
    usuarios.push(novoUsuario);
    res.json(novoUsuario);
});

// Buscar Notas de um Aluno
app.get('/notas', (req, res) => {
    const { usuarioId } = req.query;
    res.json(notas.filter(n => n.usuarioId == usuarioId));
});

// LANÇAR NOTA (Nova Rota)
app.post('/notas', (req, res) => {
    const novaNota = { id: notas.length + 1, ...req.body };
    notas.push(novaNota);
    console.log("Nota lançada com sucesso:", novaNota);
    res.json(novaNota);
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portal Fortinhos API rodando na porta ${PORT}`);
});