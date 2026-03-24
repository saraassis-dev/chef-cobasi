// Código em desenvolvimento - Sprint 3

class miniGame extends Phaser.Scene {
    constructor() {
        super({ key: 'miniGame' });
    }

    preload() {
        this.load.image('fundoGame', 'assets/ambient/parados/miniGame/fundoMinigame.png'); // fundo do mini game
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png'); // obstáculo tronco
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png'); // obstáculo pedra
        this.load.image('arbusto', 'assets/ambient/parados/arbusto.png'); // obstáculo arbusto
        this.load.image('rato', 'assets/ambient/parados/miniGame/rato.png'); // coletável rato
        this.load.image('osso', 'assets/ambient/parados/miniGame/osso.png'); // coletável osso
        this.load.image('seta', 'assets/icons/seta.png'); // botão de iniciar/voltar


        preloadCharacterMiniGame(this); // carrega sprites e configs dos pets
        preloadHudEnergia(this); // carrega HUD de energia
    }

    create() {
        // ==================
        // DIMENSÕES DA TELA
        // ==================
        const width = this.scale.width; // largura da tela
        const height = this.scale.height; // altura da tela

        Som.tocarGame(); // ✅ toca ao entrar na cena

        this.larguraCena = width; // salva largura da cena
        this.alturaCena = height; // salva altura da cena

        // ===========================
        // PET ESCOLHIDO PELO JOGADOR
        // ===========================
        this.petEscolhido = gameState.pet; // pega pet salvo no estado do jogo

        // ===============
        // FUNDO INFINITO
        // ===============
        this.fundo = this.add.tileSprite(0, 0, width, height, 'fundoGame') // cria fundo repetível
            .setOrigin(0, 0) // origem no canto superior esquerdo
            .setScrollFactor(0); // fixa na câmera

        // ========================
        // OBSTÁCULOS E COLETÁVEIS
        // ========================
        const quantidade = 6; // quantidade inicial de objetos no cenário

        this.hitboxObstaculos = this.physics.add.group({
            immovable: true, // objetos não são empurrados
            allowGravity: false // sem gravidade
        });

        this.hitboxColetaveis = this.physics.add.group({
            immovable: true, // objetos não são empurrados
            allowGravity: false // sem gravidade
        });

        this.objetosCenario = []; // array que guarda todos os objetos ativos do cenário

        // =======================================
        // CRIAÇÃO INICIAL DOS OBJETOS DO CENÁRIO
        // =======================================
        for (let i = 0; i < quantidade; i++) {
            const espacamentoInicial = 450; // distância inicial entre objetos
            const yInicial = -(i * espacamentoInicial) - Phaser.Math.Between(200, 400); // posição inicial acima da tela
            this.criarObjetoCenario(yInicial); // cria objeto inicial
        }

        // ===============
        // CRIAÇÃO DO PET
        // ===============
        this.pet = this.physics.add.sprite(width * 0.5, height * 0.8, 'petCostas').setScale(1.5).setDepth(1000); // cria o pet
        this.pet.body.setAllowGravity(false); // pet sem gravidade
        this.pet.setImmovable(true); // pet não é empurrado

        this.pet.body.setSize(57, 110); // ajusta largura e altura da hitbox
        this.pet.body.setOffset(70, 40); // ajusta posição da hitbox

        createCharacterAnimationsMiniGame(this); // cria animações do pet

        // começa parado
        this.pet.play('petIdleMiniGame'); // toca animação idle

        this.petEstaVermelho = false; // controla efeito visual de dano

        // =============
        //      HUD
        // =============
        statusCheioEnergia(); // reseta energia no início

        this.hud = criarHud(this, {}, ['energia'], statusPetEnergia); // cria HUD com energia
        atualizarHudEnergia(this, this.hud); // atualiza HUD visualmente

        // ===================================
        // CONFIGURAÇÃO DO CONSUMO DE ENERGIA
        // ===================================
        const tipoRacaoAtual = localStorage.getItem('tipoRacaoAtual');

        switch (tipoRacaoAtual) {
            case 'standard':
                statusDuranteGameStandard(this, null);
                break;
            case 'premium':
                statusDuranteGamePremium(this, null);
                break;
            case 'superPremium':
                statusDuranteGameSuperPremium(this, null);
                break;
            default:
                break;
        }

        // =================
        //     PONTUAÇÃO
        // =================
        this.fundoPontuacao = this.add.graphics(); // cria fundo visual do placar

        this.fundoPontuacao.fillStyle(0x000000, 0.4); // cor e transparência do fundo
        this.fundoPontuacao.fillRoundedRect(30, 130, 220, 50, 15); // desenha retângulo arredondado
        this.fundoPontuacao.setScrollFactor(0).setDepth(999); // fixa na câmera e ajusta profundidade

        this.pontuacao = 0; // pontuação atual
        this.distanciaAndada = 0; // distância acumulada
        this.distanciaParaPontuar = 500; // distância necessária para ganhar ponto
        this.pontosPorDistancia = 1; // pontos ganhos por ciclo de distância

        // texto do placar
        this.placar = this.add.text(60, 140, 'Pontos: 0', {
            fontFamily: 'pixel-font',
            fontSize: '28px',
            fill: '#ffffff'
        }).setScrollFactor(0).setDepth(1000);

        // =======================
        // COLISÃO COM OBSTÁCULOS
        // =======================
        this.physics.add.overlap(this.pet, this.hitboxObstaculos, (_, obstaculo) => {
            if (!obstaculo.body.enable || this.jogoEncerrado || this.fimDeJogoIniciando || !this.jogoIniciado) return; // ignora colisões inválidas

            statusPetEnergia.energia -= 5;
            if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0;

            obstaculo.body.enable = false;

            if (statusPetEnergia.energia <= 0) {
                this.iniciarFimDeJogo();
                return;
            }

            atualizarHudEnergia(this, this.hud);

            // ======================
            // EFEITO VISUAL DE DANO
            // ======================
            if (!this.petEstaVermelho) {
                this.petEstaVermelho = true; // ativa flag de dano
                this.pet.setTint(0xff0000); // deixa pet vermelho

                // tempo em que o pet esta vermelho
                this.time.delayedCall(200, () => {
                    if (this.pet) {
                        this.pet.clearTint(); // remove cor vermelha
                    }
                    this.petEstaVermelho = false; // desativa flag
                });
            }

            // =================================
            // REDUÇÃO TEMPORÁRIA DE VELOCIDADE
            // =================================
            this.velocidadeLateral = this.velocidadeLateralBase * 0.5; // reduz velocidade lateral
            this.velocidadeDescida = this.velocidadeDescidaBase * 0.5; // reduz velocidade de descida
            this.petLento = true; // marca pet como lento

            if (this.timerVelocidade) {
                this.timerVelocidade.remove(false); // remove timer anterior
            }

            // tempo em que o pet esta lento
            this.timerVelocidade = this.time.delayedCall(1000, () => {
                if (this.jogoEncerrado || this.fimDeJogoIniciando) return;

                this.velocidadeLateral = this.velocidadeLateralBase;
                this.velocidadeDescida = this.velocidadeDescidaBase;
                this.petLento = false;
            });

            if (statusPetEnergia.energia <= 0) {
                this.iniciarFimDeJogo(); // encerra se energia zerar
            }
        });

        // ========================
        // COLISÃO COM COLETÁVEIS
        // ========================
        this.physics.add.overlap(this.pet, this.hitboxColetaveis, (_, coletavel) => {
            if (!this.jogoIniciado || this.jogoEncerrado || this.fimDeJogoIniciando) return;

            this.pontuacao += 5;
            this.placar.setText('Pontos: ' + this.pontuacao);

            coletavel.setVisible(false);
            coletavel.setActive(false);
            coletavel.body.enable = false;

            const index = this.objetosCenario.indexOf(coletavel);
            if (index !== -1) {
                this.objetosCenario.splice(index, 1);
            }
        });

        // ==================
        // CONTROLE DO FUNDO
        // ==================
        this.fakeScrollX = 0; // scroll horizontal simulado
        this.fakeScrollY = 0; // scroll vertical simulado

        this.velocidadeLateralBase = 8; // velocidade lateral base
        this.velocidadeDescidaBase = 8; // velocidade de descida base

        this.velocidadeLateral = this.velocidadeLateralBase; // velocidade lateral atual
        this.velocidadeDescida = this.velocidadeDescidaBase; // velocidade vertical atual

        this.petLento = false; // flag de lentidão
        this.timerVelocidade = null; // referência do timer de lentidão

        this.intervaloSpawn = 450; // tempo entre spawns
        this.proximoSpawn = this.time.now + this.intervaloSpawn; // instante do próximo spawn

        // =====================
        // CONTROLES DO TECLADO
        // =====================
        this.keys = this.input.keyboard.addKeys({
            A: Phaser.Input.Keyboard.KeyCodes.A, // mover para a esquerda
            D: Phaser.Input.Keyboard.KeyCodes.D, // mover para a direita
        });

        // ===============
        //    GAME OVER
        // ===============

        // overlay escuro de game over
        this.overlayPreto = this.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.6
        ).setDepth(5000).setScrollFactor(0).setVisible(false);

