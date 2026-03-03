const gameState = {

};

gameState.tamanhoTelaX = window.innerWidth;
gameState.tamanhoTelaY = window.innerHeight;

// carregar as configs do jogo
const loadGame = () => {
    const config = {
        // 
        type: Phaser.AUTO,
        width: gameState.tamanhoTelaX,
        height: gameState.tamanhoTelaY,
        parent: 'game-container', // Adicione um ID de container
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
        scene: [telaInicial, selecaoPersonagem, selecaoPet, instrucoes, loading] // define as cenas do jogo
    };  // falta adicionar a cena hallCobasi ^

    const gameReturn = new Phaser.Game(config);
    return gameReturn;
};

// loadGame() é chamado pelo index.html após telaInicial.js ser carregado
const gameScene = loadGame();