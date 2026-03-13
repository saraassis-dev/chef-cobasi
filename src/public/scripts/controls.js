// Velocidade padrão utilizada para movimentação do player e do pet
const defaultVelocity = 300;


// =====================
//      PRELOAD
// =====================
function preloadCharacters(scene) {

    // Pega do localStorage qual player foi escolhido anteriormente
    // Se não existir nenhum salvo, usa "homemBranco" como padrão
    localStorage.getItem('playerEscolhido') || "homemBranco";

    // Pega do localStorage qual pet foi escolhido
    // Se não existir, usa "dog" como padrão
    localStorage.getItem('petEscolhido') || "dog";
    

    // =====================
    // CARREGAMENTO DO PLAYER
    // =====================

    // Carrega a spritesheet do player
    // Uma spritesheet é uma imagem com vários frames para animação
    scene.load.spritesheet('player', `assets/Personagens/${'homemBranco'}.png`, {
        frameWidth: 200,   // largura de cada frame
        frameHeight: 200   // altura de cada frame
    });

    // =====================
    // CARREGAMENTO DO PET
    // =====================

    // Carrega a spritesheet do pet
    scene.load.spritesheet('pet', `assets/Personagens/${'dog'}.png`, {
        frameWidth: 200,   // largura de cada frame
        frameHeight: 200,  // altura de cada frame
    });
}


// =====================
//      ANIMAÇÕES
// =====================
function createCharacterAnimations(scene) {

    // =====================
    // ANIMAÇÕES DO PLAYER
    // =====================

    // Verifica se a animação já existe para evitar recriação
    if (!scene.anims.exists('frontIdle')) {

        // Animação parado olhando para frente
        scene.anims.create({
            key: 'frontIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
            frameRate: 1, // velocidade da animação
            repeat: -1    // repetir infinitamente
        });
    }

    // Animação andando para baixo
    if (!scene.anims.exists('walkDown')) {
        scene.anims.create({
            key: 'walkDown',
            frames: scene.anims.generateFrameNumbers('player', { start: 2, end: 3 }),
            frameRate: 5,
            repeat: -1
        });
    }

    // Parado olhando para trás
    if (!scene.anims.exists('backIdle')) {
        scene.anims.create({
            key: 'backIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 4, end: 4 }),
            frameRate: 1,
            repeat: -1
        });
    }

    // Andando para cima
    if (!scene.anims.exists('walkUp')) {
        scene.anims.create({
            key: 'walkUp',
            frames: scene.anims.generateFrameNumbers('player', { start: 5, end: 6 }),
            frameRate: 5,
            repeat: -1
        });
    }

    // Parado olhando para direita
    if (!scene.anims.exists('rightIdle')) {
        scene.anims.create({
            key: 'rightIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 7, end: 7 }),
            frameRate: 1,
            repeat: -1
        });
    }

    // Andando para direita
    // Frames personalizados para criar movimento mais fluido
    if (!scene.anims.exists('walkRight')) {
        scene.anims.create({
            key: 'walkRight',
            frames: scene.anims.generateFrameNumbers('player', { frames: [11, 12, 11, 10, 9, 8, 9, 10] }),
            frameRate: 8,
            repeat: -1
        });
    }


    // =====================
    // ANIMAÇÕES DO PET
    // =====================

    // Frame 1 = parado
    if (!scene.anims.exists('petIdle')) {
        scene.anims.create({
            key: 'petIdle',
            frames: [{ key: 'pet', frame: 1 }],
            frameRate: 1,
            repeat: -1
        });
    }

    // Frames andando
    if (!scene.anims.exists('petWalk')) {
        scene.anims.create({
            key: 'petWalk',
            frames: scene.anims.generateFrameNumbers('pet', { frames: [2, 3, 4, 3] }),
            frameRate: 8,
            repeat: -1
        });
    }
}


// =====================
//      CONTROLES
// =====================
function configControls(scene) {

    // Define as teclas WASD como controles do jogo
    return scene.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
    });
}


