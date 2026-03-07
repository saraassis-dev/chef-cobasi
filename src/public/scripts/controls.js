const defaultVelocity = 300;


// =====================
// PRELOAD
// =====================
function preloadCharacters(scene) {

    const playerEscolhido = localStorage.getItem('playerEscolhido') || "HomemBranco";
    const petEscolhido = localStorage.getItem('petEscolhido') || "knight_dog";

    /*
    // PLAYER
    scene.load.spritesheet('playerCima', `assets/Personagens/${playerEscolhido}AndandoCima.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('playerBaixo', `assets/Personagens/${playerEscolhido}AndandoBaixo.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('playerEsquerda', `assets/Personagens/${playerEscolhido}AndandoEsquerda.png`, { frameWidth:130, frameHeight:130 });

    // PET
    scene.load.spritesheet('petCima', `assets/Personagens/${petEscolhido}AndandoCima.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('petBaixo', `assets/Personagens/${petEscolhido}AndandoBaixo.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('petEsquerda', `assets/Personagens/${petEscolhido}AndandoEsquerda.png`, { frameWidth:130, frameHeight:130 });
    */

    // PLAYER
    scene.load.spritesheet('playerCima', `assets/Personagens/MulherPretaAndandoLado.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('playerBaixo', `assets/Personagens/MulherPretaAndandoLado.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('playerEsquerda', `assets/Personagens/MulherPretaAndandoLado.png`, { frameWidth:130, frameHeight:130 });

    // PET
    scene.load.spritesheet('petCima', `assets/Personagens/cachorroAndandoLado.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('petBaixo', `assets/Personagens/cachorroAndandoLado.png`, { frameWidth:130, frameHeight:130 });
    scene.load.spritesheet('petEsquerda', `assets/Personagens/cachorroAndandoLado.png`, { frameWidth:130, frameHeight:130 });

}


// =====================
// ANIMAÇÕES
// =====================
function createCharacterAnimations(scene) {

    // PLAYER
    if (!scene.anims.exists('playerAndandoLado')) {
        scene.anims.create({
            key:'playerAndandoCima',
            frames:scene.anims.generateFrameNumbers('playerCima',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    if (!scene.anims.exists('playerAndandoLado')) {
        scene.anims.create({
            key:'playerAndandoBaixo',
            frames:scene.anims.generateFrameNumbers('playerBaixo',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    if (!scene.anims.exists('playerAndandoLado')) {
        scene.anims.create({
            key:'playerAndandoEsquerda',
            frames:scene.anims.generateFrameNumbers('playerEsquerda',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    // PET
    if (!scene.anims.exists('petAndandoLado')) {
        scene.anims.create({
            key:'petAndandoCima',
            frames:scene.anims.generateFrameNumbers('petCima',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    if (!scene.anims.exists('petAndandoLado')) {
        scene.anims.create({
            key:'petAndandoBaixo',
            frames:scene.anims.generateFrameNumbers('petBaixo',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    if (!scene.anims.exists('petAndandoLado')) {
        scene.anims.create({
            key:'petAndandoEsquerda',
            frames:scene.anims.generateFrameNumbers('petEsquerda',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

}



// =====================
// CONTROLES
// =====================
function configControls(scene) {
    // Retorna um objeto que mapeia as teclas W, A, S e D do teclado 
    // para as direções cima, baixo, esquerda e direita.
    return scene.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
    });
}



// =====================
// MOVIMENTO + ANIMAÇÃO
// =====================
function listeningControls(player, pet, keys) {
    
    // Zera a velocidade do jogador. Isso garante que ele pare de andar 
    // imediatamente assim que você soltar a tecla.
    player.setVelocity(0);
    if(pet) pet.setVelocity(0);

    if(keys.left.isDown){
        moveLeft(player,pet)
        player.setFlipX(true)
        if(pet) pet.setFlipX(true)

        player.anims.play('playerAndandoEsquerda',true)
        if(pet) pet.anims.play('petAndandoEsquerda',true)
    }

    else if(keys.right.isDown){
        moveRight(player,pet)
        player.setFlipX(false)
        if(pet) pet.setFlipX(false)

        player.anims.play('playerAndandoEsquerda',true)
        if(pet) pet.anims.play('petAndandoEsquerda',true)
    }

    else if(keys.up.isDown){
        moveUp(player,pet)
        player.anims.play('playerAndandoCima',true)
        if(pet) pet.anims.play('petAndandoCima',true)
    }

    else if(keys.down.isDown){
        moveDown(player,pet)
        player.anims.play('playerAndandoBaixo',true)
        if(pet) pet.anims.play('petAndandoBaixo',true)
    }

    else{
        player.anims.stop()
        if(pet) pet.anims.stop()
    }
}



function moveRight(character,pet){
    character.setVelocityX(defaultVelocity)
    if(pet) pet.setVelocityX(defaultVelocity)
}

function moveLeft(character,pet){
    character.setFlipX(false)
    if(pet) pet.setFlipX(false)

    character.setVelocityX(-defaultVelocity)
    if(pet) pet.setVelocityX(-defaultVelocity)
}

function moveUp(character,pet){
    character.setVelocityY(-defaultVelocity)
    if(pet) pet.setVelocityY(-defaultVelocity)
}

// Função para mover para baixo.
function moveDown(character) {
    // Aplica velocidade positiva no eixo Y (aumenta o Y para descer na tela).
    character.setVelocityY(defaultVelocity);
}

function moveDown(character,pet){
    character.setVelocityY(defaultVelocity)
    if(pet) pet.setVelocityY(defaultVelocity)
}

