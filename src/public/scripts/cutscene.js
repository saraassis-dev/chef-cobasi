// CÓDIGO EM DESENVOLVIMENTO (SPRINT 3) - CUTSCENE

// Ajustes a serem feitos: Adicionar em assets as sprites sheets, fazer começar do lado esquerdo, testar com as assets corretas

class cutscene extends Phaser.Scene {
    constructor() {
        super({ key: 'cutscene' });
    }

    preload() {
        // Carrega o fundo (ajustar para o fundo correto quando Edu terminar)
        this.load.image('fundoCobasiExpandida', 'assets/ambient/parados/cobasi_expandida.png');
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
            petSpritePath = 'assets/Personagens/gatoAndandoLado.png'; // ajuste conforme o nome do arquivo do gato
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
    }

    create() { 
        const width = this.scale.width; 
        const height = this.scale.height;

        //Adiciona o fundo na tela nos tamanhos corretos
        this.add.image(width / 2, height / 2, 'fundoCobasiExpandida').setDisplaySize(width, height);

        const configsNuvens = [
         //Configura as posições das sprites sheets das nuvens 

            { x: width * 0.2, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: width * 0.6, y: height * 0.15, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width * 0.8, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },

            { x: -350, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, delay: 0, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: -350, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: height * 0.18, scale: 0.75, flipX: false, destinoX: width + 50, duration: 50000, delay: 18000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: -350, y: height * 0.065, scale: 0.35, flipX: false, destinoX: width + 50, duration: 23000, delay: 4000, ease: 'Sine.easeInOut', nuvemName: 'nuvem1' },
            { x: -350, y: height * 0.14, scale: 0.50, flipX: false, destinoX: width + 50, duration: 36000, delay: 27000, ease: 'Linear', nuvemName: 'nuvem2' },
            
            // === Nuvens indo da DIREITA para ESQUERDA ===
            { x: width + 350, y: height * 0.04, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, delay: 13000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width + 350, y: height * 0.16, scale: 0.70, flipX: true, destinoX: -50, duration: 46000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem1' },
            { x: width + 350, y: height * 0.19, scale: 0.30, flipX: true, destinoX: -50, duration: 21000, delay: 22000, ease: 'Linear', nuvemName: 'nuvem2' },
            { x: width + 350, y: height * 0.09, scale: 0.55, flipX: true, destinoX: -50, duration: 38000, delay: 7000, ease: 'Sine.easeInOut', nuvemName: 'nuvem3' },
            { x: width + 350, y: height * 0.01, scale: 0.40, flipX: true, destinoX: -50, duration: 30000, delay: 31000, ease: 'Linear', nuvemName: 'nuvem1' }
        ];

        // Usa o forEach para criar cada nuvem e animá-las
        configsNuvens.forEach(config => {
            const nuvem = this.add.sprite(config.x, config.y, config.nuvemName)
                .setOrigin(0, 0)
                .setScale(config.scale)
                .setFlip(config.flipX, false); 
            
            //Animação das nuvens
            this.tweens.add({
                targets: nuvem,
                x: config.destinoX,
                duration: config.duration,
                delay: config.delay,
                repeat: -1,
                ease: config.ease
            });
        }); 
        
        // Criação das animações dos personagens 
        this.anims.create({
            key: 'runPet', 
            frames: this.anims.generateFrameNumbers('cachorroAndandoLado', { start: 0, end: 3 }), // 2x2 spritesheet, frames 0 a 3
            frameRate: 9,
            repeat: -1
        });

        this.anims.create({
            key: 'runTutor', // Nome da animação do tutor
            frames: this.anims.generateFrameNumbers('tutorCorrendo', { start: 1, end: 4 }),
            frameRate: 9,
            repeat: -1
        }); 
    
        // Adiciona os personagens FORA da tela, do lado esquerdo
        const alturaChao = height * 0.75; 
        
        // Inicia com X negativo para começarem fora da tela pela esquerda
        // O tutor começa mais para trás (-350) que o pet (-100)
        this.pet = this.add.sprite(-100, alturaChao, 'cachorroAndandoLado').setScale(2); 
        this.tutor = this.add.sprite(-350, alturaChao, 'tutorCorrendo').setScale(2); 


        // Dá o play nas animações dos personagens
        this.pet.play('runPet');
        this.tutor.play('runTutor');
        
        // Define onde eles vão parar
        const paradaPet = width * 0.55; // O pet vai até 55% da tela
        const paradaTutor = paradaPet - 250; // O tutor para 250 pixels atrás (à esquerda) do pet

        // Anima o movimento do PET
        this.tweens.add({
            targets: this.pet,
            x: paradaPet, 
            duration: 3000, // 3 segundos andando
            ease: 'Linear',
            onComplete: () => {
                this.pet.stop(); 
                this.pet.setFrame(0); 
            }
        });

        // Anima o movimento do TUTOR
        this.tweens.add({
            targets: this.tutor,
            x: paradaTutor, 
            duration: 3000, 
            ease: 'Linear',
            onComplete: () => {
                this.tutor.stop(); 
                this.tutor.setFrame(0); 

                // Espera 1 segundo com eles parados antes de mudar de cena
                this.time.delayedCall(1000, () => {
                    this.scene.stop('cutscene');
                    this.scene.start('hallCobasi');
                });
            }
        });
    }
}