// =====================
//   AJUSTE DIAGONAL
// =====================
function normalizeVelocity(vx, vy, speed) {

    // Se estiver andando na diagonal
    if (vx !== 0 && vy !== 0) {

        // fator para evitar que diagonal fique mais rápida
        const diagonalFactor = Math.SQRT1_2;

        return {
            vx: vx * speed * diagonalFactor,
            vy: vy * speed * diagonalFactor
        };
    }

    // Movimento normal
    return {
        vx: vx * speed,
        vy: vy * speed
    };
}


// ====================
//     PET SEGUINDO
// ====================
function petSeguindo(pet, player) {

    // Distância para começar a seguir
    const startFollowDistance = 150;

    // Distância para parar de seguir
    const stopFollowDistance = 100;

    // Velocidade do pet
    const petSpeed = 300;

    // Se algum dos corpos não existir, cancela
    if (!pet.body || !player.body) return;

    // Memória de direção do pet
    if (pet.memoriaX === undefined) pet.memoriaX = 1;
    if (pet.memoriaY === undefined) pet.memoriaY = 1;

    // Estado de seguir
    if (pet.querSeguir === undefined) pet.querSeguir = false;

    // Diferença de posição entre player e pet
    let dx = player.x - pet.x;
    let dy = player.y - pet.y;

    // Distância entre os dois
    let distancia = Math.sqrt(dx * dx + dy * dy);

    // Decide se começa a seguir
    if (distancia > startFollowDistance) {
        pet.querSeguir = true;
    } 
    else if (distancia < stopFollowDistance) {
        pet.querSeguir = false;
    }

    // Se não precisa seguir, fica parado
    if (!pet.querSeguir) {
        pet.setVelocity(0);
        pet.setFlipX(false);
        pet.play('petIdle', true);
        return;
    }

    // Evita divisão por zero
    if (distancia === 0) distancia = 1;

    // Calcula direção normalizada
    let vx = (dx / distancia) * petSpeed;
    let vy = (dy / distancia) * petSpeed;

    // Atualiza memória de direção
    if (Math.abs(dx) > 8) pet.memoriaX = dx > 0 ? 1 : -1;
    if (Math.abs(dy) > 8) pet.memoriaY = dy > 0 ? 1 : -1;

    // Se bateu em parede lateral
    if (pet.body.blocked.left || pet.body.blocked.right) {

        vx = 0;

        if (Math.abs(dy) > 20) {
            pet.memoriaY = dy > 0 ? 1 : -1;
        }

        vy = petSpeed * pet.memoriaY;
    }

    // Se bateu em parede vertical
    if (pet.body.blocked.up || pet.body.blocked.down) {

        vy = 0;

        if (Math.abs(dx) > 20) {
            pet.memoriaX = dx > 0 ? 1 : -1;
        }

        vx = petSpeed * pet.memoriaX;
    }

    // Se travou em canto
    if (
        (pet.body.blocked.left || pet.body.blocked.right) &&
        (pet.body.blocked.up || pet.body.blocked.down)
    ) {
        vx = petSpeed * (dx > 0 ? -1 : 1);
        vy = petSpeed * (dy > 0 ? -1 : 1);
    }

    // Aplica velocidade
    pet.setVelocity(vx, vy);

    // Escolhe animação
    if (Math.abs(vx) > 0.1 || Math.abs(vy) > 0.1) {

        if (Math.abs(vx) > 0.1) {
            pet.setFlipX(vx < 0);
        }

        pet.play('petWalk', true);
    } 
    else {
        pet.play('petIdle', true);
    }
}


