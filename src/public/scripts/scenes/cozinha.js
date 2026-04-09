class cozinha extends Phaser.Scene {
    constructor() {
        super({ key: 'cozinha' });

        // Ordem de progressão das rações — usada para determinar quais armários desbloquear
        this.progressaoRacao = ['standard', 'premium', 'superPremium'];

        // Restaura o tipo de ração do gameState (reseta ao recarregar a página, persiste entre cenas)
        const tipoSalvo = gameState.tipoRacaoAtual;
        const tipoInicial = (tipoSalvo && this.progressaoRacao.includes(tipoSalvo))
            ? tipoSalvo
            : 'standard';

        this.racaoAtual = { tipo: tipoInicial, armario: null };
        this.superPremiumConcluida = false;
        this.ingredienteTutorial = null;
        this.mostrouTutorialIngrediente = false;
        this.mostrouTutorialPanela = false;
    }

    // Precarrega os assets para a cena
    preload() {
        try {
            this.load.image('cozinha', 'assets/ambient/parados/cozinha/cozinha.png');
            this.load.image('teclaE', 'assets/icons/teclaE.png');
            this.load.spritesheet('armario', 'assets/ambient/parados/cozinha/armarioSpritesheet.png', {
                frameWidth: 500, // Largura total 1000 / 2 colunas
                frameHeight: 500 // Altura total 1000 / 2 linhas
            });
            // fundo, móveis e exclamacao
            this.load.image('backgroundLoja', 'assets/ambient/parados/backgroundLoja.png');
            this.load.image('bancada', 'assets/ambient/parados/cozinha/bancada.png');
            this.load.image('exclamacao', 'assets/icons/exclamacao.png');
            this.load.image('geladeira', 'assets/ambient/parados/cozinha/geladeira.png');

            // Caldeirao
            this.load.image('caldeirao_0', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoVazia.png');
            this.load.image('caldeirao_1', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoUm.png');
            this.load.image('caldeirao_2', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoDois.png');
            this.load.image('caldeirao_3', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoTres.png');
            this.load.image('caldeirao_4', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoQuatro.png');
            this.load.image('caldeirao_5', 'assets/ambient/moveis/cozinha/caldeirao/caldeiraoCinco.png');

            // coisas haver com pet
            this.load.image('tigelaVazia', 'assets/ambient/moveis/cozinha/poteRacaoVazia.png');
            this.load.image('tigelaCheia', 'assets/ambient/moveis/cozinha/poteRacaoCheia.png');
            this.load.image('camaCao', 'assets/ambient/parados/hall/camaCao.png');
            this.load.image('cachorroSentado', 'assets/personagens/parados/cachorroSelecao.png');
            this.load.image('gatoSentado', 'assets/personagens/parados/gatoSelecao.png');
            
            // fundos dos paineis de receita
            this.load.image('fundoListaStandard', 'assets/ambient/parados/cozinha/fundoListaStandard.png');
            this.load.image('fundoListaPremium', 'assets/ambient/parados/cozinha/fundoListaPremium.png');
            this.load.image('fundoListaSuperPremium', 'assets/ambient/parados/cozinha/fundoListaSuperPremium.png');

            carregarPersonagens(this);
            carregarAssetsCozinha(this);
            carregarHudAssets(this);
        } catch (e) {
            console.error("Cozinha: Erro crítico no preload", e);
        }
    }

    // Cria a cena, adicionando os elementos visuais, personagens e colisoes
    create() {
        // Reset visual da câmera (corrige o black screen ao voltar do minigame)
        if (this.cameras && this.cameras.main) {
            this.cameras.main.fadeIn(1000, 0, 0, 0);
        }

        const { width, height } = this.scale;
        Som.tocarFundo(); // toca ao entrar na cena

        // Lista dos objetos interativos da cena
        this.grupoInterativos = [];

        this.sincronizarProgresso();
        this.configurarStatusIniciais();

        // Insercao de elementos
        this.add.image(0, 0, 'backgroundLoja')
            .setDepth(0)
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        // Adiciona o armário correspondente ao tipo de ração atual
        this.letraE = this.add.image(160, 100, 'teclaE')
            .setVisible(false)
            .setScale(0.4)
            .setDepth(200);

        // Configura o armário com base no tipo da ração atual
        this.bancada = this.add.image(width / 2 * 1.505, height * 0.65, 'bancada')
            .setDepth(3)
            .setDisplaySize(1000, 800)
        //.setScale(0.30);

        // Configura a geladeira
        this.geladeira = this.physics.add.staticImage(width * 0.83, height / 5.3, 'geladeira')
            .setDepth(0)
            .setScale(0.6);

        // Configura o caldeirão
        this.camaCao = this.add.image(width * 0.1, height * 0.5, 'camaCao').setDepth(0);

        this.hud = criarHud(this, {}, ['vida', 'fome', 'energia'], statusPetCompleto);
        atualizarHudCompleta(this, this.hud);

        this.tipoPet = gameState.pet;

        // Define os sons/textos do pet dependendo se ele e gato ou cachorro
        let somPet = "";

        //fala do gato e cachorro
        if (this.tipoPet === 'gato') {
            somPet = "Miau miau!";
        } else {
            somPet = "Au au!";
        }
        this.narrativa = [
            { etapa: 0, ingredienteNome: null, texto: `Vamos primeiro, conhecer os processos que envolvem a ração Standard (ou de entrada).` },
            { etapa: 1, ingredienteNome: null, texto: `Pegue no armário os ingredientes necessários para a produção da ração standard.` },
            { etapa: 2, ingredienteNome: null, texto: `A seguir, pegue cada ingrediente e o coloque no caldeirão.` },

            // Standard
            { etapa: 3, ingredienteNome: 'farinhaViscerasFrangoStandard', texto: `Farinha de vísceras de frango\nFonte de proteína aproveitada do frango, ajuda na nutrição básica do animal.` },
            { etapa: 4, ingredienteNome: 'fareloOssoStandard', texto: `Farelo de osso\nRico em minerais como cálcio e fósforo, auxilia na formação dos ossos.` },
            { etapa: 5, ingredienteNome: 'fareloSojaStandard', texto: `Farelo de soja\nProteína vegetal que complementa a alimentação, com menor valor biológico que a carne.` },
            { etapa: 6, ingredienteNome: 'milhoMoidoStandard', texto: `Milho moído\nFonte de carboidrato utilizada para fornecer energia, porém não é um componente essencial na dieta de cães e gatos.` },
            { etapa: 7, ingredienteNome: 'acucarStandard', texto: `Açúcar\nIngrediente dispensável na alimentação dos pets, podendo causar problemas como obesidade, diabetes e alterações metabólicas.` },
            { etapa: 8, ingredienteNome: 'gorduraFrangoStandard', texto: `Gordura de frango\nFonte de energia e sabor, contribuindo para aceitação da ração.` },

            // Pre-minigame Standard
            { etapa: 9, ingredienteNome: null, texto: `Parabéns!! Você produziu uma ração standard!` },
            { etapa: 10, ingredienteNome: null, texto: `Agora dê ao seu pet para que ele experimente a ração.` },
            { etapa: 11, ingredienteNome: null, texto: `Esta ração é o suficiente para uma refeição, mas a ração de entrada tem baixa absorção (muito cocô) e como consequência, não tem um aproveitamento tão grande para gerar bastante energia, vamos ver na prática!` },


            // Volta Standard
            { etapa: 12, ingredienteNome: null, texto: `Viu? Mesmo com uma alimentação completa, ele (a) cansa rápido e a fome volta logo. Vamos tentar um cuidado diferente?` },
            // Premium
            { etapa: 13, ingredienteNome: null, texto: `Agora, vamos incrementar um cuidado um pouco mais especial com a ração Premium! Ingredientes selecionados dão mais energia para brincar.` },
            { etapa: 14, ingredienteNome: null, texto: `Vá ao armário do meio para a produção da próxima ração.` },
            { etapa: 15, ingredienteNome: null, texto: `Muito bem! agora pegue cada ingrediente e o coloque no caldeirão.` },

            { etapa: 16, ingredienteNome: 'fareloCarnePremium', texto: `Farelo de carne\nProteína de origem animal processada, mais nutritiva que fontes vegetais.` },
            { etapa: 17, ingredienteNome: 'farinhaViscerasFrangoPremium', texto: `Farinha de vísceras de frango\nComplementa a proteína da ração com bom aproveitamento nutricional.` },
            { etapa: 18, ingredienteNome: 'milhoMoidoPremium', texto: `Milho moído\nFornece energia ao animal, mas seu uso é dispensável, já que pets não necessitam de carboidratos na dieta.` },
            { etapa: 19, ingredienteNome: 'fibrasPremium', texto: `Fibras\nAuxiliam no funcionamento intestinal e digestão.` },
            { etapa: 20, ingredienteNome: 'gorduraFrangoPremium', texto: `Gordura de frango\nMelhora o sabor e fornece energia de qualidade.` },
            // Pre-minigame Premium
            { etapa: 21, ingredienteNome: null, texto: `Parabéns, ${gameState.playerName}!! Você produziu uma ração premium!` },
            { etapa: 22, ingredienteNome: null, texto: `Dê ao seu pet para que ele possa experimentar a ração Premium.` },
            // Pos-minigame Premium
            { etapa: 23, ingredienteNome: null, texto: `Ração Premium! Perceba que o tamanho do cocô reduziu. Isso acontece porque esta ração permite melhor digestão e mais vitalidade. Ela vai aguentar brincar muito mais!` },
            { etapa: 24, ingredienteNome: null, texto: `Muito bem! ${gameState.petName} parece com um pouco mais de energia, né? Mas ainda podemos atingir o nível máximo de amor e longevidade.` },

            // Super Premium
            { etapa: 25, ingredienteNome: null, texto: `Por fim, vamos ver a ração Super Premium.` },
            { etapa: 26, ingredienteNome: null, texto: `Aqui o cuidado vira vida longa. Nutrição que protege e fortalece. Vamos produzir rações de categoria Super Premium!` },
            { etapa: 27, ingredienteNome: null, texto: `Pegue os ingredientes necessários para a produção da ração Super Premium e os coloque no caldeirão!` },
            { etapa: 28, ingredienteNome: 'carneSuperPremium', texto: `Carne\nProteína de alta qualidade e fácil absorção, essencial para músculos e saúde geral.` },
            { etapa: 29, ingredienteNome: 'salmaoCobasiSuperPremium', texto: `Salmão\nFonte nobre de proteína e ômega 3, melhora pele, pelo e função cerebral.` },
            { etapa: 30, ingredienteNome: 'mirtiloSuperPremium', texto: `Frutas (mirtilo)\nRicas em antioxidantes, ajudam na imunidade e envelhecimento saudável.` },
            { etapa: 31, ingredienteNome: 'fibrasSuperPremium', texto: `Fibras\nRegulam o intestino e melhoram a absorção de nutrientes.` },
            { etapa: 32, ingredienteNome: 'vitaminasSuperPremium', texto: `Vitaminas (A, D, E, K3, B1, B2, B12)\nEssenciais para visão, ossos, metabolismo e imunidade.` },
            { etapa: 33, ingredienteNome: 'farinhaViscerasFrangoSuperPremium', texto: `Farinha de vísceras de frango\nComplementa a proteína com bom aproveitamento nutricional.` },
            // Pré-minigame Super Premium
            { etapa: 34, ingredienteNome: null, texto: `Parabéns!! Você acabou de produzir uma ração super premium! Vamos ver os efeitos dela no ${gameState.petName} na prática` },
            // Finalização
            { etapa: 35, ingredienteNome: null, texto: `Impressionante! Com a alta absorção da ração, ${gameState.petName} continua cheio de energia mesmo depois de uma atividade intensa!` },
            { etapa: 36, ingredienteNome: null, texto: `Parabéns ${gameState.playerName}!! Você descobriu que cada refeição é um gesto de amor. Agora, ${gameState.petName} tem toda a energia do mundo para viver o essencial ao seu lado.` },
            { etapa: 37, ingredienteNome: null, texto: somPet }
        ];

        // Controla qual linha do diálogo está sendo exibida.
        // Se já existir no gameState, não reseta (persiste entre cenas).
        if (gameState.linhaAtual === undefined) {
            gameState.linhaAtual = 0;
        }

        this.dialogoFinalizado = false;
        this.narrativaCompleta = false;

        // Painel de descrição do ingrediente
        // Container para descrição do ingrediente (Fundo, icone e texto)
        this.containerDescricao = this.add.container(width * 0.13, height * 0.665)
            // this.containerDescricao = this.add.container(width * 0.13, height * 0.335)
            .setDepth(2000)
            .setVisible(false);

        // Fundo do painel de descrição
        const bgDesc = this.add.rectangle(20, 0, 500, 200, 0x000000, 0.7)
            .setStrokeStyle(3, 0xffffff);

        this.iconDescricao = this.add.image(-170, 0, '...') // Placeholder inicial
            .setScale(0.15);

        // Texto do painel de descrição
        this.textoDescricao = this.add.text(-120, 0, '', {
            fontSize: '14px',
            fontFamily: 'pixel-font',
            fill: '#ffffff',
            wordWrap: { width: 380, useAdvancedWrap: true },
            lineSpacing: 10
        }).setOrigin(0, 0.5);

        // Adiciona os elementos ao container de descrição
        this.containerDescricao.add([bgDesc, this.iconDescricao, this.textoDescricao]);

        const dialogBox = new DialogBox(this);
        this.textoInstrucao = dialogBox;

        // Inicializa o tutorial do HUD
        this.tutorialHud = new TutorialHud(this);

        // Lógica de diálogos iniciais/retorno:
        if (this.racaoAtual.tipo === 'standard' && gameState.linhaAtual === 0) {
            // Início do jogo: Mostra Intro Standard (Etapas 0, 1, 2)
            // Após os diálogos, inicia o tutorial do HUD
            this.exibirProximoDialogo(3, () => {
                this.tutorialHud.start();
            });
        } else if (this.racaoAtual.tipo === 'premium' && (gameState.linhaAtual >= 9 && gameState.linhaAtual <= 12)) {
            // Retorno do Minigame Standard: Mostra Feedback + Intro Premium (Etapas 12, 13, 14, 15)
            gameState.linhaAtual = 12;
            this.exibirProximoDialogo(3);
        } else if (this.racaoAtual.tipo === 'superPremium' && (gameState.linhaAtual >= 21 && gameState.linhaAtual <= 24)) {
            // Retorno do Minigame Premium: Mostra Feedback (Etapa 24)
            gameState.linhaAtual = 23;
            this.exibirProximoDialogo(4);
        } else if (this.racaoAtual.tipo === 'superPremium' && gameState.linhaAtual >= 34) {
            // Retorno do Minigame Super Premium: Mostra Final (Etapa 35, 36, 37)
            gameState.linhaAtual = 35;
            this.exibirProximoDialogo(3, () => {
                this.scene.start('desfecho');
            });
        } else {
            // Caso já tenha passado dos diálogos iniciais desta fase, esconde a caixa
            this.textoInstrucao.setVisible(false);
        }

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

        // MOVIMENTAÇÃO 
        this.input.keyboard.createCursorKeys();
        criarAnimacaoPersonagens(this);
        settarPersonagensCena(this, this.scale.width, this.scale.height);

        this.keys = configControls(this);
        this.player.setDepth(2);

        this.player.play('frontIdle');
        this.pet.play('petIdle');


        // Escalas do pet para usar durante o movimento matemático
        this.pet.escalaAndando = 0.6;
        this.pet.escalaSentado = 0.35;

        this.time.delayedCall(1000, () => {
            // Matematica
            moverElementoBidimensional(
                this,                  // scene
                this.pet,              // elemento (pet)
                { x: this.pet.x, y: this.pet.y },   // posição inicial
                { x: this.camaCao.x, y: this.camaCao.y - 20 }, // destino (anda pra direita)
                2                      // duração (segundos)
            );
        });

        // Elementos da cena
        this.camaCaoHitbox = this.add.zone(width * 0.06, height * 0.455, 145, 95).setOrigin(0);
        this.physics.add.existing(this.camaCaoHitbox, true);
        this.physics.add.collider(this.player, this.camaCaoHitbox);

        this.cozinhaHitbox = this.add.zone(0, 0, width, 150).setOrigin(0);
        this.physics.add.existing(this.cozinhaHitbox, true);
        this.physics.add.collider(this.player, this.cozinhaHitbox);

        this.geladeira.setSize(170, 300);
        this.geladeira.setOffset(165, 95);
        this.physics.add.collider(this.player, this.geladeira);

        this.caldeirao = new CaldeiraoInterativo(this, width / 2 * 1.1, height * 0.84, 'caldeirao_0');
        this.caldeirao.setDepth(4);
        this.grupoInterativos.push(this.caldeirao);

        // Calcula o índice do tipo atual na progressão para definir quais armários iniciam trancados.
        // Um armário fica trancado apenas se seu tipo vem DEPOIS do tipo atual na progressão.
        const indiceAtual = this.progressaoRacao.indexOf(this.racaoAtual.tipo);

        const armariosConfigs = [
            new Armario('standard', { x: width * 0.25, y: height / 4.5 }, false, false, ['farinha']),
            new Armario('premium', { x: width * 0.45, y: height / 4.5 }, false, this.progressaoRacao.indexOf('premium') > indiceAtual, ['ovo']),
            new Armario('superPremium', { x: width * 0.65, y: height / 4.5 }, false, this.progressaoRacao.indexOf('superPremium') > indiceAtual, ['leite'])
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

            // Se este for o armário da ração atual, salva a referência para acessarmos as coordenadas
            if (conf.nome === this.racaoAtual.tipo) {
                this.racaoAtual.armario = armario;
            }

            // Insere o objeto armario no container de elementos interativos
            this.grupoInterativos.push(armario);
        });

        // this.elementoAlvo = null;

        // Evento de clique do botão de interação "E"
        // Remove tecla anterior para evitar acumulo de listeners ao reiniciar a cena
        // this.input.keyboard.removeKey('E');

        let teclaInteracao = this.input.keyboard.addKey('E', false);
        teclaInteracao.on('down', () => {
            // Se o diálogo estiver visível, não permite interagir (avança o diálogo com E no DialogBox)
            if (this.textoInstrucao && this.textoInstrucao.container && this.textoInstrucao.container.visible) {
                return;
            }

            if (this.elementoAlvo) {
                this.elementoAlvo.onInteragir();
            }
        });

        // Essa parte bloqueia o player totalmente na vertical
        this.hitboxes = this.physics.add.staticGroup();
        // Inserção da hitbox da bancada (bancada lateral e horizontal)
        const bancadaHitBoxVertical = this.add.rectangle(
            width - 65,
            this.bancada.y,
            160,
            this.bancada.displayHeight - 80,
            0x00ff00,
            0
        );
        const bancadaHitBoxHorizontal = this.add.rectangle(
            width / 2 * 1.505,
            this.bancada.y + 300,
            width / 2,
            110,
            0x00ff00,
            0
        );
        this.physics.add.existing(bancadaHitBoxVertical, true);
        this.hitboxes.add(bancadaHitBoxVertical);
        this.physics.add.existing(bancadaHitBoxHorizontal, true);
        this.hitboxes.add(bancadaHitBoxHorizontal);
        this.physics.add.collider(this.player, this.hitboxes);

        // Inserção da tigela na cena
        this.tigela = this.physics.add.sprite(width / 2 * 0.93, height * 0.9, 'tigelaVazia')
            .setDepth(1)
            .setScale(0.6);

        // Reduz o tamanho da hitbox para 20% e centraliza (ignora áreas transparentes maiores)
        this.tigela.body.setSize(this.tigela.width * 0.8, this.tigela.height * 0.8);
        this.tigela.body.setOffset(this.tigela.width * 0.1, this.tigela.height * 0.1);

        // Faz com que a tigela não se mova quando outros objetos colidirem com ela
        this.tigela.body.setImmovable(true);
        this.tigela.body.setAllowGravity(false);
        this.physics.add.collider(this.player, this.tigela);

        // Adiciona a exclamação de orientação sobre o armário atual
        this.mostrarExclamacaoArmario();

        // Renderiza o painel com as instruções
        this.atualizarPainelReceita();
    }

    sincronizarProgresso() {
        // Sincroniza a progressão da cozinha com o gameState
        const tiposValidos = ['standard', 'premium', 'superPremium'];

        let tipoSalvo = gameState.tipoRacaoAtual;
        let superPremiumConcluidaSalva = gameState.superPremiumConcluida;

        if (!tiposValidos.includes(tipoSalvo)) {
            tipoSalvo = 'standard';
        }

        // Se o tipo salvo for posterior ao tipo atual na progressão, reseta para o tipo atual (evita inconsistências caso o player tenha avançado e depois recarregado a página)
        this.racaoAtual.tipo = tipoSalvo;
        this.superPremiumConcluida = !!superPremiumConcluidaSalva;

        // Atualiza o gameState com os valores corrigidos (caso tenha havido correção)
        gameState.tipoRacaoAtual = this.racaoAtual.tipo;
        gameState.superPremiumConcluida = this.superPremiumConcluida;
    }

    configurarStatusIniciais() {
        // Define os status iniciais do pet na fase atual
        if (this.racaoAtual.tipo === 'standard') {
            statusPetCompleto.vida = 25;
            statusPetCompleto.fome = 25;
            statusPetCompleto.energia = 25;
        }
        // Note que a ração premium só tem status melhores que a standard se tiver sido concluída a produção da super premium, para incentivar o jogador a avançar na história e não ficar preso na premium.
        else if (this.racaoAtual.tipo === 'premium') {
            statusPetCompleto.vida = 40;
            statusPetCompleto.fome = 40;
            statusPetCompleto.energia = 0;
        }
        // Já a super premium tem status muito melhores mesmo sem ter sido concluída, para dar um gostinho do que vem pela frente e incentivar o jogador a avançar.
        else if (this.racaoAtual.tipo === 'superPremium') {
            if (this.superPremiumConcluida) {
                statusPetCompleto.vida = 100;
                statusPetCompleto.fome = 100;
                statusPetCompleto.energia = 100;
            } else {
                statusPetCompleto.vida = 65;
                statusPetCompleto.fome = 65;
                statusPetCompleto.energia = 0;
            }
        }
    }

    // Atualiza o painel de receita com os ingredientes da ração atual
    atualizarPainelReceita() {
        if (this.painelReceita) {
            this.painelReceita.destroy();
        }

        // Guarda os textos para marcar ingredientes usados
        this.textosIngredientes = {}; // Dicionário para guardar referências aos textos

        const width = this.scale.width;
        // Posição no canto superior direito
        const startX = width - 350;
        const startY = 40;

        this.painelReceita = this.add.container(startX, startY).setDepth(100);

        // fundo do painel de descrição do ingrediente, que muda conforme o tipo da ração atual
        let fundoLista;
        if (this.racaoAtual.tipo == 'standard') {
            fundoLista = 'fundoListaStandard';
        } else if (this.racaoAtual.tipo == 'premium') {
            fundoLista = 'fundoListaPremium';
        } else if (this.racaoAtual.tipo == 'superPremium') {
            fundoLista = 'fundoListaSuperPremium';
        }

        // Fundo do painel 
        const bg = this.add.image(0, 0, fundoLista)
            .setOrigin(0, 0)
            .setScale(4.7)
            .setAlpha(0.9);

        this.painelReceita.add([bg]);
        // Lista de Ingredientes
        if (typeof ingredientes !== 'undefined') {
            const itensRacao = ingredientes.filter(i => i.armario === this.racaoAtual.tipo); // Filtra os ingredientes para pegar apenas os da ração atual

            // Configurações de layout para os itens da lista
            const painelLargura = bg.displayWidth;
            const margemEsquerdaPainel = 55;
            const margemDireitaPainel = 62;
            const colunaIconeX = margemEsquerdaPainel;
            const colunaTextoX = 92;
            const topoLista = 102;
            const espacamentoEntreItens = 6;
            const alturaMinimaLinha = 20; // Altura mínima entre uma linha e outra
            const larguraTexto = Math.max(120, painelLargura - colunaTextoX - margemDireitaPainel); // quebra automatica do texto, mínimo de 120px
            const larguraMaximaIcone = 70;
            const alturaMaximaIcone = 70;

            // Define a posição inicial da lista
            let offsetY = topoLista;

            // Para cada ingrediente da ração atual, adiciona o ícone e o nome ao painel de receita
            itensRacao.forEach(item => {
                const escalaBase = 0.08;
                const escalaFinal = escalaBase * (item.escala || 1);

                // Usa o nome do ingrediente para carregar a imagem
                let img = this.add.image(colunaIconeX, 0, item.nome)
                    .setScale(escalaFinal)
                    .setOrigin(0, 0.5);

                // Ajusta a escala do ícone para caiber dentro das dimensões
                const ajusteIcone = Math.min(
                    1,
                    larguraMaximaIcone / img.displayWidth,
                    alturaMaximaIcone / img.displayHeight
                );

                // Aplica o ajuste de escala ao ícone
                img.setScale(img.scaleX * ajusteIcone, img.scaleY * ajusteIcone);

                // Ajusta a posição X dos ícones especificos
                if (item.nome === 'fareloCarnePremium') {
                    img.x -= 10;
                } else if (item.nome === 'fareloOssoStandard' || item.nome === 'fareloSojaStandard') {
                    img.x -= 10;
                }

                // Usa o nome de exibição se existir, caso contrário, usa o nome do ingrediente
                let nomeParaMostrar = item.nomeExibicao || item.nome;

                // Posicao do texto no painel
                let txt = this.add.text(colunaTextoX, 0, nomeParaMostrar, {
                    fontFamily: 'pixel-font',
                    fontSize: '17px',
                    color: '#000000',
                    padding: { x: 5, y: 5 }, // separacao entre o texto e a borda do fundo do item
                    wordWrap: { width: larguraTexto, useAdvancedWrap: true }, // quebra automática do texto
                }).setOrigin(0, 0);

                // Calcula a altura necessária para o item
                const alturaTexto = txt.height;
                const alturaItem = Math.max(alturaMinimaLinha, alturaTexto);

                // Centraliza verticalmente o ícone e o texto dentro do espaço definido para o item
                txt.y = offsetY + (alturaItem - alturaTexto) / 2;
                img.y = offsetY + alturaItem / 2;

                // Armazena a referência para a manipulação de cor de checklist
                this.textosIngredientes[item.nome] = txt;
                this.painelReceita.add([img, txt]);

                offsetY += alturaItem + espacamentoEntreItens;
            });

            // Ajusta a altura do painel de receita para acomodar todos os itens, se necessário
            const alturaMinimaPainel = bg.displayHeight;
            const alturaNecessaria = offsetY + 20;
            if (alturaNecessaria > alturaMinimaPainel) {
                bg.setDisplaySize(bg.displayWidth, alturaNecessaria);
            }
        }
    }

    riscarIngrediente(nomeIngrediente) {
        if (this.textosIngredientes && this.textosIngredientes[nomeIngrediente]) {
            let txtObj = this.textosIngredientes[nomeIngrediente];

            // Evita repetir o check no mesmo ingrediente
            // Verifica se já tem o checkmark Se não, coloca o símbolo de validado, pinta de verde, e desenha um "risco" (strikethrough) sobreposto.
            if (!txtObj.text.startsWith('✅')) {
                txtObj.setText('✅ ' + txtObj.text);
                txtObj.setColor('#55ff55');
            }
        }
    }

    atualizarStatusPorRacao() {
        // Atualiza os status conforme a ração produzida
        if (this.racaoAtual.tipo === 'standard') {
            statusPetCompleto.vida = 40;
            statusPetCompleto.fome = 40;
            statusPetCompleto.energia = 100;
        }
        // Note que a ração premium só tem status melhores que a standard se tiver sido concluída a produção da super premium, para incentivar o jogador a avançar na história e não ficar preso na premium.
        else if (this.racaoAtual.tipo === 'premium') {
            statusPetCompleto.vida = 65;
            statusPetCompleto.fome = 65;
            statusPetCompleto.energia = 100;
        }
        // Já a super premium tem status muito melhores mesmo sem ter sido concluída, para dar um gostinho do que vem pela frente e incentivar o jogador a avançar.
        else if (this.racaoAtual.tipo === 'superPremium') {
            statusPetCompleto.vida = 100;
            statusPetCompleto.fome = 100;
            statusPetCompleto.energia = 100;
        }

        atualizarHudCompleta(this, this.hud);
    }

    mostrarExclamacaoArmario() {
        if (!this.racaoAtual.armario || this.racaoAtual.tipo !== 'standard') return;

        // Mostra a exclamação no armário atual usando o sistema novo
        this.racaoAtual.armario.exibirExclamacao(true);
    }

    // Inicia a sequência de interação com os ingredientes, liberando-os para o jogador e mostrando o tutorial visual
    iniciarSequenciaIngredientes() {
        // Libera os ingredientes da bancada para interação
        if (!this.grupoIngredientesInseridos || this.grupoIngredientesInseridos.length === 0) {
            return;
        }

        this.ingredienteTutorial = null;
        this.mostrouTutorialIngrediente = false;
        this.mostrouTutorialPanela = false;

        this.grupoIngredientesInseridos.forEach(ingrediente => {
            ingrediente.tornarInteragivel();
        });

        this.ativarTutorialIngrediente();
    }

    // Mostra a exclamação sobre o primeiro ingrediente a ser inserido, indicando para o jogador onde ele deve ir para pegar o ingrediente
    ativarTutorialIngrediente() {
        if (!this.grupoIngredientesInseridos || this.grupoIngredientesInseridos.length === 0) {
            return;
        }

        // Só mostra exclamações se a ração for do tipo standard (tutorial)
        if (this.racaoAtual.tipo !== 'standard') return;

        // Mostra a exclamação em TODOS os ingredientes na bancada
        this.grupoIngredientesInseridos.forEach(ingrediente => {
            ingrediente.exibirExclamacao(true);
        });
    }

    // Quando o jogador pega um ingrediente, se for o ingrediente do tutorial, mostra a exclamação sobre o caldeirão para indicar onde ele deve colocar o ingrediente
    aoPegarIngrediente(ingrediente) {
        if (!ingrediente) {
            return;
        }

        // Esconde as exclamações de todos os outros ingredientes que sobraram na bancada
        if (this.grupoIngredientesInseridos) {
            this.grupoIngredientesInseridos.forEach(item => {
                item.exibirExclamacao(false);
            });
        }

        // Só mostra a exclamação no caldeirão se a ração for do tipo standard (tutorial)
        if (this.racaoAtual.tipo === 'standard' && this.caldeirao) {
            this.caldeirao.exibirExclamacao(true);
        }
    }

    // Quando o jogador coloca um ingrediente no caldeirão, se for o ingrediente do tutorial, encerra o tutorial visual
    aoColocarIngredienteNoCaldeirao() {
        // Depois da inserção, encerra o tutorial visual do caldeirão temporariamente
        if (this.caldeirao) {
            this.caldeirao.exibirExclamacao(false);
        }

        // Reativa as exclamações nos ingredientes que sobraram na bancada para continuar o processo
        this.ativarTutorialIngrediente();
    }

    update() {
        // Pausa o movimento se o diálogo estiver visível
        if (this.textoInstrucao && this.textoInstrucao.container && this.textoInstrucao.container.visible) {
            // Garante que o player pare de se mover visualmente
            if (this.player.body.velocity.x !== 0 || this.player.body.velocity.y !== 0) {
                this.player.body.setVelocity(0);
                this.player.play('frontIdle', true);
            }
        } else if (this.tutorialHud && this.tutorialHud.overlay.visible) {
            // Se o tutorial estiver ativo, também para o player
            if (this.player.body.velocity.x !== 0 || this.player.body.velocity.y !== 0) {
                this.player.body.setVelocity(0);
                this.player.play('frontIdle', true);
            }
        } else {
            controleMovimentacaoGeral(this.player, null, this.keys);
        }

        // Destranca o armário cujo tipo bate com a ração atual, caso ainda esteja trancado.
        // Feito ANTES do checarSaiuCena para garantir que o unlock não bloqueie outras lógicas.
        this.grupoInterativos.forEach(elemento => {
            if (
                elemento instanceof ArmarioInterativo &&
                elemento.dados?.tipo === this.racaoAtual.tipo &&
                elemento.dados.estaTrancado
            ) {
                elemento.destrancarArmario();
            }
        });

        // Cada objeto checa sua própria zona de saída
        this.grupoInterativos.forEach(obj => obj.checarSaiuCena(this.player));

        this.textoInstrucao.update();
        this.tutorialHud.update();
    }

    exibirProximoDialogo(linesNumber, onComplete = null) {
        // Monta o bloco atual da narrativa
        // Coleta as mensagens da narrativa para passar ao DialogBox
        const mensagens = [];
        for (let i = 0; i < linesNumber; i++) {
            const index = gameState.linhaAtual + i;
            if (index < this.narrativa.length) {
                mensagens.push(this.narrativa[index].texto);
            }
        }

        // Exibe as mensagens no DialogBox, e ao finalizar, atualiza a linha atual no gameState para avançar a narrativa
        if (mensagens.length > 0) {
            this.textoInstrucao.comecarDialogo(mensagens, () => {
                gameState.linhaAtual += mensagens.length;
                this.dialogoFinalizado = true;
                if (onComplete) onComplete();
            });
        } else {
            if (onComplete) onComplete();
        }
    }

    // Atualiza o painel de descrição do ingrediente, mostrando o ícone e o texto explicativo. Usado no tutorial para explicar os ingredientes para o jogador.
    atualizarDescricaoIngrediente(nomeTextura, texto) {
        if (!this.containerDescricao) return;

        // Atualiza ícone e texto da descrição
        this.iconDescricao.setTexture(nomeTextura);
        this.textoDescricao.setText(texto);
        this.containerDescricao.setVisible(true);
    }

    // Esconde o painel de descrição do ingrediente
    esconderDescricaoIngrediente() {
        if (this.containerDescricao) {
            this.containerDescricao.setVisible(false);
        }
    }
}
