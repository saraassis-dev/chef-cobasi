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


//  ====================
//     Pet seguindo
//  ====================
function petSeguindo(pet, player) {
    // distância para começar a seguir
    const startFollowDistance = 150;

    // distância mínima para parar perto do player
    const stopFollowDistance = 100;

    // velocidade do pet
    const petSpeed = 300;

    // segurança
    if (!pet.body || !player.body) return;

    // inicializa memórias de desvio
    if (pet.memoriaX === undefined) pet.memoriaX = 1;
    if (pet.memoriaY === undefined) pet.memoriaY = 1;
    if (pet.querSeguir === undefined) pet.querSeguir = false;

    // distância do pet até o player
    let dx = player.x - pet.x;
    let dy = player.y - pet.y;
    let distancia = Math.sqrt(dx * dx + dy * dy);

    // histerese: começa a seguir longe, para quando chega perto
    if (distancia > startFollowDistance) {
        pet.querSeguir = true;
    } else if (distancia < stopFollowDistance) {
        pet.querSeguir = false;
    }

    // se estiver perto o bastante, para
    if (!pet.querSeguir) {
        pet.setVelocity(0);
        pet.anims.stop();
        return;
    }

    // evita divisão por zero
    if (distancia === 0) distancia = 1;

    // velocidade base indo até o player
    let vx = (dx / distancia) * petSpeed;
    let vy = (dy / distancia) * petSpeed;

    // guarda uma "memória" de direção útil para desviar
    if (Math.abs(dx) > 8) pet.memoriaX = dx > 0 ? 1 : -1;
    if (Math.abs(dy) > 8) pet.memoriaY = dy > 0 ? 1 : -1;

    // ===== DESVIO DE OBSTÁCULOS =====
    // bateu na esquerda/direita -> tenta subir ou descer
    if (pet.body.blocked.left || pet.body.blocked.right) {
        vx = 0;

        // tenta desviar no eixo Y baseado na posição do player
        if (Math.abs(dy) > 20) {
            pet.memoriaY = dy > 0 ? 1 : -1;
        }

        vy = petSpeed * pet.memoriaY;
    }

    // bateu em cima/baixo -> tenta ir pra esquerda ou direita
    if (pet.body.blocked.up || pet.body.blocked.down) {
        vy = 0;

        // tenta desviar no eixo X baseado na posição do player
        if (Math.abs(dx) > 20) {
            pet.memoriaX = dx > 0 ? 1 : -1;
        }

        vx = petSpeed * pet.memoriaX;
    }

    // se ficou preso numa quina, força sair na diagonal oposta da colisão
    if (
        (pet.body.blocked.left || pet.body.blocked.right) &&
        (pet.body.blocked.up || pet.body.blocked.down)
    ) {
        vx = petSpeed * (dx > 0 ? -1 : 1);
        vy = petSpeed * (dy > 0 ? -1 : 1);
    }

    pet.setVelocity(vx, vy);

    // ===== ANIMAÇÃO =====
    if (Math.abs(vx) > Math.abs(vy)) {
        pet.setFlipX(vx < 0);
        pet.anims.play('petAndandoEsquerda', true);
    } else {
        if (vy < 0) {
            pet.anims.play('petAndandoCima', true);
        } else {
            pet.anims.play('petAndandoBaixo', true);
        }
    }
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
    //Diagonal cima esquerda
    if (keys.up.isDown && keys.left.isDown) {
        player.setVelocity(-defaultVelocity, -defaultVelocity);
        player.setFlipX(true);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
        direcaoY = -1;
    }
    //Diagonal cima direita
    else if (keys.up.isDown && keys.right.isDown) {
        player.setVelocity(defaultVelocity, -defaultVelocity);
        player.setFlipX(false);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
        direcaoY = -1;
    }
    //Diagonal baixo esquerda
    else if (keys.down.isDown && keys.left.isDown) {
        player.setVelocity(-defaultVelocity, defaultVelocity);
        player.setFlipX(true);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
        direcaoY = 1;
    }
    //Diagonal baixo direita
    else if (keys.down.isDown && keys.right.isDown) {
        player.setVelocity(defaultVelocity, defaultVelocity);
        player.setFlipX(false);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
        direcaoY = 1;
    }
    //Esquerda
    else if (keys.left.isDown) {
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
        petSeguindo(pet, player, movendo, direcaoX, direcaoY);
    }
}

//  ===============================
//    Só o pet ganha movimentação
//  ===============================
function listeningControlsPet(pet, keys) {

    pet.setVelocity(0);

    //Diagonal cima esquerda
    if (keys.up.isDown && keys.left.isDown) {
        pet.setVelocity(-defaultVelocity, -defaultVelocity);
        pet.setFlipX(true);
        pet.anims.play('petAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
        direcaoY = -1;
    }
    //Diagonal cima direita
    else if (keys.up.isDown && keys.right.isDown) {
        pet.setVelocity(defaultVelocity, -defaultVelocity);
        pet.setFlipX(false);
        pet.anims.play('petAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
        direcaoY = -1;
    }
    //Diagonal baixo esquerda
    else if (keys.down.isDown && keys.left.isDown) {
        pet.setVelocity(-defaultVelocity, defaultVelocity);
        pet.setFlipX(true);
        pet.anims.play('petAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
        direcaoY = 1;
    }
    //Diagonal baixo direita
    else if (keys.down.isDown && keys.right.isDown) {
        pet.setVelocity(defaultVelocity, defaultVelocity);
        pet.setFlipX(false);
        pet.anims.play('petAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
        direcaoY = 1;
    }
    //Esquerda
    else if (keys.left.isDown) {
        pet.setVelocityX(-defaultVelocity);
        pet.setFlipX(true);
        pet.anims.play('petAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
    }
    //Direita
    else if (keys.right.isDown) {
        pet.setVelocityX(defaultVelocity);
        pet.setFlipX(false);
        pet.anims.play('petAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
    }
    //Cima
    else if (keys.up.isDown) {
        pet.setVelocityY(-defaultVelocity);
        pet.anims.play('petAndandoCima', true);
        movendo = true;
        direcaoY = -1;
    }
    //Baixo
    else if (keys.down.isDown) {
        pet.setVelocityY(defaultVelocity);
        pet.anims.play('petAndandoBaixo', true);
        movendo = true;
        direcaoY = 1;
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

    //Diagonal cima esquerda
    if (keys.up.isDown && keys.left.isDown) {
        player.setVelocity(-defaultVelocity, -defaultVelocity);
        player.setFlipX(true);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
        direcaoY = -1;
    }
    //Diagonal cima direita
    else if (keys.up.isDown && keys.right.isDown) {
        player.setVelocity(defaultVelocity, -defaultVelocity);
        player.setFlipX(false);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
        direcaoY = -1;
    }
    //Diagonal baixo esquerda
    else if (keys.down.isDown && keys.left.isDown) {
        player.setVelocity(-defaultVelocity, defaultVelocity);
        player.setFlipX(true);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = -1;
        direcaoY = 1;
    }
    //Diagonal baixo direita
    else if (keys.down.isDown && keys.right.isDown) {
        player.setVelocity(defaultVelocity, defaultVelocity);
        player.setFlipX(false);
        player.anims.play('playerAndandoEsquerda', true);
        movendo = true;
        direcaoX = 1;
        direcaoY = 1;
    }
    //Esquerda
    else if (keys.left.isDown) {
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