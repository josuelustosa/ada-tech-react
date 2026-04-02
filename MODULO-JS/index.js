// VARIÁVEIS

// Utilize sempre o "Camel Case" no JavaScript
// JavaScript possui tipagem dinâmica: infere os tipos de dados
// JavaScript possui tipagem fraca, por isso, foi criado o superset: TypeScript

var nomeDoAluno = "Josué Lustosa"; // string (texto): utilize entre aspas ou crases
var idade = 25; // number
var altura = 1.82; // number
var alunoAtivo = true; // boolean: verdadeiro ou falso

console.log(nomeDoAluno, typeof nomeDoAluno);
console.log(idade, typeof idade);
console.log(altura, typeof altura);
console.log(alunoAtivo, typeof alunoAtivo);

var semConteudo; // Variável não definida (undefined)
console.log("Variável não definida:", semConteudo)

// ! NÃO UTILIZAR VAR A PARTIR DO JS6+
// É possível criar inúmeras variáveis inline 
var curso = "Front-end em React",
    topico = "JavaScript",
    descricaoTopico = "Gerenciamento de memória dinâmica"

let notaDoAluno = 10;
const mediaDoAluno = 7; // não pode ser reatribuída

notaDoAluno = 8; // let pode ser reatribuída e deve ser utilizada em escopo apenas

console.log("Nota do Aluno reatribuída:", notaDoAluno);
console.log("Média do Aluno:", mediaDoAluno);

// ---------------------------------------------------------------

// OPERADORES MATEMÁTICOS

const nota1 = 7;
const nota2 = 10;

const somaDasNotas = nota1 + nota2;
const mediaDasNotas = (nota1 + nota2) / 2;

console.log("Soma das Notas é:", somaDasNotas);
console.log("Média das Notas é:", mediaDasNotas);

const raizQuadrada = 85;
console.log("A raíz quadrada de 85 é ≃", Math.sqrt(raizQuadrada));
