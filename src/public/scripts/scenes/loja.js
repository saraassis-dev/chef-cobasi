// LOJA - Cena da loja Cobasi (Sprint 3)

class loja extends Phaser.Scene {
    constructor() {
        super({ key: 'loja' });
    }

    // precarrega os assets para a cena
    preload() {
        this.load.image('piso', 'assets/ambient/parados/backgroundLoja.png');
        this.load.image('armarioEntrada', 'assets/ambient/parados/loja/armarioEntrada.png');
        this.load.image('armarioPremium', 'assets/ambient/parados/loja/armarioPremium.png');
        this.load.image('armarioSuperPremium', 'assets/ambient/parados/loja/armarioSuperPremium.png');
        this.load.image('planta', 'assets/ambient/parados/planta.png');
        this.load.image('carrinho', 'assets/ambient/parados/loja/carrinho.png');
        this.load.image('porta', 'assets/ambient/parados/portaLoja.png');
        this.load.image('exclamacao', 'assets/icons/exclamacao.png');
        this.load.image('aquario', 'assets/ambient/parados/loja/aquario.png');
        this.load.image('brinquedos', 'assets/ambient/parados/loja/estanteLoja.png');
        this.load.image('prateleiraEntrada', 'assets/ambient/parados/loja/prateleiraEntrada.png');
        this.load.image('prateleiraPremium', 'assets/ambient/parados/loja/prateleiraPremium.png');
        this.load.image('prateleiraSuperPremium', 'assets/ambient/parados/loja/prateleiraSuperPremium.png');
        this.load.image('setaAmarela', 'assets/icons/setaAmarela.png');

        carregarPersonagens(this);
    }

