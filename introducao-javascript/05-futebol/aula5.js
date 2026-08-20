//Aula 5 Operadores Lógicos
// && exige que as duas condições sejam verdadeiras
// ||exige que apenas uma delas seja verdadeira

const pontos = 40;
const saldoDeGols = 5;
const venceuUltimoJogo = true;

const classificado = pontos >= 35 && (saldoDeGols > 0 || venceuUltimoJogo);

console.log(classificado);

document.getElementById("resultado").textContent =
`Time classificado para a próxima` +
` fase? ${classificado}`;