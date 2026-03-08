//CÓDIGO EM DESENVOLVIMENTO (SPRINT 3) - LOJA

class loja extends Phaser.Scene {
    constructor() {
        super({ key: 'loja' }); }

        preload() {
        // Assets carregados 
        this.load.image('interiorLoja', 'assets/ambient/parados/interiorLoja.png');
        this.load.image('armariosLoja', 'assets/ambient/parados/armariosLoja.png');
        preloadCharacters(this); 
    }

    create() {
        // Definição das dimensões facilitada
        const { width, height } = this.scale;

        // Fundo da loja (Renderizado na ordem: o primeiro fica atrás)
        this.add.image(width / 2, height / 2, 'interiorLoja').setDisplaySize(width, height);

        // Adiciona itens à loja
        this.add.image(width * 0.17, height * 0.5, 'armariosLoja').setScale(0.2);

        //Física do player
        this.player = this.physics.add.sprite(width * 0.312, height * 0.9, 'playerBaixo').setScale(1); 
        this.player.body.setAllowGravity(false);
        this.player.setCollideWorldBounds(true);

        //Física do pet (começa olhando para baixo)
        this.pet = this.physics.add.sprite(width * 0.299, height * 0.8, 'petBaixo').setScale(1); 
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        // cria animações 1x
        createCharacterAnimations(this);

        // começar já com frame parado
        this.player.setFrame(0);
        this.pet.setFrame(0);


        // Colisões armários

        this.obstaculos = this.physics.add.staticGroup();

        // Armário 1 (Esquerda)
        this.obstaculos.add(this.add.zone(width * 0.47, height * 0.5, 140, 450));

        // Armário 2 (Meio)
        this.obstaculos.add(this.add.zone(width * 0.66, height * 0.5, 140, 450));

        // Armário 3 (Direita)
        this.obstaculos.add(this.add.zone(width * 0.87, height * 0.5, 140, 450));

        // Aplicamos a física de colisão ao grupo
        this.physics.add.collider(this.player, this.obstaculos);
        this.physics.add.collider(this.pet, this.obstaculos);

        // controles
        this.keys = configControls(this);


        
    }

    update() {
        // Verifica se o player e os controles existem antes de chamar o update
        
        listeningControls(this.player, this.pet, this.keys);

            //this.scene.stop('loja');
            //this.scene.start('cozinha');
        
    } } 