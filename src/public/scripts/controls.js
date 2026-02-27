// Código de controles TESTE - não é necessário para o jogo no momento


// velocidade padrão dos movimentos
const defaultVelocity = 200;

// configura as teclas WASD e inicializa o objeto de controle
const configControls = (
    player,
    cursor
) => {
    // zera velocidade ao iniciar
    player.setVelocity(0);

    // mapeia teclas (WASD)
    cursor.gameControl = cursor.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
    });
}

// checa o estado das teclas e chama as funções de movimento
const listeningControls = (player, pet, scene) => {
    // garante que velocidade comece zerada cada frame
    player.setVelocity(0);

    const { up, down, right, left } = scene;

    if (up.isDown) moveUp(player);
    if (down.isDown) moveDown(player);
    if (right.isDown) moveRight(player, pet);
    if (left.isDown) moveLeft(player, pet);
}

// movimento para a direita (vira sprite pra direita)
const moveRight = (character, pet) => {
    character.setFlipX(false);
    pet.setFlipX(false);
    character.setVelocityX(defaultVelocity);
};

// movimento para a esquerda (vira sprite pra esquerda)
const moveLeft = (character, pet, velocity = 5) => {
    character.setFlipX(true);
    pet.setFlipX(true);
    character.setVelocityX(-defaultVelocity);
};

// sobe (usa velocidade padrão = y  negativa, pra subir)
const moveUp = (character, velocity = 5) => {
    character.setVelocityY(-defaultVelocity);
};

// desce (usa velocidade padrão)
const moveDown = (character, velocity = 5) => {
    character.setVelocityY(defaultVelocity);
};

// pega posição atual do personagem principal
export const getMainCharacterPosition = (mainCharacter) => {
    return {
        x: mainCharacter.x,
        y: mainCharacter.y
    }
}