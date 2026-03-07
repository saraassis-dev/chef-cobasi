// Define uma constante com a velocidade padrão. 
// O personagem vai se mover a 200 pixels por segundo.
const defaultVelocity = 200;

// Função para configurar as teclas que o jogador vai usar.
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

// Função principal que "ouve" o teclado e deve ser chamada o tempo todo (no método update do Phaser). 
function listeningControls(player, pet, keys) {
    
    // Zera a velocidade do jogador. Isso garante que ele pare de andar 
    // imediatamente assim que você soltar a tecla.
    player.setVelocity(0);

    // Checa qual tecla está pressionada (isDown) e chama a função de movimento correspondente.
    if (keys.up.isDown) moveUp(player);
    if (keys.down.isDown) moveDown(player);
    if (keys.right.isDown) moveRight(player, pet);
    if (keys.left.isDown) moveLeft(player, pet);
}

// Função para mover para a direita.
function moveRight(character, pet) {
    // Garante que a imagem do personagem NÃO esteja invertida (olhando para a direita).
    character.setFlipX(false);
    // Se existir um pet, também garante que ele olhe para a direita.
    if (pet) pet.setFlipX(false);
    // Aplica a velocidade positiva no eixo X (anda para a direita).
    character.setVelocityX(defaultVelocity);
}

// Função para mover para a esquerda.
function moveLeft(character, pet) {
    // Inverte a imagem do personagem horizontalmente para ele "olhar" para a esquerda.
    character.setFlipX(true);
    // Se existir um pet, inverte ele também.
    if (pet) pet.setFlipX(true);
    // Aplica a velocidade negativa no eixo X (anda para a esquerda).
    character.setVelocityX(-defaultVelocity);
}

// Função para mover para cima.
function moveUp(character) {
    // Aplica velocidade negativa no eixo Y. 
    // Nota: Em desenvolvimento de jogos (como no Phaser), a coordenada Y=0 fica no topo da tela. 
    // Para ir para cima, você precisa diminuir o Y (por isso é negativo).
    character.setVelocityY(-defaultVelocity);
}

// Função para mover para baixo.
function moveDown(character) {
    // Aplica velocidade positiva no eixo Y (aumenta o Y para descer na tela).
    character.setVelocityY(defaultVelocity);
}