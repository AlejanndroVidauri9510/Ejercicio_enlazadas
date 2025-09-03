//Nodo de la lista enlazada
class Nodo{
    constructor(valor){

        this.valor = valor;   //El número que guardamos
        this.siguiente =null; //Puntero al siguiente nodo (inicia vacio)
    }
}

// Creamos la clase de listas enlazada

class ListasEnlazada{
    constructor(){

        this.cabeza=null;
    }



//Creamos el metod Insertar al final (sin repetir)

    insertar(valor){
        if(valor <=0){

            alert("Solo se permite números enteros positivos ");
            return;
        }

        if (this.contiene(valor)) {
            alert("El valor ya existe en la lista.");
            return;
        
    }
        const nuevo = new Nodo(valor);

        if (this.cabeza === null) {
        this.cabeza = nuevo; //Si la lisat esta bacia el nodo es la cabeza inicial
        }else{
        let actual = this.cabeza;
        while(actual.siguiente){
            actual = actual.siguiente
        }
        actual.siguiente = nuevo;
     }

}


//metod de verificaciopn si existe

contiene(valor){
    let actual = this.cabeza;
    while(actual){
        //Duda en esta linea
        if (actual.valor === valor) return true;
        actual = actual.siguiente;
    }
    return false;
}

//Mostrar el arreglo

Mostrar(){
    const resultado =[];
    let actual = this.cabeza;
    while(actual){

        resultado.push(actual.valor);
        actual= actual.siguiente;
    }
    return resultado;
}


//Filtrar mayores a un numero 

MayoeresQue(X){
    const resultado=[];
    let actual = this.cabeza;
    while(actual){

        if (actual.valor > X) {
            resultado.push(actual.valor);
            
        }
        actual = actual.siguiente;
    }
    return resultado;

}

}


/*============LÓGICA DE LA PAGINA===============*/

const lista = new ListasEnlazada ();

//Insertar manual

function insertarNodo(){

    const valor = parseInt(document.getElementById("inputValor").nodeValue);
    if (!isNaN(valor)) {
        lista.insertar(valor);
        actuañizarLista();
        
    }

    document.getElementById("inputValor").value=" ";
}

//Generar lista aleatoria 

function generarLista() {
    for(let i=0; i<5; i++){
        const num= Math.floor(Math.random()*50)+1;
        lista.insertar(num);
    }
    actualizarLista();
    
}
//Mostrar mayores a un valor
function mostaraMayores(){
    const filtro = parseInt(document.getElementById("filtraValor").value);

    if (isNaN(filtro)) {

        alert("Ingresa un numero valido para filtrar ");
        return;    
    }
    const mayores = lista.MayoeresQue(filtro);
    document.getElementById("ListaMayores").textContent = mayores.join("->")||"Ninguno";
}


//Actualizar vista lista

function actualizarLista() {
    document.getElementById("ListaCompleta").textContent = lista.Mostrar().join("->") || "Lista vacía";
    
}