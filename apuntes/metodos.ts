const persona = new Persona('Alice', 30);
persona.mostrarDetalles


function sumar(a:number, b:number):number {
    return a+b;
}

const resultadoSuma = sumar(5,3);

//funcion Flecha basica
const suma = (a:number, b:number): number => {
    return a+b;
}

//funcion Flecha sin parentesis de un solo parametro
const esPar = num => num%2 ==0;
console.log('¿El numero 6 es par?', esPar(6))

//funcion Flecha en mapeo de arreglo
const numeros = [1,2,3,4,5]
const alCuadrado = numeros.map(num=>num*num);