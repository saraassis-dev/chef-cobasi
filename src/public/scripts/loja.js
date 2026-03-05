class loja extends Phaser.Scene {
    constructor() {
        super({ key: 'loja' });
    }

    preload() {
        this.add.image(width / 2, height / 2, 'interiorLoja').setDisplaySize(width, height);
        this.load.image('interiorLoja', 'assets/ambient/parados/interiorLoja.png');
        this.load.image('armariosLoja', 'assets/ambient/parados/armariosLoja.png');
       
       
    }

    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        this.add.image(width / 2, height / 2, 'fundoLoja').setDisplaySize(width, height);

        // Adiciona itens à loja
        this.add.image(width * 0.25, height * 0.5, 'item1').setScale(0.5);
        this.add.image(width * 0.5, height * 0.5, 'item2').setScale(0.5);
        this.add.image(width * 0.75, height * 0.5, 'item3').setScale(0.5);
    }
}