//Crie uma lista com os seguintes nomes de estudantes: 'João', 'Juliana', 'Caio', 'Ana'
//Crie uma lista com as seguintes médias: 10, 8, 7.5, 9 
//Crie uma lista que contém as duas listas acima.

const alunos = ['João', 'Juliana', 'Caio', 'Ana'];
const medias = [10, 8, 7.5, 9];

//               [0]  ,   [1]  
const lista = [alunos, medias];

console.log(
    `A aluna da posição 1 da lista é: ${lista[0][3]}.
    A nota desta aluna é ${lista[1][3]}`
);
