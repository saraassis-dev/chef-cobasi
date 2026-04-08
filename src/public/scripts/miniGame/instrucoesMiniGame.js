// preload dos elementos de instrução e interface
function preloadInstrusoesMiniGame(scene) {
    scene.load.image('seta', 'assets/icons/seta.png'); // carrega imagem da seta de navegação
    scene.load.image('teclaA', 'assets/icons/teclaA.png'); // carrega imagem da tecla A
    scene.load.image('teclaD', 'assets/icons/teclaD.png'); // carrega imagem da tecla D
    scene.load.image('iconArbusto', 'assets/ambient/parados/arbusto.png'); // carrega ícone do arbusto
    scene.load.image('iconTronco', 'assets/ambient/parados/miniGame/tronco.png'); // carrega ícone do tronco
    scene.load.image('iconPedra', 'assets/ambient/parados/miniGame/pedra.png'); // carrega ícone da pedra
    scene.load.image('iconOsso', 'assets/ambient/parados/miniGame/osso.png'); // carrega ícone do osso
    scene.load.image('iconRato', 'assets/ambient/parados/miniGame/rato.png'); // carrega ícone do rato
    scene.load.image('iconEnergia', 'assets/icons/energia.png'); // carrega ícone da energia
}


// BOTÃO
// tamanho do botão
const escalaSetaNormal = 0.7; // escala padrão do botão
const escalaSetHover = 0.78; // escala usada ao passar o mouse

// Define o delay do botão baseado no tipo de ração


function obterDelayInstrucaoMiniGame() {
    const tipoRacaoAtual = gameState.tipoRacaoAtual;
    
    // Standard: 3 segundos de bloqueio
    if (tipoRacaoAtual === 'standard') {
        return 3000; // 3 segundos
    }
    // Premium e SuperPremium: 0 segundos
    return 0; // sem delay
}

function criarBotaoVoltarMiniGame(scene) {
    const width = scene.scale.width; // largura da tela
    const height = scene.scale.height; // altura da tela


    scene.botaoVoltar = scene.add.image(width * 0.9, height * 0.85, 'seta')
        .setScrollFactor(0) // fixa na câmera
        .setDepth(7000)
        .setScale(escalaSetaNormal) // aplica escala padrão
        .setTint(0xff0000); // deixa botão vermelho enquanto estiver bloqueado

    scene.botaoVoltar.on('pointerover', () => {
        if (!scene.botaoVoltar.input || !scene.botaoVoltar.input.enabled) return; // impede hover se botão estiver desativado
        scene.botaoVoltar.setScale(escalaSetHover); // aumenta botão no hover
    });

    scene.botaoVoltar.on('pointerout', () => {
        if (!scene.botaoVoltar.input || !scene.botaoVoltar.input.enabled) return; // impede ação se botão estiver desativado
        scene.botaoVoltar.setScale(escalaSetaNormal); // volta escala normal ao sair do hover
    });

    scene.botaoVoltar.on('pointerdown', () => {
        if (!scene.jogoIniciado) {
            if (scene.paginaInstrucaoAtual === 1) { // se estiver na primeira página das instruções
                mostrarPaginaFuncionamentoMiniGame(scene); // avança para segunda página
            } else {
                iniciarJogoMiniGame(scene); // inicia o mini game
            }
        } else if (scene.jogoEncerrado) {

            // Percorre todos os objetos visuais do cenário (obstáculos + coletáveis)
            scene.objetosCenario.forEach(obj => {
                if (!obj) return; // segurança para evitar erro

                // Se o objeto tiver uma hitbox separada (caso do osso, pedra, arbusto)
                if (obj.hitboxMatter) {
                    scene.matter.world.remove(obj.hitboxMatter); // remove a hitbox do mundo físico
                }

                // Se for um objeto Matter direto (caso do rato ou tronco)
                else if (obj.body) {
                    scene.matter.world.remove(obj.body); // remove o body do mundo físico
                }

                // Remove o sprite/visual da tela
                if (obj.destroy) {
                    obj.destroy();
                }
            });

            // Limpa os arrays de controle
            scene.hitboxObstaculos = []; // limpa referências de hitboxes de obstáculos
            scene.hitboxColetaveis = []; // limpa referências de hitboxes de coletáveis
            scene.objetosCenario = [];   // limpa todos os objetos ativos da cena

            // Reinicia a cena indo para a cozinha
            scene.scene.stop('miniGame');
            scene.scene.start('cozinha');
        }
    });

    liberarBotaoVoltarMiniGame(scene, obterDelayInstrucaoMiniGame()); // libera o botão após alguns segundos
}

