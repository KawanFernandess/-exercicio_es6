"use strict";

var alunos = [{
  nome: "Ana",
  nota: 7
}, {
  nome: "Matheus",
  nota: 5
}, {
  nome: "Bruno",
  nota: 6
}, {
  nome: "Ayla",
  nota: 8
}, {
  nome: "Michael",
  nota: 2
}, {
  nome: "Diana",
  nota: 7
}, {
  nome: "Frederich",
  nota: 9
}, {
  nome: "Eduardo",
  nota: 10
}, {
  nome: "Maria",
  nota: 3
}, {
  nome: "Icaro",
  nota: 1
}];
function alunosAprovados(lista) {
  return lista.map(function (aluno) {
    if (aluno.nota >= 6) {
      return aluno;
    }
    return null;
  }).filter(function (aluno) {
    return aluno !== null;
  });
}
console.log(alunosAprovados(alunos));