class telaInicial extends Phaser.Scene {
    constructor() {
        super({ key: 'telaInicial' });
    }
    
    // precarrega os assets
    preload() { 
        this.load.image(telaInicioName, telaInicioPath);
        this.load.image(nuvemName, nuvemPath);
        this.load.image(botaoInicioName, botaoInicioPath);
    }
    
    // cria os objetos e define as animações
    create() {
        this.add.image(0, 0, telaInicioName).setDisplaySize(800, 600).setOrigin(0, 0); // carrega a tala d inicio setando tamanho e origem
        

        
        const botaoInicio = this.add.sprite(400, 500, botaoInicioName).setOrigin(0.5, 0.5).setScale(0.35); // cria o botão de iniciar
        this.tweens.add({       // Animação de flutuação do botão
            targets: botaoInicio,
            y: 492,  // move para cima 18 pixels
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
			this.scene.start('gameScene') 
        });
        


        // lista com as configurações das animações das nuvens
        const configsNuvens = [
            { x: -50,  y: 25,  scale: 0.1,   flipX: false, destinoX: 850, duration: 40000, ease: 'Linear' },
            { x: -100, y: 10,  scale: 0.04,  flipX: true,  destinoX: 850, duration: 25000, ease: 'Sine.easeInOut' },
            { x: -350, y: 20,  scale: 0.06,  flipX: true,  destinoX: 850, duration: 30000, ease: 'Linear' },
            { x: 900,  y: 15,  scale: 0.05,  flipX: true,  destinoX: -50, duration: 28000, ease: 'Sine.easeInOut' },
            { x: 1200, y: 100, scale: 0.075, flipX: false, destinoX: -50, duration: 35000, ease: 'Linear' }
        ];

        // Usa o forEach (um tipo de loop) para ler cada linha da lista acima
        configsNuvens.forEach(config => {
            
            // Cria a nuvem com os dados da lista
            const nuvem = this.add.sprite(config.x, config.y, nuvemName)
                .setOrigin(0, 0)
                .setScale(config.scale)
                .setFlip(config.flipX, false);

            // Cria o Tween da nuvem recém-criada
            this.tweens.add({
                targets: nuvem,
                x: config.destinoX,
                duration: config.duration,
                repeat: -1,
                ease: config.ease
            });
            
        });
    }
}
