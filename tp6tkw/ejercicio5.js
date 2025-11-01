// Ejercicio 5 - AÑO DE NACIMIENTO (UMD-lite)
(function (root) {
  function agregarañoNacimiento(personas) {
    if (!Array.isArray(personas)) return [];
    const añoActual = new Date().getFullYear();
    for (const persona of personas) {
      if (!persona || typeof persona !== 'object') continue;
      const edad = Number(persona.edad);
      if (!Number.isNaN(edad)) {
        persona.añoNacimiento = añoActual - edad;
      }
    }
    return personas;
  }

  root.agregarañoNacimiento = agregarañoNacimiento;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { agregarañoNacimiento };
  }
})(typeof window !== 'undefined' ? window : globalThis);


