// Cena de carregamento, exibida enquanto os recursos do jogo estão sendo carregados
class loading extends Phaser.Scene {
    constructor() {
        super({ key: 'loading' });
    }

    // precarrega as imagens para a tela de carregamento
    preload() {
        this.load.image('fundo', 'assets/ambient/parados/selecao/cobasiEmbacada.png');
        this.load.image('logo', 'assets/icons/logoCobasiChef.png');
    }

    // cria a cena de carregamento
    create(data) {
        // Padrao do tamanho da tela 1920x1080
        const { width, height } = this.scale;

        // Mantém a identidade visual da seleção
        // Salva a imagem na variável 'fundo'
        this.add.image(0, 0, 'fundo').setDisplaySize(width, height).setOrigin(0, 0);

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
