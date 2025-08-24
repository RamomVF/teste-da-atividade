const express = require('express');
const app = express();
const port = 8081;

// Rota de soma
// Exemplo: GET /soma/5/10 retorna "Resultado da soma: 15"
app.get('/soma/:numUm/:numDois', (req, res) => {
  // Captura os parâmetros da URL e converte para número
  const numUm = Number(req.params.numUm);
  const numDois = Number(req.params.numDois);
  // Realiza a soma
  const resultado = numUm + numDois;
  // Envia o resultado como resposta
  res.send(`Resultado da soma: ${resultado}`);
});

// Rota de subtração
// Exemplo: GET /subtrai/10/3 retorna "Resultado da subtração: 7"
app.get('/subtrai/:numUm/:numDois', (req, res) => {
  const numUm = Number(req.params.numUm);
  const numDois = Number(req.params.numDois);
  const resultado = numUm - numDois;
  res.send(`Resultado da subtração: ${resultado}`);
});

// Rota de multiplicação
// Exemplo: GET /multiplica/2/4 retorna "Resultado da multiplicação: 8"
app.get('/multiplica/:numUm/:numDois', (req, res) => {
  const numUm = Number(req.params.numUm);
  const numDois = Number(req.params.numDois);
  const resultado = numUm * numDois;
  res.send(`Resultado da multiplicação: ${resultado}`);
});

// Rota de divisão
// Exemplo: GET /divide/8/2 retorna "Resultado da divisão: 4"
app.get('/divide/:numUm/:numDois', (req, res) => {
  const numUm = Number(req.params.numUm);
  const numDois = Number(req.params.numDois);
  // Verifica se o divisor é zero para evitar erro
  if (numDois === 0) {
    // Retorna status 400 (Bad Request) para divisão por zero
    res.status(400).send('Erro: Divisão por zero não é permitida.');
  } else {
    const resultado = numUm / numDois;
    res.send(`Resultado da divisão: ${resultado}`);
  }
});

// Rota para tratar caminhos não encontrados (erro 404)
app.use((req, res) => {
  res.status(404).send('Erro 404: Rota não encontrada.');
});

// Inicia o servidor e exibe uma mensagem no console
app.listen(port, () => {
  console.log(`Servidor iniciado em http://localhost:${port}`);
});