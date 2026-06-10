//REFERENCIA PARA O CAMPO DE TELA (DISPLAY)


const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}


//LIMPAR A TELA

function limparTela(){
    tela.value = ""
}

//Apaga o ultimo caracter sa tela

function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

//calcular resultado

function calcularResultado(){
    try {
        tela.value = eval (tela.value)
    }
    catch(erro){
        tela.value = "sintaxErro"
    }
}

// EVENTOS

//PERMITE EXECUTAR O CÓDIGO QUANDO UM 

//TECLADO

document.addEventListener("keydown",function
(evento){
    //ELE GUARDA A TECLA QUE FOI PRESINADA
    const tecla = evento.key

    if("0123456789/*+-.".includes(tecla)){
        adicionarValor(tecla)

    }
    if(tecla === "Enter" || tecla === "="){
        calcularResultado()
    }

    if(tecla === "Backspace"){
        apagarUltimo()
    }

    if(tecla === "escape"){
        limparTela()
    }

        
})