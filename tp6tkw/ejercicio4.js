// Ejercicio 4 - SODA DISPENSER (UMD-lite)
(function (root) {
  function dispenserGaseosas(unidades, gaseosas) {
    const gaseosasEnStock = {};
    if (!Array.isArray(unidades) || !Array.isArray(gaseosas)) return gaseosasEnStock;
    const len = Math.min(unidades.length, gaseosas.length);
    for (let i = 0; i < len; i += 1) {
      const nombre = String(gaseosas[i]).toLowerCase();
      const cantidad = Number(unidades[i]) || 0;
      gaseosasEnStock[nombre] = cantidad;
    }
    return gaseosasEnStock;
  }

  function consultarGaseosa(gaseosasEnStock, nombre) {
    if (!gaseosasEnStock || typeof gaseosasEnStock !== 'object') return false;
    if (!nombre) return false;
    const clave = String(nombre).toLowerCase();
    const unidades = Number(gaseosasEnStock[clave]) || 0;
    return unidades > 0;
  }

  root.dispenserGaseosas = dispenserGaseosas;
  root.consultarGaseosa = consultarGaseosa;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dispenserGaseosas, consultarGaseosa };
  }
})(typeof window !== 'undefined' ? window : globalThis);


