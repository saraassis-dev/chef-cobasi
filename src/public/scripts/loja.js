class loja extends Phaser.Scene {
    constructor() {
        super({ key: 'loja' });
    }

    preload() {
        // Apenas carregue os assets aqui
        this.load.image('interiorLoja', 'assets/ambient/parados/interiorLoja.png');
        this.load.image('armariosLoja', 'assets/ambient/parados/armariosLoja.png');

        const petEscolhido = gameState.pet; // ex: 'dog' ou 'cat'
        const playerEscolhido = gameState.player; // ex: 'HomemPreto', 'MulherBranca'    
    }

    create() {
        // Definição das dimensões facilitada
        const { width, height } = this.scale;

        // Fundo da loja (Renderizado na ordem: o primeiro fica atrás)
        this.add.image(width / 2, height / 2, 'interiorLoja').setDisplaySize(width, height);

        // Adiciona itens à loja
        this.add.image(width * 0.17, height * 0.5, 'armariosLoja').setScale(0.2);

        // player (começa olhando para baixo)
        this.player = this.physics.add.sprite(width * 0.312, height * 0.9, 'playerBaixo').setScale(1); //so configurar para onde aparecer na tela
        this.player.body.setAllowGravity(false);
        this.player.setCollideWorldBounds(true);

        // pet (começa olhando para baixo)
        this.pet = this.physics.add.sprite(width * 0.307, height * 0.9, 'petBaixo').setScale(1); //so configurar para onde aparecer na tela
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        // cria animações 1x
        createCharacterAnimations(this);

        // começar já com frame parado
        this.player.setFrame(0);
        this.pet.setFrame(0);

        // controles
        this.keys = configControls(this);

        
    }

    update() {
        // Verifica se o player e os controles existem antes de chamar o update
        if (this.player && this.key) {
            listeningControls(this.player, this.pet, this.key);

            this.scene.stop('loja');
            this.scene.start('cozinha');
        }
    }
}