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
        this.load.image('tigelaVazia', 'assets/ambient/parados/cozinha/tigela.png');
        this.load.image('tigelaCheia', 'assets/ambient/parados/cozinha/tigela.png');

        preloadCharacters(this);
        carregarAssetsCozinha(this);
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
        this.grupoInterativos.push(this.caldeirao);


        // ============= SETTA ARMÁRIO ===========
        // Criando armários usando a nova classe
        const armariosConfigs = [
            new Armario('standard', { x: width * 0.45, y: height / 4.5 }, false, false, ['farinha']),
            new Armario('premium', { x: width * 0.6, y: height / 4.5 }, false, true, ['ovo']),
            new Armario('superPremium', { x: width * 0.75, y: height / 4.5 }, false, true, ['leite'])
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

        this.tigela = this.physics.add.sprite(width / 2 * 0.93, height * 0.9, 'tigelaVazia')
            .setDepth(1)
            .setScale(0.1);

        // Reduz o tamanho da hitbox para 20% e centraliza (ignora áreas transparentes maiores)
        this.tigela.body.setSize(this.tigela.width * 0.2, this.tigela.height * 0.2);
        this.tigela.body.setOffset(this.tigela.width * 0.4, this.tigela.height * 0.4);

        // Faz com que a tigela não se mova quando outros objetos colidirem com ela
        this.tigela.body.setImmovable(true);
        this.tigela.body.setAllowGravity(false);
        this.physics.add.collider(this.player, this.tigela);

        // Renderiza o painel com as instruções
        this.atualizarPainelReceita();
    }

    atualizarPainelReceita() {
        if (this.painelReceita) {
            this.painelReceita.destroy();
        }

        this.textosIngredientes = {}; // Dicionário para guardar referências aos textos

        const width = this.scale.width;
        // Posição no canto superior direito
        const startX = width - 350;
        const startY = 40;

        this.painelReceita = this.add.container(startX, startY).setDepth(100);

        // Formataçao do Titulo
        let nomeRacao = this.racaoAtual.tipo.charAt(0).toUpperCase() + this.racaoAtual.tipo.slice(1);
        if (nomeRacao === 'SuperPremium') nomeRacao = 'Super Premium';

        const titulo = this.add.text(160, 30, `Ração ${nomeRacao}`, {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5, 0.5);

        // Fundo do painel 
        const bg = this.add.rectangle(0, 0, 320, 80, 0x000000, 0.6).setOrigin(0, 0);
        this.painelReceita.add(bg);
        this.painelReceita.add(titulo);

        // Lista de Ingredientes
        if (typeof ingredientes !== 'undefined') {
            const itensRacao = ingredientes.filter(i => i.armario === this.racaoAtual.tipo);

            let offsetY = 80;
            itensRacao.forEach(item => {
                let img = this.add.image(30, offsetY, item.nome).setScale(0.08).setOrigin(0, 0.5);

                // Formata o nome separando palavras em camelCase se houver
                let nomeFormatado = item.nome.replace(/([A-Z])/g, ' $1').trim();
                nomeFormatado = nomeFormatado.charAt(0).toUpperCase() + nomeFormatado.slice(1);

                let txt = this.add.text(80, offsetY, nomeFormatado, {
                    fontFamily: 'Arial',
                    fontSize: '18px',
                    color: '#dddddd',
                    padding: { x: 5, y: 5 }
                }).setOrigin(0, 0.5);

                // Armazena a referência para a manipulação de cor de checklist!
                this.textosIngredientes[item.nome] = txt;

                this.painelReceita.add([img, txt]);
                offsetY += 55;
            });

            bg.height = offsetY + 20; // Ajuste automático de altura
        }
    }

    riscarIngrediente(nomeIngrediente) {
        if (this.textosIngredientes && this.textosIngredientes[nomeIngrediente]) {
            let txtObj = this.textosIngredientes[nomeIngrediente];

            // Verifica se já tem o checkmark! Se não, coloca o símbolo de validado, pinta de verde, e desenha um "risco" (strikethrough) sobreposto.
            if (!txtObj.text.startsWith('✅')) {
                txtObj.setText('✅ ' + txtObj.text);
                txtObj.setColor('#55ff55');

                // Criação do risco horizontal da mesma cor (#55ff55 que é 0x55ff55 em hex literal) e altura 2-3 para dar efeito de caneta ou marca-texto!
                // Como o emoji também é medido no width, subtraimos ele e jogamos o risco mais pra direita (+25px de offset no X)
                let widthRisco = txtObj.width - 25;
                let objRisco = this.add.rectangle(txtObj.x + 25, txtObj.y, widthRisco, 3, 0x55ff55).setOrigin(0, 0.5);

                // Adiciona o novo objeto gráfico do risco por cima do painel atual!
                if (this.painelReceita) {
                    this.painelReceita.add(objRisco);
                }
            }
        }
    }

    update() {
        listeningControls(this.player, null, this.keys);

        // Cada objeto checa sua própria saída
        this.grupoInterativos.forEach(obj => obj.checkSair(this.player));

        // Busca o primeiro armário que esteja trancado e que seja do tipo atual
        const armarioDesbloqueado = this.grupoInterativos.find(elemento =>
            elemento instanceof ArmarioInterativo && elemento.dados?.tipo === this.racaoAtual.tipo
        );

        if (!armarioDesbloqueado || !armarioDesbloqueado.dados.estaTrancado)
            return;

        armarioDesbloqueado.destrancarArmario();
    }
}