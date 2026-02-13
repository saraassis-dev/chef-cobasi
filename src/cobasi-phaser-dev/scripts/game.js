// Importando as funções de controle do personagem
//* import { configControls, getMainCharacterPosition, listeningControls } from "./controls.js";

// Definindo os nomes e caminhos dos assets
const nuvemName = "nuvem";
const nuvemPath = "assets/ambient/nuvem.png";

const telaInicioName = "telaInicio";
const telaInicioPath = "assets/ambient/Cobasi.jpeg";

const botaoInicioName = "botaoInicio";
const botaoInicioPath = "assets/ambient/botaoinicio.png";

// Criando a cena do jogo
class Scene extends Phaser.Scene {
    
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
            console.log('Botão Iniciar clicado'); // mensagem no console para teste, mas da pra colocar a lógica de iniciar o jogo aqui
        });
        

        const nuvem1 = this.add.sprite(-50, 25, nuvemName).setOrigin(0, 0).setScale(0.1); // cria e seta posição inicial e tamanho da nuvem
        nuvem1.setFlip(false,false); // vai virar a imagem ou não (false=nbn
        this.tweens.add({
            targets: nuvem1,
            x: 850,  // até onde vai ir
            duration: 40000,  // 40 segundos
            repeat: -1,  // repetir infinitas vezes
            ease: 'Linear' // movimento constante
        });
        
        const nuvem2 = this.add.sprite(-100, 10, nuvemName).setOrigin(0, 0).setScale(0.04);
        nuvem2.setFlip(true,false);
        this.tweens.add({
            targets: nuvem2,
            x: 850,  
            duration: 25000,  // 25 segundos
            repeat: -1,  
            ease: 'Sine.easeInOut' // rapido no início e no final e mais lento no meio
        });
            
        const nuvem3 = this.add.sprite(-350, 20, nuvemName).setOrigin(0, 0).setScale(0.06);
        nuvem3.setFlip(true,false);
        this.tweens.add({
            targets: nuvem3,
            x: 850,  
            duration: 30000,  // 30 segundos
            repeat: -1,  
            ease: 'linear'
        });
                
        const nuvem4 = this.add.sprite(900, 15, nuvemName).setOrigin(0, 0).setScale(0.05);
        nuvem4.setFlip(true,false);
        this.tweens.add({
            targets: nuvem4,
            x: -50,  
            duration: 28000,  // 28 segundos
            repeat: -1,  
            ease: 'Sine.easeInOut'
        });
        
        const nuvem5 = this.add.sprite(1200, 100, nuvemName).setOrigin(0, 0).setScale(0.075);
        nuvem5.setFlip(false,false);
        this.tweens.add({
            targets: nuvem5,
            x: -50,  
            duration: 35000,  // 35 segundos
            repeat: -1,  
            ease: 'linear'
        });                    
    }
    
    update() {
        // Nenhuma interação ainda
    }
}

const loadScene = () => { // carregar a cena do jogo com configurações básicas
    const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 300 },
                debug: false
            }
        },
        scene: Scene
    };
    
    // cria a instância do jogo e já inicia o loop (preload -> create -> update)
    const gameReturn = new Phaser.Game(config);
    return gameReturn; // retorno caso queiramos manipular a instância depois
};

const gameScene = loadScene();




//*
// const mainCharacteName = "mainCharacter";
// const mainCharacterPath = "assets/peixes/peixe_listra.png";

// const petName = "pet";
// const petPath = "assets/peixes/crustaceo.png";

// this.player = this.physics.add.sprite(100, 200, mainCharacteName).setOrbn
// this.player.setImmovable(true);
// this.player.body.allowGravity = false;

// this.pet = this.physics.add.sprite(100, 200, petName).setOrigin(-3, 0);bn
// this.pet.setImmovable(true);
// this.pet.body.allowGravity = false;
//*



// configControls(
//     this.player,
//     this
// );


// listeningControls(this.player, this.pet, this.gameControl);

// let mainCharacterPosition = getMainCharacterPosition(this.player);
// this.pet.x = mainCharacterPosition.x + 10;
// this.pet.y = mainCharacterPosition.y + 10;

        // this.cursor = this.input.keyboard.createCursorKeys(); 