// Tamanho da tela de jogo
const gameState = {
    tamanhoTelaX: 1920,
    tamanhoTelaY: 1080,
    // Carrega do localStorage ou inicia vazio se não existir
    player: localStorage.getItem('playerEscolhido'),
    playerName: localStorage.getItem('nomePlayer'),
    pet: localStorage.getItem('petEscolhido'),
    petName: localStorage.getItem('nomePet')
};

// carregar as configs do jogo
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
            createContainer: true // ESSENCIAL: permite criar elementos HTML
        },
        scale: {
            mode: Phaser.Scale.FIT, // ajusta o jogo ao tamanho da tela
            autoCenter: Phaser.Scale.CENTER_BOTH, // centraliza o jogo na tela
            width: 1920,
            height: 1080,
            expandParent: true // Ajuda a garantir que o canvas ocupe o espaço do body corretamente
        },
        physics: {
            default: 'arcade',
            arcade: {
                debug: false,
                gravity: { y: 0 }
            }
        },
        // define as cenas do jogo
        scene: [telaInicial,
            selecaoPersonagem,
            selecaoPet,
            loading,
            jardim,
            introducaoNarrativa,
            hallCobasi,
            loja]
    };

    const game = new Phaser.Game(config);

    return game;
};

// Inicia o jogo assim que todos os scripts forem carregados
const gameScene = loadGame();