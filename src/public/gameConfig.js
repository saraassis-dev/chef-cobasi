// Função para validar se o player está na lista de assets válidos
const getValidPlayer = (p) => ['mulherPreta', 'homemPreto', 'mulherBranca', 'homemBranco'].includes(p) ? p : 'mulherPreta';

// Função para validar se o pet está na lista de assets válidos
const getValidPet = (p) => ['cachorro', 'gato'].includes(p) ? p : 'cachorro';

// Objeto Global
const gameState = {
    // Resolução padrão de jogos e tela de computador
    tamanhoTelaX: 1920,
    tamanhoTelaY: 1080,

    player: getValidPlayer('mulherPreta'), // personagem padrão caso algo dê errado na seleção
    playerName: 'Jogador', // nome padrão caso algo dê errado na seleção
    pet: getValidPet('cachorro'), // pet padrão caso algo dê errado na seleção
    petName: 'Pet', 

    // Tipo de ração atual, usado para determinar qual ração o jogador tem disponível na cozinha e no mini-game
    tipoRacaoAtual: 'standard',
    superPremiumConcluida: false,
    linhaAtual: 0
};

// Função para limpar as animações e texturas dos personagens, usada ao resetar o jogo para evitar bugs visuais
function limparCacheDosPersonagens(scene) {
    if (!scene) return;

    const animacoes = [
        'frontIdle',
        'walkDown',
        'backIdle',
        'walkUp',
        'rightIdle',
        'walkRight',
        'petIdle',
        'petWalk',
        'petIdleMiniGame',
        'petWalkMiniGame'
    ];

    // As texturas são removidas para garantir que as novas seleções de personagem e pet sejam carregadas corretamente sem sobreposição de sprites antigos
    const texturas = ['player', 'pet', 'petCostas'];

    animacoes.forEach((key) => {
        if (scene.anims && scene.anims.exists(key)) {
            scene.anims.remove(key);
        }
    });

    texturas.forEach((key) => {
        if (!scene.textures || !scene.textures.exists(key)) return;

        if (typeof scene.textures.remove === 'function') {
            scene.textures.remove(key);
            return;
        }

        if (typeof scene.textures.removeKey === 'function') {
            scene.textures.removeKey(key);
        }
    });
}

// Função para resetar os gameStates para os valores iniciais e recarregar os assets
function resetGameState(scene) {
    gameState.player = getValidPlayer('mulherPreta');
    gameState.playerName = 'Jogador';

    gameState.pet = getValidPet('cachorro');
    gameState.petName = 'Pet';

    gameState.tipoRacaoAtual = 'standard';
    gameState.superPremiumConcluida = false;
    gameState.linhaAtual = 0;

    limparCacheDosPersonagens(scene); // Limpa as animações e texturas para evitar bugs visuais ao resetar o jogo

    // Para a cena de desfecho
    scene.scene.stop('desfecho');

    // Navega para a tela inicial
    scene.scene.start('telaInicial');
}

// Carrega as configurações do jogo
const loadGame = () => {
    // Configuração central do Phaser usada por todas as cenas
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
                debug: false, // deixa as hitboxes ocultas em execução normal
                gravity: { y: 0 }
            }
        },

        // Lista de cenas que tem no jogo em ordem que aparecem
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

    const game = new Phaser.Game(config); // instancia o jogo com a ordem definida acima

    return game;
};

// Inicia o jogo assim que todos os scripts forem carregados
const gameScene = loadGame();
