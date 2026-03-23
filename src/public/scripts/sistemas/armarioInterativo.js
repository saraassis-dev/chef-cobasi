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

        this.dados = dadosArmario; // Dados fixos do armário: tipo, estado de bloqueio, etc.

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

            // Escuta o evento de atualização de animação no sprite do armário
            this.sprite.on('animationupdate', (anim, frame) => {
                // Só spawna ingredientes quando:
                // A animação de abertura chegou a 80%
                //  Os ingredientes deste armário ainda não foram coletados
                // O tipo deste armário é o mesmo que a ração ATUAL DA CENA
                //    (impede armários antigos de spawnar quando a ração já avançou)
                const tipoRacaoAtual = this.scene.racaoAtual.tipo;
                const esteArmarioEhOAtual = tipoRacaoAtual === this.dados.tipo;

                if (anim.key === 'openCupboard' && frame.progress >= 0.8 && !this.dados.ingredientesJaColetados && esteArmarioEhOAtual) {
                    // Remove o listener para não disparar mais de uma vez
                    this.sprite.off('animationupdate');

                    // Passa a referência dos dados deste armário para a racao atual da cena
                    this.scene.racaoAtual.armario = this.dados;
                    cozinhaAddIngredientesNaCena(this.scene, this.scene.racaoAtual);

                    this.dados.jaCozinhado = false;

                    // Dispara a narrativa de introdução do tipo de ração atual
                    this.exibirNarrativaIntroducao();
                }
            });
        }
    }

    exibirNarrativaIntroducao() {
        const tipo = this.dados.tipo;
        let linhaInicial;

        // Define a linha inicial da narrativa baseado no tipo de ração
        switch (tipo) {
            case 'standard':
                // Já foi exibida na inicialização da cena (linhas 0-2)
                return;
            case 'premium':
                linhaInicial = 13; // Introdução premium (linhas 13, 14, 15)
                break;
            case 'superPremium':
                linhaInicial = 25; // Introdução super premium (linhas 25, 26, 27)
                break;
            default:
                return;
        }

        // Atualiza o tipo da ração na cena
        this.scene.racaoAtual.tipo = tipo;

        // Exibe a narrativa de introdução
        this.scene.textoInstrucao.setVisible(true);
        this.scene.textoInstrucao.setText(this.scene.narrativa[linhaInicial].texto);
        this.scene.linhaAtual = linhaInicial + 1;

        // Agenda as próximas 2 linhas da introdução (total de 3 linhas)
        this.scene.time.delayedCall(4000, () => {
            if (this.scene.linhaAtual < this.scene.narrativa.length) {
                this.scene.textoInstrucao.setText(this.scene.narrativa[this.scene.linhaAtual].texto);
                this.scene.linhaAtual++;

                this.scene.time.delayedCall(4000, () => {
                    if (this.scene.linhaAtual < this.scene.narrativa.length) {
                        this.scene.textoInstrucao.setText(this.scene.narrativa[this.scene.linhaAtual].texto);
                        this.scene.linhaAtual++;
                    }
                });
            }
        });
    }

    destrancarArmario() {
        this.dados.estaAberto = false;
        this.dados.estaTrancado = false;
        this.podeInteragir = true;
        this.sprite.setFrame(0);
    }
}