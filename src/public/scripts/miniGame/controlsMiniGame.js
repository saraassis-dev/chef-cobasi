//      PRELOAD
function preloadCharacterMiniGame(scene) {
    limparCacheDosPersonagens(scene);

    // Valores padrão corrigidos conforme os arquivos existentes
    // Pega os valores direto do gameState
    const petEscolhido = gameState.pet;

    // Carrega a spritesheet do pet
    scene.load.spritesheet('petCostas', `assets/personagens/${petEscolhido}Costas.png`, {
        frameWidth: 200,
        frameHeight: 200
    });
}

//      ANIMAÇÕES
function createCharacterAnimationsMiniGame(scene) {

    // ANIMAÇÕES DO PET

    // Frame 1 = parado
    if (!scene.anims.exists('petIdleMiniGame')) {
        scene.anims.create({
            key: 'petIdleMiniGame', // Animação de idle do pet para o mini-game, usando a spritesheet 'petCostas'
            frames: [{ key: 'petCostas', frame: 1 }],
            frameRate: 1,
            repeat: -1
        });
    }

    // Frames andando
    if (!scene.anims.exists('petWalkMiniGame')) {
        scene.anims.create({
            key: 'petWalkMiniGame', // Animação de caminhada do pet para o mini-game, usando a spritesheet 'petCostas'
            frames: scene.anims.generateFrameNumbers('petCostas', { frames: [0, 1, 2, 1] }), // Animação de caminhada usando os frames 0, 1 e 2
            frameRate: 8,
            repeat: -1
        });
    }
}
