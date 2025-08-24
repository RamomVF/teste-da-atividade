const express = require('express');
const app = express();
const port = 8081;

// Adicionando rota GET /calculadora
// Esta rota recebe os parâmetros via query string: operacao, numUm e numDois
app.get('/calculadora', (req, res) => {
  // Capturando os parâmetros da URL
  const operacao = req.query.operacao;
  const numUm = Number(req.query.numUm); // Convertendo para número
  const numDois = Number(req.query.numDois); // Convertendo para número

  // Verificando se os parâmetros são válidos
  if (!operacao || isNaN(numUm) || isNaN(numDois) || numUm === null || numDois === null) {
    // Se faltar algum parâmetro ou não forem números, retorna erro
    return res.status(400).send('Parâmetros inválidos. Informe operacao, numUm e numDois corretamente.');
  }

  let resultado;

  // Utilizando switch case para decidir qual operação realizar
  // O switch avalia o valor da variável 'operacao' e executa o bloco correspondente
  switch (operacao) {
    case 'soma': // O 'case' verifica se o valor de 'operacao' é 'soma'
      resultado = numUm + numDois;
      break; // O 'break' encerra a execução deste bloco e impede que outros cases sejam executados
    case 'subtracao': // O 'case' verifica se o valor de 'operacao' é 'subtracao'
      resultado = numUm - numDois;
      break; // O 'break' encerra a execução deste bloco
    case 'multiplicacao': // O 'case' verifica se o valor de 'operacao' é 'multiplicacao'
      resultado = numUm * numDois;
      break; // O 'break' encerra a execução deste bloco
    case 'divisao': // O 'case' verifica se o valor de 'operacao' é 'divisao'
      // Verificando se o divisor é zero
      if (numDois === 0) {
        return res.status(400).send('Não é possível dividir por zero.');
      }
      resultado = numUm / numDois;
      break; // O 'break' encerra a execução deste bloco
    default:
      // O 'default' é executado caso nenhum dos cases acima seja correspondente
      // Serve para tratar valores inesperados ou inválidos
      return res.status(400).send('Operação inválida. Use soma, subtracao, multiplicacao ou divisao.');
  }

  // Retornando o resultado da operação
  res.send(`Resultado: ${resultado}`);
});

app.listen(port, () => {
  console.log(`Servidor iniciado em http://localhost:${port}`);
});