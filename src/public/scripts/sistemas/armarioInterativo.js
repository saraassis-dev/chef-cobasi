class ArmarioInterativo extends ElementoInterativo {
    constructor(scene, x, y, dadosArmario) {
        super(scene, x, y, {
            texture: 'armario',
            frame: dadosArmario.estaTrancado ? 2 : 0,
            // COLISÃO MANUAL (Ajuste da linha roxa)
            colW: 255,     // Largura
            colH: 270,     // Altura
            colOffX: 120,  // Eixo X (posição)
            colOffY: 80,  // Eixo Y (posição)

            // INTERAÇÃO (Área para o "E" aparecer)
            zonaW: 255,
            zonaH: 340,
            podeInteragir: !dadosArmario.estaTrancado,
            onInteragir: () => this.toggleArmario()
        });

        this.racaoAtual = { tipo: 'standard', armario: null }; // Define explicitamente
        this.dados = dadosArmario; // standard, premium, etc.
        scene.physics.add.collider(scene.player, this.sprite);
    }

    toggleArmario() {
        // Fecha o armário
        if (this.dados.estaAberto) {
            // Se todos os ingredientes já estão na bancada
            if (this.dados.ingredientesJaColetados) {
                this.sprite.play('closeCupboard', true);
                this.dados.estaAberto = false;

            } else {
                // cozinhaRemoveIngredientesNaCena(this.scene, this.racaoAtual);
                // Enviar para bancada
                mudarPosicaoIngredientes(this.scene);
                this.dados.ingredientesJaColetados = true;
            }
        } else {
            // Abre o armário
            this.sprite.play('openCupboard', true);
            this.dados.estaAberto = true;

            // O evento deve ser ouvido pelo ARMÁRIO (this.sprite)
            this.sprite.on('animationupdate', (anim, frame) => {
                // Se estiver animação "open" (aberto), cerca de 80% da progressão e ingredientes não estiverem coletados
                if (anim.key === 'openCupboard' && frame.progress >= 0.8 && !this.dados.ingredientesJaColetados) {
                    // Desliga o evento no ARMÁRIO (quem disparou)
                    this.sprite.off('animationupdate');

                    // Cria os dados e spawna os ingredientes dentro do armário
                    this.racaoAtual.armario = this.dados;
                    console.log("INGREDIENTES PRESENTES NO ARMÁRIO: ", this.racaoAtual.armario);
                    cozinhaAddIngredientesNaCena(this.scene, this.racaoAtual);

                    this.dados.jaCozinhado = false;
                }
            });
        }
    }

    destrancarArmario() {
        this.dados.estaAberto = false;
        this.dados.estaTrancado = false;
        this.podeInteragir = true;
        this.sprite.setFrame(0);
    }

    // instanciarIngredientesNaCena() {
    //     console.log(this.dados.ingredientes);
    // }
}