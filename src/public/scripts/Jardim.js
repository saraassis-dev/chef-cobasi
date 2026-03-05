class Jardim extends Phaser.Scene {
    constructor() {
        super({ key: 'jardimCobasi' });
    }

    //Carrega as imagens e sprites 
    preload() {
        this.load.image("jardim", "./assets/ambient/parados/jardimTeste.png");
        
        this.load.spritesheet("HomenBranco", "./assets/Personagens/walk.png", { frameWidth: 64, frameHeight: 64 });       
    }

    //Coloca os objetos na tela
    create() {

        // Coloca o fundo
        const width = this.scale.width;   // 1920
        const height = this.scale.height;  // 1080 

        this.add.image(width/2, height/2, "jardim");

        // Cria o HomemBranco
        this.player = this.physics.add.sprite(400, 300, 'HomenBranco').setScale(0.5);
        
        // Cria o pet (temporariamente igual ao player - ajuste conforme necessário)
        this.pet = this.physics.add.sprite(300, 300, 'HomenBranco').setScale(0.5);

        // Cria as animações simples
        this.anims.create({
         key: 'cima',
         frames: this.anims.generateFrameNumbers('HomemBranco', { start: 0, end: 8 }),
         frameRate: 10,
         repeat: -1
        });

       this.anims.create({
         key: 'baixo',
         frames: this.anims.generateFrameNumbers('HomemBranco', { start: 18, end: 26 }),
         frameRate: 10,
         repeat: -1
        });

        this.anims.create({
         key: 'direita',
         frames: this.anims.generateFrameNumbers('HomemBranco', { start: 9, end: 17 }),
         frameRate: 10,
         repeat: -1
        });

        this.anims.create({
         key: 'esquerda',
         frames: this.anims.generateFrameNumbers('HomemBranco', { start: 27, end: 35 }),
         frameRate: 10,
         repeat: -1
        });
        
        // Animações para o pet
        this.anims.create({
         key: 'andarPet',
         frames: this.anims.generateFrameNumbers('HomenBranco', { start: 9, end: 17 }),
         frameRate: 10,
         repeat: -1
        });
        
        this.anims.create({
         key: 'andarPersonagem',
         frames: this.anims.generateFrameNumbers('HomenBranco', { start: 9, end: 17 }),
         frameRate: 10,
         repeat: -1
        });

        // Configura as setas do teclado
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // Controle de qual passo do tutorial estamos (0 = cima, 1 = baixo, etc)
        this.passoTutorial = 0;
        this.esperandoProximoPasso = false; // Trava para não pular dois textos de uma vez

        // Texto na tela
        this.textoInstrucao = this.add.text(400, 100, "Pressione a SETA PARA CIMA para andar.", {
            fontSize: '24px', fill: '#ffffff', backgroundColor: '#000000', padding: 10
        }).setOrigin(0.5);
    }

    //O que acontece a cada segundo no jogo
    update() {
        // Personagens ficam parados a menos que uma tecla seja apertada
        this.player.setVelocity(0);

        // Se estiver esperando o texto mudar, para a função por aqui
        if (this.esperandoProximoPasso) {
            this.player.anims.stop();
            this.pet.anims.stop();
            return; 
        }

        const velocidade = 200;
        let estaAndando = false;

        // Lógica dos passos (Cima -> Baixo -> Esquerda -> Direita)
        if (this.passoTutorial === 0 && this.cursors.up.isDown) {
            this.moverParaCima(velocidade);
            estaAndando = true;
            this.mudarTextoEPasso("Muito bem! Agora pressione a SETA PARA BAIXO.");

        } else if (this.passoTutorial === 1 && this.cursors.down.isDown) {
            this.moverParaBaixo(velocidade);
            estaAndando = true;
            this.mudarTextoEPasso("Ótimo! Pressione a SETA PARA A ESQUERDA.");

        } else if (this.passoTutorial === 2 && this.cursors.left.isDown) {
            this.moverParaEsquerda(velocidade);
            estaAndando = true;
            this.mudarTextoEPasso("Quase lá! Pressione a SETA PARA A DIREITA.");

        } else if (this.passoTutorial === 3 && this.cursors.right.isDown) {
            this.moverParaDireita(velocidade);
            estaAndando = true;
            this.mudarTextoEPasso("Tutorial Concluído!", true);
        }

        // Dá o play na animação de andar
        if (estaAndando) {
            this.player.anims.play('andarPersonagem', true);
            this.pet.anims.play('andarPet', true);
        } else {
            this.player.anims.stop();
            this.pet.anims.stop();
        }
    }

    // --- FUNÇÕES SIMPLES DE MOVIMENTO E TEXTO ---

    moverParaCima(vel) {
        this.player.setVelocityY(-vel);
        this.pet.setVelocityY(-vel);
    }

    moverParaBaixo(vel) {
        this.player.setVelocityY(vel);
        this.pet.setVelocityY(vel);
    }

    moverParaEsquerda(vel) {
        this.player.setVelocityX(-vel);
        this.pet.setVelocityX(-vel);
        this.player.setFlipX(true); 
        this.pet.setFlipX(true);
    }

    moverParaDireita(vel) {
        this.player.setVelocityX(vel);
        this.pet.setVelocityX(vel);
        this.player.setFlipX(false); 
        this.pet.setFlipX(false);
    }

    mudarTextoEPasso(novoTexto, finalizou = false) {
        this.esperandoProximoPasso = true; // Pausa o jogo rapidinho
        
        // Espera 1 segundo para mudar o texto, pro jogador ver o que ele fez
        this.time.delayedCall(1000, () => {
            this.passoTutorial++;
            this.textoInstrucao.setText(novoTexto);
            this.esperandoProximoPasso = false; // Despausa o jogo

            if (finalizou) {
                console.log("Acabou o tutorial!");
            }
        });
    }
}