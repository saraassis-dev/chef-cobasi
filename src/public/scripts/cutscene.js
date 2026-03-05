//CÓDIGO EM DESENVOLVIMENTO (SPRIT 3)

class cutscene extends Phaser.Scene {
    constructor() {
        super({ key: 'cutscene' });
    }

    preload() {
        // 1. Carrega o fundo
        this.load.image('fundoCobasiExpandida', 'assets/ambient/parados/cobasi_expandida.png');

        // 2. Carrega as spritesheets de animação
        // IMPORTANTE: Ajuste o caminho das imagens e o frameWidth/frameHeight 
        // de acordo com o tamanho exato de cada "quadro" do seu desenho.
        
        // Aqui usamos o gameState para pegar dinamicamente o pet e player que o usuário escolheu!
        const petEscolhido = gameState.pet;       // ex: 'dog' ou 'cat'
        const playerEscolhido = gameState.player; // ex: 'HomemPreto', 'MulherBranca', etc.

           
            let petSpritePath;
            if (petEscolhido === 'dog') {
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

        // 3. Adiciona o fundo na tela
        this.add.image(width / 2, height / 2, 'fundoCobasiExpandida').setDisplaySize(width, height);

        // 4. Criação das animações (lendo os quadros da spritesheet)
        this.anims.create({
            key: 'runPet',
            frames: this.anims.generateFrameNumbers('cachorroAndandoLado', { start: 0, end: 1 }), // 2x2 spritesheet, frames 0 a 3
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'runTutor',
            frames: this.anims.generateFrameNumbers('tutorCorrendo', { start: 1, end: 5 }),
            frameRate: 9,
            repeat: -1
        }); 

        // 5. Adiciona os personagens FORA da tela, do lado esquerdo
        // O tutor fica em um "X" mais negativo para nascer atrás do pet
        const alturaChao = height * 0.75; // Ajuste essa altura para os pés baterem no chão do seu fundo
        
        this.pet = this.add.sprite(-100, alturaChao, 'cachorroAndandoLado').setScale(2);
        this.tutor = this.add.sprite(-350, alturaChao, 'tutorCorrendo').setScale(2);

        // Dá o play nas animações das perninhas
        this.pet.play('runPet');
        this.tutor.play('runTutor');

        
        // 6. Movimento até uma posição específica na tela
        
        // Define onde eles vão parar (Ex: width * 0.6 é um pouco depois do meio da tela)
        const paradaPet = width * 0.6; 
        const paradaTutor = paradaPet - 250; // O tutor para 250 pixels atrás do pet

        // Anima o movimento do PET
        this.tweens.add({
            targets: this.pet,
            x: paradaPet, 
            duration: 3000, // 3 segundos andando
            ease: 'Linear',
            onComplete: () => {
                this.pet.stop(); // Para a animação das perninhas do pet
                this.pet.setFrame(0); // (Opcional) Garante que ele pare com os pés juntos no frame 0
            }
        });

        // Anima o movimento do TUTOR
        this.tweens.add({
            targets: this.tutor,
            x: paradaTutor, 
            duration: 1500, // 3 segundos andando
            ease: 'Linear',
            onComplete: () => {
                this.tutor.stop(); // Para a animação das perninhas do tutor
                this.tutor.setFrame(0); // Garante que pare no frame inicial

                // Cria um pequeno suspense! 
                // Espera 1 segundo (1000ms) com eles parados antes de mudar de cena
                this.time.delayedCall(1000, () => {
                    this.scene.stop('cutscene');
                    this.scene.start('hallCobasi'); 
                });
            }
        });
        
        
        
        
        
        
        
        
        
        
    }
}