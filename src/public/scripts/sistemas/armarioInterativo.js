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
            // if (this.dados.jaCozinhado) {
            cozinhaRemoveIngredientesNaCena(this.scene, this.racaoAtual);
            this.sprite.play('closeCupboard', true);
            this.dados.estaAberto = false;
            // }
        } else {
            // Abre o armário            
            // this.racaoAtual.armario = this.dados;

            this.sprite.play('openCupboard', true);

            // this.sprite.on('animationupdate', (sprite, anim, frame) => {
            //     console.log("LOG DE TUDO");
            //     console.log(sprite.anims);
            //     console.log(anim);
            //     console.log(this.spriteMilho);


            //     const progresso = sprite.anims.getProgress();

            //     // Verifica se é a animação correta e se passou de 80% (0.8)
            //     if (anim.key === 'openCupboard' && progresso >= 0.8) {
            //         // Remove o listener para não rodar várias vezes nos frames finais
            //         // this.spriteMilho.off('animationupdate');

            //         // Spawna o ingrediente
            //         this.racaoAtual.armario = this.dados;
            //         cozinhaAddIngredientesNaCena(this.scene, this.racaoAtual);

            //         console.log("Ingredientes surgindo um pouco antes do fim!");

            //         this.dados.jaCozinhado = false;
            //         this.dados.estaAberto = true;
            //     }
            // });
            // 1. Inicia a animação de abrir no ARMÁRIO
            // this.sprite.play('openCupboard', true);

            // 2. O evento deve ser ouvido pelo ARMÁRIO (this.sprite)
            this.sprite.on('animationupdate', (anim, frame) => {
                
                // No Phaser 3, o progresso pode ser pego direto do frame ou do anim
                // Vamos usar o frame.index que é mais preciso que o progresso decimal
                if (anim.key === 'openCupboard' && frame.progress >= 0.8) {
                    
                    // CORREÇÃO: Desliga o evento no ARMÁRIO (quem disparou)
                    this.sprite.off('animationupdate');

                    // 3. Agora sim, criamos os dados e spawnamos o item
                    this.racaoAtual.armario = this.dados;
                    cozinhaAddIngredientesNaCena(this.scene, this.racaoAtual);

                    console.log("Ingredientes surgindo sincronizados!");

                    this.dados.jaCozinhado = false;
                    this.dados.estaAberto = true;
                }
            });

            // cozinhaAddIngredientesNaCena(this.scene, this.racaoAtual);
            // this.dados.jaCozinhado = false;
            // this.dados.estaAberto = true;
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