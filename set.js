const nomes = ["Ana", "clara", "Maria", "Maria", "João", "João","João"];

//const nomesAtualizados = new Set(nomes); me retorna um conjunto e não um array.
const listaNomesAtualizados = [...new Set(nomes)]; //me retorna um array sem nomes duplicados.

//console.log(nomesAtualizados);
console.log(listaNomesAtualizados);
