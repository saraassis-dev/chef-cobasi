const ingredientes = [
    // Standard
    { nome: 'milhoMoido', path: 'assets/ambient/moveis/cozinha/racaoStandard/milhoMoido.png', armario: 'standard' },
    { nome: 'fareloSoja', path: 'assets/ambient/moveis/cozinha/racaoStandard/fareloSoja.png', armario: 'standard' },
    { nome: 'fareloOsso', path: 'assets/ambient/moveis/cozinha/racaoStandard/fareloOsso.png', armario: 'standard' },
    { nome: 'farinhaVisserasFrango', path: 'assets/ambient/moveis/cozinha/racaoStandard/FarinhaVisserasDeFrango.png', armario: 'standard' },
    { nome: 'acucar', path: 'assets/ambient/moveis/cozinha/racaoStandard/acucar.png', armario: 'standard' },
    { nome: 'gorduraFrango', path: 'assets/ambient/moveis/cozinha/racaoStandard/gorduraFrango.png', armario: 'standard' },

    // Premium
    { nome: 'milhoMoidoPremium', path: 'assets/ambient/moveis/cozinha/racaoPremium/milhoMoido.png', armario: 'premium' },
    { nome: 'gorduraFrangoPremium', path: 'assets/ambient/moveis/cozinha/racaoPremium/gorduraFrango.png', armario: 'premium' },
    { nome: 'fibrasPremium', path: 'assets/ambient/moveis/cozinha/racaoPremium/fibras.png', armario: 'premium' },
    { nome: 'farinhaVisserasFrangoPremium', path: 'assets/ambient/moveis/cozinha/racaoPremium/farinhaVisserasFrango.png', armario: 'premium' },
    { nome: 'fareloCarnePremium', path: 'assets/ambient/moveis/cozinha/racaoPremium/fareloCarne.png', armario: 'premium' },

    // Super Premium
    { nome: 'carne', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/carne.png', armario: 'superPremium' },
    { nome: 'FarinhaVisserasDeFrango', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/FarinhaVisserasDeFrango.png', armario: 'superPremium' },
    { nome: 'fibras', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/fibras.png', armario: 'superPremium' },
    { nome: 'mirtilo', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/mirtilo.png', armario: 'superPremium' },
    { nome: 'salmaoCobasi', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/salmaoCobasi.png', armario: 'superPremium' },
    { nome: 'vitaminas', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/vitamina.png', armario: 'superPremium' }
];

const carregarAssetsCozinha = (scene) => {
    ingredientes.forEach(item => {
        scene.load.image(item.nome, item.path); // Usando
    });
}

// Adiciona os ingredientes na cena
const cozinhaAddIngredientesNaCena = (scene, racaoAtual) => {
    scene.grupoIngredientesInseridos = [];
    // Pega as posições padrões no armário para inserção dos ingredientes
    const ingredientesPosicoesIniciais = [
        { x: racaoAtual.armario.xPos - 85, y: racaoAtual.armario.yPos - 25 },
        { x: racaoAtual.armario.xPos - 30, y: racaoAtual.armario.yPos - 25 },
        { x: racaoAtual.armario.xPos + 20, y: racaoAtual.armario.yPos - 25 },
        { x: racaoAtual.armario.xPos - 80, y: racaoAtual.armario.yPos + 60 },
        { x: racaoAtual.armario.xPos - 20, y: racaoAtual.armario.yPos + 60 },
        { x: racaoAtual.armario.xPos + 40, y: racaoAtual.armario.yPos + 60 }
    ];

    // Filtra os ingredientes que são do tipo da racao atual
    const ingredientesAtuais = ingredientes.filter(i => i.armario == racaoAtual.tipo);

    for (let index = 0; index < ingredientesAtuais.length; index++) {
        // Cria um novo sprite da classe IngredienteInterativo, com hitbox e sistema de interação
        let novoIngredienteInterativo = new IngredienteInterativo(
            scene,
            // Salva a posição disponível dentro do armário
            ingredientesPosicoesIniciais[index].x,
            ingredientesPosicoesIniciais[index].y,
            // Salva a textura do elemento
            ingredientesAtuais[index].nome,
            // Dados de configuração do elemento;sprite
            {
                xPos: ingredientesPosicoesIniciais[index].x,
                yPos: ingredientesPosicoesIniciais[index].y,
                interagivel: false
            }
        );

        scene.grupoIngredientesInseridos.push(novoIngredienteInterativo);
        scene.grupoInterativos.push(novoIngredienteInterativo);
    }

    scene.tweens.add({
        targets: [scene.spriteMilho, scene.spriteFareloOsso, scene.spriteFareloSoja, scene.spriteAcucar, scene.spriteFarinhaVisserasFrango],
        alpha: 1,
        duration: 200
    });
}

const cozinhaRemoveIngredientesNaCena = (scene, racaoAtual) => {
    if (scene.spriteMilho) {
        scene.spriteMilho.destroy();
        scene.spriteFareloOsso.destroy();
        scene.spriteFareloSoja.destroy();
        scene.spriteAcucar.destroy();
        scene.spriteFarinhaVisserasFrango.destroy();
    }
}

// Move os ingredientes atuais para a bancada
const mudarPosicaoIngredientes = (scene) => {
    // array de posições pré-definidas para posicionamento na bancada
    const ingredientesPosicoesBancada = [
        { x: 1250, y: 930 },
        { x: 1350, y: 930 },
        { x: 1450, y: 930 },
        { x: 1550, y: 930 },
        { x: 1650, y: 930 },
        { x: 1750, y: 930 },
    ];

    // Move os ingredientes atuais para a bancada baseado nas posições pré-definidas
    if (scene.grupoIngredientesInseridos) {
        for (let index = 0; index < scene.grupoIngredientesInseridos.length; index++) {
            const ingrediente = scene.grupoIngredientesInseridos[index];

            ingrediente
                .setPosition(ingredientesPosicoesBancada[index].x, ingredientesPosicoesBancada[index].y)
                .setDepth(4);
            ingrediente.tornarInteragivel();
        }
    }
}