//CÓDIGO EM DESENVOLVIMENTO (SPRINT 3) - CUTSCENE


//Ajustes a serem feitos: Adicionar em assets as sprites sheets, fazer começar do lado esquerdo, testar com as assets corretas

class cutscene extends Phaser.Scene {
    constructor() {
        super({ key: 'cutscene' });
    }

    preload() {
        // 1. Carrega o fundo (ajustar para o fundo correto quando Edu terminar)
        this.load.image('fundoCobasiExpandida', 'assets/ambient/parados/cobasi_expandida.png');

        // 2. Carrega as spritesheets de animação
      

        // GameState para "lembrar" o pet e player que o usuário escolheu
        const petEscolhido = gameState.pet;       // ex: 'dog' ou 'cat'
        const playerEscolhido = gameState.player; // ex: 'HomemPreto', 'MulherBranca', etc.

           //Condicionais para carregar a spritesheet correta do pet escolhido
            let petSpritePath;
            if (petEscolhido === 'dog') {
                console.log("cachorro escolhido");
                petSpritePath = 'assets/Personagens/cachorroAndandoLado.png';
            } else if (petEscolhido === 'cat') {
                petSpritePath = 'assets/Personagens/gatoAndandoLado.png'; // ajuste conforme o nome do arquivo do gato
            } else {
                petSpritePath = `assets/Personagens/${petEscolhido}AndandoLado.png`;
            }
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

        // 3. Adiciona o fundo na tela nos tamanhos corretos
        this.add.image(width / 2, height / 2, 'fundoCobasiExpandida').setDisplaySize(width, height);

        // 4. Criação das animações
        this.anims.create({
            key: 'runPet', //Nome da animação do pet
            frames: this.anims.generateFrameNumbers('cachorroAndandoLado', { start: 0, end: 2 }), // 2x2 spritesheet, frames 0 a 3
            frameRate: 9,
            repeat: -1
        });

        this.anims.create({
            key: 'runTutor', //Nome da animação do tutor
            frames: this.anims.generateFrameNumbers('tutorCorrendo', { start: 1, end: 4 }),
            frameRate: 9,
            repeat: -1
        }); 

        // 5. Adiciona os personagens FORA da tela, do lado esquerdo (AJUSTAR PARA DIREITO)
        const alturaChao = height * 0.75; // Ajuste essa altura para os pés baterem no "chão" do fundo
        
        this.pet = this.add.sprite(width * 1.1, alturaChao, 'cachorroAndandoLado').setScale(2).setFlipX(true); // Começa do lado direito e de costas para a direção que vai andar
        this.tutor = this.add.sprite(width * 0.9, alturaChao, 'tutorCorrendo').setScale(2).setFlipX(true); // Começa do lado direito, um pouco atrás do pet, e de costas para a direção que vai andar

        // Dá o play nas animações dos personagens
        this.pet.play('runPet');
        this.tutor.play('runTutor');

        
        // 6. Movimento até uma posição específica na tela
        
        // Define onde eles vão parar
        const paradaPet = width * 0.6; 
        const paradaTutor = paradaPet - 250; // O tutor para 250 pixels atrás do pet

        // Anima o movimento do PET
        this.tweens.add({
            targets: this.pet,
            x: paradaPet, 
            duration: 3000, // 3 segundos andando
            ease: 'Linear',
            onComplete: () => {
                this.pet.stop(); // Para a animação das sprites do pet
                this.pet.setFrame(0); // Garante que ele pare com os pés juntos no frame 0
            }
        });

        // Anima o movimento do TUTOR
        this.tweens.add({
            targets: this.tutor,
            x: paradaTutor, 
            duration: 3000, // 3 segundos andando
            ease: 'Linear',
            onComplete: () => {
                this.tutor.stop(); // Para a animação das sprites do tutor
                this.tutor.setFrame(0); // Garante que pare no frame inicial

        
                // Espera 1 segundo (1000ms) com eles parados antes de mudar de cena
                this.time.delayedCall(1100, () => {
                    this.scene.stop('cutscene'); //Para a cutscene
                    this.scene.start('hallCobasi'); //Inicia a próxima cena (hallCobasi)
                });
            }
        });
        
        
        
        
        
        
        
        
        
        
    }
}