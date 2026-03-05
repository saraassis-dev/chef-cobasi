// Código de controles TESTE


const defaultVelocity = 200;

function configControls(scene) {
    return scene.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
    });
}

function listeningControls(player, pet, keys) {

    player.setVelocity(0);

    if (keys.up.isDown) moveUp(player);
    if (keys.down.isDown) moveDown(player);
    if (keys.right.isDown) moveRight(player, pet);
    if (keys.left.isDown) moveLeft(player, pet);
}

function moveRight(character, pet) {
    character.setFlipX(false);
    if (pet) pet.setFlipX(false);
    character.setVelocityX(defaultVelocity);
}

function moveLeft(character, pet) {
    character.setFlipX(true);
    if (pet) pet.setFlipX(true);
    character.setVelocityX(-defaultVelocity);
}

function moveUp(character) {
    character.setVelocityY(-defaultVelocity);
}

function moveDown(character) {
    character.setVelocityY(defaultVelocity);
}

