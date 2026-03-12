class jardim extends Phaser.Scene {
    constructor() {
        super({ key: 'jardim' });
    }

    // Carrega as imagens e sprites 
    preload() {
        this.load.image("jardim", "assets/ambient/parados/fundoJardim.png");
        this.load.image("arvore", "assets/ambient/parados/arvore.png");      
        
        preloadCharacters(this);
    }

    // Coloca os objetos na tela
    create() {
        // Configura as teclas puxando a função do controls.js (certifique-se que existe)
        this.keys = configControls(this);

        // Coloca o fundo
        this.width = this.scale.width;   
        this.height = this.scale.height;  
        
        this.fundo = this.add.image(0, 0, 'jardim')
            .setDisplaySize(this.width, this.height)
            .setOrigin(0, 0);

        // Cria o Player e o Pet usando as keys dinâmicas carregadas no controls.js
        this.pet = this.physics.add.sprite((this.width / 2) + 100, this.height / 2, 'pet')
            .setScale(0.6)
            .setCollideWorldBounds(true); // Impede que o pet saia da tela

        //posicao da hitbox do pet
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);

        this.player = this.physics.add.sprite(this.width / 2, this.height / 2, 'player')
            .setScale(1)
            .setCollideWorldBounds(true); // Impede que o player saia da tela

        //posicao da hitbox do player
        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);
        
        // Cria as animações do player e do pet a partir do controls.js
        createCharacterAnimations(this);


        //Adiciona as árvores

        //Adiciona as árvores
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


        // Cria o Player e o Pet (Ajustei o setScale vazio para 1 por segurança)
        // this.pet = this.physics.add.sprite((this.width / 2) + 100, this.height / 2, 'homemBranco')
        //                     .setScale(0.5)
        //                     .setCollideWorldBounds(true); // Impede que o pet saia da tela
        // this.player = this.physics.add.sprite(this.width / 2, this.height / 2, 'homemBranco')
        //                     .setScale(1)
        //                     .setCollideWorldBounds(true); // Impede que o player saia da tela
        
        // Animações // quando por outra sprite vai mudar os numeros
        this.anims.create({ key: 'andarCima', frames: this.anims.generateFrameNumbers('homemBranco', { start: 0, end: 8 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'andarDireita', frames: this.anims.generateFrameNumbers('homemBranco', { start: 27, end: 33 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'andarBaixo', frames: this.anims.generateFrameNumbers('homemBranco', { start: 18, end: 26 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'andarEsquerda', frames: this.anims.generateFrameNumbers('homemBranco', { start: 9, end: 17 }), frameRate: 10, repeat: -1 });



        // Configuração do Tutorial
        this.passoTutorial = -1; 
        this.temporizadorIniciado = false; 
        this.mensagemModoLivreExibida = false;
        this.velocidadePlayer = 300; // Velocidade própria para o movimento do tutorial

        // Caixa de texto inicial
        this.textoInstrucao = this.add.text(this.width/2, 900, "Olá! Agora você vai aprender como\n se movimentar pelo jogo.", {
            fontSize: '40px', fill: '#ffffff', backgroundColor: '#00373a', padding: 15, align: 'center'
        }).setOrigin(0.5);

        // Espera 5 segundos para o jogador ler a introdução
        this.time.delayedCall(4000, () => {
            this.textoInstrucao.setText("Pressione a tecla W para andar para cima.");
            this.passoTutorial = 0; 
        });
    }

    // O que acontece a cada frame no jogo
    update() {
    
        if (this.passoTutorial < 4) {
            
            this.player.setVelocity(0); // Para o player se não apertar a tecla certa
            let estaAndando = false;

            // PASSO 0: TECLA W (CIMA)
            if (this.passoTutorial === 0 && this.keys.up.isDown) {
                this.player.setVelocityY(-this.velocidadePlayer); // Move o player para cima
                this.player.setFlipX(false);
                this.player.anims.play('walkUp', true);
                estaAndando = true;
                this.mudarTextoEPasso("Muito bem! Agora pressione a tecla S para andar para baixo.");
            } 
            // PASSO 1: TECLA S (BAIXO)
            else if (this.passoTutorial === 1 && this.keys.down.isDown) {
                this.player.setVelocityY(this.velocidadePlayer); // Move o player para baixo
                this.player.setFlipX(false);
                this.player.anims.play('walkDown', true);
                estaAndando = true;
                this.mudarTextoEPasso("Ótimo! Pressione a tecla A para andar para esquerda.");
            } 
            // PASSO 2: TECLA A (ESQUERDA)
            else if (this.passoTutorial === 2 && this.keys.left.isDown) {
                this.player.setVelocityX(-this.velocidadePlayer); // Move o player para esquerda
                this.player.setFlipX(true);
                this.player.anims.play('walkRight', true);
                estaAndando = true;
                this.mudarTextoEPasso("Quase lá! Pressione a tecla D para andar para direita");
            } 
            // PASSO 3: TECLA D (DIREITA)
            else if (this.passoTutorial === 3 && this.keys.right.isDown) {
                this.player.setVelocityX(this.velocidadePlayer); // Move o player para direita
                this.player.setFlipX(false);
                this.player.anims.play('walkRight', true);
                estaAndando = true;
                this.mudarTextoEPasso("Tutorial Concluído! Pode explorar.", true);
            } 
            
            // Controle de animação do Player no tutorial
            if (!estaAndando) {
                this.player.anims.stop();
                this.player.play('frontIdle', true); // Fica parado de frente
            }

        } 

        // MODO LIVRE (Após o Tutorial)

        else if (this.passoTutorial >= 4) {
            
            this.player.setVelocity(0);
            
            if (!this.mensagemModoLivreExibida) {
                this.mensagemModoLivreExibida = true; // Trava para não repetir 60x por segundo
                
                this.time.delayedCall(5000, () => {
                    this.textoInstrucao.setText("Siga para direita para continuar.");
                    this.textoInstrucao.setVisible(true); // Faz o texto reaparecer
                });
            }

            // Animações do modo livre APENAS para o Player (O Pet age sozinho lá embaixo)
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
            
            // TRANSIÇÃO DE CENA (Quando encostar na borda direita)
            if(this.player.x >= this.width - 100){ 
                this.scene.stop('jardim');
                this.scene.start('cutscene');
            }
        }

        // INTELIGÊNCIA DO PET (Segue o tutor sempre)
        
        // Calcula a distância entre o tutor e o pet
        const distancia = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.pet.x, this.pet.y);

        // Se o pet estiver a mais de 60 pixels de distância, ele anda até o player
        if (distancia > 60) {
            // Interpolação (Lerp) para movimento suave. (Note o uso do 'this.')
            this.pet.x += (this.player.x - this.pet.x) * 0.03;
            this.pet.y += (this.player.y - this.pet.y) * 0.03;

            // Lógica para espelhar o pet quando ele andar para a esquerda
            if (Math.abs(this.player.x - this.pet.x) > 5) {
                this.pet.setFlipX(this.player.x < this.pet.x);
            }

            // Toca a animação de caminhada do pet
            this.pet.anims.play('petWalk', true);
        } else {
            // Chegou perto do player, ele para e volta para idle
            this.pet.anims.stop();
            this.pet.play('petIdle', true);
        }
    }

    // --- FUNÇÃO DE TRANSIÇÃO DO TUTORIAL ---
    mudarTextoEPasso(novoTexto, finalizou = false) {
        if (this.temporizadorIniciado) return;

        this.temporizadorIniciado = true; 
        
        this.time.delayedCall(3000, () => {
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