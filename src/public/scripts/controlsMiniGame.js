// =====================
//      PRELOAD
// =====================
function preloadCharacterMiniGame(scene) {
    // Valores padrão corrigidos conforme os arquivos existentes
    // Pega os valores direto do gameState
    const petEscolhido = gameState.pet;

    // Carrega a spritesheet do pet
    scene.load.spritesheet('petCostas', `assets/personagens/${petEscolhido}Costas.png`, {
        frameWidth: 450,
        frameHeight: 450
    });
}


// =====================
//      ANIMAÇÕES
// =====================
function createCharacterAnimationsMiniGame(scene) {

    // =====================
    // ANIMAÇÕES DO PET
    // =====================

    // Frame 1 = parado
    if (!scene.anims.exists('petIdleMiniGame')) {
        scene.anims.create({
            key: 'petIdleMiniGame',
            frames: [{ key: 'petCostas', frame: 1 }],
            frameRate: 1,
            repeat: -1
        });
    }

    // Frames andando
    if (!scene.anims.exists('petWalkMiniGame')) {
        scene.anims.create({
            key: 'petWalkMiniGame',
            frames: scene.anims.generateFrameNumbers('petCostas', { frames: [0, 1, 2, 1] }),
            frameRate: 8,
            repeat: -1
        });
    }
}