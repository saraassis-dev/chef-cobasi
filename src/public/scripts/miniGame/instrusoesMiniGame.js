// ======================================
// PRELOAD DOS ELEMENTOS DE INSTRUÇÃO/UI
// ======================================
function preloadInstrusoesMiniGame(scene) {
    // botão (já existente)
    scene.load.image('seta', 'assets/icons/seta.png');

    // 👉 no futuro você adiciona aqui:
    // scene.load.image('fundoInstrucao', '...');
    // scene.load.image('iconeTeclado', '...');
}

// ==================
//      BOTAO
// ==================
function criarBotaoVoltarMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    scene.botaoVoltar = scene.add.image(width * 0.9, height * 0.85, 'seta')
        .setScrollFactor(0)
        .setDepth(7000)
        .setScale(0.7)
        .setInteractive({ useHandCursor: true });

    scene.botaoVoltar.on('pointerover', () => {
        scene.botaoVoltar.setScale(0.78);
    });

    scene.botaoVoltar.on('pointerout', () => {
        scene.botaoVoltar.setScale(0.7);
    });

    scene.botaoVoltar.on('pointerdown', () => {
        if (!scene.jogoIniciado) {
            iniciarJogoMiniGame(scene);
        } else if (scene.jogoEncerrado) {
            scene.hitboxObstaculos.clear(true, true);
            scene.hitboxColetaveis.clear(true, true);
            scene.objetosCenario = [];

            scene.scene.stop('miniGame');
            scene.scene.start('cozinha');
        }
    });
}

// =====================
//      INSTRUSOES
// =====================
function criarTelaInstrucaoMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    scene.jogoIniciado = false;

    scene.overlayInstrucao = scene.add.rectangle(
        width / 2,
        height / 2,
        width,
        height,
        0x000000,
        0.7
    ).setDepth(6000).setScrollFactor(0);

    scene.textoInstrucao = scene.add.text(
        width / 2,
        height * 0.15,
        'INSTRUÇÕES',
        {
            fontSize: '128px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001);

    scene.textoMovimento = scene.add.text(
        width / 2,
        height * 0.45,
        'Use A e D para se mover',
        {
            fontSize: '80px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001);

    let pet = scene.petEscolhido === 'cachorro' ? 'ossos' : 'ratos';

    scene.textoObjetivo = scene.add.text(
        width / 2,
        height * 0.7,
        `Desvie dos obstáculos e colete ${pet}`,
        {
            fontSize: '80px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001);
}

// =======================
//      INICIAR JOGO
// =======================
function iniciarJogoMiniGame(scene) {
    if (scene.jogoIniciado) return;

    scene.jogoIniciado = true;

    scene.overlayInstrucao.setVisible(false);
    scene.textoInstrucao.setVisible(false);
    scene.textoMovimento.setVisible(false);
    scene.textoObjetivo.setVisible(false);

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