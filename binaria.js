let librosDesordenados = [ 
{ codigo: "L008", titulo: "Ingeniería de Software", anio: 2021 }, 
{ codigo: "L003", titulo: "Introducción a la IA", anio: 2023 }, 
{ codigo: "L001", titulo: "Algoritmos I", anio: 2019 }, 
{ codigo: "L010", titulo: "Análisis Numérico", anio: 2020 }, 
{ codigo: "L005", titulo: "Redes de Computadores", anio: 2022 }, 
{ codigo: "L004", titulo: "Bases de Datos", anio: 2018 } 
]; 
function buscarLibroBinario(lista, codigo) {
  let inicio = 0;
  let fin = lista.length - 1;

  while (inicio <= fin) {
    let medio = Math.floor((inicio + fin) / 2);
    if (lista[medio].codigo === codigo) return lista[medio];
    if (lista[medio].codigo < codigo) inicio = medio + 1;
    else fin = medio - 1;
  }

  return null;
}
function buscarLineal(lista, codigo) {
  for (let libro of lista) {
    if (libro.codigo === codigo) return libro;
  }
  return null;
}
function ordenarBurbuja(lista) {
  let n = lista.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (lista[j].codigo > lista[j + 1].codigo) {
        [lista[j], lista[j + 1]] = [lista[j + 1], lista[j]];
      }
    }
  }
  return lista;
}
function ordenarInsercion(lista) {
  for (let i = 1; i < lista.length; i++) {
    let actual = lista[i];
    let j = i - 1;
    while (j >= 0 && lista[j].codigo > actual.codigo) {
      lista[j + 1] = lista[j];
      j--;
    }
    lista[j + 1] = actual;
  }
  return lista;
}