class CaldeiraoInterativo extends ElementoInterativo {
    constructor(scene, x, y, textura) {
        super(scene, x, y, {
            texture: textura,
            scale: 0.37,

            // Hitbox e Área de Interação
            colOffX: 0,
            colOffY: 0,
            zonaW: 100,
            zonaH: 100,
            elementoInterativoPosX: 0,
            elementoInterativoPosY: -50,
            podeInteragir: true,

            onInteragir: () => this.toggleCaldeirao()
        });

        this.ingredientesColocados = 0;
        this.totalExigido = 5; // Valor padrão, pode ser ajustado com setTotalIngredientes

        // Sequência de evolução visual do caldeirão (índices 0 a 5 = 6 imagens)
        this.texturasPanela = [
            'panela_0', // vazia
            'panela_1', // um
            'panela_2', // dois
            'panela_3', // tres
            'panela_4', // quatro
            'panela_5'  // cinco (cheia)
        ];
    }

    toggleCaldeirao() {
        const player = this.scene.player;

        if (player && player.ingredienteSegurado) {
            this.colocarIngrediente(player);
        } else {
            // Verifica se todos os ingredientes já forma inseridos (ração pronta)
            if (this.ingredientesColocados == this.totalExigido) {
                console.log("Ingredientes inseridos!");
            }
            console.log("Não há nada para ser colocado no caldeirão.");
        }
    }

    colocarIngrediente(player) {
        console.log('Colocando ingrediente na panela:', player.ingredienteSegurado.dados);

        this.ingredientesColocados++;

        // Regra de três para imagens:
        // Math.floor garante que a imagem mude progressivamente nos degraus de 0 a 5.
        // Se totalExigido == 5, os índices vão ser: 1, 2, 3, 4, 5.
        // Se totalExigido for 10, vai subir a cada 2 ingredientes.
        let progressoPerc = this.ingredientesColocados / this.totalExigido;
        if (progressoPerc > 1) progressoPerc = 1;

        let indiceImagem = Math.floor(progressoPerc * (this.texturasPanela.length - 1));

        // Troca a textura do caldeirão para a imagem correspondente
        this.sprite.setTexture(this.texturasPanela[indiceImagem]);

        // Destrói o ingrediente (remove do jogo)
        player.ingredienteSegurado.destroy();
        player.ingredienteSegurado = null;
    }

    setTotalIngredientes(total) {
        this.totalExigido = total > 0 ? total : 1;
    }
}
