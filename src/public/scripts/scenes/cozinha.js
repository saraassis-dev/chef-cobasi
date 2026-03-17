class cozinha extends Phaser.Scene {
    constructor() {
        super({ key: 'cozinha' });
    }

    preload() {
        this.load.image('cozinha', 'assets/ambient/parados/cozinha/cozinha.png');
        preloadCharacters(this);
    }

    create() {
        const { width, height } = this.scale;

        this.add.image(0, 0, 'cozinha')
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        settarMovimentacaoPlayer(this);
    }

    update() {
        listeningControls(this.player, null, this.keys);
    }
}