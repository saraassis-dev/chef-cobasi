class jardim extends Phaser.Scene {
    constructor() {
        super({ key: 'jardim' });
    }

    // Carrega as imagens e sprites 
    preload() {
        this.load.image("jardim", "assets/ambient/parados/fundoJardim.png");
        this.load.spritesheet("homemBranco", "assets/Personagens/walk.png", { frameWidth: 64, frameHeight: 64 });
        this.load.image("arvore", "assets/ambient/parados/arvore.png");      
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
        this.pet = this.physics.add.sprite((this.width / 2) + 100, this.height / 2, 'homemBranco')
                            .setScale(2)
                            .setCollideWorldBounds(true); // Impede que o pet saia da tela
        this.player = this.physics.add.sprite(this.width / 2, this.height / 2, 'homemBranco')
                            .setScale(3)
                            .setCollideWorldBounds(true); // Impede que o player saia da tela
        
        // Animações // quando por outra sprite vai mudar os numeros
        this.anims.create({ key: 'andarCima', frames: this.anims.generateFrameNumbers('homemBranco', { start: 0, end: 8 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'andarDireita', frames: this.anims.generateFrameNumbers('homemBranco', { start: 27, end: 33 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'andarBaixo', frames: this.anims.generateFrameNumbers('homemBranco', { start: 18, end: 26 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'andarEsquerda', frames: this.anims.generateFrameNumbers('homemBranco', { start: 9, end: 17 }), frameRate: 10, repeat: -1 });



        // Configuração do Tutorial
        this.passoTutorial = -1; 
        this.temporizadorIniciado = false; 
        this.mensagemModoLivreExibida = false;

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
                moveUp(this.player); 
                this.player.anims.play('andarCima', true);
                estaAndando = true;
                this.mudarTextoEPasso("Muito bem! Agora pressione a tecla S para andar para baixo.");
            } 
            // PASSO 1: TECLA S (BAIXO)
            else if (this.passoTutorial === 1 && this.keys.down.isDown) {
                moveDown(this.player);
                this.player.anims.play('andarBaixo', true);
                estaAndando = true;
                this.mudarTextoEPasso("Ótimo! Pressione a tecla A para andar para esquerda.");
            } 
            // PASSO 2: TECLA A (ESQUERDA)
            else if (this.passoTutorial === 2 && this.keys.left.isDown) {
                moveLeft(this.player); 
                this.player.anims.play('andarEsquerda', true);
                estaAndando = true;
                this.mudarTextoEPasso("Quase lá! Pressione a tecla D para andar para direita");
            } 
            // PASSO 3: TECLA D (DIREITA)
            else if (this.passoTutorial === 3 && this.keys.right.isDown) {
                moveRight(this.player); 
                this.player.anims.play('andarDireita', true);
                estaAndando = true;
                this.mudarTextoEPasso("Tutorial Concluído! Pode explorar.", true);
            } 
            
            // Controle de animação do Player no tutorial
            if (!estaAndando) {
                this.player.anims.stop();
                this.player.setFrame(18); // Fica parado de frente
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
                moveUp(this.player); 
                this.player.anims.play('andarCima', true);
            } else if (this.keys.down.isDown) {
                moveDown(this.player); 
                this.player.anims.play('andarBaixo', true);
            } else if (this.keys.left.isDown) {
                moveLeft(this.player); 
                this.player.anims.play('andarEsquerda', true);
            } else if (this.keys.right.isDown) {
                moveRight(this.player); 
                this.player.anims.play('andarDireita', true);
            } else {
                this.player.anims.stop();
                this.player.setFrame(18);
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

            // Lógica para decidir qual animação do Pet tocar baseada na direção que ele está indo
            if (Math.abs(this.player.x - this.pet.x) > Math.abs(this.player.y - this.pet.y)) {
                // Movendo mais no eixo X
                if (this.player.x > this.pet.x) this.pet.anims.play('andarDireita', true);
                else this.pet.anims.play('andarEsquerda', true);
            } else {
                // Movendo mais no eixo Y
                if (this.player.y > this.pet.y) this.pet.anims.play('andarBaixo', true);
                else this.pet.anims.play('andarCima', true);
            }
        } else {
            // Chegou perto do player, ele para e olha pra frente
            this.pet.anims.stop();
            this.pet.setFrame(18);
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