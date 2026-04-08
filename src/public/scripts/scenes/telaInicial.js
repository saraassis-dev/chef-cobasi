// Tela inicial do jogo - Sprint 1 e 2

class telaInicial extends Phaser.Scene {
    constructor() {
        super({ key: 'telaInicial' });
    }

    // Carrega os assets antes do load da cena
    preload() {
        this.load.image("telaInicio", "assets/ambient/parados/inicio/telaInicial.png");
        this.load.image("nuvem1", "assets/ambient/moveis/nuvem1.png");
        this.load.image("nuvem2", "assets/ambient/moveis/nuvem2.png");
        this.load.image("nuvem3", "assets/ambient/moveis/nuvem3.png");
        this.load.image("botaoInicio", "assets/ambient/moveis/botaoinicio.png");
    }

    // Cria os elementos visuais e define as animações
    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        // Monta a tela inicial
        // fundo cobrindo toda a tela
        this.fundo = this.add.image(0, 0, 'telaInicio')
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        // Botão centralizado horizontalmente, na parte inferior da tela
        this.botaoInicio = this.add.sprite(width / 2 + 25, height * 0.90, 'botaoInicio')
            .setOrigin(0.5, 0.5)
            .setScale(0.5);

        // Animação de flutuação do botão
        this.tweens.add({
            targets: this.botaoInicio,
            y: height * 0.89,
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Torna o botão "clicável" com hitbox que respeita cantos arredondados
        this.botaoInicio.setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 13 });

        // Eventos do Botão
        this.botaoInicio.on('pointerover', () => {
        this.botaoInicio.setTint(0x999999); // escurece no hover
        });

        // Remove o tint quando o mouse sair do botão
        this.botaoInicio.on('pointerout', () => {
            this.botaoInicio.clearTint();
        });

        // Evento de clique do botão, que inicia o jogo
        this.botaoInicio.on('pointerdown', () => {
            Som.tocarLoja(); // toca após clique do usuário

            AudioManager.tocarEfeito('assets/sons/clickBotao.mp3');
            this.scene.stop('telaInicial');
            this.scene.start('selecaoPersonagem');
        });

        // lista com as configurações das animações das nuvens (posições relativas)
        const configsNuvens = [
            { x: width * 0.2, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: width * 0.6, y: height * 0.15, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width * 0.8, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            // Nuvens indo da ESQUERDA para DIREITA
            { x: -350, y: height * 0.02, scale: 0.60, flipX: false, destinoX: width + 50, duration: 42000, delay: 0, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: -350, y: height * 0.11, scale: 0.40, flipX: false, destinoX: width + 50, duration: 28000, delay: 9000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: height * 0.18, scale: 0.75, flipX: false, destinoX: width + 50, duration: 50000, delay: 18000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: -350, y: height * 0.065, scale: 0.35, flipX: false, destinoX: width + 50, duration: 23000, delay: 4000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: height * 0.14, scale: 0.50, flipX: false, destinoX: width + 50, duration: 36000, delay: 27000, ease: 'Linear', nuvemName: 'nuvem1' },
            // Nuvens indo da DIREITA para ESQUERDA
            { x: width + 350, y: height * 0.04, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, delay: 13000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: width + 350, y: height * 0.16, scale: 0.70, flipX: true, destinoX: -50, duration: 46000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem1' },
            { x: width + 350, y: height * 0.19, scale: 0.30, flipX: true, destinoX: -50, duration: 21000, delay: 22000, ease: 'Linear', nuvemName: 'nuvem2' },
            { x: width + 350, y: height * 0.09, scale: 0.55, flipX: true, destinoX: -50, duration: 38000, delay: 7000, ease: 'Sine.easeInOut', nuvemName: 'nuvem3' },
            { x: width + 350, y: height * 0.01, scale: 0.40, flipX: true, destinoX: -50, duration: 30000, delay: 31000, ease: 'Linear', nuvemName: 'nuvem1' },
        ];

        // Cria as nuvens animadas
        // Cria cada nuvem e anima ela de uma ponta à outra da tela
        configsNuvens.forEach(config => {
            const nuvem = this.add.sprite(config.x, config.y, config.nuvemName)
                .setOrigin(0, 0)
                .setScale(config.scale)
                .setFlip(config.flipX, false);

                // Anima a nuvem para se mover horizontalmente de um lado a outro da tela, com duração e delay configuráveis
            this.tweens.add({
                targets: nuvem,
                x: config.destinoX,
                duration: config.duration,
                delay: config.delay,
                repeat: -1,
                ease: config.ease
            });
        });
    }
}
