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

    //Para teste. quando tiver as spritesheet, retira. e retira o comentario de cima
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
    //Animação para Cima
    if (!scene.anims.exists('playerAndandoLado')) {
        scene.anims.create({
            key:'playerAndandoCima',
            frames:scene.anims.generateFrameNumbers('playerCima',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Baixo
    if (!scene.anims.exists('playerAndandoLado')) {
        scene.anims.create({
            key:'playerAndandoBaixo',
            frames:scene.anims.generateFrameNumbers('playerBaixo',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Esquerda
    if (!scene.anims.exists('playerAndandoLado')) {
        scene.anims.create({
            key:'playerAndandoEsquerda',
            frames:scene.anims.generateFrameNumbers('playerEsquerda',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    // PET
    //Animação para Cima
    if (!scene.anims.exists('petAndandoLado')) {
        scene.anims.create({
            key:'petAndandoCima',
            frames:scene.anims.generateFrameNumbers('petCima',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }


    //Animação para Baixo
    if (!scene.anims.exists('petAndandoLado')) {
        scene.anims.create({
            key:'petAndandoBaixo',
            frames:scene.anims.generateFrameNumbers('petBaixo',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Esquerda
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

//o pet e o player ganham movimentação
function listeningControls(player, pet, keys) {
    
    // Zera a velocidade do jogador. Isso garante que ele pare de andar 
    // imediatamente assim que você soltar a tecla.
    player.setVelocity(0);
    if(pet) pet.setVelocity(0);

    //Esquerda
    if(keys.left.isDown){
        moveLeft(player,pet)
        player.setFlipX(true)
        if(pet) pet.setFlipX(true)

        player.anims.play('playerAndandoEsquerda',true)
        if(pet) pet.anims.play('petAndandoEsquerda',true)
    }

    //Direita
    else if(keys.right.isDown){
        moveRight(player,pet)
        player.setFlipX(false)
        if(pet) pet.setFlipX(false)

        player.anims.play('playerAndandoEsquerda',true)
        if(pet) pet.anims.play('petAndandoEsquerda',true)
    }

    //Cima
    else if(keys.up.isDown){
        moveUp(player,pet)
        player.anims.play('playerAndandoCima',true)
        if(pet) pet.anims.play('petAndandoCima',true)
    }

    //Baixo
    else if(keys.down.isDown){
        moveDown(player,pet)
        player.anims.play('playerAndandoBaixo',true)
        if(pet) pet.anims.play('petAndandoBaixo',true)
    }

    //Parado
    else{
        player.anims.stop()
        if(pet) pet.anims.stop()
    }
}

//só o pet ganha movimentação
function listeningControlsPet(pet, keys) {

    pet.setVelocity(0);

    //Esquerda
    if(keys.left.isDown){
        moveLeft(pet)
        pet.setFlipX(true)

        pet.anims.play('petAndandoEsquerda',true)
    }

    //Direita
    else if(keys.right.isDown){
        moveRight(pet)
        pet.setFlipX(false)

        pet.anims.play('petAndandoEsquerda',true)
    }

    //Cima
    else if(keys.up.isDown){
        moveUp(pet)
        pet.anims.play('petAndandoCima',true)
    }

    //Baixo
    else if(keys.down.isDown){
        moveDown(pet)
        pet.anims.play('petAndandoBaixo',true)
    }

    //Parado
    else{
        pet.anims.stop()
    }
}


//só o player ganha movimentação
function listeningControlsPlayer(player, keys) {

    player.setVelocity(0);

    //Esquerda
    if(keys.left.isDown){
        moveLeft(player)
        player.setFlipX(true)

        player.anims.play('playerAndandoEsquerda',true)
    }

    //Direita
    else if(keys.right.isDown){
        moveRight(player)
        player.setFlipX(false)

        player.anims.play('playerAndandoEsquerda',true)
    }

    //Cima
    else if(keys.up.isDown){
        moveUp(player)
        player.anims.play('playerAndandoCima',true)
    }

    //Baixo
    else if(keys.down.isDown){
        moveDown(player)
        player.anims.play('playerAndandoBaixo',true)
    }

    //Parado
    else{
        player.anims.stop()
    }
}

//  ==========================
//  Movimento para as Direções
//  ==========================
//Direita
function moveRight(character,pet){
    character.setVelocityX(defaultVelocity)
    if(pet) pet.setVelocityX(defaultVelocity)
}

//Esquerda
function moveLeft(character,pet){
    character.setFlipX(false)
    if(pet) pet.setFlipX(false)

    character.setVelocityX(-defaultVelocity)
    if(pet) pet.setVelocityX(-defaultVelocity)
}

//Cima
function moveUp(character,pet){
    character.setVelocityY(-defaultVelocity)
    if(pet) pet.setVelocityY(-defaultVelocity)
}

//Baixo
function moveDown(character,pet){
    character.setVelocityY(defaultVelocity)
    if(pet) pet.setVelocityY(defaultVelocity)
}