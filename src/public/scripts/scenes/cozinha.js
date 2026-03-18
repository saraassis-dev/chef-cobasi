class cozinha extends Phaser.Scene {
    constructor() {
        super({ key: 'cozinha' });
    }

    preload() {
        this.load.image('cozinha', 'assets/ambient/parados/cozinha/cozinha.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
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


        this.letraE = this.add.image(this.armario.x + 150, this.armario.y, 'teclaE')
            .setVisible(false)
            .setScale(0.3)
            .setDepth(2);
        // =======================================

        let armarioZonaInteracao = new zonaInteracao();
        armarioZonaInteracao.settarZoneConfigs({
            posXelemento: this.armario.x,
            poxYelemento: this.armario.y,
            width: 270,
            height: 350,
            colorHex: 0xff0000,
            colorOpacity: 0.5
        });

        this.zonaInteracaoArmario = armarioZonaInteracao.inserirZonaElementoCena(this);

        armarioZonaInteracao.aoUsuarioEntrarZona(this, this.player, this.zonaInteracaoArmario);
        armarioZonaInteracao.aoUsuarioSairZona(this, this.player, this.zonaInteracaoArmario);



        this.anims.create({
            key: 'openCupboard',
            frames: this.anims.generateFrameNumbers('armario', { start: 0, end: 1 }),
            frameRate: 5,
            repeat: 0
        });

        this.anims.create({
            key: 'closeCupboard',
            frames: this.anims.generateFrameNumbers('armario', { start: 1, end: 0 }),
            frameRate: 5,
            repeat: 0
        })

        let teclaInteracao = this.input.keyboard.addKey('E');
        teclaInteracao.on('down', () => {
            if (!this.playerPertoNPC)
                return;

            if (this.armarioAberto) {
                this.armario.play('closeCupboard', true);
                this.armarioAberto = false;
            } else {
                this.armario.anims.play('openCupboard', true);
                this.armarioAberto = true;
                if (this.letraE) this.letraE.setVisible(false);
            }
        });
    }

    update() {
        listeningControls(this.player, null, this.keys);
    }
}