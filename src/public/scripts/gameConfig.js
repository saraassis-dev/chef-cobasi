const gameState = {

};

// carregar as configs do jogo
const loadGame = () => { 
    const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 300 },
                debug: false
            }
        },
        scene: [telaCarregamento, telaInicial] // define as cenas do jogo
    };
    
    const gameReturn = new Phaser.Game(config);
    return gameReturn; 
};

const gameScene = loadGame();