const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

// --- CONFIGURAÇÕES ---

// Porta automática para a Render ou 3000 para o seu PC
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'chave-secreta-poker-app',
    resave: false,
    saveUninitialized: true
}));

// Base de dados de usuário
const USUARIO_DB = { user: "admin", pass: "1234" };

// Função de Segurança
function verificarLogin(req, res, next) {
    if (req.session.logado) {
        return next();
    }
    res.redirect('/');
}

// --- ROTAS (CAMINHOS DO SITE) ---

// 1. Login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Lógica de Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === USUARIO_DB.user && password === USUARIO_DB.pass) {
        req.session.logado = true;
        res.redirect('/painel');
    } else {
        res.send("<h2>Senha incorreta!</h2><a href='/'>Voltar</a>");
    }
});

// 2. Painel Principal
app.get('/painel', verificarLogin, (req, res) => {
    res.sendFile(path.join(__dirname, 'painel.html'));
});

// 3. Aba ChipEV
app.get('/ranges-chipev', verificarLogin, (req, res) => {
    res.sendFile(path.join(__dirname, 'ranges-chipev.html'));
});

// 4. Aba ICM
app.get('/ranges-icm', verificarLogin, (req, res) => {
    res.sendFile(path.join(__dirname, 'ranges-icm.html'));
});

// 5. Aba Simulador
app.get('/simulador', verificarLogin, (req, res) => {
    res.sendFile(path.join(__dirname, 'simulador.html'));
});

// 6. Logout
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// --- INICIALIZAÇÃO ---
app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`>>> APP POKER RODANDO NA PORTA: ${PORT}`);
    console.log(`========================================`);
});