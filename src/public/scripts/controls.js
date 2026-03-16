// Velocidade padrão de movimentação do player e do pet
const velocidadePadrao = 300;


// =====================
//      PRELOAD
// =====================

const playerEscolhido = localStorage.getItem('playerEscolhido') || "homemBranco";
const petEscolhido = localStorage.getItem('petEscolhido') || "dog";

function preloadCharacters(scene) {
    // código está moccado afim de evitar problemas pois os pets e personagens não estão todos disponíveis para uso
    let playerEscolhido = "homemBranco";
    let petEscolhido = "dog";

    // Carrega a spritesheet do player
    scene.load.spritesheet('player', `assets/Personagens/${playerEscolhido}.png`, {
        frameWidth: 200,
        frameHeight: 200
    });

    // Carrega a spritesheet do pet
    scene.load.spritesheet('pet', `assets/Personagens/${petEscolhido}.png`, {
        frameWidth: 200,
        frameHeight: 200
    });
}


// =====================
//      ANIMAÇÕES
// =====================
function createCharacterAnimations(scene) {
    // =====================
    // ANIMAÇÕES DO PLAYER
    // =====================

    // Cria as animações do player apenas se ainda não existirem
    if (!scene.anims.exists('frontIdle')) {
        // Animação parado olhando para frente
        scene.anims.create({
            key: 'frontIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
            frameRate: 1,
            repeat: -1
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

    // Com o PET parado
    if (!scene.anims.exists('petIdle')) {
        scene.anims.create({
            key: 'petIdle',
            frames: [{ key: 'pet', frame: 1 }],
            frameRate: 1,
            repeat: -1
        });
    }

    // Com o PET andando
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
    // Mapeia as teclas WASD para as direções do jogo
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
    // Na diagonal, aplica fator (√0,5) para evitar velocidade maior que o normal
    if (vx !== 0 && vy !== 0) {
        const fatorDiagonal = Math.SQRT1_2;
        return {
            vx: vx * speed * fatorDiagonal,
            vy: vy * speed * fatorDiagonal
        };
    }

    return {
        vx: vx * speed,
        vy: vy * speed
    };
}


// ====================
//     PET SEGUINDO
// ====================
function petSeguindo(pet, player) {
    // Distâncias que controlam quando o pet começa e para de seguir
    const distanciaIniciarSeguir = 150;
    const distanciaParar = 100;
    const velocidadePet = 300;

    // Guarda: cancela se os corpos físicos não existirem
    if (!pet.body || !player.body) return;

    // Inicializa memória de direção e estado de seguir (apenas na primeira chamada)
    if (pet.memoriaX === undefined) pet.memoriaX = 1;
    if (pet.memoriaY === undefined) pet.memoriaY = 1;
    if (pet.querSeguir === undefined) pet.querSeguir = false;

    // Calcula diferença de posição e distância entre player e pet
    let dx = player.x - pet.x;
    let dy = player.y - pet.y;
    let distancia = Math.sqrt(dx * dx + dy * dy);

    // Ativa ou desativa o seguimento com base na distância
    if (distancia > distanciaIniciarSeguir) {
        pet.querSeguir = true;
    } else if (distancia < distanciaParar) {
        pet.querSeguir = false;
    }

    // Se não precisa seguir, fica parado na animação idle
    if (!pet.querSeguir) {
        pet.setVelocity(0);
        pet.setFlipX(false);
        pet.play('petIdle', true);
        return;
    }

    if (distancia === 0) distancia = 1; // Evita divisão por zero

    // Calcula vetor de direção normalizado e aplica a velocidade do pet
    let vx = (dx / distancia) * velocidadePet;
    let vy = (dy / distancia) * velocidadePet;

    // Atualiza memória de direção para contornar obstáculos
    if (Math.abs(dx) > 8) pet.memoriaX = dx > 0 ? 1 : -1;
    if (Math.abs(dy) > 8) pet.memoriaY = dy > 0 ? 1 : -1;

    // Desvio ao bater em parede lateral
    if (pet.body.blocked.left || pet.body.blocked.right) {
        vx = 0;
        if (Math.abs(dy) > 20) {
            pet.memoriaY = dy > 0 ? 1 : -1;
        }
        vy = velocidadePet * pet.memoriaY;
    }

    // Desvio ao bater em parede vertical
    if (pet.body.blocked.up || pet.body.blocked.down) {
        vy = 0;
        if (Math.abs(dx) > 20) {
            pet.memoriaX = dx > 0 ? 1 : -1;
        }
        vx = velocidadePet * pet.memoriaX;
    }

    // Se travou em canto, inverte direção para desbloquear
    if (
        (pet.body.blocked.left || pet.body.blocked.right) &&
        (pet.body.blocked.up || pet.body.blocked.down)
    ) {
        vx = velocidadePet * (dx > 0 ? -1 : 1);
        vy = velocidadePet * (dy > 0 ? -1 : 1);
    }

    pet.setVelocity(vx, vy);

    // Escolhe animação com base no movimento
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

    // dirX e dirY armazenam a direção: -1 (esq/cima), 0 (parado), 1 (dir/baixo)
    let dirX = 0;
    let dirY = 0;

    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    const emMovimento = dirX !== 0 || dirY !== 0;

    if (emMovimento) {

        // Normaliza a velocidade para evitar que a diagonal seja mais rápida
        const velocidade = normalizeVelocity(dirX, dirY, velocidadePadrao);
        player.setVelocity(velocidade.vx, velocidade.vy);

        // Prioridade: movimento lateral > vertical
        if (dirX !== 0) {
            player.setFlipX(dirX < 0);
            player.anims.play('walkRight', true);
        } else {
            player.setFlipX(false);
            player.anims.play(dirY < 0 ? 'walkUp' : 'walkDown', true);
        }

    } else {

        // Se não existe uma animação atual
        if (!player.anims.currentAnim) {
            player.setFlipX(false);
            player.play('frontIdle', true);
            return;
        }

        // Avalia a última animação executada
        switch (player.anims.currentAnim.key) {
            case 'walkUp':
                // Mostra sprite parado olhando para trás
                player.setFlipX(false);
                player.play('backIdle', true);
                break;

            case 'walkDown':
                // Mostra sprite parado olhando para frente
                player.setFlipX(false);
                player.play('frontIdle', true);
                break;

            case 'walkRight':
                // Mostra sprite parado lateral
                player.play('rightIdle', true);
                break;

            default:
                // Caso padrão (executa se nenhuma das anteriores for verdadeira)
                player.setFlipX(false);
                player.play('frontIdle', true);
                break;
        }
    }

    // Atualiza o pet para seguir o player
    if (pet) {
        // Executa função que faz o pet seguir o player
        petSeguindo(pet, player);
    }
}


// ===============================
//   SÓ O PET GANHA MOVIMENTAÇÃO
// ===============================
function listeningControlsPet(pet, keys) {
    pet.setVelocity(0);

    let dirX = 0;
    let dirY = 0;

    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    if (dirX !== 0 || dirY !== 0) {
        const velocidade = normalizeVelocity(dirX, dirY, velocidadePadrao);
        pet.setVelocity(velocidade.vx, velocidade.vy);
        if (dirX !== 0) pet.setFlipX(dirX < 0);
        pet.play('petWalk', true);
    } else {
        pet.setVelocity(0);
        pet.play('petIdle', true);
    }
}


// ===================================
//   SÓ O PLAYER GANHA MOVIMENTAÇÃO
// ===================================
function listeningControlsPlayer(player, keys) {
    // Zera a velocidade atual
    player.setVelocity(0);

    let dirX = 0;
    let dirY = 0;

    // Controle de movimentação associada às teclas
    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    if (dirX !== 0 || dirY !== 0) {

        // Se estiver se movendo
        if (movingHorizontal || movingVertical) {
            const velocidade = normalizeVelocity(dirX, dirY, velocidadePadrao);
            player.setVelocity(velocidade.vx, velocidade.vy);

            if (dirX !== 0) {
                player.setFlipX(dirX < 0);
                player.anims.play('walkRight', true);
            } else {
                player.setFlipX(false);
                player.anims.play(dirY < 0 ? 'walkUp' : 'walkDown', true);
            }
        }
        else {
            const currentKey = player.anims.currentAnim?.key;
            let nextAnim = 'frontIdle';

            switch (currentKey) {
                case 'walkUp': nextAnim = 'backIdle'; break;
                case 'walkRight': nextAnim = 'rightIdle'; break;
                // O walkDown já cai no padrão 'frontIdle', então não precisa de um case extra
            }

            // Só desvira o sprite se não estiver olhando para o lado
            if (nextAnim !== 'rightIdle') {
                player.setFlipX(false);
            }

            player.play(nextAnim, true);
        }
    }

}
// ==========================
//   MOVIMENTO POR FUNÇÃO
// ==========================

// Move personagem para direita (player e pet juntos)
function moveRight(player, pet) {
    player.setVelocityX(velocidadePadrao);
    player.setFlipX(false);
    player.anims.play('walkRight', true);

    if (pet) {
        pet.setVelocityX(velocidadePadrao);
        pet.setFlipX(false);
        pet.play('petWalk', true);
    }
}

// Move personagem para esquerda (player e pet juntos)
function moveLeft(player, pet) {
    player.setVelocityX(-velocidadePadrao);
    player.setFlipX(true);
    player.anims.play('walkRight', true);

    if (pet) {
        pet.setVelocityX(-velocidadePadrao);
        pet.setFlipX(true);
        pet.play('petWalk', true);
    }
}

// Move personagem para cima (player e pet juntos)
function moveUp(character, pet) {
    character.setVelocityY(-velocidadePadrao);
    character.setFlipX(false);
    character.anims.play('walkUp', true);

    if (pet) {
        pet.setVelocityY(-velocidadePadrao);
        pet.play('petWalk', true);
    }
}

// Move personagem para baixo (player e pet juntos)
function moveDown(character, pet) {
    character.setVelocityY(velocidadePadrao);
    character.setFlipX(false);
    character.anims.play('walkDown', true);

    if (pet) {
        pet.setVelocityY(velocidadePadrao);
        pet.play('petWalk', true);
    }
}