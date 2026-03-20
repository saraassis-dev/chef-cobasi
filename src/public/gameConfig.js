// Objeto Global
const gameState = {
    tamanhoTelaX: 1920,
    tamanhoTelaY: 1080,
    // Carrega do localStorage ou inicia vazio se não existir
    player: localStorage.getItem('playerEscolhido'),
    playerName: localStorage.getItem('nomePlayer'),
    pet: localStorage.getItem('petEscolhido'),
    petName: localStorage.getItem('nomePet')
};

// Carrega as configurações do jogo
const loadGame = () => {
    const config = {
        type: Phaser.AUTO,
        pixelArt: true,
        render: {
            antialias: false,    // Garante bordas nítidas
            roundPixels: true    // Evita que os sprites "tremam" em posições decimais
        },
        parent: document.body,
        dom: {
            createContainer: true // ESSENCIAL: permite criar elementos HTML no Phaser com DOM
        },
        scale: {
            mode: Phaser.Scale.FIT, // ajusta o jogo ao tamanho da tela
            autoCenter: Phaser.Scale.CENTER_BOTH, // centraliza o jogo na tela
            width: 1920,
            height: 1080
        },
        physics: {
            default: 'arcade',
            arcade: {
                debug: false,
                gravity: { y: 0 }
            }
        },

        // define as cenas do jogo
        scene: [
            // telaInicial,
            // AJUSTAR: PARA TESTE SOMENTE
            // selecaoPersonagem,
            // selecaoPet,
            // loading,
            // jardim,
            // introducaoNarrativa,
            // hallCobasi,
            // loja,
            cozinha,
        ]
    };

    const game = new Phaser.Game(config);

    return game;
};

// Inicia o jogo assim que todos os scripts forem carregados
const gameScene = loadGame();