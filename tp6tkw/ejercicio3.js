// Ejercicio 3 - FROOTLOOP (UMD-lite)
(function (root) {
  function filtrarFrutas(frutasYVerduras) {
    if (!Array.isArray(frutasYVerduras)) return { frutas: [] };
    const frutas = [];
    for (const item of frutasYVerduras) {
      if (item && Object.prototype.hasOwnProperty.call(item, 'fruta')) {
        frutas.push(item.fruta);
      }
    }
    return { frutas };
  }

  root.filtrarFrutas = filtrarFrutas;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { filtrarFrutas };
  }
})(typeof window !== 'undefined' ? window : globalThis);


