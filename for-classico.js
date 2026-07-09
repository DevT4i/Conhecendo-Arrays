const notas = [10, 8.5, 5, 6.5, 8, 7.5];

//primeira expresão: executada apenas uma vez, (let indice = 0, ou i) indica o inicio desse loop;
//segunda expresão: (indice < notas.length) indica a condição de execução, executa a repetição enquanto a condição acontece;
//terceira expresão: (indice ++), executada sempre ao final do bloco, incrementa o valor de i (indice) em 1;
for(let indice = 0; indice < notas.length; indice ++) {
    console.log(indice, notas[indice]);
}