let listaDeNumerosUsados= [];
let numeroLimite = 10;
let numeroALeatorio = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    //responsiveVoice.speak(texto, 'Brazilian Portuguese Female');
};
function exibirMensagemInicial(){
    exibirTexto('h1', 'Let\'s go gambling');
    exibirTexto('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute == numeroALeatorio){
        exibirTexto('h1','Acertou');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Acertasse com ${tentativas} ${palavraTentativas}`;
        exibirTexto('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        tentativas++;
        limparCampo();
        if(chute > numeroALeatorio){
            exibirTexto('h1','Errou');
            exibirTexto('p', 'O número é menor');
        }else{
            exibirTexto('h1','Errou');
            exibirTexto('p', 'O número é maior');
        }
    }
};

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random()* numeroLimite + 1);
    let quantidadeNumerosLista = listaDeNumerosUsados.length;

    if(quantidadeNumerosLista==numeroLimite){
        listaDeNumerosUsados = [];
    }

    if(listaDeNumerosUsados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else{
        listaDeNumerosUsados.push(numeroEscolhido);
        return numeroEscolhido;
    }
};

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroALeatorio = gerarNumeroAleatorio();
    tentativas = 1;
    limparCampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}