    // cria a cena, adicionando os elementos visuais, personagens e colisoes
    create() {
        // Cancela a transição se já tiver sido iniciada (proteção contra bugs de clique rápido)
        this.transicaoIniciada = false;
        
        const { width, height } = this.scale;

        // Monta o cenário principal da loja
        // adiciona o fundo da loja
        this.add.image(width / 2, height / 2, 'piso').setDisplaySize(width, height);

        // adiciona os assets da estante
        this.add.image(width * 0.47, height * 0.55, 'armarioEntrada').setDisplaySize(500, 800);
        this.add.image(width * 0.66, height * 0.55, 'armarioPremium').setDisplaySize(500, 800);
        this.add.image(width * 0.85, height * 0.55, 'armarioSuperPremium').setDisplaySize(500, 800);

        // adiciona os assets da prateleira
        this.add.image(width * 0.538, height * 0.1, 'prateleiraEntrada').setDisplaySize(300, 200);
        this.add.image(width * 0.67, height * 0.1, 'prateleiraPremium').setDisplaySize(300, 207);
        this.add.image(width * 0.8, height * 0.1, 'prateleiraSuperPremium').setDisplaySize(300, 200);

        // adiciona o asset dos brinquedos (estante central)
        this.add.image(width * 0.285, height * 0.52, 'brinquedos').setScale(0.22);

        // adiciona o asset do aquario
        this.add.image(width * 0.05, height * 0.55, 'aquario').setScale(0.9);

        // adiciona o asset da porta
        this.add.image(width * 0.15, height * 0.068, 'porta').setDisplaySize(1500, 1055);

        // adiciona as plantas decorativas
        this.add.image(width * 0.95, height * 0.1, 'planta').setDisplaySize(300, 300); // planta superior esquerdo
        this.add.image(width * 0.05, height * 0.1, 'planta').setDisplaySize(350, 350); // planta superior direito
        this.add.image(width * 0.95, height * 0.925, 'planta').setDisplaySize(350, 350); // planta inferior direito
        this.add.image(width * 0.05, height * 0.925, 'planta').setDisplaySize(400, 400); // planta inferior esquerdo

        // adiciona os carrinhos
        this.add.image(width * 0.28, height * 0.1, 'carrinho').setDisplaySize(180, 180);
        this.add.image(width * 0.32, height * 0.1, 'carrinho').setDisplaySize(180, 180);
        this.add.image(width * 0.36, height * 0.1, 'carrinho').setDisplaySize(180, 180);
        this.add.image(width * 0.40, height * 0.1, 'carrinho').setDisplaySize(180, 180);

        // Adiciona a exclamacao na porta com animacao de flutuacao
        this.exclamacaoPorta = this.add.image(width * 0.145, height * 0.06, 'exclamacao').setScale(0.35);

        this.tweens.add({
            targets: this.exclamacaoPorta,
            y: height * 0.08,
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Adiciona a seta e setDepth garante que a seta sempre fica por cima
        this.setaAmarela = this.add.image(0, 0, 'setaAmarela').setScale(0.09).setDepth(10);


        // Personagens comecam fora da tela
        // pet
        this.pet = this.physics.add.sprite(width * 0.85, height * 0.9, 'pet').setScale(0.6);
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);

        // player
        this.player = this.physics.add.sprite(width * 0.87, height * 0.9, 'player').setScale(1);
        this.player.body.setAllowGravity(false);
        this.player.setCollideWorldBounds(true);
        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);

        criarAnimacaoPersonagens(this);

        this.player.play('frontIdle');
        this.pet.play('petIdle');

        //Colisões

        // OBSTÁCULOS
        this.obstaculos = this.physics.add.staticGroup();

        // ARMÁRIOS
        this.obstaculos.add(this.add.zone(width * 0.47, height * 0.55, 165, 600).setOrigin(0.5)); // armário standard
        this.obstaculos.add(this.add.zone(width * 0.66, height * 0.55, 165, 600).setOrigin(0.5)); // armário premium
        this.obstaculos.add(this.add.zone(width * 0.85, height * 0.55, 165, 600).setOrigin(0.5)); // armário super premium

        // Prateleiras
        this.obstaculos.add(this.add.zone(width * 0.67, height * 0.15, 750, 50).setOrigin(0.5));

        // PLANTAS
        this.obstaculos.add(this.add.zone(width * 0.95, height * 0.1, 120, 150).setOrigin(0.5)); // planta superior direito
        this.obstaculos.add(this.add.zone(width * 0.05, height * 0.1, 120, 150).setOrigin(0.5)); // planta superior esquerdo
        this.obstaculos.add(this.add.zone(width * 0.05, height * 0.925, 120, 150).setOrigin(0.5)); // planta inferior esquerdo
        this.obstaculos.add(this.add.zone(width * 0.95, height * 0.925, 120, 150).setOrigin(0.5)); //planta inferior direito

        // CARRINHOS
        this.obstaculos.add(this.add.zone(width * 0.34, height * 0.1, 390, 100).setOrigin(0.5));

        // BRINQUEDOS
        this.obstaculos.add(this.add.zone(width * 0.285, height * 0.55, 250, 270).setOrigin(0.5));

        // AQUÁRIO
        this.obstaculos.add(this.add.zone(width * 0.05, height * 0.55, 140, 185).setOrigin(0.5));

        // PAREDE SUPERIOR
        this.obstaculos.add(this.add.zone(width * 0.5, height * 0.12, width, 50).setOrigin(0.5));

        this.physics.add.collider(this.player, this.obstaculos);
        this.physics.add.collider(this.pet, this.obstaculos);

        // PORTA HITBOX
        this.hitboxPorta = this.add.zone(width * 0.15, height * 0.108, 140, 100).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);

        // Ao tocar a porta, vai para a cozinha
        this.physics.add.overlap(this.player, this.hitboxPorta, () => {
            if (this.transicaoIniciada) return; // Não deixa disparar a troca de cena várias vezes
            this.transicaoIniciada = true;

            this.scene.stop('loja');
            this.scene.start('cozinha');
        }, null, this);

        this.keys = configControls(this);
    }

    // função de update, que é chamada a cada frame, para atualizar a lógica da cena, como movimentação dos personagens e interações
    update() {
        controleMovimentacaoGeral(this.player, this.pet, this.keys);

         // Posição do alvo (exclamação da porta)
        const targetX = this.exclamacaoPorta.x;
        const targetY = this.exclamacaoPorta.y;

        // Calcula o ângulo entre o player e o alvo
        const angle = Phaser.Math.Angle.Between(
            this.player.x, this.player.y,
            targetX, targetY
        );

        // Distância acima do player onde a seta aparece (em pixels)
        const offsetDistance = 130;

        // Posiciona a seta um pouco acima do player, apontando para o alvo
        this.setaAmarela.x = this.player.x;
        this.setaAmarela.y = this.player.y - offsetDistance;

        // Rotaciona a seta para apontar em direção à exclamação
        this.setaAmarela.setRotation(angle);

        // A imagem aponta para baixo por padrão, então usamos esse comando para zerar o angulo de 90graus.
        this.setaAmarela.setRotation(angle - Math.PI / 2);
    }
}
