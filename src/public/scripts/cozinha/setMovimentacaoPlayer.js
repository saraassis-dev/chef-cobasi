// Função para configurar a movimentação do player na cena da cozinha
function settarMovimentacaoPlayer(scene) {
    scene.input.keyboard.createCursorKeys(); //cria as teclas W;A;S;D para movimentação

<<<<<<< HEAD
    createCharacterAnimations(scene); // Configura as animações do personagem
=======
    criarAnimacaoPersonagens(scene);
>>>>>>> felipe

    settarPersonagensCena(scene, scene.scale.width, scene.scale.height);

    scene.keys = configControls(this); 

    scene.player.play('frontIdle'); //começa o player com animação parado olhando para frente
    scene.pet.play('petIdle'); 
}