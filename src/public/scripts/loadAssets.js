const ingredientes = [
    { nome: 'milhoMoido', path: 'assets/ambient/parados/cozinha/racaoStandard/milhoMoido.png' },
    { nome: 'fareloSoja', path: 'assets/ambient/parados/cozinha/racaoStandard/fareloSoja.png' },
    { nome: 'fareloOsso', path: 'assets/ambient/parados/cozinha/racaoStandard/fareloOsso.png' },
    { nome: 'farinhaVisserasFrango', path: 'assets/ambient/parados/cozinha/racaoStandard/FarinhaVisserasDeFrango.png' },
    { nome: 'acucar', path: 'assets/ambient/parados/cozinha/racaoStandard/acucar.png' },
];

const carregarAssetsCozinha = (scene) => {
    ingredientes.forEach(item => {
        scene.load.image(item.nome, item.path); // Usando
    });
}

const cozinhaAddIngredientesNaCena = (scene, racaoAtual) => {
    console.log(racaoAtual);

    scene.spriteMilho = scene.add.sprite(racaoAtual.armario.xPos - 80, racaoAtual.armario.yPos - 25, 'milhoMoido')
        .setDepth(1)
        .setScale(0.15)
        .setAlpha(0);

    scene.tweens.add({
        targets: scene.spriteMilho,
        alpha: 1,
        duration: 200
    });

    // racaoAtual.spriteMilho = item;
}

const cozinhaRemoveIngredientesNaCena = (scene, racaoAtual) => {
    if (scene.spriteMilho) {
        // console.log("ENTROU");

        scene.spriteMilho.destroy();
    }
    // console.log('FORA');
}