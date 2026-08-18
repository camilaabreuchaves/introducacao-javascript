//Operadores Aritméticos

const nomeSalgado = "Risole";
const precoUnitario = 3.5;
const quantidade = 4;
const total = precoUnitario * quantidade;

console.log(`Total: R$ ${total.toFixed(2)}`);

document.getElementById("resultado").textContent =
  `${quantidade}X ${nomeSalgado} = R$ ${total.toFixed(2)}`;