        // texto de game over
        this.textoGameOver = this.add.text(
            width / 2,
            height / 2,
            '',
            {
                fontSize: '128px',
                fill: '#ffffff',
                align: 'center',
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(5001).setScrollFactor(0).setVisible(false);

        this.jogoEncerrado = false; // estado de encerramento do jogo
        this.fimDeJogoIniciando = false;
        this.contadorEnergia = 0; // contador para perda de energia por tempo

        // ===========================
        // BOTÃO DE VOLTAR / INICIAR
        // ===========================

        // botão interativo
        this.botaoVoltar = this.add.image(width * 0.9, height * 0.85, 'seta')
            .setScrollFactor(0)
            .setDepth(7000)
            .setScale(0.7)
            .setInteractive({ useHandCursor: true });

        // aumenta no hover    
        this.botaoVoltar.on('pointerover', () => {
            this.botaoVoltar.setScale(0.78);
        });

        // volta ao tamanho normal
        this.botaoVoltar.on('pointerout', () => {
            this.botaoVoltar.setScale(0.7);
        });

        // botão de iniciar ou trocar de cena
        this.botaoVoltar.on('pointerdown', () => {
            if (!this.jogoIniciado) {
                this.iniciarJogo();
            } else if (this.jogoEncerrado) {
                this.hitboxObstaculos.clear(true, true);
                this.hitboxColetaveis.clear(true, true);
                this.objetosCenario = [];

                this.scene.stop('miniGame');
                this.scene.start('cozinha');
            }
        });

        // ==================
        // TELA DE INSTRUÇÃO
        // ===================
        this.jogoIniciado = false; // jogo começa pausado na tela de instruções

        // overlay das instruções
        this.overlayInstrucao = this.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.7
        ).setDepth(6000).setScrollFactor(0);

        // =======================
        // TÍTULO DAS INSTRUÇÕES
        // =======================

        // título principal
        this.textoInstrucao = this.add.text(
            width / 2,
            height * 0.15,
            'INSTRUÇÕES',
            {
                fontSize: '128px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

        // =====================
        // BLOCO DE MOVIMENTAÇÃO
        // =====================

        // subtítulo de movimentação
        this.textoIntroducaoMovimento = this.add.text(
            width / 2,
            height * 0.35,
            'MOVIMENTAÇÃO',
            {
                fontSize: '96px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

        // instrução de movimento
        this.textoMovimento = this.add.text(
            width / 2,
            height * 0.45,
            'Utilize as teclas "A" e "D" para o pet ir para os lados',
            {
                fontSize: '80px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

        // ===============================
        // BLOCO DE OBJETIVO DO MINI GAME
        // ===============================

        // subtítulo do objetivo
        this.textoIntroducaoObjetivo = this.add.text(
            width / 2,
            height * 0.6,
            'FUNCIONAMENTO DO MINI GAME',
            {
                fontSize: '96px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

        let pet = ""; // texto que define o item coletável

        if (this.petEscolhido == 'cachorro') {
            pet = "ossos"; // cachorro coleta ossos
        } else {
            pet = "ratos"; // gato coleta ratos
        }

        // instrução do objetivo
        this.textoObjetivo = this.add.text(
            width / 2,
            height * 0.7,
            `Desvie dos obstáculos e colete o máximo de ${pet} antes que a barra de energia acabe`,
            {
                fontSize: '80px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);
    }

    // ===============
    // INICIAR O JOGO
    // ================
    iniciarJogo() {
        if (this.jogoIniciado) return; // evita iniciar duas vezes

        this.jogoIniciado = true; // marca como iniciado

        this.overlayInstrucao.setVisible(false); // esconde overlay
        this.textoInstrucao.setVisible(false); // esconde título
        this.textoIntroducaoMovimento.setVisible(false); // esconde subtítulo movimento
        this.textoMovimento.setVisible(false); // esconde instrução movimento
        this.textoIntroducaoObjetivo.setVisible(false); // esconde subtítulo objetivo
        this.textoObjetivo.setVisible(false); // esconde texto objetivo

        this.botaoVoltar.setVisible(false); // esconde botão
        this.botaoVoltar.disableInteractive(); // desativa interação do botão

        this.contadorEnergia = 0; // reinicia contador de energia

        this.pet.play('petWalkMiniGame');
    }

    // ==============================
    // CRIAÇÃO DE OBJETOS DO CENÁRIO
    // ==============================
    criarObjetoCenario(yPersonalizado = null) {

        // lista base de tipos
        // esta escrito duas vezes para ter mais chance dos obstaculos aparecerem
        const tipos = ['pedra', 'tronco', 'arbusto', 'pedra', 'tronco', 'arbusto'];

        if (this.petEscolhido == 'cachorro') {
            tipos.push('osso'); // adiciona osso para cachorro
        } else {
            tipos.push('rato'); // adiciona rato para gato
        }

        let tipo = Phaser.Utils.Array.GetRandom(tipos); // sorteia tipo do objeto

        let escalaPedra = Phaser.Math.FloatBetween(0.6, 1); // escala aleatória da pedra
        let escalaTronco = Phaser.Math.FloatBetween(1.2, 3); // escala aleatória do tronco
        let escalaArbusto = Phaser.Math.FloatBetween(0.6, 1); // escala aleatória do arbusto

        let x; // posição x do objeto
        let y; // posição y do objeto
        let posicaoValida = false; // controle para evitar sobreposição
        let tentativas = 0; // contador de tentativas
        const distanciaMinima = 450; // distância mínima entre objetos

        // ========================
        // BUSCA DE POSIÇÃO VÁLIDA
        // ========================
        while (!posicaoValida && tentativas < 50) {
            const xPet = this.pet ? this.pet.x : this.larguraCena * 0.5;

            if (Math.random() < 0.6) {
                x = Phaser.Math.Between(
                    Math.max(120, xPet - 120),
                    Math.min(this.larguraCena - 120, xPet + 120)
                );
            } else {
                x = Phaser.Math.Between(120, this.larguraCena - 120);
            }

            y = yPersonalizado !== null ? yPersonalizado : -Phaser.Math.Between(200, 400);

            posicaoValida = true;

            for (let obj of this.objetosCenario) {
                if (!obj.active) continue;

                const distanciaX = Math.abs(x - obj.x);
                const distanciaY = Math.abs(y - obj.y);

                // exige separação horizontal e vertical mínima
                if (distanciaX < 180 && distanciaY < 220) {
                    posicaoValida = false;
                    break;
                }
            }

            tentativas++;
        }

        let obstaculo; // variável auxiliar para obstáculo
        let coletavel; // variável auxiliar para coletável

        // =================
        // CRIAÇÃO DA PEDRA
        // =================
        if (tipo == 'pedra') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaPedra)
                .refreshBody(); // cria pedra

            obstaculo.tipoObjeto = 'pedra'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.62, obstaculo.height * 0.65); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.23, obstaculo.height * 0.20); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

            // ==================
            // CRIAÇÃO DO TRONCO
            // ==================
        } else if (tipo == 'tronco') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaTronco)
                .refreshBody(); // cria tronco

            obstaculo.tipoObjeto = 'tronco'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.27, obstaculo.height * 0.13); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.36, obstaculo.height * 0.42); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

            // ===================
            // CRIAÇÃO DO ARBUSTO
            // ===================
        } else if (tipo == 'arbusto') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaArbusto)
                .refreshBody(); // cria arbusto

            obstaculo.tipoObjeto = 'arbusto'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.75, obstaculo.height * 0.6); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.15, obstaculo.height * 0.18); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

