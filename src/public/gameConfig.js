// Função para validar se o player está na lista de assets válidos
const getValidPlayer = (p) => ['mulherPreta', 'homemPreto', 'mulherBranca', 'homemBranco'].includes(p) ? p : 'mulherPreta';

// Função para validar se o pet está na lista de assets válidos
const getValidPet = (p) => ['cachorro', 'gato'].includes(p) ? p : 'cachorro';

// Objeto Global
const gameState = {
    tamanhoTelaX: 1920,
    tamanhoTelaY: 1080,
    // Carrega do localStorage ou inicia com valor seguro se não existir/for inválido (ex: 'dog' antigo)
    player: getValidPlayer(localStorage.getItem('playerEscolhido')),
    playerName: localStorage.getItem('nomePlayer') || 'Jogador',
    pet: getValidPet(localStorage.getItem('petEscolhido')),
    petName: localStorage.getItem('nomePet') || 'Pet'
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
            loading,
            telaInicial,
            selecaoPersonagem,
            selecaoPet,
            jardim,
            introducaoNarrativa,
            hallCobasi,
            loja,
            cozinha,
            miniGame,
            desfecho
        ]
    };

    const game = new Phaser.Game(config);

    return game;
};

// Inicia o jogo assim que todos os scripts forem carregados
const gameScene = loadGame();