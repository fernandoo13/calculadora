//let progresso = document.getElementById("progresso");
//let progress = document.getElementById("progress");
//let play = document.getElementById("play");


//setInterval(()=>{

    //const data = new Date();
    //const horas = data.getHours();
    //const minutos = data.getMinutes();
    //const seg = data.getSeconds();


    //document.getElementById("hoar").innerHTML =+ //horas +" : " + minutos +" : "+ +seg ;

    //if (minutos === 59 ){
   //     progresso.style.display = "none";
   //     progress.style.display = "flex";

//}
//},1000)


setInterval(()=>{
    const data = new Date();

    const dataHoje = data.getDate(); 
    const mes = data.getMonth();
    const hora = data.getHours();
    const min = data.getMinutes();
    const ano = data.getFullYear();

    document.getElementById("hora").innerHTML = hora + ":" + min ;
    document.getElementById("data").innerHTML = dataHoje+"/"+mes+"/"+ano;
})




const result = document.getElementById("result");

let valorAtual = "";
let valorAnterior = "";
let operador = "";

// FUNÇÃO PRINCIPAL (eventos)
function calculo() {

    // NÚMEROS
    const numeros = {
        num0: "0",
        num1: "1",
        num2: "2",
        num3: "3",
        num4: "4",
        num5: "5",
        num6: "6",
        num7: "7",
        num8: "8",
        num9: "9"
    };

    for (let id in numeros) {
        document.getElementById(id).addEventListener("click", () => {
            valorAtual += numeros[id];
            result.innerHTML = valorAtual;
        });
    }

    // OPERADORES
    document.getElementById("mais").addEventListener("click", () => escolherOperador("+"));
    document.getElementById("menos").addEventListener("click", () => escolherOperador("-"));
    document.getElementById("vezes").addEventListener("click", () => escolherOperador("*"));
    document.getElementById("dividir").addEventListener("click", () => escolherOperador("/"));

    // DELETE
    document.getElementById("delete").addEventListener("click", limpar);
}

// OPERADOR
function escolherOperador(op) {
    if (valorAtual === "") return;

    operador = op;
    valorAnterior = valorAtual;
    valorAtual = "";
}

// CALCULAR (=)
function calcularResultado() {
    if (valorAtual === "" || valorAnterior === "" || operador === "") return;

    const a = Number(valorAnterior);
    const b = Number(valorAtual);
    let total;

    switch (operador) {
        case "+":
            total = a + b;
            break;
        case "-":
            total = a - b;
            break;
        case "*":
            total = a * b;
            break;
        case "/":
            total = a / b;
            break;
    }

    result.innerHTML = total;
    valorAtual = total.toString();
    valorAnterior = "";
    operador = "";
}

// LIMPAR
function limpar() {
    valorAtual = "";
    valorAnterior = "";
    operador = "";
    result.innerHTML = "";
}

// INICIALIZA
calculo();


