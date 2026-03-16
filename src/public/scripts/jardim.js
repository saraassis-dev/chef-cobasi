class jardim extends Phaser.Scene {
    constructor() {
        super({ key: 'jardim' });
    }

    preload() {
        this.load.image("jardim", "assets/ambient/parados/jardim/fundoJardim.png");
        this.load.image("arvore", "assets/ambient/parados/arvore.png");

        // Carrega player e pet dinamicamente com base no que foi escolhido
        precarregarPersonagens(this);
    }

    create() {
        // Cria as animações do player e do pet a partir do controls.js
        createCharacterAnimations(this);

        // Configura as teclas puxando a função do controls.js
        this.keys = configControls(this);

        // Coloca o fundo
        this.width = this.scale.width;
        this.height = this.scale.height;
        this.fundo = this.add.image(0, 0, 'jardim')
            .setDisplaySize(this.width, this.height)
            .setOrigin(0, 0);

        // Cria o Player e o Pet usando as keys dinâmicas carregadas no controls.js
        this.petSprite = this.physics.add.sprite((this.width / 2) + 100, this.height / 2, 'pet')
            .setScale(0.6)
            .setCollideWorldBounds(true); // Impede que o pet saia da tela
        this.playerSprite = this.physics.add.sprite(this.width / 2, this.height / 2, 'player')
            .setScale(1)
            .setCollideWorldBounds(true); // Impede que o player saia da tela

        // Posicao da hitbox do player e pet
        this.petSprite.body.setSize(135, 18);
        this.petSprite.body.setOffset(48, 145);

        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);

        // Define animações iniciais paradas
        this.playerSprite.play('frontIdle');
        this.petSprite.play('petIdle');

        //Adiciona as árvores à cena
        this.add.image(this.width * 0.12, this.height * 0.17, 'arvore').setDisplaySize(305, 305);
        this.add.image(this.width * 0.03, this.height * 0.14, 'arvore').setDisplaySize(300, 300);
        this.add.image(this.width * 0.2, this.height * 0.15, 'arvore').setDisplaySize(250, 250);
        this.add.image(this.width * 0.12, this.height * 0.17, 'arvore').setDisplaySize(305, 305);
        this.add.image(this.width * 0.03, this.height * 0.14, 'arvore').setDisplaySize(290, 290);
        this.add.image(this.width * 0.3, this.height * 0.14, 'arvore').setDisplaySize(295, 295);
        this.add.image(this.width * 0.7, this.height * 0.15, 'arvore').setDisplaySize(305, 305);
        this.add.image(this.width * 0.8, this.height * 0.17, 'arvore').setDisplaySize(295, 295);
        this.add.image(this.width * 0.9, this.height * 0.14, 'arvore').setDisplaySize(250, 250);
        this.add.image(this.width * 0.5, this.height * 0.85, 'arvore').setDisplaySize(250, 250);
        this.add.image(this.width * 0.3, this.height * 0.85, 'arvore').setDisplaySize(300, 300);
        this.add.image(this.width * 0.2, this.height * 0.83, 'arvore').setDisplaySize(270, 270);
        this.add.image(this.width * 0.4, this.height * 0.82, 'arvore').setDisplaySize(270, 270);
        this.add.image(this.width * 0.7, this.height * 0.83, 'arvore').setDisplaySize(250, 250);
        this.add.image(this.width * 0.6, this.height * 0.9, 'arvore').setDisplaySize(200, 200);
        this.add.image(this.width * 0.82, this.height * 0.86, 'arvore').setDisplaySize(260, 260);
        this.add.image(this.width * 0.09, this.height * 0.86, 'arvore').setDisplaySize(260, 260);
        this.add.image(this.width * 0.94, this.height * 0.86, 'arvore').setDisplaySize(260, 260);

        // Configuração do Tutorial
        this.passoTutorial = -1;
        this.temporizadorIniciado = false;
        this.mensagemModoLivreExibida = false;
        this.velocidadePlayer = 300; // Velocidade própria para o movimento do tutorial

        // Caixa de texto inicial
        this.textoInstrucao = this.add.text(this.width / 2, 900, "Olá! Agora você vai aprender como\n se movimentar pelo jogo.", {
            fontSize: '40px', fill: '#ffffff', backgroundColor: '#00373a', padding: 15, align: 'center'
        }).setOrigin(0.5);

        // Espera alguns segundos para que seja feita a leitura da primeira mensaagem (anterior)
        this.time.delayedCall(4000, () => {
            this.textoInstrucao.setText("Pressione a tecla W para andar para cima.");
            this.passoTutorial = 0;
        });
    }

    update() {
        if (this.passoTutorial < 4) {
            this.player.setVelocity(0); // Para o player se não apertar a tecla certa
            let estaAndando = false;

            // Usamos o passoTutorial como chave do switch
            switch (this.passoTutorial) {
                case 0: // PASSO 0: CIMA
                    if (this.keys.up.isDown) {
                        this.player.setVelocityY(-this.velocidadePlayer);
                        this.player.setFlipX(false);
                        this.player.anims.play('walkUp', true);
                        this.mudarTextoEPasso("Muito bem! Agora pressione a tecla S para andar para baixo.");
                        estaAndando = true;
                    }
                    break;

                case 1: // PASSO 1: BAIXO
                    if (this.keys.down.isDown) {
                        this.player.setVelocityY(this.velocidadePlayer);
                        this.player.setFlipX(false);
                        this.player.anims.play('walkDown', true);
                        this.mudarTextoEPasso("Ótimo! Pressione a tecla A para andar para esquerda.");
                        estaAndando = true;
                    }
                    break;

                case 2: // PASSO 2: ESQUERDA
                    if (this.keys.left.isDown) {
                        this.player.setVelocityX(-this.velocidadePlayer);
                        this.player.setFlipX(true);
                        this.player.anims.play('walkRight', true);
                        this.mudarTextoEPasso("Quase lá! Pressione a tecla D para andar para direita");
                        estaAndando = true;
                    }
                    break;

                case 3: // PASSO 3: DIREITA
                    if (this.keys.right.isDown) {
                        this.player.setVelocityX(this.velocidadePlayer);
                        this.player.setFlipX(false);
                        this.player.anims.play('walkRight', true);
                        this.mudarTextoEPasso("Tutorial Concluído! Pode explorar.", true);
                        estaAndando = true;
                    }
                    break;
            }

            // Controle de animação do Player quando parado no tutorial
            if (!estaAndando) {
                this.playerSprite.anims.stop();
                this.playerSprite.play('frontIdle', true); // Fica parado de frente
            }
        }

        // MODO LIVRE (Após o Tutorial)
        else if (this.passoTutorial >= 4) {
            this.player.setVelocity(0);

            if (!this.mensagemModoLivreExibida) {
                this.mensagemModoLivreExibida = true; // Trava para repetir diversas vezes

                this.time.delayedCall(5000, () => {
                    this.textoInstrucao.setText("Siga para direita para continuar.");
                    this.textoInstrucao.setVisible(true); // Faz o texto reaparecer
                });
            }

            // Animações do modo livre APENAS para o Player (O Pet age sozinho lá embaixo)
            if (this.keys.up.isDown) {
                this.playerSprite.setVelocityY(-this.velocidadePlayer); // Move o player para cima
                this.playerSprite.setFlipX(false);
                this.playerSprite.anims.play('walkUp', true);
            } else if (this.keys.down.isDown) {
                this.playerSprite.setVelocityY(this.velocidadePlayer); // Move o player para baixo
                this.playerSprite.setFlipX(false);
                this.playerSprite.anims.play('walkDown', true);
            } else if (this.keys.left.isDown) {
                this.playerSprite.setVelocityX(-this.velocidadePlayer); // Move o player para esquerda
                this.playerSprite.setFlipX(true);
                this.playerSprite.anims.play('walkRight', true);
            } else if (this.keys.right.isDown) {
                this.playerSprite.setVelocityX(this.velocidadePlayer); // Move o player para direita
                this.playerSprite.setFlipX(false);
                this.playerSprite.anims.play('walkRight', true);
            } else {
                this.player.anims.stop();
                this.player.play('frontIdle', true);
            }

            // TRANSIÇÃO DE CENA (Quando encostar na borda direita)
            if (this.player.x >= this.width - 100) {
                this.scene.stop('jardim');
                this.scene.start('introducaoNarrativa');
            }
        }

        // INTELIGÊNCIA DO PET (Segue o tutor sempre)

        // Calcula a distância entre o tutor e o pet
        const distancia = Phaser.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, this.petSprite.x, this.petSprite.y);

        // Se o pet estiver a mais de 60 pixels de distância, ele anda até o player
        if (distancia > 60) {
            // Interpolação (Lerp) para movimento suave. 
            this.petSprite.x += (this.playerSprite.x - this.petSprite.x) * 0.03;
            this.petSprite.y += (this.playerSprite.y - this.petSprite.y) * 0.03;

            // Lógica para espelhar o pet quando ele andar para a esquerda
            if (Math.abs(this.playerSprite.x - this.petSprite.x) > 5) {
                this.petSprite.setFlipX(this.playerSprite.x < this.petSprite.x);
            }

            // Toca a animação de caminhada do pet
            this.petSprite.anims.play('petWalk', true);
        } else {
            // Chegou perto do player, ele para e volta para idle
            this.petSprite.anims.stop();
            this.petSprite.play('petIdle', true);
        }
    }

    // --- FUNÇÃO DE TRANSIÇÃO DO TUTORIAL ---
    mudarTextoEPasso(novoTexto, finalizou = false) {
        if (this.temporizadorIniciado) return;

        this.temporizadorIniciado = true;

        // Define um tempo de leitura até passar para a próxima tarefa  
        this.time.delayedCall(1700, () => {
            this.passoTutorial++;
            this.textoInstrucao.setText(novoTexto);
            this.temporizadorIniciado = false;

            if (finalizou) {
                this.time.delayedCall(3000, () => {
                    this.textoInstrucao.setVisible(false);
                });
            }
        });
    }
}