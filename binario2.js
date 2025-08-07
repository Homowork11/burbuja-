function busquedaBinaria(lista, codigoBuscado) {
  let inicio = 0;
  let fin = lista.length - 1;

  while (inicio <= fin) {
    let medio = Math.floor((inicio + fin) / 2);
    if (lista[medio].codigo === codigoBuscado) {
      return lista[medio];
    } else if (lista[medio].codigo < codigoBuscado) {
      inicio = medio + 1;
    } else {
      fin = medio - 1;
    }
  }
  return null;
}

let resultadoDesordenado = busquedaBinaria(librosDesordenados, "L001");
console.log(resultadoDesordenado); //  Probablemente null