            // ================
            // CRIAÇÃO DO RATO
            // ================
        } else if (tipo == 'rato') {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(0.6)
                .refreshBody(); // cria rato

            coletavel.tipoObjeto = 'rato'; // marca tipo
            coletavel.body.setSize(coletavel.width * 0.85, coletavel.height * 0.85); // ajusta hitbox
            coletavel.body.setOffset(0, 0); // ajusta offset

            this.objetosCenario.push(coletavel); // adiciona ao array

            // ================
            // CRIAÇÃO DO OSSO
            // ================
        } else {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(1.5)
                .refreshBody(); // cria osso

            coletavel.tipoObjeto = 'osso'; // marca tipo
            coletavel.body.setSize(coletavel.width * 0.55, coletavel.height * 0.35); // ajusta hitbox
            coletavel.body.setOffset(coletavel.width * 0.1, coletavel.height * 0.1); // ajusta offset

            this.objetosCenario.push(coletavel); // adiciona ao array
        }
    }

    // ================
    // ENCERRAR O JOGO
    // ================
    encerrarJogo() {
        if (this.jogoEncerrado) return;

        this.jogoEncerrado = true;

        const tipoRacaoAtual = localStorage.getItem('tipoRacaoAtual');

        if (tipoRacaoAtual === 'standard') {
            gameState.tipoRacaoAtual = 'premium';
            gameState.superPremiumConcluida = false;
            localStorage.setItem('tipoRacaoAtual', 'premium');
            localStorage.setItem('superPremiumConcluida', 'false');
        } 
        else if (tipoRacaoAtual === 'premium') {
            gameState.tipoRacaoAtual = 'superPremium';
            gameState.superPremiumConcluida = false;
            localStorage.setItem('tipoRacaoAtual', 'superPremium');
            localStorage.setItem('superPremiumConcluida', 'false');
        } 
        else if (tipoRacaoAtual === 'superPremium') {
            gameState.tipoRacaoAtual = 'superPremium';
            gameState.superPremiumConcluida = true;
            localStorage.setItem('tipoRacaoAtual', 'superPremium');
            localStorage.setItem('superPremiumConcluida', 'true');
        }

        this.overlayPreto.setVisible(true);
        this.textoGameOver.setText('FIM DE JOGO\n\nPontuação final: ' + this.pontuacao);
        this.textoGameOver.setVisible(true);

        this.botaoVoltar.setVisible(true);
        this.botaoVoltar.setInteractive({ useHandCursor: true });
    }

    // ======================
    // INICIAR O FIM DE JOGO
    // ======================
    iniciarFimDeJogo() {
        if (this.jogoEncerrado || this.fimDeJogoIniciando) return;

        this.fimDeJogoIniciando = true;

        this.velocidadeDescida = 0;
        this.velocidadeLateral = 0;
        this.proximoSpawn = Infinity;

        pararTweensHud(this.hud);

        if (this.timerVelocidade) {
            this.timerVelocidade.remove(false);
            this.timerVelocidade = null;
        }

        if (this.keys) {
            this.keys.A.reset();
            this.keys.D.reset();
        }

        if (this.pet && this.pet.anims) {
            this.pet.anims.stop();
            this.pet.setAngle(0);
        }

        if (this.pet && this.pet.body) {
            this.pet.body.enable = false;
        }

        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            const obj = this.objetosCenario[i];
            if (!obj) continue;

            if (obj.body) {
                obj.body.enable = false;
            }
        }

        this.time.delayedCall(30, () => {
            this.encerrarJogo();
        });
    }

    update(_, delta) {

        // interrompe update se o jogo acabou
        if (this.jogoEncerrado || this.fimDeJogoIniciando) {
            return;
        }
        // if (this.jogoEncerrado) {
        //     return;
        // }

        // =============
        // TELA INICIAL 
        // =============
        if (!this.jogoIniciado) {
            return; // não continua update
        }

        // ==============================
        // CONTROLE DE ENERGIA POR TEMPO
        // ==============================
        this.contadorEnergia += delta; // soma tempo decorrido

        if (this.contadorEnergia >= 1000) {
            this.contadorEnergia -= 1000; // reinicia contador a cada 1 segundo

            statusPetEnergia.energia -= this.perdaEnergiaPorSegundo; // reduz energia
            if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0; // impede negativo

            if (statusPetEnergia.energia <= 0) {
                this.iniciarFimDeJogo(); // encerra se energia zerar
                return;
            }

            atualizarHudEnergia(this, this.hud); // atualiza HUD
        }

        // ==================
        // MOVIMENTO NORMAL
        // ==================
        let deslocamentoX = 0; // deslocamento lateral no frame
        let deslocamentoY = this.velocidadeDescida; // deslocamento vertical no frame

        if (this.keys.A.isDown) {
            deslocamentoX = -this.velocidadeLateral; // move parapreloadCharacterMiniGame esquerda
            this.pet.setAngle(-45); // vira sprite para a esquerda
        }
        else if (this.keys.D.isDown) {
            deslocamentoX = this.velocidadeLateral; // move para direita
            this.pet.setAngle(45); // vira sprite para direita
        }
        else {
            this.pet.setAngle(0); // vira sprite para frente
        }

        // ==============================
        // ATUALIZAÇÃO DO FUNDO INFINITO
        // ==============================
        this.fakeScrollX += deslocamentoX; // soma scroll horizontal
        this.fakeScrollY -= deslocamentoY; // soma scroll vertical

        this.fundo.tilePositionX = this.fakeScrollX; // move textura no eixo X
        this.fundo.tilePositionY = this.fakeScrollY; // move textura no eixo Y

        // ========================
        // PONTUAÇÃO POR DISTÂNCIA
        // ========================
        this.distanciaAndada += deslocamentoY; // acumula distância andada

        while (this.distanciaAndada >= this.distanciaParaPontuar) {
            this.distanciaAndada -= this.distanciaParaPontuar; // consome distância acumulada
            this.pontuacao += this.pontosPorDistancia; // soma pontos
            this.placar.setText('Pontos: ' + this.pontuacao); // atualiza placar
        }

        // ====================================
        // MOVIMENTAÇÃO DOS OBJETOS DO CENÁRIO
        // ====================================
        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            let obj = this.objetosCenario[i]; // pega objeto atual

            obj.x -= deslocamentoX; // move no sentido oposto ao player
            obj.y += deslocamentoY; // move para baixo conforme avanço

            if (obj.y >= this.alturaCena + 220) {
                if (obj.body) {
                    obj.body.enable = false;
                }

                obj.setVisible(false);
                obj.setActive(false);
                this.objetosCenario.splice(i, 1);
            }
        }

        // ==========================
        // SPAWN CONTÍNUO DE OBJETOS
        // ==========================
        if (this.time.now >= this.proximoSpawn) {
            this.criarObjetoCenario(); // cria novo objeto
            this.proximoSpawn = this.time.now + this.intervaloSpawn; // agenda próximo spawn
        }
    }
}