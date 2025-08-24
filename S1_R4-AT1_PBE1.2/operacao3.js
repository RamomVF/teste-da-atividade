const express = require('express');
const app = express();  
const port = 8081;

// Adicionando rota GET /operacao/:tipo
// Esta rota recebe o tipo da operação como parâmetro de rota e os números via query string
app.get('/operacao/:tipo', (req, res) => {
  // Capturando o tipo da operação da URL
  const tipo = req.params.tipo;
  // Capturando os números da query string e convertendo para número
  const numUm = Number(req.query.numUm);
  const numDois = Number(req.query.numDois);

  // Verificando se os parâmetros são válidos
  if (!tipo || isNaN(numUm) || isNaN(numDois)) {
    // Se faltar algum parâmetro ou não forem números, retorna erro
    return res.status(400).send('Parâmetros inválidos. Informe tipo, numUm e numDois corretamente.');
  }

  let resultado;

  // Utilizando switch case para decidir qual operação realizar
  // O switch avalia o valor da variável 'tipo' e executa o bloco correspondente
  switch (tipo) {
    case 'soma': // O 'case' verifica se o valor de 'tipo' é 'soma'
      resultado = numUm + numDois;
      break; // O 'break' encerra a execução deste bloco e impede que outros cases sejam executados
    case 'subtracao': // O 'case' verifica se o valor de 'tipo' é 'subtracao'
      resultado = numUm - numDois;
      break; // O 'break' encerra a execução deste bloco
    case 'multiplicacao': // O 'case' verifica se o valor de 'tipo' é 'multiplicacao'
      resultado = numUm * numDois;
      break; // O 'break' encerra a execução deste bloco
    case 'divisao': // O 'case' verifica se o valor de 'tipo' é 'divisao'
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