class cozinha extends Phaser.Scene {
    constructor() {
        super({ key: 'cozinha' });
    }

    preload() {
        this.load.image('cozinha', 'assets/ambient/parados/cozinha/cozinha.png');
        this.load.spritesheet('armario', 'assets/ambient/parados/cozinha/armarioSpritesheet.png', {
            frameWidth: 500, // Largura total 1000 / 2 colunas
            frameHeight: 500 // Altura total 1000 / 2 linhas
        });

        preloadCharacters(this);
    }

    create() {
        const { width, height } = this.scale;

        this.add.image(0, 0, 'cozinha')
            .setDepth(0)
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        // =========== MOVIMENTAÇÃO =============

        // settarMovimentacaoPlayer(this);
        this.input.keyboard.createCursorKeys();

        createCharacterAnimations(this);

        settarPersonagensCena(this, this.scale.width, this.scale.height);

        this.keys = configControls(this);

        this.player.play('frontIdle');
        this.player.setDepth(2);
        this.pet.play('petIdle');
        // =======================================

        // ============= SETTA ARMÁRIO ===========
        this.armario = this.physics.add.staticSprite(width * 0.15, height / 4.5, 'armario', 0)
            .setDepth(1)
            .setScale(1);

        this.armario.body.setSize(255, 280);
        this.armario.body.setOffset(122, 80);
        this.physics.add.collider(this.armario, this.player);
        // =======================================

        this.gatilho = this.add.zone(this.armario.x, this.armario.y, 270, 350, 0xff0000, 0.5)
        this.physics.world.enable(this.gatilho);
        //.setOrigin(0);
    }

    update() {
        listeningControls(this.player, null, this.keys);
    }
}