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
        this.xPos = dadosArmario.xPos;
        this.yPos = dadosArmario.yPos;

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
                // Enviar para bancada
                mudarPosicaoIngredientes(this.scene);
                this.dados.ingredientesJaColetados = true;
            }
        } else {
            // Abre o armário
            this.sprite.play('openCupboard', true);
            this.dados.estaAberto = true;

            // Esconde a exclamação de orientação da cena, se existir
            if (this.scene.exclamacaoOrientacao) {
                this.scene.exclamacaoOrientacao.setVisible(false);
            }

            // Escuta o evento de atualização de animação no sprite do armário
            this.sprite.on('animationupdate', (anim, frame) => {
                // Só spawna ingredientes quando:
                // A animação de abertura chegou a 80%
                // Os ingredientes deste armário ainda não foram coletados
                // O tipo deste armário é o mesmo que a ração ATUAL DA CENA
                // (impede armários antigos de spawnar quando a ração já avançou)
                const tipoRacaoAtual = this.scene.racaoAtual.tipo;
                const esteArmarioEhOAtual = tipoRacaoAtual === this.dados.tipo && !gameState.superPremiumConcluida;

                if (anim.key === 'openCupboard' && frame.progress >= 0.8 && !this.dados.ingredientesJaColetados && esteArmarioEhOAtual) {
                    // Remove o listener para não disparar mais de uma vez
                    this.sprite.off('animationupdate');

                    // Passa a referência deste armário (instância) para a racao atual da cena
                    this.scene.racaoAtual.armario = this;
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
        
        // Define a linha inicial e usa o sistema de diálogos da cena
        if (typeof this.scene.exibirProximoDialogo === 'function') {
            this.scene.exibirProximoDialogo(1); // Passa 1 para avançar uma linha (a linha inicial de cada ração já está configurada no array de diálogos)
        }
    }

    destrancarArmario() {
        this.dados.estaAberto = false;
        this.dados.estaTrancado = false;
        this.podeInteragir = true;
        this.sprite.setFrame(0);
    }
}