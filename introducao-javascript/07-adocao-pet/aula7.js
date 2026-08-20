// Booleanos + Ternário

const nomePet = "Kiara";
const vacinado = true;
const castrado = true;
const idadeMeses = 8;

const podeAdotar = vacinado && castrado && idadeMeses >= 2;

const mensagem = podeAdotar
  ? `O pet ${nomePet} está pronto para adoção.`
  : `O pet ${nomePet} ainda precisa de cuidados antes da adoção.`;

document.getElementById("resultado").textContent = mensagem;