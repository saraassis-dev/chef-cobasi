class cozinha extends Phaser.Scene {
    constructor() {
        super({ key: 'cozinha' });

        this.racaoAtual = { tipo: 'standard', armario: null };
    }

    preload() {
        this.load.image('cozinha', 'assets/ambient/parados/cozinha/cozinha.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.spritesheet('armario', 'assets/ambient/parados/cozinha/armarioSpritesheet.png', {
            frameWidth: 500, // Largura total 1000 / 2 colunas
            frameHeight: 500 // Altura total 1000 / 2 linhas
        });
        this.load.image('backgroundLoja', 'assets/ambient/parados/backgroundLoja.png');
        this.load.image('bancada', 'assets/ambient/parados/cozinha/bancada.png');
        this.load.image('caldeirao_0', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoVazia.png');
        this.load.image('caldeirao_1', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoUm.png');
        this.load.image('caldeirao_2', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoDois.png');
        this.load.image('caldeirao_3', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoTres.png');
        this.load.image('caldeirao_4', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoQuatro.png');
        this.load.image('caldeirao_5', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoCinco.png');
        this.load.image('tigelaVazia', 'assets/ambient/parados/cozinha/tigela.png');
        this.load.image('tigelaCheia', 'assets/ambient/parados/cozinha/tigela.png');

        preloadCharacters(this);
        carregarAssetsCozinha(this);
    }

    create() {
        const { width, height } = this.scale;
        this.grupoInterativos = [];

        // Inserção elementos
        this.add.image(0, 0, 'backgroundLoja')
            .setDepth(0)
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        this.letraE = this.add.image(160, 100, 'teclaE')
            .setVisible(false)
            .setScale(0.4)
            .setDepth(200);

        this.bancada = this.add.image(width / 2 * 1.505, height * 0.7, 'bancada')
            .setDepth(3)
            .setScale(0.37);

        // this.narrativa = [
        //     { etapa: 0, texto: `Vamos primeiro, conhecer os processos que envolvem a ração Standard (ou de entrada).` },
        //     { etapa: 1, texto: `Pegue no armário os ingredientes necessários para a produção da ração standard.` },
        //     { etapa: 2, texto: `A seguir, pegue cada ingrediente e o coloque no caldeirão.` },

        //     // Standard
        //     { etapa: 3, texto: `Farinha de vísceras de frango\nFonte de proteína aproveitada do frango, ajuda na nutrição básica do animal.` },
        //     { etapa: 4, texto: `Farelo de osso\nRico em minerais como cálcio e fósforo, auxilia na formação dos ossos.` },
        //     { etapa: 5, texto: `Farelo de soja\nProteína vegetal que complementa a alimentação, com menor valor biológico que a carne.` },
        //     { etapa: 6, texto: `Milho moído\nFonte de energia (carboidrato), ajuda a manter o animal ativo.` },
        //     { etapa: 7, texto: `Açúcar\nAumenta a palatabilidade, deixando a ração mais atrativa.` },
        //     { etapa: 8, texto: `Gordura de frango\nFonte de energia e sabor, contribuindo para aceitação da ração.` },
        //     // Pré-minigame
        //     { etapa: 9, texto: `Parabéns!! Você produziu uma ração standard!` },
        //     { etapa: 10, texto: `Agora dê ao seu pet para que ele experimente a ração.` },
        //     { etapa: 11, texto: `Esta ração é o suficiente para uma refeição, mas a ração de entrada tem baixa absorção (muito cocô) e como consequência, não tem um aproveitamento tão grande para gerar bastante energia, vamos ver na prática!` },
        //     // Pós-minigame
        //     { etapa: 12, texto: `Viu? Mesmo com uma alimentação completa, ele (a) cansa rápido e a fome volta logo. Vamos tentar um cuidado diferente?` },


        //     // Premium
        //     { etapa: 13, texto: `Agora, vamos incrementar um cuidado um pouco mais especial com a ração Premium! Ingredientes selecionados dão mais energia para brincar.` },
        //     { etapa: 14, texto: `Pegue os ingredientes necessários para a produção da ração Premium.` },
        //     { etapa: 15, texto: `Muito bem! agora pegue cada ingrediente e o coloque no caldeirão.` },
        //     { etapa: 16, texto: `Farelo de carne\nProteína de origem animal processada, mais nutritiva que fontes vegetais.` },
        //     { etapa: 17, texto: `Farinha de vísceras de frango\nComplementa a proteína da ração com bom aproveitamento nutricional.` },
        //     { etapa: 18, texto: `Milho moído\nFornece energia para o dia a dia do animal.` },
        //     { etapa: 19, texto: `Óleo de peixe - Ômega 3\nAjuda na saúde da pele, pelo e sistema imunológico.` },
        //     { etapa: 20, texto: `Fibras\nAuxiliam no funcionamento intestinal e digestão.` },
        //     { etapa: 21, texto: `Gordura de frango\nMelhora o sabor e fornece energia de qualidade.` },
        //     // Pré-minigame
        //     { etapa: 22, texto: `Parabéns, ${localStorage.getItem('nomePlayer')}!! Você produziu uma ração premium!` },
        //     { etapa: 23, texto: `Dê ao seu pet para que ele possa experimentar a ração Premium.` },
        //     { etapa: 24, texto: `Ração Premium! Perceba que o tamanho do cocô reduziu. Isso acontece porque esta ração permite melhor digestão e mais vitalidade. Ela vai aguentar brincar muito mais!` },
        //     // Pós-minigame
        //     { etapa: 25, texto: `Muito bem! a/o ${localStorage.getItem('nomePet')} parece com um pouco mais de energia, né? Mas ainda podemos atingir o nível máximo de amor e longevidade.` },


        //     // Super Premium
        //     { etapa: 26, texto: `Por fim, vamos ver a ração Super Premium.` },
        //     { etapa: 27, texto: `Aqui o cuidado vira vida longa. Nutrição que protege e fortalece. Vamos produzir rações de categoria Super Premium!` },
        //     { etapa: 28, texto: `Pegue os ingredientes necessários para a produção da ração Super Premium e os coloque no caldeirão!` },
        //     { etapa: 29, texto: `Carne\nProteína de alta qualidade e fácil absorção, essencial para músculos e saúde geral.` },
        //     { etapa: 30, texto: `Salmão\nFonte nobre de proteína e ômega 3, melhora pele, pelo e função cerebral.` },
        //     { etapa: 31, texto: `Frutas (mirtilo)\nRicas em antioxidantes, ajudam na imunidade e envelhecimento saudável.` },
        //     { etapa: 32, texto: `Óleo de peixe - Ômega 3\nFortalece articulações, coração e sistema imunológico.` },
        //     { etapa: 33, texto: `Fibras\nRegulam o intestino e melhoram a absorção de nutrientes.` },
        //     { etapa: 34, texto: `Vitaminas (A, D, E, K3, B1, B2, B12)\nEssenciais para visão, ossos, metabolismo e imunidade.` },
        //     { etapa: 35, texto: `Farinha de vísceras de frango\nComplementa a proteína com bom aproveitamento nutricional.` },
        //     // Pré-minigame
        //     { etapa: 36, texto: `Parabéns!! Você acabou de produzir uma ração super premium! Vamos ver os efeitos dela no ${localStorage.getItem('nomePet')} na prática` },
        //     // Pós-minigame
        //     { etapa: 37, texto: `Impressionante! Com a alta absorção da ração, ${localStorage.getItem('nomePet')} continua cheio de energia mesmo depois de uma atividade intensa!` },
        //     { etapa: 38, texto: `Parabéns ${localStorage.getItem('nomePlayer')}!! Você descobriu que cada refeição é um gesto de amor. Agora, ${localStorage.getItem('nomePet')} tem toda a energia do mundo para viver o essencial ao seu lado.` },
        //     { etapa: 39, texto: `AU AU!!` },
        // ];
        this.narrativa = [
            { etapa: 0, ingredienteNome: null, texto: `Vamos primeiro, conhecer os processos que envolvem a ração Standard (ou de entrada).` },
            { etapa: 1, ingredienteNome: null, texto: `Pegue no armário os ingredientes necessários para a produção da ração standard.` },
            { etapa: 2, ingredienteNome: null, texto: `A seguir, pegue cada ingrediente e o coloque no caldeirão.` },

            // Standard
            { etapa: 3, ingredienteNome: 'farinhaVisserasFrango', texto: `Farinha de vísceras de frango\nFonte de proteína aproveitada do frango, ajuda na nutrição básica do animal.` },
            { etapa: 4, ingredienteNome: 'fareloOsso', texto: `Farelo de osso\nRico em minerais como cálcio e fósforo, auxilia na formação dos ossos.` },
            { etapa: 5, ingredienteNome: 'fareloSoja', texto: `Farelo de soja\nProteína vegetal que complementa a alimentação, com menor valor biológico que a carne.` },
            { etapa: 6, ingredienteNome: 'milhoMoido', texto: `Milho moído\nFonte de energia (carboidrato), ajuda a manter o animal ativo.` },
            { etapa: 7, ingredienteNome: 'acucar', texto: `Açúcar\nAumenta a palatabilidade, deixando a ração mais atrativa.` },
            { etapa: 8, ingredienteNome: 'gorduraFrango', texto: `Gordura de frango\nFonte de energia e sabor, contribuindo para aceitação da ração.` },

            // Pré-minigame Standard
            { etapa: 9, ingredienteNome: null, texto: `Parabéns!! Você produziu uma ração standard!` },
            { etapa: 10, ingredienteNome: null, texto: `Agora dê ao seu pet para que ele experimente a ração.` },
            { etapa: 11, ingredienteNome: null, texto: `Esta ração é o suficiente para uma refeição, mas a ração de entrada tem baixa absorção (muito cocô) e como consequência, não tem um aproveitamento tão grande para gerar bastante energia, vamos ver na prática!` },
            { etapa: 12, ingredienteNome: null, texto: `Viu? Mesmo com uma alimentação completa, ele (a) cansa rápido e a fome volta logo. Vamos tentar um cuidado diferente?` },

            // Premium
            { etapa: 13, ingredienteNome: null, texto: `Agora, vamos incrementar um cuidado um pouco mais especial com a ração Premium! Ingredientes selecionados dão mais energia para brincar.` },
            { etapa: 14, ingredienteNome: null, texto: `Pegue os ingredientes necessários para a produção da ração Premium.` },
            { etapa: 15, ingredienteNome: null, texto: `Muito bem! agora pegue cada ingrediente e o coloque no caldeirão.` },
            { etapa: 16, ingredienteNome: 'fareloCarnePremium', texto: `Farelo de carne\nProteína de origem animal processada, mais nutritiva que fontes vegetais.` },
            { etapa: 17, ingredienteNome: 'farinhaVisserasFrangoPremium', texto: `Farinha de vísceras de frango\nComplementa a proteína da ração com bom aproveitamento nutricional.` },
            { etapa: 18, ingredienteNome: 'milhoMoidoPremium', texto: `Milho moído\nFornece energia para o dia a dia do animal.` },
            { etapa: 19, ingredienteNome: 'oleoPeixePremium', texto: `Óleo de peixe - Ômega 3\nAjuda na saúde da pele, pelo e sistema imunológico.` },
            { etapa: 20, ingredienteNome: 'fibrasPremium', texto: `Fibras\nAuxiliam no funcionamento intestinal e digestão.` },
            { etapa: 21, ingredienteNome: 'gorduraFrangoPremium', texto: `Gordura de frango\nMelhora o sabor e fornece energia de qualidade.` },

            // Pré-minigame Premium
            { etapa: 22, ingredienteNome: null, texto: `Parabéns, ${localStorage.getItem('nomePlayer')}!! Você produziu uma ração premium!` },
            { etapa: 23, ingredienteNome: null, texto: `Dê ao seu pet para que ele possa experimentar a ração Premium.` },
            { etapa: 24, ingredienteNome: null, texto: `Ração Premium! Perceba que o tamanho do cocô reduziu. Isso acontece porque esta ração permite melhor digestão e mais vitalidade. Ela vai aguentar brincar muito mais!` },
            { etapa: 25, ingredienteNome: null, texto: `Muito bem! a/o ${localStorage.getItem('nomePet')} parece com um pouco mais de energia, né? Mas ainda podemos atingir o nível máximo de amor e longevidade.` },

            // Super Premium
            { etapa: 26, ingredienteNome: null, texto: `Por fim, vamos ver a ração Super Premium.` },
            { etapa: 27, ingredienteNome: null, texto: `Aqui o cuidado vira vida longa. Nutrição que protege e fortalece. Vamos produzir rações de categoria Super Premium!` },
            { etapa: 28, ingredienteNome: null, texto: `Pegue os ingredientes necessários para a produção da ração Super Premium e os coloque no caldeirão!` },
            { etapa: 29, ingredienteNome: 'carne', texto: `Carne\nProteína de alta qualidade e fácil absorção, essencial para músculos e saúde geral.` },
            { etapa: 30, ingredienteNome: 'salmaoCobasi', texto: `Salmão\nFonte nobre de proteína e ômega 3, melhora pele, pelo e função cerebral.` },
            { etapa: 31, ingredienteNome: 'mirtilo', texto: `Frutas (mirtilo)\nRicas em antioxidantes, ajudam na imunidade e envelhecimento saudável.` },
            { etapa: 32, ingredienteNome: 'oleoPeixeSuperPremium', texto: `Óleo de peixe - Ômega 3\nFortalece articulações, coração e sistema imunológico.` },
            { etapa: 33, ingredienteNome: 'fibras', texto: `Fibras\nRegulam o intestino e melhoram a absorção de nutrientes.` },
            { etapa: 34, ingredienteNome: 'vitaminas', texto: `Vitaminas (A, D, E, K3, B1, B2, B12)\nEssenciais para visão, ossos, metabolismo e imunidade.` },
            { etapa: 35, ingredienteNome: 'FarinhaVisserasDeFrango', texto: `Farinha de vísceras de frango\nComplementa a proteína com bom aproveitamento nutricional.` },

            // Finalização
            { etapa: 36, ingredienteNome: null, texto: `Parabéns!! Você acabou de produzir uma ração super premium! Vamos ver os efeitos dela no ${localStorage.getItem('nomePet')} na prática` },
            { etapa: 37, ingredienteNome: null, texto: `Impressionante! Com a alta absorção da ração, ${localStorage.getItem('nomePet')} continua cheio de energia mesmo depois de uma atividade intensa!` },
            { etapa: 38, ingredienteNome: null, texto: `Parabéns ${localStorage.getItem('nomePlayer')}!! Você descobriu que cada refeição é um gesto de amor. Agora, ${localStorage.getItem('nomePet')} tem toda a energia do mundo para viver o essencial ao seu lado.` },
            { etapa: 39, ingredienteNome: null, texto: `AU AU!!` }
        ];

        // Controla qual linha do diálogo está sendo exibida
        this.linhaAtual = 0;
        this.dialogoFinalizado = false;

        // Caixa de texto inicial
        // Use a variável 'width' que você já definiu na linha 38
        this.textoInstrucao = this.add.text(width / 2 * 0.45, height / 2, this.narrativa[0].texto, {
            fontSize: '30px',
            fontFamily: 'pixel-font',
            fill: '#ffffff',
            backgroundColor: '#000000',
            padding: 15,
            align: 'center',
            wordWrap: { width: 600, useAdvancedWrap: true }, // Controla a largura do texto
            lineSpacing: 8
        })
            .setOrigin(0.5)
            .setDepth(101);

        this.linhaAtual++;
        // Inicia a sequência
        this.exibirProximoDialogo(3);


        // Animações
        this.anims.create({
            key: 'openCupboard',
            frames: this.anims.generateFrameNumbers('armario', { start: 0, end: 1 }),
            frameRate: 5,
            repeat: 0
        });

        this.anims.create({
            key: 'closeCupboard',
            frames: this.anims.generateFrameNumbers('armario', { start: 1, end: 0 }),
            frameRate: 5,
            repeat: 0
        });


        // =========== MOVIMENTAÇÃO =============
        this.input.keyboard.createCursorKeys();
        createCharacterAnimations(this);
        settarPersonagensCena(this, this.scale.width, this.scale.height);

        this.keys = configControls(this);
        this.player.setDepth(2);

        this.player.play('frontIdle');
        this.pet.play('petIdle');
        // =======================================

        this.caldeirao = new CaldeiraoInterativo(this, width / 2 * 1.1, height * 0.84, 'caldeirao_0');
        this.caldeirao.setDepth(4);
        this.grupoInterativos.push(this.caldeirao);


        // ============= SETTA ARMÁRIO ===========
        // Criando armários usando a nova classe
        const armariosConfigs = [
            new Armario('standard', { x: width * 0.45, y: height / 4.5 }, false, false, ['farinha']),
            new Armario('premium', { x: width * 0.6, y: height / 4.5 }, false, true, ['ovo']),
            new Armario('superPremium', { x: width * 0.75, y: height / 4.5 }, false, true, ['leite'])
        ];

        armariosConfigs.forEach(conf => {
            // Cria objeto ArmarioInterativo com os dados do armário
            let armario = new ArmarioInterativo(
                this,
                conf.coordenadas.x,
                conf.coordenadas.y,
                {
                    tipo: conf.nome,
                    xPos: conf.coordenadas.x,
                    yPos: conf.coordenadas.y,
                    estaTrancado: conf.estaTrancado || false,
                    estaAberto: conf.estaAberto || false,
                    ingredientes: conf.ingredientes
                }
            );
            // Insere o objeto armario no container de elementos interativos
            this.grupoInterativos.push(armario);
        });

        // Evento de clique do botão de interação "E"
        let teclaInteracao = this.input.keyboard.addKey('E');
        teclaInteracao.on('down', () => {
            if (this.elementoAlvo) {
                this.elementoAlvo.onInteragir();
            }
        });

        // Essa parte bloqueia o player totalmente na vertical
        this.hitboxes = this.physics.add.staticGroup();
        const piaHitBoxVertical = this.add.rectangle(
            width - 65,
            this.bancada.y,
            130,
            this.bancada.displayHeight - 50,
            0x00ff00,
            0
        );
        const piaHitBoxHorizontal = this.add.rectangle(
            width / 2 * 1.505,
            this.bancada.y + 250,
            width / 2,
            this.bancada.displayHeight - 500,
            0x00ff00,
            0
        );
        this.physics.add.existing(piaHitBoxVertical, true);
        this.hitboxes.add(piaHitBoxVertical);
        this.physics.add.existing(piaHitBoxHorizontal, true);
        this.hitboxes.add(piaHitBoxHorizontal);
        this.physics.add.collider(this.player, this.hitboxes);

        this.tigela = this.physics.add.sprite(width / 2 * 0.93, height * 0.9, 'tigelaVazia')
            .setDepth(1)
            .setScale(0.1);

        // Reduz o tamanho da hitbox para 20% e centraliza (ignora áreas transparentes maiores)
        this.tigela.body.setSize(this.tigela.width * 0.2, this.tigela.height * 0.2);
        this.tigela.body.setOffset(this.tigela.width * 0.4, this.tigela.height * 0.4);

        // Faz com que a tigela não se mova quando outros objetos colidirem com ela
        this.tigela.body.setImmovable(true);
        this.tigela.body.setAllowGravity(false);
        this.physics.add.collider(this.player, this.tigela);

        // Renderiza o painel com as instruções
        this.atualizarPainelReceita();
    }

    atualizarPainelReceita() {
        if (this.painelReceita) {
            this.painelReceita.destroy();
        }

        this.textosIngredientes = {}; // Dicionário para guardar referências aos textos

        const width = this.scale.width;
        // Posição no canto superior direito
        const startX = width - 350;
        const startY = 40;

        this.painelReceita = this.add.container(startX, startY).setDepth(100);

        // Formataçao do Titulo
        let nomeRacao = this.racaoAtual.tipo.charAt(0).toUpperCase() + this.racaoAtual.tipo.slice(1);
        if (nomeRacao === 'SuperPremium') nomeRacao = 'Super Premium';

        const titulo = this.add.text(160, 30, `Ração ${nomeRacao}`, {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5, 0.5);

        // Fundo do painel 
        const bg = this.add.rectangle(0, 0, 320, 80, 0x000000, 0.6).setOrigin(0, 0);
        this.painelReceita.add(bg);
        this.painelReceita.add(titulo);

        // Lista de Ingredientes
        if (typeof ingredientes !== 'undefined') {
            const itensRacao = ingredientes.filter(i => i.armario === this.racaoAtual.tipo);

            let offsetY = 80;
            itensRacao.forEach(item => {
                let img = this.add.image(30, offsetY, item.nome).setScale(0.08).setOrigin(0, 0.5);

                // Formata o nome separando palavras em camelCase se houver
                let nomeFormatado = item.nome.replace(/([A-Z])/g, ' $1').trim();
                nomeFormatado = nomeFormatado.charAt(0).toUpperCase() + nomeFormatado.slice(1);

                let txt = this.add.text(80, offsetY, nomeFormatado, {
                    fontFamily: 'Arial',
                    fontSize: '18px',
                    color: '#dddddd',
                    padding: { x: 5, y: 5 }
                }).setOrigin(0, 0.5);

                // Armazena a referência para a manipulação de cor de checklist!
                this.textosIngredientes[item.nome] = txt;

                this.painelReceita.add([img, txt]);
                offsetY += 55;
            });

            bg.height = offsetY + 20; // Ajuste automático de altura
        }
    }

    riscarIngrediente(nomeIngrediente) {
        if (this.textosIngredientes && this.textosIngredientes[nomeIngrediente]) {
            let txtObj = this.textosIngredientes[nomeIngrediente];

            // Verifica se já tem o checkmark! Se não, coloca o símbolo de validado, pinta de verde, e desenha um "risco" (strikethrough) sobreposto.
            if (!txtObj.text.startsWith('✅')) {
                txtObj.setText('✅ ' + txtObj.text);
                txtObj.setColor('#55ff55');

                // Criação do risco horizontal da mesma cor (#55ff55 que é 0x55ff55 em hex literal) e altura 2-3 para dar efeito de caneta ou marca-texto!
                // Como o emoji também é medido no width, subtraimos ele e jogamos o risco mais pra direita (+25px de offset no X)
                let widthRisco = txtObj.width - 25;
                let objRisco = this.add.rectangle(txtObj.x + 25, txtObj.y, widthRisco, 3, 0x55ff55).setOrigin(0, 0.5);

                // Adiciona o novo objeto gráfico do risco por cima do painel atual!
                if (this.painelReceita) {
                    this.painelReceita.add(objRisco);
                }
            }
        }
    }

    update() {
        listeningControls(this.player, null, this.keys);

        // Cada objeto checa sua própria saída
        this.grupoInterativos.forEach(obj => obj.checkSair(this.player));

        // Busca o primeiro armário que esteja trancado e que seja do tipo atual
        const armarioDesbloqueado = this.grupoInterativos.find(elemento =>
            elemento instanceof ArmarioInterativo && elemento.dados?.tipo === this.racaoAtual.tipo
        );

        if (!armarioDesbloqueado || !armarioDesbloqueado.dados.estaTrancado)
            return;

        armarioDesbloqueado.destrancarArmario();
    }

    exibirProximoDialogo(linesNumber) {
        // Calculamos o ponto de parada apenas na primeira chamada
        const limiteLinhas = this.linhaAtual + linesNumber;

        const mostrarLinha = () => {
            if (!this || !this.textoInstrucao) return;

            if (this.linhaAtual < limiteLinhas && this.linhaAtual < this.narrativa.length) {
                this.textoInstrucao.setVisible(true);
                this.textoInstrucao.setText(this.narrativa[this.linhaAtual].texto);
                this.linhaAtual++;

                // Agenda a próxima linha
                this.time.delayedCall(4000, mostrarLinha);
            } else {
                // Quando atingir o limite de 4 linhas, esconde o texto
                this.textoInstrucao.setVisible(false);
                this.dialogoFinalizado = true;
            }
        };

        mostrarLinha();
    }
}