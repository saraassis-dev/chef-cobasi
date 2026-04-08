function getSelecaoInfos(scene) {
    // Busca os nomes salvos e aplica um fallback caso algo não tenha sido definido
    scene.nomePlayer = gameState.playerName || "Você";
    scene.nomePet = gameState.petName || "Pet";
    let tipoPet = gameState.pet || "cachorro";

    return {
        nomePlayer: scene.nomePlayer, // nome do jogador
        nomePet: scene.nomePet, // nome do pet
        tipoPet: tipoPet // tipo do pet (cachorro ou gato)
    };
}

function settarPersonagensCena(scene, width, height) {
    // Cria o pet já com física habilitada para colisões e movimentação
    // Cria o pet na cena com física usando a key nova carregada no controls.js
    scene.pet = scene.physics.add.sprite(width * 0.22, height * 0.9, 'pet').setScale(0.6);
    scene.pet.body.setAllowGravity(false);
    scene.pet.setCollideWorldBounds(true);

    //posicao da hitbox do pet
    scene.pet.body.setSize(135, 18);
    scene.pet.body.setOffset(48, 145);

    // Cria o player usando o mesmo padrão de posicionamento base do projeto
    // Cria o jogador na cena com física usando a key nova carregada no controls.js
    scene.player = scene.physics.add.sprite(width * 0.28, height * 0.9, 'player').setScale(1);
    scene.player.body.setAllowGravity(false); // desativa gravidade
    scene.player.setCollideWorldBounds(true); // impede sair da tela

    //posicao da hitbox do player
    scene.player.body.setSize(45, 20);
    scene.player.body.setOffset(80, 160);
}

