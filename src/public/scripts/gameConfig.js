const gameState = {

};

const nuvemName = "nuvem";
const nuvemPath = "assets/ambient/nuvem.png";

const telaInicioName = "telaInicio";
const telaInicioPath = "assets/ambient/cobasi_expandida.png";

const botaoInicioName = "botaoInicio";
const botaoInicioPath = "assets/ambient/botaoinicio.png";

// carregar as configs do jogo
const loadGame = () => {
    const config = {
        type: Phaser.AUTO,
        width: 1916,
        height: 946,
        parent: 'game-container', // Adicione um ID de container se desejar
        dom: {
            createContainer: true // ESSENCIAL: permite criar elementos HTML
        },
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
        scene: [telaInicial, selecaoPersonagem, selecaoPet, instrucoes, loading ] // define as cenas do jogo
    };

    const gameReturn = new Phaser.Game(config);
    return gameReturn;
};

// loadGame() é chamado pelo index.html após telaInicial.js ser carregado