class loja extends Phaser.Scene {
    constructor() {
        super({ key: 'loja' });
    }

    preload() {
        // Apenas carregue os assets aqui
        this.load.image('interiorLoja', 'assets/ambient/parados/interiorLoja.png');
        this.load.image('armariosLoja', 'assets/ambient/parados/armariosLoja.png');


        const petEscolhido = localStorage.getItem('petEscolhido') || 'dog';
        const playerEscolhido = localStorage.getItem('playerEscolhido') || 'HomemPreto';

        // 3. Carregar Spritesheets dinâmicas para movimento
        this.load.spritesheet('tutorAndando', `assets/Personagens/${playerEscolhido}AndandoLado.png`, { 
            frameWidth: 130, 
            frameHeight: 130 
        });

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
        
    }

    create() {
        // Definição das dimensões facilitada
        const { width, height } = this.scale;

        //CONFIGURAR SELEÇÃO DO PERSONAGEM -> SPRITES SHEETS 

        // Fundo da loja (Renderizado na ordem: o primeiro fica atrás)
        this.add.image(width / 2, height / 2, 'interiorLoja').setDisplaySize(width, height);

        // Adiciona itens à loja
        this.add.image(width * 0.17, height * 0.5, 'armariosLoja').setScale(0.2);

        // Configura os controles (Certifique-se que essa função retorna o objeto de teclas)
        if (typeof configControls === 'function') {
            this.key = configControls(this);
        }

        this.pet = this.add.sprite(width * 1.1, alturaChao, 'cachorroAndandoLado').setScale(2).setFlipX(true); // Começa do lado direito e de costas para a direção que vai andar
        this.tutor = this.add.sprite(width * 0.9, alturaChao, 'tutorCorrendo').setScale(2).setFlipX(true); // Começa do lado direito, um pouco atrás do pet, e de costas para a direção que vai andar
    }

    update() {
        // Verifica se o player e os controles existem antes de chamar o update
        if (this.player && this.key) {
            listeningControls(this.player, this.pet, this.key);

            this.scene.stop('loja');
            this.scene.start('cozinha');
        }
    }
}