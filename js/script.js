var numero = 1

function proximo(){
    numero = numero + 1

    if (numero > 3){
        numero = 1
    }
    
    var imagem = document.querySelector("img")
    imagem.src = assets/img/mapa-terras-delimitacoes + numero + ".jpeg"
}