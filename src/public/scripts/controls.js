const defaultVelocity = 300;


// =====================
//      PRELOAD
// =====================
function preloadCharacters(scene) {
    const playerEscolhido = localStorage.getItem('playerEscolhido') || "HomemBranco";
    const petEscolhido = localStorage.getItem('petEscolhido') || "knight_dog";

    console.log(playerEscolhido);
    console.log(petEscolhido);
    

    // PLAYER - uma única spritesheet dinâmica
    scene.load.spritesheet('player', `assets/Personagens/${'homemBranco'}.png`, {
        frameWidth: 200,
        frameHeight: 200
    });

    // PET - uma única spritesheet dinâmica
    scene.load.spritesheet('pet', `assets/Personagens/${'dog'}.png`, {
        frameWidth: 200,
        frameHeight: 200,
    });
}


// =====================
//      ANIMAÇÕES
// =====================
function createCharacterAnimations(scene) {
    // PLAYER
    if (!scene.anims.exists('frontIdle')) {
        scene.anims.create({
            key: 'frontIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
            frameRate: 1,
            repeat: -1
        });
    }

    if (!scene.anims.exists('walkDown')) {
        scene.anims.create({
            key: 'walkDown',
            frames: scene.anims.generateFrameNumbers('player', { start: 2, end: 3 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!scene.anims.exists('backIdle')) {
        scene.anims.create({
            key: 'backIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 4, end: 4 }),
            frameRate: 1,
            repeat: -1
        });
    }

    if (!scene.anims.exists('walkUp')) {
        scene.anims.create({
            key: 'walkUp',
            frames: scene.anims.generateFrameNumbers('player', { start: 5, end: 6 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!scene.anims.exists('rightIdle')) {
        scene.anims.create({
            key: 'rightIdle',
            frames: scene.anims.generateFrameNumbers('player', { start: 7, end: 7 }),
            frameRate: 1,
            repeat: -1
        });
    }

    if (!scene.anims.exists('walkRight')) {
        scene.anims.create({
            key: 'walkRight',
            frames: scene.anims.generateFrameNumbers('player', { frames: [11, 12, 11, 10, 9, 8, 9, 10] }),
            frameRate: 8,
            repeat: -1
        });
    }

    // PET
    // 1 = parado
    // 2,3,4,3 = andando
    if (!scene.anims.exists('petIdle')) {
        scene.anims.create({
            key: 'petIdle',
            frames: [{ key: 'pet', frame: 1 }],
            frameRate: 1,
            repeat: -1
        });
    }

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
    if (vx !== 0 && vy !== 0) {
        const diagonalFactor = Math.SQRT1_2;

        return {
            vx: vx * speed * diagonalFactor,
            vy: vy * speed * diagonalFactor
        };
    }

    return {
        vx: vx * speed,
        vy: vy * speed
    };
}


// ====================
//     Pet seguindo
// ====================
function petSeguindo(pet, player) {
    const startFollowDistance = 150;
    const stopFollowDistance = 100;
    const petSpeed = 300;

    if (!pet.body || !player.body) return;

    if (pet.memoriaX === undefined) pet.memoriaX = 1;
    if (pet.memoriaY === undefined) pet.memoriaY = 1;
    if (pet.querSeguir === undefined) pet.querSeguir = false;

    let dx = player.x - pet.x;
    let dy = player.y - pet.y;
    let distancia = Math.sqrt(dx * dx + dy * dy);

    if (distancia > startFollowDistance) {
        pet.querSeguir = true;
    } else if (distancia < stopFollowDistance) {
        pet.querSeguir = false;
    }

    if (!pet.querSeguir) {
        pet.setVelocity(0);
        pet.setFlipX(false);
        pet.play('petIdle', true);
        return;
    }

    if (distancia === 0) distancia = 1;

    let vx = (dx / distancia) * petSpeed;
    let vy = (dy / distancia) * petSpeed;

    if (Math.abs(dx) > 8) pet.memoriaX = dx > 0 ? 1 : -1;
    if (Math.abs(dy) > 8) pet.memoriaY = dy > 0 ? 1 : -1;

    if (pet.body.blocked.left || pet.body.blocked.right) {
        vx = 0;

        if (Math.abs(dy) > 20) {
            pet.memoriaY = dy > 0 ? 1 : -1;
        }

        vy = petSpeed * pet.memoriaY;
    }

    if (pet.body.blocked.up || pet.body.blocked.down) {
        vy = 0;

        if (Math.abs(dx) > 20) {
            pet.memoriaX = dx > 0 ? 1 : -1;
        }

        vx = petSpeed * pet.memoriaX;
    }

    if (
        (pet.body.blocked.left || pet.body.blocked.right) &&
        (pet.body.blocked.up || pet.body.blocked.down)
    ) {
        vx = petSpeed * (dx > 0 ? -1 : 1);
        vy = petSpeed * (dy > 0 ? -1 : 1);
    }

    pet.setVelocity(vx, vy);

    if (Math.abs(vx) > 0.1 || Math.abs(vy) > 0.1) {
        if (Math.abs(vx) > 0.1) {
            pet.setFlipX(vx < 0);
        }
        pet.play('petWalk', true);
    } else {
        pet.play('petIdle', true);
    }
}


// =====================
// MOVIMENTO + ANIMAÇÃO
// =====================
function listeningControls(player, pet, keys) {
    player.setVelocity(0);

    let dirX = 0;
    let dirY = 0;

    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    const movingHorizontal = dirX !== 0;
    const movingVertical = dirY !== 0;

    if (movingHorizontal || movingVertical) {
        const velocity = normalizeVelocity(dirX, dirY, defaultVelocity);
        player.setVelocity(velocity.vx, velocity.vy);

        // prioridade para animação lateral nas diagonais
        if (movingHorizontal) {
            player.setFlipX(dirX < 0);
            player.anims.play('walkRight', true);
        } else if (movingVertical) {
            player.setFlipX(false);

            if (dirY < 0) {
                player.anims.play('walkUp', true);
            } else {
                player.anims.play('walkDown', true);
            }
        }
    } else {
        if (player.anims.currentAnim) {
            if (player.anims.currentAnim.key === 'walkUp') {
                player.setFlipX(false);
                player.play('backIdle', true);
            } else if (player.anims.currentAnim.key === 'walkDown') {
                player.setFlipX(false);
                player.play('frontIdle', true);
            } else if (player.anims.currentAnim.key === 'walkRight') {
                player.play('rightIdle', true);
            } else {
                player.setFlipX(false);
                player.play('frontIdle', true);
            }
        } else {
            player.setFlipX(false);
            player.play('frontIdle', true);
        }
    }

    if (pet) {
        petSeguindo(pet, player);
    }
}


// ===============================
//   Só o pet ganha movimentação
// ===============================
function listeningControlsPet(pet, keys) {
    pet.setVelocity(0);

    let dirX = 0;
    let dirY = 0;

    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    const movingHorizontal = dirX !== 0;
    const movingVertical = dirY !== 0;

    if (movingHorizontal || movingVertical) {
        const velocity = normalizeVelocity(dirX, dirY, defaultVelocity);
        pet.setVelocity(velocity.vx, velocity.vy);

        if (movingHorizontal) {
            pet.setFlipX(dirX < 0);
        }

        pet.play('petWalk', true);
    } else {
        pet.setVelocity(0);
        pet.play('petIdle', true);
    }
}


// ===================================
//   Só o player ganha movimentação
// ===================================
function listeningControlsPlayer(player, keys) {
    player.setVelocity(0);

    let dirX = 0;
    let dirY = 0;

    if (keys.left.isDown) dirX = -1;
    else if (keys.right.isDown) dirX = 1;

    if (keys.up.isDown) dirY = -1;
    else if (keys.down.isDown) dirY = 1;

    const movingHorizontal = dirX !== 0;
    const movingVertical = dirY !== 0;

    if (movingHorizontal || movingVertical) {
        const velocity = normalizeVelocity(dirX, dirY, defaultVelocity);
        player.setVelocity(velocity.vx, velocity.vy);

        if (movingHorizontal) {
            player.setFlipX(dirX < 0);
            player.anims.play('walkRight', true);
        } else if (movingVertical) {
            player.setFlipX(false);

            if (dirY < 0) {
                player.anims.play('walkUp', true);
            } else {
                player.anims.play('walkDown', true);
            }
        }
    } else {
        if (player.anims.currentAnim) {
            if (player.anims.currentAnim.key === 'walkUp') {
                player.setFlipX(false);
                player.play('backIdle', true);
            } else if (player.anims.currentAnim.key === 'walkDown') {
                player.setFlipX(false);
                player.play('frontIdle', true);
            } else if (player.anims.currentAnim.key === 'walkRight') {
                player.play('rightIdle', true);
            } else {
                player.setFlipX(false);
                player.play('frontIdle', true);
            }
        } else {
            player.setFlipX(false);
            player.play('frontIdle', true);
        }
    }
}


// ==========================
// Movimento por funções
// ==========================
function moveRight(character, pet) {
    character.setVelocityX(defaultVelocity);
    character.setFlipX(false);
    character.anims.play('walkRight', true);

    if (pet) {
        pet.setVelocityX(defaultVelocity);
        pet.setFlipX(false);
        pet.play('petWalk', true);
    }
}

function moveLeft(character, pet) {
    character.setVelocityX(-defaultVelocity);
    character.setFlipX(true);
    character.anims.play('walkRight', true);

    if (pet) {
        pet.setVelocityX(-defaultVelocity);
        pet.setFlipX(true);
        pet.play('petWalk', true);
    }
}

function moveUp(character, pet) {
    character.setVelocityY(-defaultVelocity);
    character.setFlipX(false);
    character.anims.play('walkUp', true);

    if (pet) {
        pet.setVelocityY(-defaultVelocity);
        pet.play('petWalk', true);
    }
}

function moveDown(character, pet) {
    character.setVelocityY(defaultVelocity);
    character.setFlipX(false);
    character.anims.play('walkDown', true);

    if (pet) {
        pet.setVelocityY(defaultVelocity);
        pet.play('petWalk', true);
    }
}