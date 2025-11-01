function fornums(palabra1, palabra2, multiplo1, multiplo2, limite){
    let resultados = []
    for (let numeroActual = 1; numeroActual <= limite; numeroActual++){
        const esMultiploDelPrimero = numeroActual % multiplo1 === 0
        const esMultiploDelSegundo = numeroActual % multiplo2 === 0

        if (esMultiploDelPrimero && esMultiploDelSegundo) {
            resultados.push(`${palabra1 + palabra2} ${numeroActual}`)
        } else if (esMultiploDelPrimero) {
            resultados.push(`${palabra1} ${numeroActual}`)
        } else if (esMultiploDelSegundo) {
            resultados.push(`${palabra2} ${numeroActual}`)
        } else {
            resultados.push(numeroActual.toString())
        }
    }
    return resultados.join(',')
}

let multiplo1, multiplo2, limite
let palabra1, palabra2

palabra1 = prompt("Ingresa la primera palabra: ")
palabra2 = prompt("Ingresa la segunda palabra: ")
multiplo1 = parseInt(prompt("Ingrese el primer número multiplo: "))
multiplo2 = parseInt(prompt("Ingrese el segundo número multiplo: "))
limite = parseInt(prompt("Ingresa el número hasta el que desea llegar: "))
console.log("------------------------------")
console.log(fornums(palabra1, palabra2, multiplo1, multiplo2, limite))