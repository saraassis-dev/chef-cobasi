// ======================================
// PRELOAD DOS ELEMENTOS DE INSTRUÇÃO/UI
// ======================================
function preloadInstrusoesMiniGame(scene) {
    scene.load.image('seta', 'assets/icons/seta.png');
    scene.load.image('teclaA', 'assets/icons/teclaA.png');
    scene.load.image('teclaD', 'assets/icons/teclaD.png');
    scene.load.image('iconArbusto', 'assets/ambient/parados/arbusto.png');
    scene.load.image('iconTronco', 'assets/ambient/parados/miniGame/tronco.png');
    scene.load.image('iconPedra', 'assets/ambient/parados/miniGame/pedra.png');
    scene.load.image('iconOsso', 'assets/ambient/parados/miniGame/osso.png');
    scene.load.image('iconRato', 'assets/ambient/parados/miniGame/rato.png');
    scene.load.image('iconEnergia', 'assets/icons/energia.png');
}

// ==================
//      BOTAO
// ==================
// Tamanho do Botao
const escalaSetaNormal = 0.7;
const escalaSetHover = 0.78;

function criarBotaoVoltarMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;


    scene.botaoVoltar = scene.add.image(width * 0.9, height * 0.85, 'seta')
        .setScrollFactor(0)
        .setDepth(7000)
        .setScale(escalaSetaNormal)
        .setTint(0xff0000); // vermelho

    scene.botaoVoltar.on('pointerover', () => {
        if (!scene.botaoVoltar.input || !scene.botaoVoltar.input.enabled) return;
        scene.botaoVoltar.setScale(escalaSetHover);
    });

    scene.botaoVoltar.on('pointerout', () => {
        if (!scene.botaoVoltar.input || !scene.botaoVoltar.input.enabled) return;
        scene.botaoVoltar.setScale(escalaSetaNormal);
    });

    scene.botaoVoltar.on('pointerdown', () => {
        if (!scene.jogoIniciado) {
            if (scene.paginaInstrucaoAtual === 1) {
                mostrarPaginaFuncionamentoMiniGame(scene);
            } else {
                iniciarJogoMiniGame(scene);
            }
        } else if (scene.jogoEncerrado) {
            scene.hitboxObstaculos.clear(true, true);
            scene.hitboxColetaveis.clear(true, true);
            scene.objetosCenario = [];

            scene.scene.stop('miniGame');
            scene.scene.start('cozinha');
        }
    });

    liberarBotaoVoltarMiniGame(scene, 5000);
}

function liberarBotaoVoltarMiniGame(scene, delay = 5000) {
    if (!scene.botaoVoltar) return;

    // estado inicial (vermelho e desativado)
    scene.botaoVoltar.setScale(escalaSetaNormal);
    scene.botaoVoltar.disableInteractive();
    scene.botaoVoltar.setTint(0xff0000);

    if (scene.timerLiberarBotaoVoltar) {
        scene.timerLiberarBotaoVoltar.remove(false);
    }

    scene.timerLiberarBotaoVoltar = scene.time.delayedCall(delay, () => {
        if (!scene.botaoVoltar) return;

        // volta ao normal
        scene.botaoVoltar.setScale(escalaSetaNormal);
        scene.botaoVoltar.clearTint();
        
        scene.botaoVoltar.setInteractive({
            useHandCursor: true,
            pixelPerfect: true,
            alphaTolerance: 1
        });
    });
}

