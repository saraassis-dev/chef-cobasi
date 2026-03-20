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
        this.load.image('arvore', 'assets/ambient/parados/arvore.png');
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

        // ===============================
        //  Obstaculos e objetos coletaveis
        // ===============================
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

        this.pet = this.physics.add.sprite(width * 0.5, height * 0.75, 'pet').setScale(0.7).setDepth(1000);
        this.pet.body.setAllowGravity(false);
        this.pet.setImmovable(true);

        this.pet.body.setSize(200, 160);
        this.pet.body.setOffset(0, 15);

        createCharacterAnimations(this);

        // começa parado
        this.pet.play('petIdle');

        // ======================
        //          HUD
        // ======================
        this.energia = 100;
        this.hud = criarHud(this, {}, ['energia']);
        atualizarHudEnergia(this, this.hud);

        this.SuperPremium = false;
        this.Premium = true;

        if (this.SuperPremium == true) {
            statusDuranteGameSuperPremium(this, null);
        } else if (this.Premium == true) {
            statusDuranteGamePremium(this, null);
        } else {
            statusDuranteGameStandard(this, null);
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
            fontSize: '28px',
            fill: '#ffffff'
        }).setScrollFactor(0).setDepth(1000);

        // ===========
        //  COLISÃO
        // ===========
        this.physics.add.overlap(this.pet, this.hitboxObstaculos, (pet, obstaculo) => {
            if (!obstaculo.body.enable || this.jogoEncerrado || !this.jogoIniciado) return;

            this.energia -= 10;
            if (this.energia < 0) this.energia = 0;

            atualizarHudEnergia(this, this.hud);
            this.verificarGameOver();

            if (obstaculo.isArvore && obstaculo.par) {
                obstaculo.body.enable = false;
                obstaculo.par.body.enable = false;
            } else {
                obstaculo.body.enable = false;
            }
        });

        this.physics.add.overlap(this.pet, this.hitboxColetaveis, (pet, coletavel) => {
            if (!this.jogoIniciado) return;

            this.pontuacao += 5;
            this.placar.setText('Pontos: ' + this.pontuacao);

            coletavel.setVisible(false);
            coletavel.body.enable = false;

            this.objetosCenario = this.objetosCenario.filter(obj => obj !== coletavel);
            coletavel.destroy();
        });

        // ======================
        // CONTROLE DO FUNDO
        // ======================
        this.fakeScrollX = 0;
        this.fakeScrollY = 0;

        this.velocidadeLateral = 7;
        this.velocidadeDescida = 7;

        this.intervaloSpawn = 500; 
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
        this.jogoEncerrado = false;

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

        // ======================
        //   BOTÃO DE VOLTAR
        // ======================
        this.botaoVoltar = this.add.image(width * 0.9, height * 0.2, 'seta')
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

        //  ====================
        //      Intrucoes
        //  ====================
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
            height * 0.5,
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
            height * 0.7,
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
            height * 0.85,
            `Desvie dos obstáculos e colete o máximo de ${pet} antes que a barra de energia acabe`,
            {
                fontSize: '80px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0);

        // timer da energia só começa quando o jogo iniciar
        this.timerEnergia = null;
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

        this.timerEnergia = this.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => {
                this.energia -= 1;
                if (this.energia < 0) this.energia = 0;

                atualizarHudEnergia(this, this.hud);
                this.verificarGameOver();
            }
        });
    }

    criarObjetoCenario(yPersonalizado = null) {
        const width = this.larguraCena;

        const tipos = ['pedra', 'tronco', 'arvore'];

        if (this.petEscolhido == 'cachorro') {
            tipos.push('osso');
        } else {
            tipos.push('rato');
        }

        let tipo = Phaser.Utils.Array.GetRandom(tipos);

        let escalaPedra = Phaser.Math.FloatBetween(0.6, 1);
        let escalaTronco = Phaser.Math.FloatBetween(1.2, 2);

        let x;
        let y;
        let posicaoValida = false;
        let tentativas = 0;
        const distanciaMinima = 250;

        while (!posicaoValida && tentativas < 20) {
            const eixoPetX = this.pet ? this.pet.x : width * 0.5;

            if (tipo == 'arvore') {
                x = Phaser.Math.Between(140, width - 140);
                y = yPersonalizado !== null ? yPersonalizado : Phaser.Math.Between(-1400, -1100);
            } else {
                if (Phaser.Math.Between(1, 100) <= 70) {
                    x = Phaser.Math.Between(
                        Math.max(100, eixoPetX - 120),
                        Math.min(width - 100, eixoPetX + 120)
                    );
                } else {
                    x = Phaser.Math.Between(100, width - 100);
                }

                y = yPersonalizado !== null ? yPersonalizado : Phaser.Math.Between(-900, -700);
            }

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

        } else if (tipo == 'arvore') {
            const escala = 0.25;

            const tronco = this.hitboxObstaculos.create(x, y, 'arvore')
                .setScale(escala)
                .refreshBody();

            tronco.tipoObjeto = 'arvore';
            tronco.isArvore = true;
            tronco.body.setSize(tronco.width * 0.3, tronco.height * 0.3);
            tronco.body.setOffset(tronco.width * 0.35, tronco.height * 0.6);

            const folhas = this.hitboxObstaculos.create(x, y, 'arvore')
                .setScale(escala)
                .setVisible(false)
                .refreshBody();

            folhas.tipoObjeto = 'arvore';
            folhas.isArvore = true;
            folhas.body.setSize(folhas.width * 0.75, folhas.height * 0.4);
            folhas.body.setOffset(folhas.width * 0.11, folhas.height * 0.23);

            tronco.par = folhas;
            folhas.par = tronco;

            this.objetosCenario.push(tronco);
            this.objetosCenario.push(folhas);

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

    verificarGameOver() {
        if (this.jogoEncerrado) return;

        if (this.energia <= 0) {
            this.encerrarJogo();
        }
    }

    encerrarJogo() {
        if (this.jogoEncerrado) return;

        this.jogoEncerrado = true;

        this.velocidadeDescida = 0;
        this.velocidadeLateral = 0;

        this.physics.pause();

        if (this.pet && this.pet.anims) {
            this.pet.anims.stop();
        }

        this.time.removeAllEvents();

        this.overlayPreto.setVisible(true);
        this.textoGameOver.setText(
            'FIM DE JOGO\n\nPontuação final: ' + this.pontuacao,
        );
        this.textoGameOver.setVisible(true);

        this.botaoVoltar.setVisible(true);
        this.botaoVoltar.setInteractive({ useHandCursor: true });

        this.children.bringToTop(this.overlayPreto);
        this.children.bringToTop(this.textoGameOver);
        this.children.bringToTop(this.botaoVoltar);
    }

    update() {
        if (this.jogoEncerrado) return;

        // começa o jogo ao apertar espaço ou enter
        if (!this.jogoIniciado) {
            if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || Phaser.Input.Keyboard.JustDown(this.keys.ENTER)) {
                this.iniciarJogo();
            }

            this.pet.play('petIdle', true);
            return;
        }

        this.verificarGameOver();
        if (this.jogoEncerrado) return;

        let deslocamentoX = 0;
        let deslocamentoY = this.velocidadeDescida;

        if (this.keys.A.isDown) {
            deslocamentoX = -this.velocidadeLateral;
            this.pet.setFlipX(true);
            this.pet.play('petAndando', true);
        }
        else if (this.keys.D.isDown) {
            deslocamentoX = this.velocidadeLateral;
            this.pet.setFlipX(false);
            this.pet.play('petAndando', true);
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