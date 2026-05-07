//importado do módulo express
const express = require("express");//criando uma instância do express

const app = express();//definindo a porta do servidor


//modulo do node para lidar com caminhos de arquivos
const path = require('path');

console.log(path.join(__dirname, ":estou aqui"));//exibindo o caminho absoluto para a pasta public no console

const port = 3000;//importando o módulo cors para lidar com requisições de diferentes origens



//Criação de rotas padrão para o servidor
app.get("/", (req, res) => {//definindo a rota raiz do servidor
    res.status(200).json({ "mensagem": "Olá, seja bem-vindo!" });//enviando uma resposta JSON com uma mensagem de boas-vindas
});


app.get ("/login",(req,res)=> { res.sendFile(path.join(__dirname, '../client/views/auth/login.html')) }) //definindo a rota para a página de login, atualmente sem implementação

app.get ("/cadastro",(req,res)=> { res.sendFile(path.join(__dirname, '../client/views/auth/cadastro.html')) }) //definindo a rota para a página de cadastro, atualmente sem implementação

//Imporar as rotas de usuário
const usuarioRoutes = require("./routes/usuarioRoutes.js");//importando as rotas de usuário do arquivo usuarioRoutes.js

app.use("/usuarios", usuarioRoutes);//definindo a rota para as rotas de usuário, todas as rotas de usuário serão acessíveis através do caminho /usuarios


app.listen(port, () => {//iniciando o servidor e exibindo uma mensagem no console
    console.log(`Servidor rodando na porta ${port}`);//exibindo uma mensagem no console com o endereço do servidor
    console.log(`Acesse o servidor em http://localhost:${port}`);//exibindo uma mensagem no console com o endereço do servidor
}); 