function liberarBotaoVoltarMiniGame(scene, delay = 0) { // define delay padrão como 0
    if (!scene.botaoVoltar) return;

    // estado inicial (vermelho e desativado)
    scene.botaoVoltar.setScale(escalaSetaNormal);
    scene.botaoVoltar.disableInteractive(); // desativa interação temporariamente
    scene.botaoVoltar.setTint(0xff0000); // mantém botão vermelho enquanto bloqueado

    if (scene.timerLiberarBotaoVoltar) {
        scene.timerLiberarBotaoVoltar.remove(false); // remove timer anterior se existir
    }

    scene.timerLiberarBotaoVoltar = scene.time.delayedCall(delay, () => {
        if (!scene.botaoVoltar) return;

        // volta ao normal
        scene.botaoVoltar.setScale(escalaSetaNormal);
        scene.botaoVoltar.clearTint(); // remove coloração vermelha

        scene.botaoVoltar.setInteractive({
            useHandCursor: true,  // mostra cursor de clique
            pixelPerfect: true, // ativa clique pixel perfect
            alphaTolerance: 1  // define tolerância mínima de alfa
        });
    });
}

// INSTRUÇÕES
function criarTelaInstrucaoMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    scene.jogoIniciado = false;
    scene.paginaInstrucaoAtual = 1; // começa na primeira página de instrução

    // cria fundo escuro sobre a tela
    scene.overlayInstrucao = scene.add.rectangle(
        width * 0.5,
        height * 0.5,
        width,
        height,
        0x000000,
        0.7
    ).setDepth(6000).setScrollFactor(0);

    // cria título da tela de instruções
    scene.textoInstrucao = scene.add.text(
        width * 0.5,
        height * 0.1,
        'INSTRUÇÕES',
        {
            fontSize: '90px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    // ELEMENTOS PAGINA 1 - CONTROLES

    // cria subtítulo da página de controles
    scene.textoMovimento = scene.add.text(
        width * 0.5,
        height * 0.25,
        'CONTROLES',
        {
            fontSize: '75px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    // cria ícone da tecla A
    scene.iconeTeclaA = scene.add.image(
        width * 0.3,
        height * 0.52,
        'teclaA'
    ).setScale(2).setDepth(6001).setScrollFactor(0);

    // cria ícone da tecla D
    scene.iconeTeclaD = scene.add.image(
        width * 0.7,
        height * 0.52,
        'teclaD'
    ).setScale(2).setDepth(6001).setScrollFactor(0);

    // cria texto explicando tecla A
    scene.textoTeclaA = scene.add.text(
        width * 0.3,
        height * 0.66,
        'MOVER PARA A ESQUERDA',
        {
            fontSize: '45px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    // cria texto explicando tecla D
    scene.textoTeclaD = scene.add.text(
        width * 0.7,
        height * 0.66,
        'MOVER PARA A DIREITA',
        {
            fontSize: '45px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

    // cria texto para avançar instruções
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

    // ELEMENTOS PAGINA 2 - FUNCIONAMENTO DO JOGO
    let pet = scene.petEscolhido === 'cachorro' ? 'OSSOS' : 'RATOS'; // define texto do coletável conforme pet escolhido

    // cria título da segunda página
    scene.textoFuncionamentoTitulo = scene.add.text(
        width * 0.5,
        height * 0.21,
        'FUNCIONAMENTO',
        {
            fontSize: '75px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    // COLETAVEIS
    // cria texto do objetivo de coleta
    scene.textoFuncionamentoColetavel = scene.add.text(
        width * 0.73,
        height * 0.34,
        `COLETE O MÁXIMO DE ${pet}`,
        {
            fontSize: '50px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font',
            wordWrap: { width: width - 220 }
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    if (pet === 'OSSOS') {
        // cria ícone do osso para cachorro
        scene.iconColetavel = scene.add.image(
            width * 0.75,
            height * 0.5,
            'iconOsso'
        ).setScale(4).setDepth(6001).setScrollFactor(0).setVisible(false);
    } else {
        // cria ícone do rato para gato
        scene.iconColetavel = scene.add.image(
            width * 0.73,
            height * 0.44,
            'iconRato'
        ).setScale(1.2).setDepth(6001).setScrollFactor(0).setVisible(false);
    }

    // HUD
    // cria texto explicando limite de energia
    scene.textoFuncionamentoEnergia1 = scene.add.text(
        width * 0.73,
        height * 0.55,
        `ANTES QUE A BARRA \nDE ENERGIA ACABE`,
        {
            fontSize: '50px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font',
            wordWrap: { width: width - 220 }
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    // cria ícone da energia
    scene.iconEnergia = scene.add.image(
        width * 0.73,
        height * 0.7,
        'iconEnergia'
    ).setScale(0.7).setDepth(6001).setScrollFactor(0).setVisible(false);

    // OBSTACULOS
    // cria texto sobre os obstáculos
    scene.textoFuncionamentoObstaculos = scene.add.text(
        width * 0.27,
        height * 0.34,
        `DESVIE DOS OBSTACULOS`,
        {
            fontSize: '50px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font',
            wordWrap: { width: width - 220 }
        }
    ).setOrigin(0.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    // cria ícone do arbusto
    scene.iconArbusto = scene.add.image(
        width * 0.17,
        height * 0.5,
        'iconArbusto'
    ).setScale(1).setDepth(6001).setScrollFactor(0).setVisible(false);

    // cria ícone da pedra
    scene.iconPedra = scene.add.image(
        width * 0.37,
        height * 0.5,
        'iconPedra'
    ).setScale(1).setDepth(6001).setScrollFactor(0).setVisible(false);

    // cria ícone do tronco
    scene.iconTronco = scene.add.image(
        width * 0.27,
        height * 0.7,
        'iconTronco'
    ).setScale(2.5).setDepth(6001).setScrollFactor(0).setVisible(false);

    // cria texto para iniciar o jogo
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

// MOSTRAR PAGINA 2 DAS INSTRUCOES
function mostrarPaginaFuncionamentoMiniGame(scene) {
    scene.paginaInstrucaoAtual = 2; // muda para a segunda página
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

    liberarBotaoVoltarMiniGame(scene, obterDelayInstrucaoMiniGame()); // libera botão novamente após atraso
}

// INICIAR JOGO
function iniciarJogoMiniGame(scene) {
    if (scene.jogoIniciado) return; // impede iniciar o jogo mais de uma vez

    scene.jogoIniciado = true;

    scene.overlayInstrucao.setVisible(false);

    // esconde todas as instruções da página 1 e página 2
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
    scene.botaoVoltar.disableInteractive(); // desativa interação do botão

    scene.contadorEnergia = 0; // reseta contador da perda de energia

    scene.pet.play('petWalkMiniGame');
}

// GAME OVER
function criarGameOverMiniGame(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    // cria overlay escuro do fim de jogo
    scene.overlayPreto = scene.add.rectangle(
        width / 2,
        height / 2,
        width,
        height,
        0x000000,
        0.6
    ).setDepth(5000).setScrollFactor(0).setVisible(false);

    // cria texto do fim de jogo
    scene.textoGameOver = scene.add.text(
        width / 2,
        height / 2,
        '',
        {
            fontSize: '90px',
            fill: '#ffffff',
            align: 'center',
            fontFamily: 'pixel-font'
        }
    ).setOrigin(0.5).setDepth(5001).setVisible(false);
}

// ENCERRAMENTO
function encerrarJogoMiniGame(scene) {
    if (scene.jogoEncerrado) return; // impede encerrar mais de uma vez

    scene.jogoEncerrado = true;

    const tipo = gameState.tipoRacaoAtual; // pega ração atual do estado do jogo

    // troca a ração atual para a próxima
    if (tipo === 'standard') {
        gameState.tipoRacaoAtual = 'premium';
        gameState.superPremiumConcluida = false;
    } else if (tipo === 'premium') {
        gameState.tipoRacaoAtual = 'superPremium';
        gameState.superPremiumConcluida = false;
    } else {
        gameState.superPremiumConcluida = true;
    }

    scene.overlayPreto.setVisible(true); // mostra overlay escuro

    // mostra texto final
    scene.textoGameOver.setText(
        'FIM DE JOGO\n\nPontuação final: ' + scene.pontuacao // define mensagem final com pontuação
    );
    scene.textoGameOver.setVisible(true);

    scene.botaoVoltar.setVisible(true);
    scene.botaoVoltar.setInteractive({ useHandCursor: true }); // ativa clique no botão
}

// INICIAR FIM DE JOGO
function iniciarFimDeJogoMiniGame(scene) {
    if (scene.jogoEncerrado || scene.fimDeJogoIniciando) return; // impede duplicar processo de encerramento

    scene.fimDeJogoIniciando = true;

    scene.velocidadeDescida = 0; // interrompe movimento vertical
    scene.velocidadeLateral = 0; // interrompe movimento lateral
    scene.proximoSpawn = Infinity; // impede novos spawns

    pararTweensHud(scene.hud); // para animações da HUD

    if (scene.timerVelocidade) {
        scene.timerVelocidade.remove(false); // remove timer de lentidão se existir
        scene.timerVelocidade = null; // limpa referência do timer
    }

    // reseta o estado das teclas
    if (scene.keys) {
        scene.keys.A.reset();
        scene.keys.D.reset();
    }

    // desativa animação, pet e objetos
    if (scene.pet && scene.pet.anims) {
        scene.pet.anims.stop();
    }

    // desativa física do pet e objetos para evitar interações após o fim do jogo
    if (scene.pet && scene.pet.body) {
        scene.pet.body.enable = false;
    }

    // Percorre todos os objetos do cenário para desativar suas físicas e evitar interações após o fim do jogo
    scene.objetosCenario.forEach(obj => {
        if (obj.body) obj.body.enable = false;
    });

    scene.time.delayedCall(30, () => {
        encerrarJogoMiniGame(scene); // finaliza jogo após pequeno atraso
    });
}