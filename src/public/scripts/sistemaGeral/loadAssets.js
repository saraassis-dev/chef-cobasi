const ingredientes = [
    // Standard
    { nome: 'milhoMoidoStandard', nomeExibicao: 'Milho Moído', path: 'assets/ambient/moveis/cozinha/racaoStandard/milhoMoido.png', armario: 'standard', escala: 1.5  },
    { nome: 'fareloSojaStandard', nomeExibicao: 'Farelo de Soja', path: 'assets/ambient/moveis/cozinha/racaoStandard/fareloSoja.png', armario: 'standard', escala: 1.5 },
    { nome: 'fareloOssoStandard', nomeExibicao: 'Farelo de Osso', path: 'assets/ambient/moveis/cozinha/racaoStandard/fareloOsso.png', armario: 'standard', escala: 1.5 },
    { nome: 'farinhaViscerasFrangoStandard', nomeExibicao: 'Farinha de Vísceras de Frango', path: 'assets/ambient/moveis/cozinha/racaoStandard/farinhaViscerasFrango.png', armario: 'standard', escala: 1.5 },
    { nome: 'acucarStandard', nomeExibicao: 'Açúcar', path: 'assets/ambient/moveis/cozinha/racaoStandard/acucar.png', armario: 'standard' },
    { nome: 'gorduraFrangoStandard', nomeExibicao: 'Gordura de Frango', path: 'assets/ambient/moveis/cozinha/racaoStandard/gorduraFrango.png', armario: 'standard', escala: 0.8 },

    // Premium
    { nome: 'milhoMoidoPremium', nomeExibicao: 'Milho Moído', path: 'assets/ambient/moveis/cozinha/racaoPremium/milhoMoido.png', armario: 'premium', escala: 1.5 },
    { nome: 'gorduraFrangoPremium', nomeExibicao: 'Gordura de Frango', path: 'assets/ambient/moveis/cozinha/racaoPremium/gorduraFrango.png', armario: 'premium', escala: 0.8 },
    { nome: 'fibrasPremium', nomeExibicao: 'Fibras', path: 'assets/ambient/moveis/cozinha/racaoPremium/fibras.png', armario: 'premium' },
    { nome: 'farinhaViscerasFrangoPremium', nomeExibicao: 'Farinha de Vísceras de Frango', path: 'assets/ambient/moveis/cozinha/racaoPremium/farinhaViscerasFrango.png', armario: 'premium', escala: 1.5 },
    { nome: 'fareloCarnePremium', nomeExibicao: 'Farelo de Carne', path: 'assets/ambient/moveis/cozinha/racaoPremium/fareloCarne.png', armario: 'premium', escala: 1.5 },

    // Super Premium
    { nome: 'carneSuperPremium', nomeExibicao: 'Carne', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/carne.png', armario: 'superPremium' },
    { nome: 'farinhaViscerasFrangoSuperPremium', nomeExibicao: 'Farinha de Vísceras de Frango', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/farinhaViscerasFrango.png', armario: 'superPremium', escala: 1.5 },
    { nome: 'fibrasSuperPremium', nomeExibicao: 'Fibras', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/fibras.png', armario: 'superPremium' },
    { nome: 'mirtiloSuperPremium', nomeExibicao: 'Mirtilo', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/mirtilo.png', armario: 'superPremium' },
    { nome: 'salmaoCobasiSuperPremium', nomeExibicao: 'Salmão', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/salmaoCobasi.png', armario: 'superPremium' },
    { nome: 'vitaminasSuperPremium', nomeExibicao: 'Vitaminas', path: 'assets/ambient/moveis/cozinha/racaoSuperPremium/vitamina.png', armario: 'superPremium' }
];

// Função para carregar os ingredientes na fase da cozinha
const carregarAssetsCozinha = (scene) => {
    ingredientes.forEach(item => {
        scene.load.image(item.nome, item.path); // carrega cada ingrediente pelo nome
    });
}

// Adiciona os ingredientes na cena
const adicionarIngredientesCena = (scene, racaoAtual) => {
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
    const ingredientesAtuais = ingredientes.filter(i => i.armario === racaoAtual.tipo);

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
                interagivel: false,
                escala: ingredientesAtuais[index].escala || 1,
            }
        );

        // Inicialmente, os ingredientes começam invisíveis e depois aparecem suavemente
        novoIngredienteInterativo.setAlpha(0);
        scene.grupoIngredientesInseridos.push(novoIngredienteInterativo);
        scene.grupoInterativos.push(novoIngredienteInterativo);
    }

    // Faz os ingredientes aparecerem suavemente
    if (scene.grupoIngredientesInseridos.length > 0) {
        scene.tweens.add({
            targets: scene.grupoIngredientesInseridos,
            alpha: 1,
            duration: 200
        });
    }
}

const removerIngredientesCena = (scene, racaoAtual) => {
    if (scene.grupoIngredientesInseridos) {
        scene.grupoIngredientesInseridos.forEach(ingrediente => ingrediente.destroy()); // remove ingredientes atuais
        scene.grupoIngredientesInseridos = [];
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

            // Move o ingrediente para a posição correspondente na bancada
            ingrediente
                .setPosition(ingredientesPosicoesBancada[index].x, ingredientesPosicoesBancada[index].y)
                .setDepth(4)
                .setScale(1.3);
            ingrediente.podeInteragir = false;

            if (ingrediente.iconeE) {
                ingrediente.iconeE.setVisible(false);
            }
        }

        // Ativa a próxima etapa do tutorial da cozinha
        if (typeof scene.iniciarSequenciaIngredientes === 'function') {
            scene.iniciarSequenciaIngredientes();
        }
    }
}

// Função para precarregar todos os áudios do jogo
const carregarAudios = (scene) => {
    // Trilhas sonoras (Músicas de fundo)
    scene.load.audio('assets/sons/fundoCenas.mp3', 'assets/sons/fundoCenas.mp3');
    scene.load.audio('assets/sons/fundoLoja.mp3', 'assets/sons/fundoLoja.mp3');
    scene.load.audio('assets/sons/fundoMinigame.mp3', 'assets/sons/fundoMinigame.mp3');
    scene.load.audio('assets/sons/fundoDesfecho.mp3', 'assets/sons/fundoDesfecho.mp3');

    // Efeitos sonoros
    scene.load.audio('assets/sons/clickBotao.mp3', 'assets/sons/clickBotao.mp3');
    scene.load.audio('assets/sons/latido.mp3', 'assets/sons/latido.mp3');
    scene.load.audio('assets/sons/somGato.mp3', 'assets/sons/somGato.mp3');
    scene.load.audio('assets/sons/panelaCheia.mp3', 'assets/sons/panelaCheia.mp3');
}
