//Código em criação referente a sprint 3
//CENA: CUTSCENE: introduz o jogador dentro da loja

class cutscene extends Phaser.Scene {
    constructor() {
        super({ key: 'cutscene' });
    }   

    preload() {
        // Carregar os assets necessários para a cutscene
        this.load.image('cobasi_extendida', 'assets/ambient/parados/cobasi_extendida.png');
        this.load.image//ADICIONAR AS IMAGENS DESSA CENA 
    }

    create() {
        //Lembra os dados preenchidos pelo ptutor
        let nomeJogador = localStorage.getItem('nomePersonagem') || "Você";
        let nomePet = localStorage.getItem('nomePet') || "Pet";
        let tipoPet = localStorage.getItem('petEscolhido') || "knight_dog"; 
    }

    update() {
 
   }
}