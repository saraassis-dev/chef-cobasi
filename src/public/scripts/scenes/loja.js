// LOJA - Cena da loja Cobasi (Sprint 3)

class loja extends Phaser.Scene {
    constructor() {
        super({ key: 'loja' });
    }

    preload() {
        // Assets carregados 
        this.load.image('interiorLoja', 'assets/ambient/parados/loja/interiorLoja.png');
        this.load.image('armarioDeEntrada', 'assets/ambient/parados/loja/armarioEntrada.png');
        this.load.image('armarioPremium', 'assets/ambient/parados/loja/armarioPremium.png');
        this.load.image('armarioSuperPremium', 'assets/ambient/parados/loja/armarioSuperPremium.png');
        this.load.image('planta', 'assets/ambient/parados/planta.png');
        this.load.image('carrinho', 'assets/ambient/parados/loja/carrinho.png');
        this.load.image('porta', 'assets/ambient/parados/portaLoja.png');
        this.load.image('exclamacao', 'assets/icons/exclamacao.png');
        this.load.image('aquario', 'assets/ambient/parados/loja/aquario.png');
        preloadCharacters(this);
    }

    create() {
        // Definição das dimensões facilitada
        const { width, height } = this.scale;

        // Som de fundo da cena
        AudioManager.tocarFundo('assets/sons/fundoCenas.mp3');

        // Fundo da loja (Renderizado na ordem: o primeiro fica atrás)
        this.add.image(width / 2, height / 2, 'interiorLoja').setDisplaySize(width, height);

        // Adiciona itens à loja
        this.add.image(width * 0.47, height * 0.5, 'armarioDeEntrada').setDisplaySize(500, 800);
        this.add.image(width * 0.66, height * 0.5, 'armarioPremium').setDisplaySize(500, 800);
        this.add.image(width * 0.87, height * 0.5, 'armarioSuperPremium').setDisplaySize(500, 800);
        this.add.image(width * 0.05, height * 0.85, 'planta').setDisplaySize(400, 400);
        this.add.image(width * 0.2, height * 0.16, 'planta').setDisplaySize(400, 400);
        this.add.image(width * 0.3, height * 0.18, 'carrinho').setDisplaySize(200, 200);
        this.add.image(width * 0.09, height * 0.068, 'porta').setDisplaySize(1500, 1055);
        this.add.image(width * 0.07, height * 0.55, 'aquario').setScale(0.8);

        // Ponto de exclamacao porta
        this.exclamacaoPorta = this.add.image(width * 0.085, height * 0.06, 'exclamacao').setScale(0.35);

        // Animacao no exclamacao NPC
        this.tweens.add({       // Animação de flutuação do botão
            targets: this.exclamacaoPorta,
            y: height * 0.08,  // move o botão para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        //Física do pet usando a key nova carregada no controls.js
        this.pet = this.physics.add.sprite(width * 0.87, height * 0.9, 'pet').setScale(0.6);
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        //posicao da hitbox do pet
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);

        //Física do player usando a key nova carregada no controls.js
        this.player = this.physics.add.sprite(width * 0.89, height * 0.9, 'player').setScale(1);
        this.player.body.setAllowGravity(false);
        this.player.setCollideWorldBounds(true);

        //posicao da hitbox do player
        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);

        // cria animações 1x
        createCharacterAnimations(this);

        // Começa já com as animações idle corretas
        this.player.play('frontIdle');
        this.pet.play('petIdle');

        // Colisões
        this.obstaculos = this.physics.add.staticGroup();

        // Armário 1 (Esquerda)
        this.obstaculos.add(this.add.zone(width * 0.47, height * 0.5, 165, 600).setOrigin(0.5));
        // Armário 2 (Meio)
        this.obstaculos.add(this.add.zone(width * 0.66, height * 0.5, 165, 600).setOrigin(0.5));
        // Armário 3 (Direita)
        this.obstaculos.add(this.add.zone(width * 0.87, height * 0.5, 165, 600).setOrigin(0.5));
        //Planta
        this.obstaculos.add(this.add.zone(width * 0.05, height * 0.85, 100, 150).setOrigin(0.5));
        this.obstaculos.add(this.add.zone(width * 0.2, height * 0.16, 100, 150).setOrigin(0.5));
        //Carrinho
        this.obstaculos.add(this.add.zone(width * 0.3, height * 0.18, 100, 100).setOrigin(0.5));

        //Carrinho
        this.obstaculos.add(this.add.zone(width * 0.07, height * 0.55, 140, 185).setOrigin(0.5));

        // Parede do fundo (impede o player de sair pela parte superior)
        this.obstaculos.add(this.add.zone(width * 0.5, height * 0.12, width, 50).setOrigin(0.5));

        // Aplicamos a física de colisão ao pet e ao player com os obstáculos e a porta
        this.physics.add.collider(this.player, this.obstaculos);
        this.physics.add.collider(this.pet, this.obstaculos);

        // Cria a hitbox da porta
        this.hitboxPorta = this.add.zone(width * 0.09, height * 0.108, 140, 100).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);

        // Muda de cena ao encostar(entrar) na porta
        this.physics.add.overlap(this.player, this.hitboxPorta, () => {
            this.scene.stop('loja');
            this.scene.start('cozinha');
        }, null, this);

        // controles
        this.keys = configControls(this);
    }

    update() {
        // Atualiza movimentação do player e do pet usando controls.js
        listeningControls(this.player, this.pet, this.keys);
    }
} 