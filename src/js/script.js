// declaracoes dos elementos usando o DOM

const videoElemento = document.getElementById("video");
const botaoScanear = document.getElementById("btn-texto");
const resultado = document.getElementById("resultado");
const canvas = document.getElementById("canvas");

// Funcao que habilita a câmera

async function configurarCamera() {
    try {
        const midia = await navigator.mediaDevices.getUserMedia({ 
            video: {facingMode: "environment"},
            audio: false
         });
        //  recebe a funcao midi para habilitar a câmera
         videoElemento.srcObject = midia;
        //  garande que o video comece
         videoElemento.play()
    }catch(erro) {
        resultado.innerText = "Erro ao acessar a câmera: ", erro
    }
}
// async e await sao usados para lidar com operacoes assicronas, como acessar a camera do dispositivo. A funcao configurarCamera e marcada como async, o que significa que ela pode conter operacoes assicronas. O await e usado para esperar a resposta da operacao de acesso a camera, garantindo que o codigo so continue depois que a camera estiver configurada corretamente.

// try catch e usado para lidar com erros que podem ocorrer durante a execucao do codigo. Se ocorrer um erro dentro do bloco try, ele sera capturado e tratado no bloco catch, evitando que o programa quebre e permitindo que o desenvolvedor lide com a situacao de erro de maneira apropriada. 

// executa a funcao da câmera
configurarCamera();

// funcao para ler o texto que a câmera esta capturando

botaoScanear.onabort = async () => {
    botaoScanear.disabled = true; //habilita a camera
    resultado.innerText = "Lendo o texto, aguarde...";

    // preparando o canbas parar criar estrutura da camera
    const contexto = canvas.getContext("2d");

    // ajustar o tamanho do canvas
    canvas.width = videoElemento.videoWidth;
    canvas.height = videoElemento.videoHeight;

    // reset para garantir que a foto nao saia invertida
    // contexto.setTransform(1,0,0,1,0,0);
    // reset para garantir que a foto nao saia invertida
    contexto.translate(canvas.width, 0);
    contexto.scale(-1, 1);

    // filtro de contraste e escala de cinza antes de tirar a foto
    // ajuda a evitar as letras aleatorias
    contexto.filter = "contrast(1.2) grayscale(1)";
    try{
        // consumindo api
        const {data: { text }} = await Tesseract.recognize(
            canvas, //aonde o texto vai aparecer
            'por' //idioma do texto
        );

        const textoFinal = text.trim(); //remove os espacos em branco do texto
        resultado.innerText = textoFinal.length > 0 ? textoFinal: "Nenhum texto encontrado.";
    }catch(erro) {
        console.error(erro)
        resultado.innerText = "Erro ao processar ", erro
    }
    finally {
        botaoScanear.disabled = false; //habilita o botao novamente
    }
}