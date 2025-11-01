// Ejercicio 1 - Test evaluador (UMD-lite)
(function (root) {
  function evaluarRendimiento(nota) {
    if (typeof nota !== 'number' || Number.isNaN(nota)) return 'Nota inválida';
    if (nota < 0 || nota > 10) return 'Nota fuera de rango';

    if (nota >= 0 && nota < 2) return 'Muy mal';
    if (nota >= 2 && nota < 5) return 'Mal';
    if (nota >= 5 && nota < 6) return 'Tan cerca pero tan lejos';
    if (nota >= 6 && nota < 8) return 'Bien!';
    return 'Muy bien!!';
  }

  // Exportar a navegador
  root.evaluarRendimiento = evaluarRendimiento;
  // Exportar a Node si existe
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { evaluarRendimiento };
  }
})(typeof window !== 'undefined' ? window : globalThis);


