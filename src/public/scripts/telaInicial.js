// A base foi a entrega do art2 sprint 1
// O código foi adaptado para a entrega do art2 sprint 2

class telaInicial extends Phaser.Scene {
    constructor() {
        super({ key: 'telaInicial' });
    }

    // precarrega os assets
    preload() {
        this.load.image("telaInicio", "assets/ambient/parados/cobasiSemNuvens.png");
        this.load.image("nuvem1", "assets/ambient/moveis/nuvem1.png");
        this.load.image("nuvem2", "assets/ambient/moveis/nuvem2.png");
        this.load.image("nuvem3", "assets/ambient/moveis/nuvem3.png");
        this.load.image("botaoInicio", "assets/ambient/moveis/botaoinicio.png");
    }

    // cria os objetos e define as animações
    create() {
        this.add.image(0, 0, 'telaInicio').setDisplaySize(gameState.tamanhoTelaX, gameState.tamanhoTelaY).setOrigin(0, 0); // carrega a tala d inicio setando tamanho e origem


        const botaoInicio = this.add.sprite(gameState.tamanhoTelaX / 2, gameState.tamanhoTelaY / 2 + 245, 'botaoInicio').setOrigin(0.5, 0.5).setScale(0.4); // cria o botão de iniciar
        this.tweens.add({       // Animação de flutuação do botão
            targets: botaoInicio,
            y: gameState.tamanhoTelaY / 2 + 220,  // move o botão para cima
            duration: 1500,  // 1.5 segundos
            repeat: -1,  // repetir infinitas vezes
            yoyo: true,  // volta para a posição original 
            ease: 'Sine.inOut'  // movimento suave
        });
        // tornar o botão "clicável" com hitbox que respeita cantos arredondados
        botaoInicio.setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 16 });

        botaoInicio.on('pointerover', () => { // mouse passou por cima do botão
            botaoInicio.setTint(0x999999); // aplica tom cinza ao passar o mouse
        });

        botaoInicio.on('pointerout', () => { // mouse saiu de cima
            botaoInicio.clearTint(); // volta ao normal
        });

        botaoInicio.on('pointerdown', () => {  // clicou no botão
            this.scene.stop('telaInicial'); // para a cena de início
            this.scene.start('selecaoPersonagem')
        });



        // lista com as configurações das animações das nuvens
        const configsNuvens = [
            // === Nuvens indo da ESQUERDA para DIREITA ===
            { x: -350, y: 20, scale: 0.60, flipX: false, destinoX: gameState.tamanhoTelaX + 50, duration: 42000, delay: 0, ease: 'Linear', nuvemName: 'nuvem1' },
            { x: -350, y: 120, scale: 0.40, flipX: false, destinoX: gameState.tamanhoTelaX + 50, duration: 28000, delay: 9000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: 190, scale: 0.75, flipX: false, destinoX: gameState.tamanhoTelaX + 50, duration: 50000, delay: 18000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: -350, y: 70, scale: 0.35, flipX: false, destinoX: gameState.tamanhoTelaX + 50, duration: 23000, delay: 4000, ease: 'Sine.easeInOut', nuvemName: 'nuvem2' },
            { x: -350, y: 155, scale: 0.50, flipX: false, destinoX: gameState.tamanhoTelaX + 50, duration: 36000, delay: 27000, ease: 'Linear', nuvemName: 'nuvem1' },
            // === Nuvens indo da DIREITA para ESQUERDA ===
            { x: gameState.tamanhoTelaX + 350, y: 45, scale: 0.45, flipX: true, destinoX: -50, duration: 33000, delay: 13000, ease: 'Linear', nuvemName: 'nuvem3' },
            { x: gameState.tamanhoTelaX + 350, y: 170, scale: 0.70, flipX: true, destinoX: -50, duration: 46000, delay: 2000, ease: 'Sine.easeInOut', nuvemName: 'nuvem1' },
            { x: gameState.tamanhoTelaX + 350, y: 200, scale: 0.30, flipX: true, destinoX: -50, duration: 21000, delay: 22000, ease: 'Linear', nuvemName: 'nuvem2' },
            { x: gameState.tamanhoTelaX + 350, y: 95, scale: 0.55, flipX: true, destinoX: -50, duration: 38000, delay: 7000, ease: 'Sine.easeInOut', nuvemName: 'nuvem3' },
            { x: gameState.tamanhoTelaX + 350, y: 15, scale: 0.40, flipX: true, destinoX: -50, duration: 30000, delay: 31000, ease: 'Linear', nuvemName: 'nuvem1' },
        ];

        // Usa o forEach (um tipo de loop) para ler cada linha da lista acima
        configsNuvens.forEach(config => {

            // Cria a nuvem com os dados da lista
            const nuvem = this.add.sprite(config.x, config.y, config.nuvemName)
                .setOrigin(0, 0)
                .setScale(config.scale)
                .setFlip(config.flipX, false);

            // Cria o Tween da nuvem recém-criada
            this.tweens.add({
                targets: nuvem,
                x: config.destinoX,
                duration: config.duration,
                delay: config.delay,   // escalonamento para distribuição inicial
                repeat: -1,
                ease: config.ease
            });

        });
    }
}
