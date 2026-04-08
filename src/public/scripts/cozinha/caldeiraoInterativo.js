// Caldeirão Interativo - Gerencia a lógica de colocar ingredientes, atualizar a visual do caldeirão e interagir com o pet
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

        // Sequência visual do caldeirão
        this.texturasCaldeirao = [
            'caldeirao_0', // vazia
            'caldeirao_1', // um
            'caldeirao_2', // dois
            'caldeirao_3', // tres
            'caldeirao_4', // quatro
            'caldeirao_5'  // cinco (cheia)
        ];
    }

    // Sobrescreve a entrada na área para filtrar quando o ícone "E" deve aparecer
    aoEntrar() {
        const temIngrediente = this.scene.player && this.scene.player.ingredienteSegurado;
        const prontoParaPet = this.ingredientesColocados === this.totalExigido;

        // Só ativa a interação se tiver algo para fazer (por ingrediente ou dar pro pet)
        if (temIngrediente || prontoParaPet) {
            super.aoEntrar();
        }
    }

    // Lógica para quando o player interage com o caldeirão
    toggleCaldeirao() {
        const player = this.scene.player ? this.scene.player : null;

        // Se o player estiver com ingrediente, coloca no caldeirão
        if (player && player.ingredienteSegurado) {
            this.colocarIngrediente(player);
        } else {
            // Verifica se todos os ingredientes já foram inseridos (ração pronta)
            if (this.ingredientesColocados === this.totalExigido) {
                // Feedback visual da produção e inserção da ração no pote
                this.sprite.setTexture('caldeirao_0');
                this.scene.tigela.setTexture('tigelaCheia');

                gameState.tipoRacaoAtual = this.scene.racaoAtual.tipo;

                // Atualiza o painel visual da cozinha com a nova Ração pra construir
                if (typeof this.scene.atualizarPainelReceita === 'function') {
                    this.scene.atualizarPainelReceita();
                }

                const destinoX = this.scene.tigela.x - 85;
                const destinoY = this.scene.tigela.y - 20;

                // Garante que o pet exista antes de animar
                if (!this.scene.pet || !this.scene.pet.active) return;

                this.scene.pet.play('petIdle', true);
                this.scene.pet.setFlipX(this.scene.pet.x > destinoX);
                this.scene.pet.setTexture('pet');
                this.scene.pet.setScale(this.scene.pet.escalaAndando);
                this.scene.pet.play('petWalk', true);

                this.scene.tweens.add({
                    targets: this.scene.pet,
                    x: destinoX,
                    y: destinoY,
                    duration: 3000,
                    ease: 'Linear',
                    onComplete: () => {
                        this.scene.pet.setScale(this.scene.pet.escalaAndando);
                        this.scene.pet.play('petIdle', true);

                        if (typeof this.scene.atualizarStatusPorRacao === 'function') {
                            this.scene.atualizarStatusPorRacao();
                        }

                        // Simula o tempo de comer (1 segundo)
                        this.scene.time.delayedCall(1000, () => {
                            // Esvazia a tigela
                            if (this.scene.tigela && this.scene.tigela.active) {
                                this.scene.tigela.setTexture('tigelaVazia');
                            }

                            // Após comer, inicia o efeito de fade-out e o movimento para baixo
                            this.scene.cameras.main.fadeOut(1000, 0, 0, 0);

                            // Desabilita a física para o pet atravessar as paredes/limites
                            if (this.scene.pet.body) {
                                this.scene.pet.body.setEnable(false);
                            }

                            this.scene.pet.play('petWalk', true);

                            this.scene.tweens.add({
                                targets: this.scene.pet,
                                y: this.scene.scale.height + 150, // Move para fora da tela (para baixo)
                                duration: 1500,
                                ease: 'Linear',
                                onComplete: () => {
                                    // Quando o pet sair da tela e o fade terminar, troca de cena
                                    if (this.scene.scene.isActive('cozinha')) {
                                        this.scene.scene.start('miniGame');
                                    }
                                }
                            });
                        });
                    }
                });

                // Reseta a contagem do caldeirão para a próxima receita
                this.ingredientesColocados = 0;
            }
        }
    }

    colocarIngrediente(player) {
        // Se for o primeiro ingrediente, descobre a receita e ajusta o total exigido
        if (this.ingredientesColocados === 0 && typeof ingredientes !== 'undefined') {
            const tipoReceita = this.scene.racaoAtual.tipo;
            const qtdExigida = ingredientes.filter(i => i.armario === tipoReceita).length;
            this.setTotalIngredientes(qtdExigida);
        }

        this.ingredientesColocados++;

        // Calcula qual imagem do caldeirão deve aparecer
        // Regra de três para imagens:
        // Math.floor garante que a imagem mude progressivamente nos degraus de 0 a 5.
        // Se totalExigido == 5, os índices vão ser: 1, 2, 3, 4, 5.
        // Se totalExigido for 10, vai subir a cada 2 ingredientes.
        let progressoPerc = this.ingredientesColocados / this.totalExigido;
        if (progressoPerc > 1) progressoPerc = 1;

        let indiceImagem = Math.floor(progressoPerc * (this.texturasCaldeirao.length - 1));

        // Troca a textura do caldeirão para a imagem correspondente
        this.sprite.setTexture(this.texturasCaldeirao[indiceImagem]);

        // Dentro de colocarIngrediente, na verificação da última imagem:
        if (indiceImagem === this.texturasCaldeirao.length - 1) {
            // Esconde a descrição do ingrediente se for o último
            if (this.scene.esconderDescricaoIngrediente) {
                this.scene.esconderDescricaoIngrediente();
            }

            // Define a linha de conclusão baseado no tipo de ração atual
            let linhaConclusao;
            let linhasParaExibir;

            // Desativa a interação e esconde o ícone de interação "E" local durante a transição
            this.podeInteragir = false;
            this.iconeE.setVisible(false);
            AudioManager.tocarPlim('assets/sons/panelaCheia.mp3');

            switch (this.scene.racaoAtual.tipo) {
                case 'standard':
                    linhaConclusao = 9;   // "Parabéns!! Você produziu uma ração standard!"
                    linhasParaExibir = 3; // Linhas 9, 10 e 11
                    break;
                case 'premium':
                    linhaConclusao = 21;  // "Parabéns, X!! Você produziu uma ração premium!"
                    linhasParaExibir = 2; // Linhas 21 e 22
                    break;
                case 'superPremium':
                    linhaConclusao = 34;  // "Parabéns!! Você acabou de produzir uma ração super premium!"
                    linhasParaExibir = 1; // Linha 34
                    break;
                default:
                    linhaConclusao = 9;
                    linhasParaExibir = 4;
            }

            // Força o ponteiro para a linha de conclusão correta
            gameState.linhaAtual = linhaConclusao;

            // Chama a função para ler as próximas linhas da conclusão
            if (typeof this.scene.exibirProximoDialogo === 'function') {
                this.scene.exibirProximoDialogo(linhasParaExibir);

                if (this.scene.racaoAtual.tipo === 'standard') {
                    // Mostra tutorial do HUD dos Status do PET
                    this.tutorialHudStatus = [
                        { texto: `A barra de coração representa a vitalidade do seu pet.` },
                        { texto: `A barra de fome representa o nível de saciedade do seu pet.` },
                        { texto: `A terceira barra representa a energia/disposição do seu pet.` },
                    ];
                }
            }

            // Reativa o caldeirão após a fala de conclusão
            this.scene.time.addEvent({
                delay: 1500,
                callback: () => {
                    this.sprite.setTexture(this.texturasCaldeirao[indiceImagem - 1]);
                    // Reativa a interação e mostra o ícone se o player ainda estiver perto
                    this.podeInteragir = true;
                    if (this.playerPerto) {
                        this.iconeE.setVisible(true);
                    }
                },
                callbackScope: this
            });
        }

        // Risca o ingrediente salvo na tela do painel usando a função recém construída na cena
        const nomeIngrediente = player.ingredienteSegurado.sprite.texture.key;
        if (typeof this.scene.riscarIngrediente === 'function') {
            this.scene.riscarIngrediente(nomeIngrediente);
        }

        // Destrói o ingrediente (remove do jogo)
        player.ingredienteSegurado.destroy();
        player.ingredienteSegurado = null;
        if (typeof this.scene.aoColocarIngredienteNoCaldeirao === 'function') {
            this.scene.aoColocarIngredienteNoCaldeirao();
        }

        // Reseta a interação para o próximo uso do caldeirão
        this.iconeE.setVisible(false);
        this.playerPerto = false;
        if (this.scene.elementoAlvo === this) {
            this.scene.elementoAlvo = null;
        }
    }

    // Permite ajustar o total de ingredientes exigidos para a receita atual, baseado na contagem real dos ingredientes necessários
    setTotalIngredientes(total) {
        this.totalExigido = total > 0 ? total : 1;
    }
}
