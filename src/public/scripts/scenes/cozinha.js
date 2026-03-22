class cozinha extends Phaser.Scene {
    constructor() {
        super({ key: 'cozinha' });

        this.racaoAtual = { tipo: 'standard', armario: null };
    }

    preload() {
        this.load.image('cozinha', 'assets/ambient/parados/cozinha/cozinha.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.spritesheet('armario', 'assets/ambient/parados/cozinha/armarioSpritesheet.png', {
            frameWidth: 500, // Largura total 1000 / 2 colunas
            frameHeight: 500 // Altura total 1000 / 2 linhas
        });
        this.load.image('backgroundLoja', 'assets/ambient/parados/backgroundLoja.png');
        this.load.image('bancada', 'assets/ambient/parados/cozinha/bancada.png');
        this.load.image('caldeirao_0', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoVazia.png');
        this.load.image('caldeirao_1', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoUm.png');
        this.load.image('caldeirao_2', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoDois.png');
        this.load.image('caldeirao_3', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoTres.png');
        this.load.image('caldeirao_4', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoQuatro.png');
        this.load.image('caldeirao_5', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoCinco.png');

        preloadCharacters(this);
        carregarAssetsCozinha(this);
        preloadHudAll(this);
    }

    create() {
        const { width, height } = this.scale;
        this.grupoInterativos = [];

        // Inserção elementos
        this.add.image(0, 0, 'backgroundLoja')
            .setDepth(0)
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        this.letraE = this.add.image(160, 100, 'teclaE')
            .setVisible(false)
            .setScale(0.4)
            .setDepth(200);

        this.bancada = this.add.image(width / 2 * 1.505, height * 0.7, 'bancada')
            .setDepth(3)
            .setScale(0.37);

        // Inserir HUD
        this.hud = criarHud(this, {}, ['vida', 'fome', 'energia'], statusPetCompleto)

        // cozinhaAddIngredientesNaCena(this, this.racaoAtual);

        // Animações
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
        });


        // =========== MOVIMENTAÇÃO =============
        this.input.keyboard.createCursorKeys();
        createCharacterAnimations(this);
        settarPersonagensCena(this, this.scale.width, this.scale.height);

        this.keys = configControls(this);
        this.player.setDepth(2);

        this.player.play('frontIdle');
        this.pet.play('petIdle');
        // =======================================

        this.caldeirao = new CaldeiraoInterativo(this, width / 2 * 1.1, height * 0.84, 'caldeirao_0');
        this.caldeirao.setDepth(4);
        if (typeof ingredientes !== 'undefined') {
            this.caldeirao.setTotalIngredientes(ingredientes.length);
        }
        this.grupoInterativos.push(this.caldeirao);


        // ============= SETTA ARMÁRIO ===========
        // Criando armários usando a nova classe
        const armariosConfigs = [
            new Armario('standard', { x: width * 0.45, y: height / 4.5 }, false, false, ['farinha']),
            new Armario('premium', { x: width * 0.65, y: height / 4.5 }, false, true, ['ovo']),
            new Armario('superPremium', { x: width * 0.85, y: height / 4.5 }, false, true, ['leite'])
        ];

        armariosConfigs.forEach(conf => {
            // Cria objeto ArmarioInterativo com os dados do armário
            let armario = new ArmarioInterativo(
                this,
                conf.coordenadas.x,
                conf.coordenadas.y,
                {
                    tipo: conf.nome,
                    xPos: conf.coordenadas.x,
                    yPos: conf.coordenadas.y,
                    estaTrancado: conf.estaTrancado || false,
                    estaAberto: conf.estaAberto || false,
                    ingredientes: conf.ingredientes
                }
            );
            // Insere o objeto armario no container de elementos interativos
            this.grupoInterativos.push(armario);
        });

        // Evento de clique do botão de interação "E"
        let teclaInteracao = this.input.keyboard.addKey('E');
        teclaInteracao.on('down', () => {
            if (this.elementoAlvo) {
                this.elementoAlvo.onInteragir();
            }
        });


        this.time.delayedCall(2000, () => {
            // Busca o primeiro armário que esteja trancado e que seja do tipo premium
            const armarioDesbloqueado = this.grupoInterativos.find(elemento =>
                elemento instanceof ArmarioInterativo && elemento.dados?.tipo === 'premium'
            );

            if (!armarioDesbloqueado || !armarioDesbloqueado.dados.estaTrancado)
                return;

            armarioDesbloqueado.destrancarArmario();
        }, [], this);


        // Essa parte bloqueia o player totalmente na vertical
        this.hitboxes = this.physics.add.staticGroup();
        const piaHitBoxVertical = this.add.rectangle(
            width - 65,
            this.bancada.y,
            130,
            this.bancada.displayHeight - 50,
            0x00ff00,
            0
        );
        const piaHitBoxHorizontal = this.add.rectangle(
            width / 2 * 1.505,
            this.bancada.y + 250,
            width / 2,
            this.bancada.displayHeight - 500,
            0x00ff00,
            0
        );
        this.physics.add.existing(piaHitBoxVertical, true);
        this.hitboxes.add(piaHitBoxVertical);

        this.physics.add.existing(piaHitBoxHorizontal, true);
        this.hitboxes.add(piaHitBoxHorizontal);
        this.physics.add.collider(this.player, this.hitboxes);
    }

    update() {
        listeningControls(this.player, null, this.keys);

        // Cada objeto checa sua própria saída
        this.grupoInterativos.forEach(obj => obj.checkSair(this.player));

        // HUD
        atualizarHudStatus(this, this.hud, 'vida', statusPetCompleto.vida)
        atualizarHudStatus(this, this.hud, 'fome', statusPetCompleto.fome)
        atualizarHudStatus(this, this.hud, 'energia', statusPetCompleto.energia)
    }
}