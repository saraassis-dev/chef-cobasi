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
        this.texturasCaldeirao = [
            'caldeirao_0', // vazia
            'caldeirao_1', // um
            'caldeirao_2', // dois
            'caldeirao_3', // tres
            'caldeirao_4', // quatro
            'caldeirao_5'  // cinco (cheia)
        ];
    }

    toggleCaldeirao() {
        const player = this.scene.player;

        if (player && player.ingredienteSegurado) {
            this.colocarIngrediente(player);
        } else {
            // Verifica se todos os ingredientes já foram inseridos (ração pronta)
            if (this.ingredientesColocados == this.totalExigido) {
                // Feedback visual da produção e inserção da ração no pote
                this.sprite.setTexture('caldeirao_0');
                this.scene.tigela.setTexture('tigelaCheia');

                // Musa o status da racaoAtual para a seguinte (libera o armário)
                switch (this.scene.racaoAtual.tipo) {
                    case 'standard':
                        this.scene.racaoAtual.tipo = 'premium';
                        break;
                    case 'premium':
                        this.scene.racaoAtual.tipo = 'superPremium';
                        break;
                    case 'superPremium':
                        break;
                    default:
                        break;
                }

                // Atualiza o painel visual da cozinha com a nova Ração pra construir
                if (typeof this.scene.atualizarPainelReceita === 'function') {
                    this.scene.atualizarPainelReceita();
                }

                // PET VAI ATÉ A TIGELA INGERIR A RAÇÃO
                const paradaPet = this.scene.tigela.x - 85;

                // Toca a animação correspondente dependendo de onde o pet está
                if (this.scene.pet.x < paradaPet) {
                    this.scene.pet.play('petRight');
                } else {
                    this.scene.pet.play('petLeft');
                }

                // Movimento do pet
                this.scene.tweens.add({
                    targets: this.scene.pet,
                    x: paradaPet,
                    duration: 3000,
                    ease: 'Linear',
                    onComplete: () => {
                        // PET se alimenta e inicia o minigame
                        this.scene.tigela.setTexture('tigelaVazia');
                        // Faz o pet voltar a posição 'Idle'
                        this.scene.pet.play('petIdle');

                        // Direciona o jogo para o minigame após o pet comer
                        this.scene.scene.start('miniGame');
                        // this.scene.scene.stop('cozinha');

                        gameState.tipoRacaoAtual = this.scene.racaoAtual.tipo;
                        localStorage.setItem('tipoRacaoAtual', this.scene.racaoAtual.tipo);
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
            // Define a linha de conclusão baseado no tipo de ração atual
            let linhaConclusao;
            let linhasParaExibir;

            // Desativa a interação e esconde o ícone de interação "E" local durante a transição
            this.podeInteragir = false;
            this.iconeE.setVisible(false);


            switch (this.scene.racaoAtual.tipo) {
                case 'standard':
                    linhaConclusao = 9;   // "Parabéns!! Você produziu uma ração standard!"
                    linhasParaExibir = 4; // Linhas 9, 10, 11, 12
                    break;
                case 'premium':
                    linhaConclusao = 21;  // "Parabéns, X!! Você produziu uma ração premium!"
                    linhasParaExibir = 4; // Linhas 21, 22, 23, 24
                    break;
                case 'superPremium':
                    linhaConclusao = 34;  // "Parabéns!! Você acabou de produzir uma ração super premium!"
                    linhasParaExibir = 4; // Linhas 34, 35, 36, 37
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
            }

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
    }

    setTotalIngredientes(total) {
        this.totalExigido = total > 0 ? total : 1;
    }
}
