class loading extends Phaser.Scene {
    constructor() {
        super({ key: 'loading' });
    }

    preload() {
        this.load.image('fundo', 'assets/ambient/parados/selecao/cobasiEmbacada.png');
        this.load.image('logo', 'assets/icons/logoCobasi.png');
    }

    create() {
        // Reset controlado do jogo
        localStorage.clear();
        localStorage.setItem('tipoRacaoAtual', 'standard');
        localStorage.setItem('superPremiumConcluida', 'false');
        localStorage.setItem('jogoIniciado', 'true');
        

        // Padrao do tamanho da tela 1920x1080
        const { width, height } = this.scale;

        // Salva a imagem na variável 'fundo'
        this.add.image(0, 0, 'fundo').setDisplaySize(width, height).setOrigin(0, 0);

        // Carrega a logo do jogo
        this.add.image(width / 2, height / 2, 'logo').setScale(0.9);

        // Coloca texto escrito "carregando..."
        this.add.text(width / 2, height * 0.9, 'Carregando...', {
            fontFamily: 'pixel-font',
            fontSize: '50px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        // Depois de 2 segundos a cena para e troca para a próxima
        this.time.delayedCall(2000, () => {
            this.scene.stop('loading');
            this.scene.start('telaInicial');
            // this.scene.start('cozinha');
        });
    }
}