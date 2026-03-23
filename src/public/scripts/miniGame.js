// Código em desenvolvimento - Sprint 3

class miniGame extends Phaser.Scene {
    constructor() {
        super({ key: 'miniGame' });
    }

    preload() {
        // Pega os valores direto do gameState
        //const petEscolhido = gameState.pet;

        this.load.image('fundoGame', 'assets/ambient/parados/miniGame/fundoMinigame.png');
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png');
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png');
        this.load.image('arbusto', 'assets/ambient/parados/arbusto.png');
        this.load.image('rato', 'assets/ambient/parados/miniGame/rato.png');
        this.load.image('osso', 'assets/ambient/parados/miniGame/osso.png');
        this.load.image('seta', 'assets/icons/seta.png');

        /*
        this.load.spritesheet('pet', `assets/Personagens/${petEscolhido}Costas.png`, {
            frameWidth: 200,
            frameHeight: 200
        });
        */

        preloadCharacters(this);
        preloadHudEnergia(this);
    }

    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        this.larguraCena = width;
        this.alturaCena = height;

        this.petEscolhido = gameState.pet;

        // =================
        //  FUNDO INFINITO
        // =================
        this.fundo = this.add.tileSprite(0, 0, width, height, 'fundoGame')
            .setOrigin(0, 0)
            .setScrollFactor(0);

        // ===========================
        //   Obstaculos e Coletaveis
        // ===========================
        const quantidade = 6;

        this.hitboxObstaculos = this.physics.add.group({
            immovable: true,
            allowGravity: false
        });

        this.hitboxColetaveis = this.physics.add.group({
            immovable: true,
            allowGravity: false
        });

        this.objetosCenario = [];

        for (let i = 0; i < quantidade; i++) {
            const espacamentoInicial = 300;
            const yInicial = -(i * espacamentoInicial) - Phaser.Math.Between(200, 400);
            this.criarObjetoCenario(yInicial);
        }

        //  ==============
        //   Criando Pet
        //  ==============
        this.pet = this.physics.add.sprite(width * 0.5, height * 0.75, 'pet').setScale(0.7).setDepth(1000);
        this.pet.body.setAllowGravity(false);
        this.pet.setImmovable(true);

        this.pet.body.setSize(200, 160);
        this.pet.body.setOffset(0, 15);

        createCharacterAnimations(this);

        // começa parado
        this.pet.play('petIdle');

        this.petEstaVermelho = false;

        // ======================
        //          HUD
        // ======================
        this.energia = 100;
        this.hud = criarHud(this, {}, ['energia']);
        atualizarHudEnergia(this, this.hud);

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

        // ======================
        //       PONTUAÇÃO
        // ======================
        this.fundoPontuacao = this.add.graphics();

        this.fundoPontuacao.fillStyle(0x000000, 0.4);
        this.fundoPontuacao.fillRoundedRect(30, 130, 220, 50, 15);
        this.fundoPontuacao.setScrollFactor(0).setDepth(999);

        this.pontuacao = 0;
        this.distanciaAndada = 0;
        this.distanciaParaPontuar = 500;
        this.pontosPorDistancia = 1;

        this.placar = this.add.text(60, 140, 'Pontos: 0', {
            fontFamily: 'pixel-font',
            fontSize: '28px',
            fill: '#ffffff'
        }).setScrollFactor(0).setDepth(1000);

        // ===========
        //  COLISÃO
        // ===========
        this.physics.add.overlap(this.pet, this.hitboxObstaculos, (_, obstaculo) => {
            if (!obstaculo.body.enable || this.jogoEncerrado || !this.jogoIniciado) return;

            this.energia -= 10;
            if (this.energia < 0) this.energia = 0;

            atualizarHudEnergia(this, this.hud);

            obstaculo.body.enable = false;

            if (!this.petEstaVermelho) {
                this.petEstaVermelho = true;
                this.pet.setTint(0xff0000);

                this.time.delayedCall(200, () => {
                    if (this.pet) {
                        this.pet.clearTint();
                    }
                    this.petEstaVermelho = false;
                });
            }

            this.velocidadeLateral = this.velocidadeLateralBase * 0.5;
            this.velocidadeDescida = this.velocidadeDescidaBase * 0.5;
            this.petLento = true;

            if (this.timerVelocidade) {
                this.timerVelocidade.remove(false);
            }

            this.timerVelocidade = this.time.delayedCall(1000, () => {
                this.velocidadeLateral = this.velocidadeLateralBase;
                this.velocidadeDescida = this.velocidadeDescidaBase;
                this.petLento = false;
            });

            if (this.energia <= 0) {
                this.iniciarFimDeJogo();
            }
        });

