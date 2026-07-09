const listaEstudantes = ['João', 'Ana', 'Caio', 'Lara', 'Marjorie', 'Leo'];

listaEstudantes.splice(1, 2, 'Rodrigo');
//listaEstudantes.push('Rodrigo'); mas adiciona ao final, não substitui no lugarexato da ana e caio.
console.log(listaEstudantes);
