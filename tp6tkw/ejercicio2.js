// Ejercicio 2 - THE BIGGEST ONE (UMD-lite)
(function (root) {
  function biggestOne(a, b, palabra) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      return 'Parámetros numéricos inválidos';
    }
    if (a > b) return a;
    if (b > a) return b;
    const texto = typeof palabra === 'string' ? palabra : '';
    if (texto.length === 0) return '';
    return `${texto[0]}${texto[texto.length - 1]}`;
  }

  root.biggestOne = biggestOne;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { biggestOne };
  }
})(typeof window !== 'undefined' ? window : globalThis);


