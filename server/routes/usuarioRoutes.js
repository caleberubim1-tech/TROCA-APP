//importado do módulo express
const express = require("express");//criando uma instância do express

const router = express.Router();//criando um roteador para as rotas de usuário

//Declaração das rotas do usuário
//Obtém a lista de usuários
router.get("/", (req, res) => {//definindo a rota para obter todos os usuários
    res.json({ "mensagem": "Lista de usuários" });//enviando uma resposta JSON com uma mensagem
});

//Retornar a página de cadastro de usuário
router.get("/cadastro", (req, res) => {//definindo a rota para obter a página de cadastro de usuário
    res.json({ "mensagem": "Página de cadastro de usuário" });//enviando uma resposta JSON com uma mensagem
});

module.exports = router;//exportando o roteador para ser usado em outros arquivos