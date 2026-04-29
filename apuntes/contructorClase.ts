class Persona{
    nombre: string;
    edad: number;

    constructor(nombre:string, edad: number){
        this.nombre = nombre;
        this.edad = edad;
    }

    // al ser una funcion de clase, no se le pone la palabra 'function' al principio
    mostrarDetalles(){
        console.log('Nombre: ${this.nombre}, Edad:{this.edad}');
    }

}//-------------------------------------------------------------------

/* // Función simple en TypeScript
function saludo(nombre: string): string {
  return `Hola, ${nombre}!`;
}
console.log(saludo("Ana")); // Salida: Hola, Ana!
// Definición de una clase en TypeScript
class Persona {
  private nombre: string;
 
  constructor(nombre: string) {
    this.nombre = nombre;
  }
 
  // al ser una funcion de clase, no se le pone la palabra 'function' al principio
  public saluda(): string {
    return `Hola, soy ${this.nombre}`;
  }
}
 
const persona = new Persona("Carlos");
console.log(persona.saluda()); // Salida: Hola, soy Carlos */