// =====================
//      INSTRUCOES
// =====================
function criarTelaInstrucaoMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    scene.jogoIniciado = false;
    scene.paginaInstrucaoAtual = 1;

    scene.overlayInstrucao = scene.add.rectangle(
        width * 0.5,
        height * 0.5,
        width,
        height,
        0x000000,
        0.7
    ).setDepth(6000).setScrollFactor(0);

    scene.textoInstrucao = scene.add.text(
        width * 0.5,
        height * 0.1,
        'INSTRUÇÕES',
        {
            fontSize: '128px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);
    
    // ==============================
    // ELEMENTOS PAGINA 1 - CONTROLES
    // ==============================
    scene.textoMovimento = scene.add.text(
        width * 0.5,
        height * 0.2,
        'CONTROLES',
        {
            fontSize: '90px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    scene.iconeTeclaA = scene.add.image(
        width * 0.3,
        height * 0.52,
        'teclaA'
    ).setScale(2).setDepth(6001).setScrollFactor(0);

    scene.iconeTeclaD = scene.add.image(
        width * 0.7,
        height * 0.52,
        'teclaD'
    ).setScale(2).setDepth(6001).setScrollFactor(0);

    scene.textoTeclaA = scene.add.text(
        width * 0.3,
        height * 0.66,
        'MOVER PARA A ESQUERDA',
        {
            fontSize: '64px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    scene.textoTeclaD = scene.add.text(
        width * 0.7,
        height * 0.66,
        'MOVER PARA A DIREITA',
        {
            fontSize: '64px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    scene.textoContinuar = scene.add.text(
        width * 0.5,
        height * 0.88,
        'CLIQUE NA SETA PARA CONTINUAR',
        {
            fontSize: '42px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    // ==========================================
    // ELEMENTOS PAGINA 2 - FUNCIONAMENTO DO JOGO
    // ==========================================
    let pet = scene.petEscolhido === 'cachorro' ? 'OSSOS' : 'RATOS';

    scene.textoFuncionamentoTitulo = scene.add.text(
        width * 0.5,
        height * 0.2,
        'FUNCIONAMENTO',
        {
            fontSize: '90px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    // =====================
    //      COLETAVEIS
    // =====================
    scene.textoFuncionamentoColetavel = scene.add.text(
        width * 0.73,
        height * 0.3,
        `COLETE O MÁXIMO DE ${pet}`,
        {
            fontSize: '64px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font',
            wordWrap: { width: width - 220 }
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    if (pet == 'OSSOS'){
        scene.iconColetavel = scene.add.image(
            width * 0.75,
            height * 0.48,
            'iconOsso'
        ).setScale(4).setDepth(6001).setScrollFactor(0).setVisible(false);
    } else {
        scene.iconColetavel = scene.add.image(
            width * 0.73,
            height * 0.42,
            'iconRato'
        ).setScale(1.2).setDepth(6001).setScrollFactor(0).setVisible(false);
    }

    // =====================
    //          HUD
    // =====================
    scene.textoFuncionamentoEnergia1 = scene.add.text(
        width * 0.73,
        height * 0.55,
        `ANTES QUE A BARRA \nDE ENERGIA ACABE`,
        {
            fontSize: '64px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font',
            wordWrap: { width: width - 220 }
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    scene.iconEnergia = scene.add.image(
            width * 0.73,
            height * 0.68,
            'iconEnergia'
    ).setScale(0.7).setDepth(6001).setScrollFactor(0).setVisible(false);

    // =====================
    //      OBSTACULOS
    // =====================
    scene.textoFuncionamentoObstaculos = scene.add.text(
        width * 0.27,
        height * 0.3,
        `DESVIE DOS OBSTACULOS`,
        {
            fontSize: '64px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font',
            wordWrap: { width: width - 220 }
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);


    scene.iconArbusto = scene.add.image(
            width * 0.17,
            height * 0.5,
            'iconArbusto'
    ).setScale(1).setDepth(6001).setScrollFactor(0).setVisible(false);

    scene.iconPedra = scene.add.image(
            width * 0.37,
            height * 0.5,
            'iconPedra'
    ).setScale(1).setDepth(6001).setScrollFactor(0).setVisible(false);

    scene.iconTronco = scene.add.image(
            width * 0.27,
            height * 0.7,
            'iconTronco'
    ).setScale(2.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    scene.textoComecar = scene.add.text(
        width / 2,
        height * 0.88,
        'CLIQUE NA SETA PARA COMEÇAR',
        {
            fontSize: '42px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);
}

// ==================================
// MOSTRAR PAGINA 2 DAS INSTRUCOES
// ==================================
function mostrarPaginaFuncionamentoMiniGame(scene) {
    scene.paginaInstrucaoAtual = 2;
    scene.botaoVoltar.setScale(escalaSetaNormal);

    // esconde página 1
    scene.textoMovimento.setVisible(false);
    scene.iconeTeclaA.setVisible(false);
    scene.iconeTeclaD.setVisible(false);
    scene.textoTeclaA.setVisible(false);
    scene.textoTeclaD.setVisible(false);
    scene.textoContinuar.setVisible(false);

    // mostra página 2
    scene.textoFuncionamentoTitulo.setVisible(true);
    scene.textoFuncionamentoColetavel.setVisible(true);
    scene.textoFuncionamentoObstaculos.setVisible(true);
    scene.textoFuncionamentoEnergia1.setVisible(true);
    scene.textoComecar.setVisible(true);

    if (scene.iconColetavel) scene.iconColetavel.setVisible(true);
    scene.iconArbusto.setVisible(true);
    scene.iconPedra.setVisible(true);
    scene.iconTronco.setVisible(true);
    scene.iconEnergia.setVisible(true);

    liberarBotaoVoltarMiniGame(scene, 5000);
}

// =======================
//      INICIAR JOGO
// =======================
function iniciarJogoMiniGame(scene) {
    if (scene.jogoIniciado) return;

    scene.jogoIniciado = true;

    scene.overlayInstrucao.setVisible(false);

    if (scene.textoMovimento) scene.textoMovimento.setVisible(false);
    if (scene.iconeTeclaA) scene.iconeTeclaA.setVisible(false);
    if (scene.iconeTeclaD) scene.iconeTeclaD.setVisible(false);
    if (scene.textoTeclaA) scene.textoTeclaA.setVisible(false);
    if (scene.textoTeclaD) scene.textoTeclaD.setVisible(false);
    
    if (scene.textoInstrucao) scene.textoInstrucao.setVisible(false);
    if (scene.textoFuncionamentoTitulo) scene.textoFuncionamentoTitulo.setVisible(false);
    if (scene.textoFuncionamentoColetavel) scene.textoFuncionamentoColetavel.setVisible(false);
    if (scene.textoFuncionamentoObstaculos) scene.textoFuncionamentoObstaculos.setVisible(false);
    if (scene.textoFuncionamentoEnergia1) scene.textoFuncionamentoEnergia1.setVisible(false);
    if (scene.textoContinuar) scene.textoContinuar.setVisible(false);
    if (scene.textoComecar) scene.textoComecar.setVisible(false);

    if (scene.textoObjetivo) scene.textoObjetivo.setVisible(false);
    if (scene.iconColetavel) scene.iconColetavel.setVisible(false);
    if (scene.iconArbusto) scene.iconArbusto.setVisible(false);
    if (scene.iconPedra) scene.iconPedra.setVisible(false);
    if (scene.iconTronco) scene.iconTronco.setVisible(false);
    if (scene.iconEnergia) scene.iconEnergia.setVisible(false);

    scene.botaoVoltar.setVisible(false);
    scene.botaoVoltar.disableInteractive();

    scene.contadorEnergia = 0;

    scene.pet.play('petWalkMiniGame');
}

// =====================
//      GAME OVER
// =====================
function criarGameOverMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    scene.overlayPreto = scene.add.rectangle(
        width / 2,
        height / 2,
        width,
        height,
        0x000000,
        0.6
    ).setDepth(5000).setScrollFactor(0).setVisible(false);

    scene.textoGameOver = scene.add.text(
        width / 2,
        height / 2,
        '',
        {
            fontSize: '128px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(5001).setVisible(false);
}

// ======================
//      ENCERRAMENTO
// ======================
function encerrarJogoMiniGame(scene) {
    if (scene.jogoEncerrado) return;

    scene.jogoEncerrado = true;

    const tipo = gameState.tipoRacaoAtual;

    if (tipo === 'standard') {
        gameState.tipoRacaoAtual = 'premium';
        gameState.superPremiumConcluida = false;
    } else if (tipo === 'premium') {
        gameState.tipoRacaoAtual = 'superPremium';
        gameState.superPremiumConcluida = false;
    } else {
        gameState.superPremiumConcluida = true;
    }

    scene.overlayPreto.setVisible(true);
    scene.textoGameOver.setText(
        'FIM DE JOGO\n\nPontuação final: ' + scene.pontuacao
    );
    scene.textoGameOver.setVisible(true);

    scene.botaoVoltar.setVisible(true);
    scene.botaoVoltar.setInteractive({ useHandCursor: true });
}

// ==========================
//    INICIAR FIM DE JOGO
// ==========================
function iniciarFimDeJogoMiniGame(scene) {
    if (scene.jogoEncerrado || scene.fimDeJogoIniciando) return;

    scene.fimDeJogoIniciando = true;

    scene.velocidadeDescida = 0;
    scene.velocidadeLateral = 0;
    scene.proximoSpawn = Infinity;

    pararTweensHud(scene.hud);

    if (scene.timerVelocidade) {
        scene.timerVelocidade.remove(false);
        scene.timerVelocidade = null;
    }

    if (scene.keys) {
        scene.keys.A.reset();
        scene.keys.D.reset();
    }

    if (scene.pet && scene.pet.anims) {
        scene.pet.anims.stop();
    }

    if (scene.pet && scene.pet.body) {
        scene.pet.body.enable = false;
    }

    scene.objetosCenario.forEach(obj => {
        if (obj.body) obj.body.enable = false;
    });

    scene.time.delayedCall(30, () => {
        encerrarJogoMiniGame(scene);
    });
}