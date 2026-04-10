// ArmarioInterativo.js
// Define a classe ArmarioInterativo, que representa um armário que o player pode interagir para pegar ingredientes
class ArmarioInterativo extends ElementoInterativo {
    constructor(scene, x, y, dadosArmario) {
        super(scene, x, y, {
            texture: 'armario',
            frame: dadosArmario.estaTrancado ? 2 : 0,
            // COLISAO MANUAL (Ajuste da linha roxa)
            colW: 255,
            colH: 270,
            colOffX: 120,
            colOffY: 80,

            // INTERACAO (Area para o "E" aparecer)
            zonaW: 255,
            zonaH: 340,
            podeInteragir: !dadosArmario.estaTrancado
        });

        this.onInteragir = () => this.toggleArmario();

        this.dados = dadosArmario;
        this.xPos = dadosArmario.xPos;
        this.yPos = dadosArmario.yPos;

        scene.physics.add.collider(scene.player, this.sprite);
    }

    toggleArmario() {
        // Se estiver rodando uma animação, ignora novos cliques para evitar bugs de corrida
        if (this.sprite.anims.isPlaying) {
            return;
        }

        // Se já estiver aberto, fecha ou manda os ingredientes para a bancada
        if (this.dados.estaAberto) {
            if (this.dados.ingredientesJaColetados) { 
                this.sprite.play('closeCupboard', true); // animação de fechar o armário
                this.dados.estaAberto = false;
            } else {
                // Só permite coletar se os ingredientes já foram criados na cena
                if (this.scene.grupoIngredientesInseridos && this.scene.grupoIngredientesInseridos.length > 0) {
                    mudarPosicaoIngredientes(this.scene);
                    this.dados.ingredientesJaColetados = true;
                }
            }
        } else {
            this.sprite.play('openCupboard', true); // animação de abrir o armário
            this.dados.estaAberto = true;

            this.exibirExclamacao(false); // esconde a seta do tutorial

            // Espera a animação quase terminar para liberar os ingredientes
            this.sprite.on('animationupdate', (anim, frame) => {
                const tipoRacaoAtual = this.scene.racaoAtual.tipo;
                const esteArmarioEhOAtual = tipoRacaoAtual === this.dados.tipo && !gameState.superPremiumConcluida;

                // Verifica se é o momento certo da animação para liberar os ingredientes, e se o armário aberto é o correspondente à ração atual
                if (anim.key === 'openCupboard' && frame.progress >= 0.8 && !this.dados.ingredientesJaColetados && esteArmarioEhOAtual) {
                    this.sprite.off('animationupdate');
                    this.scene.racaoAtual.armario = this;
                    adicionarIngredientesCena(this.scene, this.scene.racaoAtual);

                    // Marca que os ingredientes já foram coletados para não permitir coletar novamente
                    this.dados.jaCozinhado = false;
                    this.exibirNarrativaIntroducao();
                }
            });
        }
    }

    // Método específico para exibir a narrativa de introdução quando o armário é aberto pela primeira vez
    exibirNarrativaIntroducao() {
        const tipo = this.dados.tipo;
        let linhaInicial;
        let quantidadeLinhas;

        // Cada armário inicia um bloco diferente da narrativa
        switch (tipo) {
            case 'standard':
                return;
            case 'premium':
                linhaInicial = 15;
                quantidadeLinhas = 1;
                break;
            case 'superPremium':
                linhaInicial = 25;
                quantidadeLinhas = 3;
                break;
            default:
                return;
        }

        // Salva o tipo da ração atual no estado global para ser usado em outras cenas, como a de seleção de ingredientes
        this.scene.racaoAtual.tipo = tipo;
        gameState.linhaAtual = linhaInicial;

        // Chama a função da cena para exibir o próximo diálogo, passando a quantidade de linhas que devem ser exibidas para cada tipo de armário
        if (typeof this.scene.exibirProximoDialogo === 'function') {
            this.scene.exibirProximoDialogo(quantidadeLinhas);
        }
    }

    destrancarArmario() {
        // Volta o armário para o estado padrão destrancado
        this.dados.estaAberto = false;
        this.dados.estaTrancado = false;
        this.podeInteragir = true;
        this.sprite.setFrame(0);
    }
}
