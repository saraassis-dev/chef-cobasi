// Definindo os nomes e caminhos dos assets
const nuvemName = "nuvem";
const nuvemPath = "assets/ambient/nuvem.png";

const telaInicioName = "telaInicio";
const telaInicioPath = "assets/ambient/Cobasi.jpeg";

const botaoInicioName = "botaoInicio";
const botaoInicioPath = "assets/ambient/botaoinicio.png";


class telaCarregamento extends Phaser.Scene {
    constructor() {
        super({ key: 'telaCarregamento' });
    }

    // Precarrega os assets necessários para a cena de início
    preload() {
        this.load.image(telaInicioName, telaInicioPath);
        this.load.image(nuvemName, nuvemPath);
        this.load.image(botaoInicioName, botaoInicioPath);
    }

    create() {


        this.scene.stop('telaCarregamento'); // para a cena de carregamento
        this.scene.start('telaInicial'); // inicia a cena de início após o carregamento
    }
}
