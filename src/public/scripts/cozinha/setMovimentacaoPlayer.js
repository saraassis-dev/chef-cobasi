function settarMovimentacaoPlayer(scene) {
    scene.input.keyboard.createCursorKeys();

    criarAnimacaoPersonagens(scene);

    settarPersonagensCena(scene, scene.scale.width, scene.scale.height);

    scene.keys = configControls(this);

    scene.player.play('frontIdle');
    scene.pet.play('petIdle');
}