// =====================
// MOVIMENTO + ANIMAÇÃO
// =====================
function listeningControls(player, pet, keys) {

    // Zera completamente a velocidade do player antes de calcular o novo movimento
    // Isso evita que ele continue se movendo sozinho entre frames
    player.setVelocity(0);

    // Variáveis que armazenam direção do movimento
    // -1 = esquerda ou cima
    // 1 = direita ou baixo
    // 0 = parado
    let dirX = 0;
    let dirY = 0;

    // =====================
    // DETECÇÃO DAS TECLAS
    // =====================

    // Se tecla esquerda estiver pressionada
    if (keys.left.isDown) dirX = -1;

    // Se tecla direita estiver pressionada
    else if (keys.right.isDown) dirX = 1;

    // Se tecla cima estiver pressionada
    if (keys.up.isDown) dirY = -1;

    // Se tecla baixo estiver pressionada
    else if (keys.down.isDown) dirY = 1;

    // Verifica se existe movimento horizontal
    const movingHorizontal = dirX !== 0;

    // Verifica se existe movimento vertical
    const movingVertical = dirY !== 0;

    // ===========================
    // SE O PLAYER ESTÁ SE MOVENDO
    // ===========================
    if (movingHorizontal || movingVertical) {

        // Normaliza velocidade para evitar que diagonal fique mais rápida
        const velocity = normalizeVelocity(dirX, dirY, defaultVelocity);

        // Aplica velocidade ao player
        player.setVelocity(velocity.vx, velocity.vy);

        // ================================
        // PRIORIDADE PARA ANIMAÇÃO LATERAL
        // ================================

        if (movingHorizontal) {

            // Inverte sprite se estiver andando para esquerda
            player.setFlipX(dirX < 0);

            // Executa animação de andar lateral
            player.anims.play('walkRight', true);
        } 
        else if (movingVertical) {

            // Garante que sprite não esteja invertido
            player.setFlipX(false);

            // Se estiver indo para cima
            if (dirY < 0) {

                // Executa animação andando para cima
                player.anims.play('walkUp', true);
            } 
            else {

                // Executa animação andando para baixo
                player.anims.play('walkDown', true);
            }
        }
    } 
    else {

        // =====================
        //     PLAYER PARADO
        // =====================

        // Se existe uma animação atual
        if (player.anims.currentAnim) {

            // Se última animação foi subir
            if (player.anims.currentAnim.key === 'walkUp') {

                // Mostra sprite parado olhando para trás
                player.setFlipX(false);
                player.play('backIdle', true);
            } 

            // Se última animação foi descer
            else if (player.anims.currentAnim.key === 'walkDown') {

                // Mostra sprite parado olhando para frente
                player.setFlipX(false);
                player.play('frontIdle', true);
            } 

            // Se última animação foi lateral
            else if (player.anims.currentAnim.key === 'walkRight') {

                // Mostra sprite parado lateral
                player.play('rightIdle', true);
            } 

            // Caso padrão
            else {

                player.setFlipX(false);
                player.play('frontIdle', true);
            }
        } 
        else {

            // Caso não exista animação anterior
            player.setFlipX(false);
            player.play('frontIdle', true);
        }
    }

    // =====================
    //    ATUALIZA O PET
    // =====================

    // Se existir um pet no mapa
    if (pet) {

        // Executa função que faz o pet seguir o player
        petSeguindo(pet, player);
    }
}


// ===============================
//   SO O PET GANHA MOVIMENTACAO
// ===============================
function listeningControlsPet(pet, keys) {

    // Zera velocidade atual do pet
    pet.setVelocity(0);

    // Variáveis de direção
    let dirX = 0;
    let dirY = 0;

    // Detecta tecla esquerda
    if (keys.left.isDown) dirX = -1;

    // Detecta tecla direita
    else if (keys.right.isDown) dirX = 1;

    // Detecta tecla cima
    if (keys.up.isDown) dirY = -1;

    // Detecta tecla baixo
    else if (keys.down.isDown) dirY = 1;

    // Verifica movimento
    const movingHorizontal = dirX !== 0;
    const movingVertical = dirY !== 0;

    // Se pet estiver se movendo
    if (movingHorizontal || movingVertical) {

        // Ajusta velocidade para diagonal
        const velocity = normalizeVelocity(dirX, dirY, defaultVelocity);

        // Aplica velocidade ao pet
        pet.setVelocity(velocity.vx, velocity.vy);

        // Inverte sprite se estiver andando para esquerda
        if (movingHorizontal) {
            pet.setFlipX(dirX < 0);
        }

        // Executa animação andando
        pet.play('petWalk', true);
    } 
    else {

        // Se estiver parado
        pet.setVelocity(0);

        // Executa animação parado
        pet.play('petIdle', true);
    }
}


