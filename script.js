/*pegando os audios.*/
const botaoPlay = document.getElementById('play');
const botaoPause = document.getElementById('pause');
const anterior = document.getElementById('anterior');
const avancar = document.getElementById('avancar');
const audio = document.getElementById('audio-capitulo');
let capitulo = document.getElementById('capitulo');

let valorMusic = 1;
let totalMusic = 10;
let tocando = false;


function tocarFaixa() {
    console.log('clicou');
    console.log('Deu play');
    audio.play();
    tocando = true;
    botaoPause.style.display = 'flex';
    botaoPlay.style.display = 'none';

}

function pausarFaixa() {
    console.log('clicou');
    console.log('Deu pause');
    audio.pause();
    tocando = false
    botaoPause.style.display = 'none';
    botaoPlay.style.display = 'flex';
}

function TocarouPausar(){
    if (tocando === false) {
        tocarFaixa();
    } else {
        pausarFaixa();
    }
}



function retrocederMusic () {
    if (valorMusic > 1) {
        valorMusic = valorMusic - 1;
        audio.src = "./audios/" + valorMusic + ".mp3";
        audio.play();
        capitulo.innerText = `Cápitulo ${valorMusic}`;

    } else {
        valorMusic = totalMusic;
        audio.src = "./audios/" + valorMusic + ".mp3";
        audio.play();
        capitulo.innerText = `Cápitulo ${valorMusic}`;

    }
}



function avancarMusica () {
    if (valorMusic < totalMusic) {
            valorMusic = valorMusic  + 1;
            audio.src = "./audios/" + valorMusic + ".mp3"; //troca atribute conforme passa a musica. 
            audio.play();
            capitulo.innerText = `Cápitulo ${valorMusic}`;

    } else {
        valorMusic = 1;
         audio.src = "./audios/" + valorMusic + ".mp3";
         audio.play();
         capitulo.innerText = `Cápitulo ${valorMusic}`;
    }
}


anterior.addEventListener('click',retrocederMusic)
avancar.addEventListener('click',avancarMusica);


