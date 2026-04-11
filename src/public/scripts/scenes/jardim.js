// Cena do Jardim - Tutorial de Movimentação
class jardim extends Phaser.Scene {
    constructor() {
        super({ key: 'jardim' });
    }

    // Carrega os assets para a cena
    preload() {
        this.load.image("jardim", "assets/ambient/parados/jardim/fundoJardim.png");
        this.load.image("arvore", "assets/ambient/parados/arvore.png");
        this.load.image("arbusto", "assets/ambient/parados/arbusto.png");
        this.load.image("exclamacao", "assets/icons/exclamacao.png");

        // Carrega player e pet dinamicamente com base no que foi escolhido
        carregarPersonagens(this);
    }

    // Cria a cena, adicionando o fundo, os obstáculos, player e o pet
    create() {
        // Cria as animações do player e do pet a partir do controls.js
        criarAnimacaoPersonagens(this);

        // Cancela a transição se já tiver sido iniciada (proteção contra bugs de clique rápido)
        this.transicaoIniciada = false;

        // Configura as teclas puxando a função do controls.js
        this.keys = configControls(this);

        // Salva width e height para reutilizar no tutorial
        // Coloca o fundo
        this.width = this.scale.width;
        this.height = this.scale.height;
        this.fundo = this.add.image(0, 0, 'jardim')
            .setDisplaySize(this.width, this.height)
            .setOrigin(0, 0);

        // Som de fundo da cena
        Som.registrar(this);
        Som.tocarLoja(0.2);

        // Cria o Player e o Pet usando as keys dinâmicas carregadas no controls.js
        this.pet = this.physics.add.sprite((this.width / 2) + 100, this.height / 2, 'pet')
            .setScale(0.6)
            .setCollideWorldBounds(true)
            .setDepth(1000); // Impede que o pet saia da tela
        this.player = this.physics.add.sprite(this.width / 2, this.height / 2, 'player')
            .setScale(1)
            .setCollideWorldBounds(true)
            .setDepth(1000); // Impede que o player saia da tela

        // Posicao da hitbox do player e pet
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);

        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);

        // Deixa os dois parados antes do tutorial
        // Define animacoes iniciais paradas
        this.player.play('frontIdle');
        this.pet.play('petIdle');

        //Adiciona as arvores a cena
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

        //Adiciona os arbustos a cena
        this.add.image(this.width * 0.41, this.height * 0.05, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.41, this.height * 0.1, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.41, this.height * 0.15, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.41, this.height * 0.2, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.41, this.height * 0.25, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.59, this.height * 0.05, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.59, this.height * 0.1, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.59, this.height * 0.15, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.59, this.height * 0.2, 'arbusto').setDisplaySize(140, 140);
        this.add.image(this.width * 0.59, this.height * 0.25, 'arbusto').setDisplaySize(140, 140);

        // Indicador visual da saida para a proxima cena
        this.exclamacaoSaida = this.add.image(this.width * 0.95, this.height * 0.5, 'exclamacao')
            .setScale(0.35)
            .setDepth(900)
            .setVisible(false);

            // Animação de flutuação da exclamação
        this.tweens.add({
            targets: this.exclamacaoSaida,
            y: this.height * 0.47,
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });


        // Configuracao do Tutorial
        this.passoTutorial = -1;
        this.temporizadorIniciado = false;
        this.mensagemModoLivreExibida = false;
        this.velocidadePlayer = 300; // Velocidade própria para o movimento do tutorial

        // Caixa de texto inicial
        this.textoInstrucao = this.add.text(this.width / 2, 900, "Olá! Agora você vai aprender como\n se movimentar pelo jogo.", {
            fontSize: '40px', fontFamily: 'pixel-font', fill: '#ffffff', backgroundColor: '#00373a', padding: 15, align: 'center'
        }).setOrigin(0.5);

        // Espera alguns segundos para que seja feita a leitura da primeira mensagem (anterior)
        this.time.delayedCall(4000, () => {
            this.textoInstrucao.setText("Pressione a tecla W para andar para cima.");
            this.passoTutorial = 0;
        });

        // Grupo de colisão das cercas (mesmo padrão do hallCobasi)
        this.hitboxObstaculos = this.physics.add.staticGroup();

        // Cerca SUPERIOR 1
        this.hitboxObstaculos.add(
            this.add.zone(this.width * 0.22, this.height * 0.17, this.width * 0.43, 350).setOrigin(0.5));

        // Cerca SUPERIOR 2
        this.hitboxObstaculos.add(
            this.add.zone(this.width * 0.78, this.height * 0.17, this.width * 0.43, 350).setOrigin(0.5));

        // Cerca do MEIO 
        this.hitboxObstaculos.add(
            this.add.zone(this.width * 0.5, this.height * 0.70, this.width, 20).setOrigin(0.5));

        this.hitboxObstaculos.add(this.add.zone(this.width * 0.5, this.height * 0.09, 1920, 100).setOrigin(0.5));

        // Aplica colisao ao player e pet
        this.physics.add.collider(this.player, this.hitboxObstaculos);
        this.physics.add.collider(this.pet, this.hitboxObstaculos);
    }

    // Função para atualizar o texto e avançar o passo do tutorial
    update() {
        if (this.passoTutorial < 4) {
            this.player.setVelocity(0); // Para o player se nao apertar a tecla certa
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
                        this.mudarTextoEPasso("Tutorial Concluído!.", true);
                        estaAndando = true;
                    }
                    break;
            }

            // Controle de animação do Player quando parado no tutorial
            if (!estaAndando) {
                this.player.anims.stop();
                this.player.play('frontIdle', true); // Fica parado de frente
            }
        }

        // MODO LIVRE (Apos o Tutorial)
        else if (this.passoTutorial >= 4) {
            // Libera o modo livre depois do tutorial
            this.player.setVelocity(0);

            // Exibe a mensagem de modo livre apenas na primeira vez que chegar aqui
            if (!this.mensagemModoLivreExibida) {
                this.mensagemModoLivreExibida = true; // Trava para repetir diversas vezes

                this.time.delayedCall(2000, () => {
                    this.textoInstrucao.setText("Siga pela direita para continuar.");
                    this.textoInstrucao.setVisible(true); // Faz o texto reaparecer
                });

                this.exclamacaoSaida.setVisible(true);
            }

            // Animacoes do modo livre APENAS para o Player (O Pet age sozinho lá embaixo)
            if (this.keys.up.isDown) {
                this.player.setVelocityY(-this.velocidadePlayer); // Move o player para cima
                this.player.setFlipX(false);
                this.player.anims.play('walkUp', true);
            } else if (this.keys.down.isDown) {
                this.player.setVelocityY(this.velocidadePlayer); // Move o player para baixo
                this.player.setFlipX(false);
                this.player.anims.play('walkDown', true);
            } else if (this.keys.left.isDown) {
                this.player.setVelocityX(-this.velocidadePlayer); // Move o player para esquerda
                this.player.setFlipX(true);
                this.player.anims.play('walkRight', true);
            } else if (this.keys.right.isDown) {
                this.player.setVelocityX(this.velocidadePlayer); // Move o player para direita
                this.player.setFlipX(false);
                this.player.anims.play('walkRight', true);
            } else {
                this.player.anims.stop();
                this.player.play('frontIdle', true);
            }

            // TRANSICAO DE CENA (Quando encostar na borda direita)
            if (this.player.x >= this.width - 100) {
                if (this.transicaoIniciada) return; // Não deixa disparar a troca de cena várias vezes
                this.transicaoIniciada = true;

                this.scene.stop('jardim');
                this.scene.start('introducaoNarrativa');
            }
        }

        // INTELIGENCIA DO PET (Segue o tutor sempre)

        // Calcula a distância entre o tutor e o pet
        const distancia = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.pet.x, this.pet.y);

        if (distancia > 60) {
            // Calcula a direcao normalizada
            const angulo = Phaser.Math.Angle.Between(
                this.pet.x, this.pet.y,
                this.player.x, this.player.y
            );

            const velocidadePet = 150; // ajuste conforme necessario

            // Move via fisica — colisao funciona!
            this.pet.setVelocityX(Math.cos(angulo) * velocidadePet);
            this.pet.setVelocityY(Math.sin(angulo) * velocidadePet);

            // Logica para espelhar o pet
            if (Math.abs(this.player.x - this.pet.x) > 5) {
                this.pet.setFlipX(this.player.x < this.pet.x);
            }

            this.pet.anims.play('petWalk', true);
        } else {
            // Para o pet completamente
            this.pet.setVelocity(0);
            this.pet.anims.stop();
            this.pet.play('petIdle', true);

        }

    }

    // --- FUNÇÃO DE TRANSIÇÃO DO TUTORIAL ---
    mudarTextoEPasso(novoTexto, finalizou = false) {
        if (this.temporizadorIniciado) return;

        // Impede avançar mais de uma etapa por vez
        this.temporizadorIniciado = true;

        // Define um tempo de leitura ate passar para a proxima tarefa  
        this.time.delayedCall(1700, () => {
            this.passoTutorial++;
            this.textoInstrucao.setText(novoTexto);
            this.temporizadorIniciado = false;

            // Se for a mensagem final, deixa um tempo maior para ler e depois esconde o texto
            if (finalizou) {
                this.time.delayedCall(3000, () => {
                    this.textoInstrucao.setVisible(false);
                });
            }
        });
    }
}
