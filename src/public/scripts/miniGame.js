// Código em desenvolvimento - Sprint 3

class miniGame extends Phaser.Scene {
    constructor() {
        super({ key: 'miniGame' });
    }

    preload() {
        this.load.image('fundoGame', 'assets/ambient/parados/hall/hallCobasi.png');
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png');
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png');
        this.load.image('arvore', 'assets/ambient/parados/arvore.png');


        // Carrega as spritesheets dos personagens definidas no controls.js
        preloadCharacters(this);
        // Carrega a HUD
        preloadHudEnergia(this);
    }

    create() {
        // Obtém largura e altura da tela para posicionamento responsivo
        const width = this.scale.width;
        const height = this.scale.height;

        // =====================
        // Criação dos elementos visuais
        // =====================

        // Fundo da cena
        this.add.image(width / 2, height / 2, 'fundoGame').setDisplaySize(width, height);
        
        
        
        // Colisões
        this.hitboxObstaculos = this.physics.add.staticGroup();

        // Quantidade de obstáculos
        const quantidade = 5;

        // Tipos possíveis
        const tipos = ['pedra', 'tronco', 'arvore'];

        for (let i = 0; i < quantidade; i++) {

            // Escolhe um tipo aleatório
            let tipo = Phaser.Utils.Array.GetRandom(tipos);

            // Posição aleatória (evitando sair da tela)
            let x = Phaser.Math.Between(100, width - 100);


            // Escala aleatória (tamanho)
            let escalaTodos = Phaser.Math.FloatBetween(1, 1.2);
            let escalaArvore = Phaser.Math.FloatBetween(0.1, 0.3);

            // Cria o obstáculo
            if (tipo == 'pedra' || tipo == 'tronco') {
                this.hitboxObstaculos.create(x, 300, tipo)
                    .setScale(escalaTodos)
                    .refreshBody();
            } else {
                this.hitboxObstaculos.create(x, 300, tipo)
                    .setScale(escalaArvore)
                    .refreshBody();
            }
        }
        
        // Aplicamos a física de colisão ao player e ao pet com os obstáculos
        //this.physics.add.collider(this.pet, this.hitboxObstaculos);
        


        // Cria o pet na cena com física usando a key nova carregada no controls.js
        this.pet = this.physics.add.sprite(width * 0.22, height * 0.9, 'pet').setScale(0.6);
        this.pet.body.setAllowGravity(false); // desativa gravidade
        this.pet.setCollideWorldBounds(true); // impede sair da tela
        
        //posicao da hitbox do pet
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);


        // Cria as animações dos personagens apenas uma vez
        createCharacterAnimations(this);

        // Inicia o pet parado para frente
        this.pet.play('petIdle');

        // ======================
        //          HUD
        // ======================
        this.hud = criarHud(this, {}, ['energia'])

        atualizarHudEnergia(this, this.hud)


        this.SuperPremium = false;
        this.Premium = true;

        // perda de energia a cada 1 segundo
        if (this.SuperPremium == true) {
            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {
                    statusDuranteGameSuperPremium(this, this.hud);
                }
            });
        } else if (this.Premium == true) {
            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {
                    statusDuranteGamePremium(this, this.hud);
                }
            });
        } else {
            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {
                    statusDuranteGameStandard(this, this.hud);
                }
            });
        }

        
        // Configura os controles a partir do arquivo controls.js
        this.keys = configControls(this);
    }


    update() {
        listeningControlsPet(this.pet, this.keys);

        //if (this.physics.add.collider(this.pet, this.hitboxObstaculos)) {
            // HUD

            //atualizarHudStatus(this, this.hud, 'energia', statusPet.energia)
        //}
    }
}