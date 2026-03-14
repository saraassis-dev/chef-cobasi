// Código em desenvolvimento - Sprint 3
// Referente a parte interna da Cobasi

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

        // Carrega as animações dos personagens definidas no controls.js
        precarregarPersonagens(this);
    }

    create() {
        const { width, height } = this.scale;

        // Fundo
        this.fundoImagem = this.add.image(0, 0, 'interiorLoja').setOrigin(0, 0);
        this.fundoImagem.setDisplaySize(width, height);

        // Adiciona itens à loja
        this.add.image(width * 0.47, height * 0.5, 'armarioDeEntrada').setDisplaySize(500, 800);
        this.add.image(width * 0.66, height * 0.5, 'armarioPremium').setDisplaySize(500, 800);
        this.add.image(width * 0.87, height * 0.5, 'armarioSuperPremium').setDisplaySize(500, 800);
        this.add.image(width * 0.05, height * 0.85, 'planta').setDisplaySize(400, 400);
        this.add.image(width * 0.2, height * 0.16, 'planta').setDisplaySize(400, 400);
        this.add.image(width * 0.3, height * 0.18, 'carrinho').setDisplaySize(200, 200);
        this.add.image(width * 0.09, height * 0.068, 'porta').setDisplaySize(1500, 1055);

        // Ponto de exclamacao porta
        this.exclamacaoPortaImagem = this.add.image(width * 0.085, height * 0.06, 'exclamacao').setScale(0.35);

        // Animacao no exclamacao
        this.tweens.add({
            targets: this.portaExclamacaoImagem,
            y: height * 0.08,
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Cria le pet com física usando a key nova carregada no controls.js
        this.petSprite = this.physics.add.sprite(width * 0.87, height * 0.9, 'pet').setScale(0.6);
        this.petSprite.body.setAllowGravity(false);
        this.petSprite.setCollideWorldBounds(true);

        // posicao da hitbox do pet
        this.petSprite.body.setSize(135, 18);
        this.petSprite.body.setOffset(48, 145);

        // Cria le jogador com física usando a key nova carregada no controls.js
        this.playerSprite = this.physics.add.sprite(width * 0.89, height * 0.9, 'player').setScale(1);
        this.playerSprite.body.setAllowGravity(false);
        this.playerSprite.setCollideWorldBounds(true);

        // posicao da hitbox do player
        this.playerSprite.body.setSize(45, 20);
        this.playerSprite.body.setOffset(80, 160);

        // cria animações 1x
        criarAnimacoesPersonagens(this);

        // Inicia le player parado para frente e le pet na animação idle correta
        this.playerSprite.play('frontIdle');
        this.petSprite.play('petIdle');

        // Configura os controles
        this.keys = configurarControles(this);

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

        // Parede do fundo (impede o player de sair pela parte superior)
        this.obstaculos.add(this.add.zone(width * 0.5, height * 0.12, width, 50).setOrigin(0.5));

        // Hitbox invisível da porta (criada antes de ser usada nos colliders)
        this.hitboxPorta = this.add.zone(width * 0.09, height * 0.1, 140, 100).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);

        // Aplicamos a física de colisão ao pet e ao player com os obstáculos e a porta
        this.physics.add.collider(this.player, this.obstaculos);
        this.physics.add.collider(this.pet, this.obstaculos);
        this.physics.add.collider(this.player, this.hitboxPorta);

        this.textoReforma = this.add.text(width * 0.14, height * 0.02, 'Área não acessível, estamos em reforma!', {
            fontSize: '32px',
            fontFamily: 'pixel-font',
            fill: '#141414',
            fontBold: 'bold',
            backgroundColor: '#FFC107',
            padding: { x: 40, y: 30 }
        }).setOrigin(0, 0).setAlpha(0).setDepth(1000); // Começa invisível

        // Sobreposição para trocar de cena ao encostar na porta
        this.physics.add.overlap(this.playerSprite, this.portaHitboxZona, () => {
            this.reformaTexto.setAlpha(1);
            this.reformaTexto.setPosition(width * 0.14, height * 0.02);
        });
    }

    update() {
        // Puxa le codigo do controls        
        escutarControles(this.playerSprite, this.petSprite, this.keys);

        // Se le player NÃO estiver mais encostando na porta, esconde le texto
        if (!this.physics.overlap(this.playerSprite, this.portaHitboxZona)) {
            this.reformaTexto.setAlpha(0);
        }
    }
}