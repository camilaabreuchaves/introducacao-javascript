// IF / ELSE SIMPLES

const nomeAluno = "Maria Eduarda";
const mediaFinal = 7.2;
let situacao;

if (mediaFinal >= 7) {
  situacao = "Aprovado";
} else {
  situacao = "Reprovado";
}

document.getElementById("resultado").textContent =
  `${nomeAluno} - média ${mediaFinal.toFixed(1)}: ${situacao}`;