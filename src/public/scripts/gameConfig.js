const gameState = {

};

const nuvemName = "nuvem";
const nuvemPath = "assets/ambient/nuvem.png";

const telaInicioName = "telaInicio";
const telaInicioPath = "assets/ambient/Cobasi.jpeg";

const botaoInicioName = "botaoInicio";
const botaoInicioPath = "assets/ambient/botaoinicio.png";

// carregar as configs do jogo
const loadGame = () => {
    const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        scale: {
            mode: Phaser.Scale.FIT,        // escala mantendo a proporção
            autoCenter: Phaser.Scale.CENTER_BOTH // centraliza na tela
        },
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 300 },
                debug: false
            }
        },
        scene: [telaInicial, selecao] // define as cenas do jogo
    };

    const gameReturn = new Phaser.Game(config);
    return gameReturn;
};

// loadGame() é chamado pelo index.html após telaInicial.js ser carregado