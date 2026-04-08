class introducaoNarrativa extends Phaser.Scene {
    constructor() {
        super({ key: 'introducaoNarrativa' });
    }

    // Carrega os assets necessarios para a cena
    preload() {
        this.load.image('fundoCobasiExpandida', 'assets/ambient/parados/introducao/telaIntroducaoNarrativa.png');

        this.load.image("nuvem1", "assets/ambient/moveis/nuvem1.png");
        this.load.image("nuvem2", "assets/ambient/moveis/nuvem2.png");
        this.load.image("nuvem3", "assets/ambient/moveis/nuvem3.png");

        //Carrega as spritesheets de animação
        // Carrega player e pet usando o mesmo sistema do resto do jogo
        carregarPersonagens(this);
    }

    // Cria a cena, adicionando o fundo, as nuvens e os personagens
    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        // Toca o som da loja ao entrar na cena
        Som.tocarLoja(); // toca som ao entrar na cena
        criarAnimacaoPersonagens(this);

        // Fundo da cena
        this.add.image(width / 2, height / 2, 'fundoCobasiExpandida')
            .setDisplaySize(width, height);

        // Configuração das nuvens
        const configsNuvens = [

            // Nuvens que já começam dentro da tela
            { x: width * 0.2, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: width * 0.6, y: height * 0.15, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width * 0.8, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },

            // Nuvens que começam fora da tela pela esquerda
            { x: -350, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, delay: 0, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: -350, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: height * 0.18, scale: 0.75, flipX: false, destinoX: width + 50, duration: 50000, delay: 18000, ease: 'Linear', nuvemName: 'nuvem3' },

            // Nuvens que começam fora da tela pela direita
            { x: width + 350, y: height * 0.04, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, delay: 13000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width + 350, y: height * 0.16, scale: 0.70, flipX: true, destinoX: -50, duration: 46000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem1' },
            { x: width + 350, y: height * 0.19, scale: 0.30, flipX: true, destinoX: -50, duration: 21000, delay: 22000, ease: 'Linear', nuvemName: 'nuvem2' }
        ];

        // Percorre cada configuração de nuvem
        configsNuvens.forEach(config => {
            const nuvem = this.add.sprite(config.x, config.y, config.nuvemName)
                .setOrigin(0, 0)
                .setScale(config.scale)
                .setFlip(config.flipX, false);

            // Adiciona animação de movimento
            this.tweens.add({
                targets: nuvem,
                x: config.destinoX, // posição final no eixo X
                duration: config.duration, // tempo que leva para atravessar a tela
                delay: config.delay || 0, // atraso antes de começar, se não tiver, começa imediatamente
                repeat: -1,
                ease: config.ease
            });
        });

        // Altura do chão
        const alturaChao = height * 0.75;

        // Tutor e pet entram caminhando na cena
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

                // Depois da caminhada, segue para o hall
                // Depois de 1 segundo a cena para e troca para o proximo
                this.time.delayedCall(1000, () => {
                    this.scene.stop('introducaoNarrativa');
                    this.scene.start('hallCobasi');
                });
            }
        });
    }
}
