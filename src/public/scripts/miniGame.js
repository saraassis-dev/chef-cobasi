// Código em desenvolvimento - Sprint 3

class miniGame extends Phaser.Scene {
    constructor() {
        super({ key: 'miniGame' });
    }

    preload() {
        this.load.image('fundoGame', 'assets/ambient/parados/miniGame/fundoMinigame.png');
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png');
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png');
        this.load.image('arvore', 'assets/ambient/parados/arvore.png');
        this.load.image('rato', 'assets/ambient/parados/miniGame/rato.png');
        this.load.image('osso', 'assets/ambient/parados/miniGame/osso.png');

        // Carrega as spritesheets dos personagens definidas no controls.js
        preloadCharacters(this);
        // Carrega a HUD
        preloadHudEnergia(this);
    }

    create() {
        // Obtém largura e altura da tela para posicionamento responsivo
        const width = this.scale.width;
        const height = this.scale.height;

        // salva largura e altura para usar em outras funções
        this.larguraCena = width;
        this.alturaCena = height;

        // =================
        //  FUNDO INFINITO
        // =================
        // tileSprite repete a textura infinitamente e fica fixo na câmera
        this.fundo = this.add.tileSprite(0, 0, width, height, 'fundoGame')
            .setOrigin(0, 0)
            .setScrollFactor(0);

        //  ===============================
        //  Obstaculos e objetos coletaveis
        //  ===============================
        // Quantidade inicial de obstaculos
        const quantidade = 5;

        // Pega do localStorage se e gato ou cachorro
        this.petEscolhido = localStorage.getItem('petEscolhido');

        // Colisões
        this.hitboxObstaculos = this.physics.add.staticGroup();
        this.hitboxColetaveis = this.physics.add.staticGroup();

        // guarda todos os elementos da cena que devem andar junto com o fundo
        this.objetosCenario = [];

        // cria objetos iniciais espalhados pela tela e acima dela
        for (let i = 0; i < quantidade; i++) {
            const yInicial = Phaser.Math.Between(-height, height);
            this.criarObjetoCenario(yInicial);
        }

        // colisoes entre o pet fixo e os obstaculos/coletaveis
        this.pet = this.physics.add.sprite(width * 0.5, height * 0.75, 'pet').setScale(0.7);
        this.pet.body.setAllowGravity(false);
        this.pet.setImmovable(true);

        // ajuste de hitbox do pet se precisar
        // this.pet.body.setSize(135, 18);
        // this.pet.body.setOffset(48, 145);

        // Cria as animações dos personagens apenas uma vez
        createCharacterAnimations(this);

        // Inicia o pet parado para frente
        this.pet.play('petIdle');
        
        // ======================
        //          HUD
        // ======================
        this.hud = criarHud(this, {}, ['energia']);

        atualizarHudEnergia(this, this.hud);

        this.SuperPremium = false;
        this.Premium = true;

        // perda de energia a cada 1 segundo
        if (this.SuperPremium == true) {
            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {
                    statusDuranteGameSuperPremium(this, this.hud);
                }
            });
        } else if (this.Premium == true) {
            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {
                    statusDuranteGamePremium(this, this.hud);
                }
            });
        } else {
            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {
                    statusDuranteGameStandard(this, this.hud);
                }
            });
        }

        // colisões entre o pet fixo e os obstáculos/coletáveis
        this.physics.add.overlap(this.pet, this.hitboxObstaculos, (pet, obstaculo) => {
            statusColisao(this, this.hud);
        });

        this.physics.add.overlap(this.pet, this.hitboxColetaveis, (pet, coletavel) => {
            coletavel.setVisible(false);

            // remove do array
            this.objetosCenario = this.objetosCenario.filter(obj => obj !== coletavel);

            // deleta da cena
            coletavel.destroy();
        });

        // ======================
        // CONTROLE DO FUNDO
        // ======================
        this.fakeScrollX = 0;
        this.fakeScrollY = 0;

        // velocidade horizontal ao apertar A e D
        this.velocidadeLateral = 4;

        // velocidade automática para baixo
        this.velocidadeDescida = 3;

        // controle de geração de novos objetos
        this.intervaloSpawn = 700;
        this.proximoSpawn = this.time.now + this.intervaloSpawn;

        // teclas A e D
        this.keys = this.input.keyboard.addKeys({
            A: Phaser.Input.Keyboard.KeyCodes.A,
            D: Phaser.Input.Keyboard.KeyCodes.D
        });
    }

    criarObjetoCenario(yPersonalizado = null) {
        const width = this.larguraCena;
        const height = this.alturaCena;

        // Tipos possíveis
        const tipos = ['pedra', 'tronco', 'arvore'];

        // Se for cachorro adicionar osso, e se for gato adicionar rato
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
        let tentativas = 0;
        let posicaoValida = false;
        const distanciaMinima = 180;

        // tenta achar uma posição que não sobreponha os objetos visíveis
        while (!posicaoValida && tentativas < 20) {
            x = Phaser.Math.Between(100, width - 100);
            y = yPersonalizado !== null ? yPersonalizado : Phaser.Math.Between(-200, -80);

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

        // Cria o obstaculo
        // Pedra
        if (tipo == 'pedra') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaPedra)
                .refreshBody();

            obstaculo.tipoObjeto = 'pedra';

            obstaculo.body.setSize(obstaculo.displayWidth * 0.62, obstaculo.displayHeight * 0.65);
            obstaculo.body.setOffset(obstaculo.displayWidth * 0.23, obstaculo.displayHeight * 0.20);

            this.objetosCenario.push(obstaculo);

        // Tronco
        } else if (tipo == 'tronco') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaTronco)
                .refreshBody();

            obstaculo.tipoObjeto = 'tronco';

            obstaculo.body.setSize(obstaculo.displayWidth * 0.27, obstaculo.displayHeight * 0.13);
            obstaculo.body.setOffset(obstaculo.displayWidth * 0.36, obstaculo.displayHeight * 0.42);

            this.objetosCenario.push(obstaculo);

        // Arvore
        } else if (tipo == 'arvore') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(0.25)
                .refreshBody();

            obstaculo.tipoObjeto = 'arvore';

            obstaculo.body.setSize(obstaculo.displayWidth * 0.3, obstaculo.displayHeight * 0.3);
            obstaculo.body.setOffset(obstaculo.displayWidth * 0.35, obstaculo.displayHeight * 0.6);

            this.objetosCenario.push(obstaculo);

        // Rato
        } else if (tipo == 'rato') {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(0.6)
                .refreshBody();

            coletavel.tipoObjeto = 'rato';

            coletavel.body.setSize(coletavel.displayWidth * 0.85, coletavel.displayHeight * 0.85);
            coletavel.body.setOffset(0, 0);

            this.objetosCenario.push(coletavel);

        // Osso
        } else {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(1.5)
                .refreshBody();

            coletavel.tipoObjeto = 'osso';

            coletavel.body.setSize(coletavel.displayWidth * 0.55, coletavel.displayHeight * 0.35);
            coletavel.body.setOffset(coletavel.displayWidth * 0.1, coletavel.displayHeight * 0.1);

            this.objetosCenario.push(coletavel);
        }
    }

    ajustarHitboxObjeto(obj) {
        if (obj.tipoObjeto == 'pedra') {
            obj.body.setSize(obj.displayWidth * 0.62, obj.displayHeight * 0.65);
            obj.body.setOffset(obj.displayWidth * 0.23, obj.displayHeight * 0.20);

        } else if (obj.tipoObjeto == 'tronco') {
            obj.body.setSize(obj.displayWidth * 0.27, obj.displayHeight * 0.13);
            obj.body.setOffset(obj.displayWidth * 0.36, obj.displayHeight * 0.42);

        } else if (obj.tipoObjeto == 'arvore') {
            obj.body.setSize(obj.displayWidth * 0.3, obj.displayHeight * 0.3);
            obj.body.setOffset(obj.displayWidth * 0.35, obj.displayHeight * 0.6);

        } else if (obj.tipoObjeto == 'rato') {
            obj.body.setSize(obj.displayWidth * 0.85, obj.displayHeight * 0.85);
            obj.body.setOffset(0, 0);

        } else if (obj.tipoObjeto == 'osso') {
            obj.body.setSize(obj.displayWidth * 0.55, obj.displayHeight * 0.35);
            obj.body.setOffset(obj.displayWidth * 0.1, obj.displayHeight * 0.1);
        }
    }

    update() {
        let deslocamentoX = 0;
        let deslocamentoY = this.velocidadeDescida;

        // A = move a cena para a esquerda
        if (this.keys.A.isDown) {
            deslocamentoX = -this.velocidadeLateral;

            this.pet.setFlipX(true);
            this.pet.play('petWalkSide', true);
        }

        // D = move a cena para a direita
        else if (this.keys.D.isDown) {
            deslocamentoX = this.velocidadeLateral;

            this.pet.setFlipX(false);
            this.pet.play('petWalkSide', true);
        }

        // Parado lateralmente
        else {
            this.pet.play('petIdle', true);
        }

        // aplica o movimento no fundo infinito
        this.fakeScrollX += deslocamentoX;
        this.fakeScrollY -= deslocamentoY;

        this.fundo.tilePositionX = this.fakeScrollX;
        this.fundo.tilePositionY = this.fakeScrollY;

        // move os obstáculos e coletáveis junto com a cena
        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            let obj = this.objetosCenario[i];

            obj.x -= deslocamentoX;
            obj.y += deslocamentoY;
            obj.refreshBody();
            this.ajustarHitboxObjeto(obj);

            // se o objeto chegou no limite inferior da cena, deleta
            if (obj.y >= this.alturaCena - 100) {
                obj.destroy();
                this.objetosCenario.splice(i, 1);
            }
        }

        // cria novos objetos continuamente
        if (this.time.now >= this.proximoSpawn) {
            this.criarObjetoCenario();
            this.proximoSpawn = this.time.now + this.intervaloSpawn;
        }
    }
}