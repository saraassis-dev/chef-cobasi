const defaultVelocity = 300;


// =====================
//      PRELOAD
// =====================
function preloadCharacters(scene) {

    const playerEscolhido = localStorage.getItem('playerEscolhido') || "HomemBranco";
    const petEscolhido = localStorage.getItem('petEscolhido') || "knight_dog";

    // Para Testes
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

    //Para teste. quando tiver as spritesheet, retira. e retira o comentario de cima (/* */)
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
//      ANIMAÇÕES
// =====================
function createCharacterAnimations(scene) {

    //  =============
    //     PLAYER
    //  =============
    //Animação para Cima
    if (!scene.anims.exists('playerAndandoLado')) { //playerAndandoCima
        scene.anims.create({
            key:'playerAndandoCima',
            frames:scene.anims.generateFrameNumbers('playerCima',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Baixo
    if (!scene.anims.exists('playerAndandoLado')) { //playerAndandoBaixo
        scene.anims.create({
            key:'playerAndandoBaixo',
            frames:scene.anims.generateFrameNumbers('playerBaixo',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Esquerda
    if (!scene.anims.exists('playerAndandoLado')) { //playerAndandoEsquerda
        scene.anims.create({
            key:'playerAndandoEsquerda',
            frames:scene.anims.generateFrameNumbers('playerEsquerda',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //  ===========
    //      PET
    //  ===========
    //Animação para Cima
    if (!scene.anims.exists('petAndandoLado')) { //petAndandoCima
        scene.anims.create({
            key:'petAndandoCima',
            frames:scene.anims.generateFrameNumbers('petCima',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Baixo
    if (!scene.anims.exists('petAndandoLado')) { //petAndandoBaixo
        scene.anims.create({
            key:'petAndandoBaixo',
            frames:scene.anims.generateFrameNumbers('petBaixo',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

    //Animação para Esquerda
    if (!scene.anims.exists('petAndandoLado')) { //petAndandoEsquerda
        scene.anims.create({
            key:'petAndandoEsquerda',
            frames:scene.anims.generateFrameNumbers('petEsquerda',{start:0,end:1}),
            frameRate:9,
            repeat:-1
        });
    }

}



// =====================
//      CONTROLES
// =====================
function configControls(scene) {
    // Retorna um objeto que mapeia as teclas W, A, S e D do teclado para as direções cima, baixo, esquerda e direita.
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
//  =====================================================
//  O player se mexe usando WASD e o pet segue o jogador
//  =====================================================
function listeningControls(player, pet, keys) {
    player.setVelocity(0);

    // Variáveis para saber se o player está se movendo e em qual direção
    let movendo = false;
    let direcaoX = 0;
    let direcaoY = 0;

    // PLAYER
    //Esquerda
    if (keys.left.isDown) {
        player.setVelocityX(-defaultVelocity);
        player.setFlipX(true);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
    }
    //Direita
    else if (keys.right.isDown) {
        player.setVelocityX(defaultVelocity);
        player.setFlipX(false);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
    }
    //Cima
    else if (keys.up.isDown) {
        player.setVelocityY(-defaultVelocity);
        player.anims.play('playerAndandoCima', true);
        movendo = true;
        direcaoY = -1;
    }
    //Baixo
    else if (keys.down.isDown) {
        player.setVelocityY(defaultVelocity);
        player.anims.play('playerAndandoBaixo', true);
        movendo = true;
        direcaoY = 1;
    }
    //Parado
    else {
        player.anims.stop();
    }

    // pet seguindo atras do player
    if (pet) {
        pet.setVelocity(0);

        // Guarda um alvo atrás do player
        if (movendo) {
            const seguirDistancia = 45; // Distância entre pet e player

            // Define o ponto que o pet deve alcançar
            pet.seguirValorX = player.x - (direcaoX * seguirDistancia);
            pet.seguirValorY = player.y - (direcaoY * seguirDistancia);
        }

        // Se ainda não existir alvo, usa posição atual
        if (pet.seguirValorX === undefined) pet.seguirValorX = pet.x;
        if (pet.seguirValorY === undefined) pet.seguirValorY = pet.y;

        // Calcula a distância entre o pet e o alvo
        const distanciaX = pet.seguirValorX - pet.x;
        const distanciaY = pet.seguirValorY - pet.y;
        const distancia = Math.sqrt(distanciaX * distanciaX + distanciaY * distanciaY);

        const petSpeed = 300; // Velocidade do pet

        // Se o pet estiver longe do alvo, ele anda até ele
        if (distancia > 8) {
            // Calcula a direção normalizada
            const valoxX = (distanciaX / distancia) * petSpeed;
            const valoxY = (distanciaY / distancia) * petSpeed;

            pet.setVelocity(valoxX, valoxY);

            // =====================
            //    ANIMAÇÃO DO PET
            // =====================

            // Decide qual animação tocar baseado na direção dominante
            if (Math.abs(valoxX) > Math.abs(valoxY)) {
                // Movimento horizontal
                pet.setFlipX(valoxX < 0);
                pet.anims.play('petAndandoEsquerda', true);
            } else {
                // Movimento vertical
                if (valoxY < 0) {
                    pet.anims.play('petAndandoCima', true);
                } else {
                    pet.anims.play('petAndandoBaixo', true);
                }
            }
        } else {
            //Parar quando estiver perto do player
            pet.anims.stop();
        }
    }
}

//  ===============================
//    Só o pet ganha movimentação
//  ===============================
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


//  ===================================
//    Só o player ganha movimentação
//  ===================================
function listeningControlsPlayer(player, keys) {

    player.setVelocity(0);

    //Esquerda
    if(keys.left.isDown){//  =====================================================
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