// ===================================
//   SO O PLAYER GANHA MOVIMENTACAO
// ===================================
function listeningControlsPlayer(player, keys) {

    // Zera velocidade atual
    player.setVelocity(0);

    let dirX = 0;
    let dirY = 0;

    // Detecta teclas
    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    const movingHorizontal = dirX !== 0;
    const movingVertical = dirY !== 0;

    // Se estiver se movendo
    if (movingHorizontal || movingVertical) {

        const velocity = normalizeVelocity(dirX, dirY, defaultVelocity);

        player.setVelocity(velocity.vx, velocity.vy);

        // Movimento lateral
        if (movingHorizontal) {

            player.setFlipX(dirX < 0);
            player.anims.play('walkRight', true);
        } 

        // Movimento vertical
        else if (movingVertical) {

            player.setFlipX(false);

            if (dirY < 0) {
                player.anims.play('walkUp', true);
            } 
            else {
                player.anims.play('walkDown', true);
            }
        }
    } 
    else {

        // Se estiver parado

        if (player.anims.currentAnim) {

            if (player.anims.currentAnim.key === 'walkUp') {

                player.setFlipX(false);
                player.play('backIdle', true);
            } 
            else if (player.anims.currentAnim.key === 'walkDown') {

                player.setFlipX(false);
                player.play('frontIdle', true);
            } 
            else if (player.anims.currentAnim.key === 'walkRight') {

                player.play('rightIdle', true);
            } 
            else {

                player.setFlipX(false);
                player.play('frontIdle', true);
            }
        } 
        else {

            player.setFlipX(false);
            player.play('frontIdle', true);
        }
    }
}


// ==========================
//   MOVIMENTO POR FUNCAO
// ==========================

// Move personagem para direita
function moveRight(character, pet) {

    // Aplica velocidade positiva no eixo X
    character.setVelocityX(defaultVelocity);

    // Garante que sprite não esteja invertido
    character.setFlipX(false);

    // Executa animação de andar lateral
    character.anims.play('walkRight', true);

    // Se existir pet, move junto
    if (pet) {
        pet.setVelocityX(defaultVelocity);
        pet.setFlipX(false);
        pet.play('petWalk', true);
    }
}


// Move personagem para esquerda
function moveLeft(character, pet) {

    // Velocidade negativa no eixo X
    character.setVelocityX(-defaultVelocity);

    // Inverte sprite
    character.setFlipX(true);

    // Usa mesma animação lateral
    character.anims.play('walkRight', true);

    // Se existir pet, move junto
    if (pet) {
        pet.setVelocityX(-defaultVelocity);
        pet.setFlipX(true);
        pet.play('petWalk', true);
    }
}


// Move personagem para cima
function moveUp(character, pet) {

    // Velocidade negativa no eixo Y
    character.setVelocityY(-defaultVelocity);

    character.setFlipX(false);

    // Animação de subir
    character.anims.play('walkUp', true);

    // Se existir pet, move junto
    if (pet) {
        pet.setVelocityY(-defaultVelocity);
        pet.play('petWalk', true);
    }
}


// Move personagem para baixo
function moveDown(character, pet) {

    // Velocidade positiva no eixo Y
    character.setVelocityY(defaultVelocity);

    character.setFlipX(false);

    // Animação de descer
    character.anims.play('walkDown', true);

    // Se existir pet, move junto
    if (pet) {
        pet.setVelocityY(defaultVelocity);
        pet.play('petWalk', true);
    }
}