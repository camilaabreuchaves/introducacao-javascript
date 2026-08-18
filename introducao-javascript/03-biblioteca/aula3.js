//Operadores de Atribuição

let livrosDisponiveis = 10;
livrosDisponiveis -= 3; //3 livros fora emprestados
livrosDisponiveis += 1; //1 livro foi devolvido

console.log(livrosDisponiveis);
document.getElementById("resultado").textContent =
`Livros disponíveis na estante: ${livrosDisponiveis}`;