        this.physics.add.overlap(this.pet, this.hitboxColetaveis, (_, coletavel) => {
            if (!this.jogoIniciado || this.jogoEncerrado) return;

            this.pontuacao += 5;
            this.placar.setText('Pontos: ' + this.pontuacao);

            coletavel.setVisible(false);
            coletavel.body.enable = false;

            this.objetosCenario = this.objetosCenario.filter(obj => obj !== coletavel);
            coletavel.destroy();
        });

        // ======================
        //   CONTROLE DO FUNDO
        // ======================
        this.fakeScrollX = 0;
        this.fakeScrollY = 0;

        this.velocidadeLateralBase = 8;
        this.velocidadeDescidaBase = 8;

        this.velocidadeLateral = this.velocidadeLateralBase;
        this.velocidadeDescida = this.velocidadeDescidaBase;

        this.petLento = false;
        this.timerVelocidade = null;

        this.intervaloSpawn = 450;
        this.proximoSpawn = this.time.now + this.intervaloSpawn;

        this.keys = this.input.keyboard.addKeys({
            A: Phaser.Input.Keyboard.KeyCodes.A,
            D: Phaser.Input.Keyboard.KeyCodes.D,
            SPACE: Phaser.Input.Keyboard.KeyCodes.SPACE,
            ENTER: Phaser.Input.Keyboard.KeyCodes.ENTER
        });

