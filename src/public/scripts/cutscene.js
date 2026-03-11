class cutscene extends Phaser.Scene {
    constructor() {
        super({ key: 'cutscene' });
    }

    preload() {

        // Fundo
        this.load.image('fundoCobasiExpandida', 'assets/ambient/parados/telaCutscene.png');

        // Nuvens
        this.load.image("nuvem1", "assets/ambient/moveis/nuvem1.png");
        this.load.image("nuvem2", "assets/ambient/moveis/nuvem2.png");
        this.load.image("nuvem3", "assets/ambient/moveis/nuvem3.png");


        // GameState para "lembrar" o pet e player que o usuário escolheu
        const petEscolhido = gameState.pet;       // ex: 'dog' ou 'cat'
        const playerEscolhido = gameState.player; // ex: 'HomemPreto', 'MulherBranca', etc.

        // Condicionais para carregar a spritesheet correta do pet escolhido
        let petSpritePath;
        if (petEscolhido === 'dog') {
            console.log("cachorro escolhido");
            petSpritePath = 'assets/Personagens/cachorroAndandoLado.png';
        } else if (petEscolhido === 'cat') {
            petSpritePath = 'assets/Personagens/gatoAndandoLado.png'; 
        } else {
            petSpritePath = `assets/Personagens/${petEscolhido}AndandoLado.png`;
        }
        
          //Carrega as spritesheets de animação
    
        this.load.spritesheet('cachorroAndandoLado', petSpritePath, {
            frameWidth: 130,
            frameHeight: 130
        });

        this.load.spritesheet('tutorCorrendo', `assets/Personagens/${playerEscolhido}AndandoLado.png`, { 
            frameWidth: 130, 
            frameHeight: 130
        });

        // Carrega player e pet usando o mesmo sistema do resto do jogo
        preloadCharacters(this);

    }

    create() {

        const width = this.scale.width;
        const height = this.scale.height;

        // Fundo
        this.add.image(width / 2, height / 2, 'fundoCobasiExpandida')
            .setDisplaySize(width, height);

        // Configuração das nuvens
        const configsNuvens = [

            { x: width * 0.2, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: width * 0.6, y: height * 0.15, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width * 0.8, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },

            { x: -350, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, delay: 0, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: -350, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: height * 0.18, scale: 0.75, flipX: false, destinoX: width + 50, duration: 50000, delay: 18000, ease: 'Linear', nuvemName: 'nuvem3' },

            { x: width + 350, y: height * 0.04, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, delay: 13000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width + 350, y: height * 0.16, scale: 0.70, flipX: true, destinoX: -50, duration: 46000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem1' },
            { x: width + 350, y: height * 0.19, scale: 0.30, flipX: true, destinoX: -50, duration: 21000, delay: 22000, ease: 'Linear', nuvemName: 'nuvem2' }
        ];

        configsNuvens.forEach(config => {

            const nuvem = this.add.sprite(config.x, config.y, config.nuvemName)
                .setOrigin(0, 0)
                .setScale(config.scale)
                .setFlip(config.flipX, false);

            this.tweens.add({
                targets: nuvem,
                x: config.destinoX,
                duration: config.duration,
                delay: config.delay || 0,
                repeat: -1,
                ease: config.ease
            });
        });

        // Altura do chão
        const alturaChao = height * 0.75;

        // Personagens começam fora da tela
        //pet
        this.pet = this.add.sprite(-100, alturaChao, 'pet').setScale(0.7);
        //tutor
        this.tutor = this.add.sprite(-350, alturaChao, 'player').setScale(1.1);

        // Animações (usando as mesmas do resto do jogo)
        this.pet.play('petWalk');
        this.tutor.play('walkRight');

        const paradaPet = width * 0.55;
        const paradaTutor = paradaPet - 250;

        // Movimento do pet
        this.tweens.add({
            targets: this.pet,
            x: paradaPet,
            duration: 3000,
            ease: 'Linear',
            onComplete: () => {
                this.pet.anims.stop();
                this.pet.setFrame(0);
            }
        });

        // Movimento do tutor
        this.tweens.add({
            targets: this.tutor,
            x: paradaTutor,
            duration: 3000,
            ease: 'Linear',
            onComplete: () => {

                this.tutor.anims.stop();
                this.tutor.setFrame(0);

                this.time.delayedCall(1000, () => {
                    this.scene.stop('cutscene');
                    this.scene.start('hallCobasi');
                });
            }
        });
    }
}