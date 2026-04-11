// Cena de carregamento, exibida enquanto os recursos do jogo estão sendo carregados
class loading extends Phaser.Scene {
    constructor() {
        super({ key: 'loading' });
    }

    // precarrega as imagens para a tela de carregamento
    preload() {
        // Carregamento dos áudios de fundo de todo o jogo
        // A 'key' (primeiro parâmetro) deve ser idêntica ao que você chama no seu objeto Som
        this.load.audio('assets/sons/fundoCenas.ogg', 'assets/sons/fundoCenas.ogg');
        this.load.audio('assets/sons/fundoLoja.ogg', 'assets/sons/fundoLoja.ogg');
        this.load.audio('assets/sons/fundoMinigame.mp3', 'assets/sons/fundoMinigame.mp3');
        this.load.audio('assets/sons/fundoDesfecho.ogg', 'assets/sons/fundoDesfecho.ogg');

        // Carregamento das imagens para a tela de carregamento
        this.load.image('fundoLoading', 'assets/ambient/parados/selecao/cobasiEmbacada.png');
        this.load.image('logo', 'assets/icons/logoNova.png');

        // Precarrega todos os áudios do jogo
        carregarAudios(this);
    }

    // cria a cena de carregamento
    create(data) {
        // Padrao do tamanho da tela 1920x1080
        const { width, height } = this.scale;

        // Cria a imagem de fundo
        this.add.image(0, 0, 'fundoLoading').setDisplaySize(width, height).setOrigin(0, 0);

        // Carrega a logo do jogo
        this.add.image(width / 2, height / 2, 'logo').setScale(0.9);

        // Coloca texto escrito "carregando..."
        this.add.text(width / 2, height * 0.9, 'Carregando...', {
            fontFamily: 'pixel-font',
            fontSize: '40px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        // Se estiver sendo usado apenas como overlay de carregamento, não redireciona
        if (data && data.isOverlay) {
            return;
        }

        // Depois de 2 segundos a cena para e troca para a proxima (apenas se for a tela de splash inicial)
        this.time.delayedCall(2000, () => {
            this.scene.stop('loading');
            this.scene.start('telaInicial');
        });
    }
}