        // ======================
        //      GAME OVER
        // ======================
        this.overlayPreto = this.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.6
        ).setDepth(5000).setScrollFactor(0).setVisible(false);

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

        this.jogoEncerrado = false;
        this.contadorEnergia = 0;

        // ======================
        //   BOTÃO DE VOLTAR
        // ======================
        this.botaoVoltar = this.add.image(width * 0.9, height * 0.85, 'seta')
            .setScrollFactor(0)
            .setDepth(7000)
            .setScale(0.7)
            .setInteractive({ useHandCursor: true });

        this.botaoVoltar.on('pointerover', () => {
            this.botaoVoltar.setScale(0.78);
        });

        this.botaoVoltar.on('pointerout', () => {
            this.botaoVoltar.setScale(0.7);
        });

        this.botaoVoltar.on('pointerdown', () => {
            if (!this.jogoIniciado) {
                this.iniciarJogo();
            } else if (this.jogoEncerrado) {
                this.scene.stop('miniGame');
                this.scene.start('cozinha');
            }
        });

        // ======================
        //   TELA DE INSTRUÇÃO
        // ======================
        this.jogoIniciado = false;

        this.overlayInstrucao = this.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.7
        ).setDepth(6000).setScrollFactor(0);

        //  =======================
        //   Intrucoes e Game Over
        //  =======================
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

        let pet = "";
        if (this.petEscolhido == 'cachorro') {
            pet = "ossos";
        } else {
            pet = "ratos";
        }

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

    iniciarJogo() {
        if (this.jogoIniciado) return;

        this.jogoIniciado = true;

        this.overlayInstrucao.setVisible(false);
        this.textoInstrucao.setVisible(false);
        this.textoIntroducaoMovimento.setVisible(false);
        this.textoMovimento.setVisible(false);
        this.textoIntroducaoObjetivo.setVisible(false);
        this.textoObjetivo.setVisible(false);

        this.botaoVoltar.setVisible(false);
        this.botaoVoltar.disableInteractive();

        this.contadorEnergia = 0;
    }

    criarObjetoCenario(yPersonalizado = null) {
        const tipos = ['pedra', 'tronco', 'arbusto', 'pedra', 'tronco', 'arbusto'];

        if (this.petEscolhido == 'cachorro') {
            tipos.push('osso');
        } else {
            tipos.push('rato');
        }

        let tipo = Phaser.Utils.Array.GetRandom(tipos);

        let escalaPedra = Phaser.Math.FloatBetween(0.6, 1);
        let escalaTronco = Phaser.Math.FloatBetween(1.2, 2);
        let escalaArbusto = Phaser.Math.FloatBetween(0.6, 1);

        let x;
        let y;
        let posicaoValida = false;
        let tentativas = 0;
        const distanciaMinima = 250;

        while (!posicaoValida && tentativas < 20) {
            x = Phaser.Math.Between(120, this.larguraCena - 120);
            y = yPersonalizado !== null ? yPersonalizado : -Phaser.Math.Between(200, 400);

            posicaoValida = true;

            for (let obj of this.objetosCenario) {
                const distancia = Phaser.Math.Distance.Between(x, y, obj.x, obj.y);

                if (distancia < distanciaMinima) {
                    posicaoValida = false;
                    break;
                }
            }

            tentativas++;
        }

        let obstaculo;
        let coletavel;

        if (tipo == 'pedra') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaPedra)
                .refreshBody();

            obstaculo.tipoObjeto = 'pedra';
            obstaculo.body.setSize(obstaculo.width * 0.62, obstaculo.height * 0.65);
            obstaculo.body.setOffset(obstaculo.width * 0.23, obstaculo.height * 0.20);

            this.objetosCenario.push(obstaculo);

        } else if (tipo == 'tronco') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaTronco)
                .refreshBody();

            obstaculo.tipoObjeto = 'tronco';
            obstaculo.body.setSize(obstaculo.width * 0.27, obstaculo.height * 0.13);
            obstaculo.body.setOffset(obstaculo.width * 0.36, obstaculo.height * 0.42);

            this.objetosCenario.push(obstaculo);

        } else if (tipo == 'arbusto') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaArbusto)
                .refreshBody();

            obstaculo.tipoObjeto = 'arbusto';
            obstaculo.body.setSize(obstaculo.width * 0.75, obstaculo.height * 0.6);
            obstaculo.body.setOffset(obstaculo.width * 0.15, obstaculo.height * 0.18);

            this.objetosCenario.push(obstaculo);

        } else if (tipo == 'rato') {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(0.6)
                .refreshBody();

            coletavel.tipoObjeto = 'rato';
            coletavel.body.setSize(coletavel.width * 0.85, coletavel.height * 0.85);
            coletavel.body.setOffset(0, 0);

            this.objetosCenario.push(coletavel);

        } else {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(1.5)
                .refreshBody();

            coletavel.tipoObjeto = 'osso';
            coletavel.body.setSize(coletavel.width * 0.55, coletavel.height * 0.35);
            coletavel.body.setOffset(coletavel.width * 0.1, coletavel.height * 0.1);

            this.objetosCenario.push(coletavel);
        }
    }

    encerrarJogo() {
        if (this.jogoEncerrado) return;

        this.jogoEncerrado = true;

        this.velocidadeDescida = 0;
        this.velocidadeLateral = 0;

        if (this.pet && this.pet.anims) {
            this.pet.anims.stop();
        }

        this.overlayPreto.setVisible(true);

        this.textoGameOver.setText('FIM DE JOGO\n\nPontuação final: ' + this.pontuacao);

        this.textoGameOver.setVisible(true);

        this.botaoVoltar.setVisible(true);
        this.botaoVoltar.setInteractive({ useHandCursor: true });

        this.children.bringToTop(this.overlayPreto);
        this.children.bringToTop(this.textoGameOver);
        this.children.bringToTop(this.botaoVoltar);
    }

    iniciarFimDeJogo() {
        if (this.jogoEncerrado) return;

        this.encerrarJogo();
    }

    update(_, delta) {
        if (this.jogoEncerrado) {
            return;
        }

        if (!this.jogoIniciado) {
            if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || Phaser.Input.Keyboard.JustDown(this.keys.ENTER)) {
                this.iniciarJogo();
            }

            this.pet.play('petIdle', true);
            return;
        }

        // ================
        //      ENERGIA
        // ================
        this.contadorEnergia += delta;

        if (this.contadorEnergia >= 1000) {
            this.contadorEnergia -= 1000;

            this.energia -= 1;
            if (this.energia < 0) this.energia = 0;

            atualizarHudEnergia(this, this.hud);

            if (this.energia <= 0) {
                this.iniciarFimDeJogo();
                return;
            }
        }

        // =========================
        // MOVIMENTO NORMAL
        // =========================
        let deslocamentoX = 0;
        let deslocamentoY = this.velocidadeDescida;

        if (this.keys.A.isDown) {
            deslocamentoX = -this.velocidadeLateral;
            this.pet.setFlipX(true);
        }
        else if (this.keys.D.isDown) {
            deslocamentoX = this.velocidadeLateral;
            this.pet.setFlipX(false);
        }
        else {
            this.pet.play('petIdle', true);
        }

        this.fakeScrollX += deslocamentoX;
        this.fakeScrollY -= deslocamentoY;

        this.fundo.tilePositionX = this.fakeScrollX;
        this.fundo.tilePositionY = this.fakeScrollY;

        this.distanciaAndada += deslocamentoY;

        while (this.distanciaAndada >= this.distanciaParaPontuar) {
            this.distanciaAndada -= this.distanciaParaPontuar;
            this.pontuacao += this.pontosPorDistancia;
            this.placar.setText('Pontos: ' + this.pontuacao);
        }

        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            let obj = this.objetosCenario[i];

            obj.x -= deslocamentoX;
            obj.y += deslocamentoY;

            if (obj.y >= this.alturaCena + 220) {
                obj.destroy();
                this.objetosCenario.splice(i, 1);
            }
        }

        if (this.time.now >= this.proximoSpawn) {
            this.criarObjetoCenario();
            this.proximoSpawn = this.time.now + this.intervaloSpawn;
        }
    }
}