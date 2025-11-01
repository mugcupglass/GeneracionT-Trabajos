function evaluarJubilacion(entradaGenero, edadActual){
    const generoNormalizado = entradaGenero.toUpperCase();
    const edadMinimaFemenino = 60;
    const edadMinimaMasculino = 65;
    switch(generoNormalizado){
        case 'MASCULINO':
            const estadoMasculino = edadActual >= edadMinimaMasculino ? 'Se puede jubilar' : 'No se puede jubilar';
            return estadoMasculino;
        case 'FEMENINO':
            const estadoFemenino = edadActual >= edadMinimaFemenino ? 'Se puede jubilar' : 'No se puede jubilar';
            return estadoFemenino;
        default:
            const mensajeError = 'Ingresar un genero válido (MASCULINO o FEMENINO)';
            return mensajeError;
    }
}


const inputGenero = prompt('Género de la persona: ');
const inputEdad = parseInt(prompt('Edad de la persona: '), 10);

if(inputGenero === null || inputGenero.trim() === ''){
    alert('No se ingresó el género. Ingresar un género válido (MASCULINO o FEMENINO).');
}else {
    if(isNaN(inputEdad) || inputEdad < 0){
        alert('Edad no válida. Ingresar un número.');
    }else {
        const resultadoElegibilidad = evaluarJubilacion(inputGenero, inputEdad);
        const mensajeSalida = `El genero es: ${inputGenero} y la edad es: ${inputEdad}.\n¿Se puede jubilar? ${resultadoElegibilidad}`;

        console.log(mensajeSalida);
        alert(mensajeSalida);

        const contenedor = document.getElementById('resultado');
        if (contenedor) {
            contenedor.textContent = mensajeSalida;
        }
    }
}

