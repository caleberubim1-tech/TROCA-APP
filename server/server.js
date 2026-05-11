//importado do módulo express
const express = require("express");//criando uma instância do express

const app = express(); // criando uma instância do aplicativo Express

const port = 3000; // definindo a porta do servidor


//modulo do node para lidar com caminhos de arquivos
const path = require('path'); // importando o módulo path do Node.js para trabalhar com caminhos de arquivos

console.log(path.join(__dirname, ":estou aqui"));//exibindo o caminho absoluto para a pasta public no console

// const port = 3000; // linha duplicada, comentada para evitar redeclaração

//CONFIGURAÇÂO DO EJS E PASTAS FRONT-END
//Define o EJS COMO ENGINE DO FRONT 
app.set('view engine', 'ejs');//definindo a pasta de views para o EJS
//aponta para o express e ejs
app.set('views', path.join(__dirname, "../client/views"));//definindo a pasta de views para o EJS

app.set(express.static(path.join(__dirname, "../client/public"))); //definindo a pasta de arquivos estáticos para o Express
//Criação de rotas padrão para o servidor

app.get("/", (req, res) => {//definindo a rota raiz do servidor
    res.status(200).redirect("/login");//enviando uma resposta JSON com uma mensagem de boas-vindas
}); // fechando a função de callback da rota GET "/"


app.get ("/login",(req,res)=> 
    { res.render("auth/login")}) //definindo a rota para a página de login, atualmente sem implementação

app.get ("/cadastro",(req,res)=> 
    { res.render("auth/cadastro") }) //definindo a rota para a página de cadastro, atualmente sem implementação

//Importar as rotas de usuário
const usuarioRoutes = require("./routes/usuarioRoutes.js");//importando as rotas de usuário do arquivo usuarioRoutes.js

app.use("/usuarios", usuarioRoutes);//definindo a rota para as rotas de usuário, todas as rotas de usuário serão acessíveis através do caminho /usuarios


app.listen(port, () => {//iniciando o servidor e exibindo uma mensagem no console
    console.log(`Servidor rodando na porta ${port}`);//exibindo uma mensagem no console com o endereço do servidor
    console.log(`Acesse o servidor em http://localhost:${port}`);//exibindo uma mensagem no console com o endereço do servidor
}); // fechando a função de callback do app.listen 

