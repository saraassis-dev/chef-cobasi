// Código em desenvolvimento - Sprint 3

class miniGame extends Phaser.Scene {
    constructor() {
        super({ key: 'miniGame' });
    }

    preload() {
        // Pega os valores direto do gameState
        //const petEscolhido = gameState.pet;

        this.load.image('fundoGame', 'assets/ambient/parados/miniGame/fundoMinigame.png'); // fundo do mini game
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png'); // obstáculo tronco
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png'); // obstáculo pedra
        this.load.image('arbusto', 'assets/ambient/parados/arbusto.png'); // obstáculo arbusto
        this.load.image('rato', 'assets/ambient/parados/miniGame/rato.png'); // coletável rato
        this.load.image('osso', 'assets/ambient/parados/miniGame/osso.png'); // coletável osso
        this.load.image('seta', 'assets/icons/seta.png'); // botão de iniciar/voltar

        /*
        this.load.spritesheet('pet', `assets/Personagens/${petEscolhido}Costas.png`, {
            frameWidth: 200,
            frameHeight: 200
        });
        */

        preloadCharacters(this); // carrega sprites e configs dos personagens
        preloadHudEnergia(this); // carrega HUD de energia
    }

    create() {
        // ==================
        // DIMENSÕES DA TELA
        // ==================
        const width = this.scale.width; // largura da tela
        const height = this.scale.height; // altura da tela

        this.larguraCena = width; // salva largura da cena
        this.alturaCena = height; // salva altura da cena

        // ===========================
        // PET ESCOLHIDO PELO JOGADOR
        // ===========================
        this.petEscolhido = gameState.pet; // pega pet salvo no estado do jogo

        // ===============
        // FUNDO INFINITO
        // ===============
        this.fundo = this.add.tileSprite(0, 0, width, height, 'fundoGame') // cria fundo repetível
            .setOrigin(0, 0) // origem no canto superior esquerdo
            .setScrollFactor(0); // fixa na câmera

        // ========================
        // OBSTÁCULOS E COLETÁVEIS
        // ========================
        const quantidade = 6; // quantidade inicial de objetos no cenário

        this.hitboxObstaculos = this.physics.add.group({
            immovable: true, // objetos não são empurrados
            allowGravity: false // sem gravidade
        });

        this.hitboxColetaveis = this.physics.add.group({
            immovable: true, // objetos não são empurrados
            allowGravity: false // sem gravidade
        });

        this.objetosCenario = []; // array que guarda todos os objetos ativos do cenário

        // =======================================
        // CRIAÇÃO INICIAL DOS OBJETOS DO CENÁRIO
        // =======================================
        for (let i = 0; i < quantidade; i++) {
            const espacamentoInicial = 300; // distância inicial entre objetos
            const yInicial = -(i * espacamentoInicial) - Phaser.Math.Between(200, 400); // posição inicial acima da tela
            this.criarObjetoCenario(yInicial); // cria objeto inicial
        }

        // ===============
        // CRIAÇÃO DO PET
        // ===============
        this.pet = this.physics.add.sprite(width * 0.5, height * 0.75, 'pet').setScale(0.7).setDepth(1000); // cria o pet
        this.pet.body.setAllowGravity(false); // pet sem gravidade
        this.pet.setImmovable(true); // pet não é empurrado

        this.pet.body.setSize(200, 160); // ajusta largura e altura da hitbox
        this.pet.body.setOffset(0, 15); // ajusta posição da hitbox

        createCharacterAnimations(this); // cria animações do pet

        // começa parado
        this.pet.play('petIdle'); // toca animação idle

        this.petEstaVermelho = false; // controla efeito visual de dano

        // =============
        //      HUD
        // =============
        //statusCheioEnergia(); // reseta energia no início

        this.hud = criarHud(this, {}, ['energia'], statusPetEnergia); // cria HUD com energia
        atualizarHudEnergia(this, this.hud); // atualiza HUD visualmente
        
        // ===================================
        // CONFIGURAÇÃO DO CONSUMO DE ENERGIA
        // ===================================
        
        this.SuperPremium = false; // flag de ração super premium
        this.Premium = true; // flag de ração premium
        
        if (this.SuperPremium) {
            statusDuranteGameSuperPremium(this, null); // define perda de energia super premium
        } else if (this.Premium) {
            statusDuranteGamePremium(this, null); // define perda de energia premium
        } else {
            statusDuranteGameStandard(this, null); // define perda de energia standard
        }

        // =================
        //     PONTUAÇÃO
        // =================
        this.fundoPontuacao = this.add.graphics(); // cria fundo visual do placar

        this.fundoPontuacao.fillStyle(0x000000, 0.4); // cor e transparência do fundo
        this.fundoPontuacao.fillRoundedRect(30, 130, 220, 50, 15); // desenha retângulo arredondado
        this.fundoPontuacao.setScrollFactor(0).setDepth(999); // fixa na câmera e ajusta profundidade

        this.pontuacao = 0; // pontuação atual
        this.distanciaAndada = 0; // distância acumulada
        this.distanciaParaPontuar = 500; // distância necessária para ganhar ponto
        this.pontosPorDistancia = 1; // pontos ganhos por ciclo de distância

        // texto do placar
        this.placar = this.add.text(60, 140, 'Pontos: 0', {
            fontFamily: 'pixel-font',
            fontSize: '28px',
            fill: '#ffffff'
        }).setScrollFactor(0).setDepth(1000);

        // =======================
        // COLISÃO COM OBSTÁCULOS
        // =======================
        this.physics.add.overlap(this.pet, this.hitboxObstaculos, (_, obstaculo) => {
            if (!obstaculo.body.enable || this.jogoEncerrado || !this.jogoIniciado) return; // ignora colisões inválidas

            statusPetEnergia.energia -= 5; // reduz energia ao colidir
            if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0; // impede energia negativa

            atualizarHudEnergia(this, this.hud); // atualiza HUD

            obstaculo.body.enable = false; // desativa colisão do obstáculo

            // ======================
            // EFEITO VISUAL DE DANO
            // ======================
            if (!this.petEstaVermelho) {
                this.petEstaVermelho = true; // ativa flag de dano
                this.pet.setTint(0xff0000); // deixa pet vermelho

                // tempo em que o pet esta vermelho
                this.time.delayedCall(200, () => {
                    if (this.pet) {
                        this.pet.clearTint(); // remove cor vermelha
                    }
                    this.petEstaVermelho = false; // desativa flag
                });
            }

            // =================================
            // REDUÇÃO TEMPORÁRIA DE VELOCIDADE
            // =================================
            this.velocidadeLateral = this.velocidadeLateralBase * 0.5; // reduz velocidade lateral
            this.velocidadeDescida = this.velocidadeDescidaBase * 0.5; // reduz velocidade de descida
            this.petLento = true; // marca pet como lento

            if (this.timerVelocidade) {
                this.timerVelocidade.remove(false); // remove timer anterior
            }

            // tempo em que o pet esta lento
            this.timerVelocidade = this.time.delayedCall(1000, () => {
                this.velocidadeLateral = this.velocidadeLateralBase; // restaura velocidade lateral
                this.velocidadeDescida = this.velocidadeDescidaBase; // restaura velocidade vertical
                this.petLento = false; // remove flag de lentidão
            });

            if (statusPetEnergia.energia <= 0) {
                this.iniciarFimDeJogo(); // encerra se energia zerar
            }
        });

        // ========================
        // COLISÃO COM COLETÁVEIS
        // ========================
        this.physics.add.overlap(this.pet, this.hitboxColetaveis, (_, coletavel) => {
            if (!this.jogoIniciado || this.jogoEncerrado) return; // ignora se o jogo não estiver ativo

            this.pontuacao += 5; // soma pontos ao coletar
            this.placar.setText('Pontos: ' + this.pontuacao); // atualiza texto do placar

            coletavel.setVisible(false); // esconde coletável
            coletavel.body.enable = false; // desativa colisão

            this.objetosCenario = this.objetosCenario.filter(obj => obj !== coletavel); // remove do array
            coletavel.destroy(); // destrói objeto
        });

        // ==================
        // CONTROLE DO FUNDO
        // ==================
        this.fakeScrollX = 0; // scroll horizontal simulado
        this.fakeScrollY = 0; // scroll vertical simulado

        this.velocidadeLateralBase = 8; // velocidade lateral base
        this.velocidadeDescidaBase = 8; // velocidade de descida base

        this.velocidadeLateral = this.velocidadeLateralBase; // velocidade lateral atual
        this.velocidadeDescida = this.velocidadeDescidaBase; // velocidade vertical atual

        this.petLento = false; // flag de lentidão
        this.timerVelocidade = null; // referência do timer de lentidão

        this.intervaloSpawn = 450; // tempo entre spawns
        this.proximoSpawn = this.time.now + this.intervaloSpawn; // instante do próximo spawn

        // =====================
        // CONTROLES DO TECLADO
        // =====================
        this.keys = this.input.keyboard.addKeys({
            A: Phaser.Input.Keyboard.KeyCodes.A, // mover para a esquerda
            D: Phaser.Input.Keyboard.KeyCodes.D, // mover para a direita
        });

        // ===============
        //    GAME OVER
        // ===============
        
        // overlay escuro de game over
        this.overlayPreto = this.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.6
        ).setDepth(5000).setScrollFactor(0).setVisible(false); 

        // texto de game over
        this.textoGameOver = this.add.text(
            width / 2,
            height / 2,
            '',
            {
                fontSize: '128px',
                fill: '#ffffff',
                align: 'center',
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(5001).setScrollFactor(0).setVisible(false); 

        this.jogoEncerrado = false; // estado de encerramento do jogo
        this.contadorEnergia = 0; // contador para perda de energia por tempo

        // ===========================
        // BOTÃO DE VOLTAR / INICIAR
        // ===========================

        // botão interativo
        this.botaoVoltar = this.add.image(width * 0.9, height * 0.85, 'seta')
            .setScrollFactor(0)
            .setDepth(7000)
            .setScale(0.7)
            .setInteractive({ useHandCursor: true }); 

        // aumenta no hover    
        this.botaoVoltar.on('pointerover', () => {
            this.botaoVoltar.setScale(0.78); 
        });

        // volta ao tamanho normal
        this.botaoVoltar.on('pointerout', () => {
            this.botaoVoltar.setScale(0.7); 
        });

        // botão de iniciar ou trocar de cena
        this.botaoVoltar.on('pointerdown', () => {
            if (!this.jogoIniciado) {
                this.iniciarJogo(); // inicia o jogo
            } else if (this.jogoEncerrado) {
                this.scene.stop('miniGame'); // encerra cena atual
                this.scene.start('cozinha'); // volta para cena cozinha
            }
        });

        // ==================
        // TELA DE INSTRUÇÃO
        // ===================
        this.jogoIniciado = false; // jogo começa pausado na tela de instruções

        // overlay das instruções
        this.overlayInstrucao = this.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.7
        ).setDepth(6000).setScrollFactor(0); 

        // =======================
        // TÍTULO DAS INSTRUÇÕES
        // =======================

        // título principal
        this.textoInstrucao = this.add.text(
            width / 2,
            height * 0.15,
            'INSTRUÇÕES',
            {
                fontSize: '128px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0); 

        // =====================
        // BLOCO DE MOVIMENTAÇÃO
        // =====================

        // subtítulo de movimentação
        this.textoIntroducaoMovimento = this.add.text(
            width / 2,
            height * 0.35,
            'MOVIMENTAÇÃO',
            {
                fontSize: '96px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0); 

        // instrução de movimento
        this.textoMovimento = this.add.text(
            width / 2,
            height * 0.45,
            'Utilize as teclas "A" e "D" para o pet ir para os lados',
            {
                fontSize: '80px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0); 

        // ===============================
        // BLOCO DE OBJETIVO DO MINI GAME
        // ===============================

        // subtítulo do objetivo
        this.textoIntroducaoObjetivo = this.add.text(
            width / 2,
            height * 0.6,
            'FUNCIONAMENTO DO MINI GAME',
            {
                fontSize: '96px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0); 

        let pet = ""; // texto que define o item coletável

        if (this.petEscolhido == 'cachorro') {
            pet = "ossos"; // cachorro coleta ossos
        } else {
            pet = "ratos"; // gato coleta ratos
        }

        // instrução do objetivo
        this.textoObjetivo = this.add.text(
            width / 2,
            height * 0.7,
            `Desvie dos obstáculos e colete o máximo de ${pet} antes que a barra de energia acabe`,
            {
                fontSize: '80px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: width - 120 },
                fontFamily: 'pixel-font'
            }
        ).setOrigin(0.5).setDepth(6001).setScrollFactor(0); 
    }

    // ===============
    // INICIAR O JOGO
    // ================
    iniciarJogo() {
        if (this.jogoIniciado) return; // evita iniciar duas vezes

        this.jogoIniciado = true; // marca como iniciado

        this.overlayInstrucao.setVisible(false); // esconde overlay
        this.textoInstrucao.setVisible(false); // esconde título
        this.textoIntroducaoMovimento.setVisible(false); // esconde subtítulo movimento
        this.textoMovimento.setVisible(false); // esconde instrução movimento
        this.textoIntroducaoObjetivo.setVisible(false); // esconde subtítulo objetivo
        this.textoObjetivo.setVisible(false); // esconde texto objetivo

        this.botaoVoltar.setVisible(false); // esconde botão
        this.botaoVoltar.disableInteractive(); // desativa interação do botão

        this.contadorEnergia = 0; // reinicia contador de energia
    }

    // ==============================
    // CRIAÇÃO DE OBJETOS DO CENÁRIO
    // ==============================
    criarObjetoCenario(yPersonalizado = null) {

        // lista base de tipos
        // esta escrito duas vezes para ter mais chance dos obstaculos aparecerem
        const tipos = ['pedra', 'tronco', 'arbusto', 'pedra', 'tronco', 'arbusto']; 

        if (this.petEscolhido == 'cachorro') {
            tipos.push('osso'); // adiciona osso para cachorro
        } else {
            tipos.push('rato'); // adiciona rato para gato
        }

        let tipo = Phaser.Utils.Array.GetRandom(tipos); // sorteia tipo do objeto

        let escalaPedra = Phaser.Math.FloatBetween(0.6, 1); // escala aleatória da pedra
        let escalaTronco = Phaser.Math.FloatBetween(1.2, 3); // escala aleatória do tronco
        let escalaArbusto = Phaser.Math.FloatBetween(0.6, 1); // escala aleatória do arbusto

        let x; // posição x do objeto
        let y; // posição y do objeto
        let posicaoValida = false; // controle para evitar sobreposição
        let tentativas = 0; // contador de tentativas
        const distanciaMinima = 320; // distância mínima entre objetos

        // ========================
        // BUSCA DE POSIÇÃO VÁLIDA
        // ========================
        while (!posicaoValida && tentativas < 30) {
            const xPet = this.pet ? this.pet.x : this.larguraCena * 0.5; // usa x do pet como referência

            // 60% de chance de nascer perto do eixo X do pet
            if (Math.random() < 0.6) {
                // gera x perto do pet
                x = Phaser.Math.Between(
                    Math.max(120, xPet - 120),
                    Math.min(this.larguraCena - 120, xPet + 120)
                );
            } else {
                x = Phaser.Math.Between(120, this.larguraCena - 120); // gera x em qualquer parte válida
            }

            // define y personalizado ou aleatório
            y = yPersonalizado !== null ? yPersonalizado : -Phaser.Math.Between(200, 400); 

            posicaoValida = true; // assume válido inicialmente

            for (let obj of this.objetosCenario) {
                const distancia = Phaser.Math.Distance.Between(x, y, obj.x, obj.y); // calcula distância até outro objeto

                if (distancia < distanciaMinima) {
                    posicaoValida = false; // invalida se estiver muito perto
                    break; // interrompe loop
                }
            }

            tentativas++; // soma tentativa
        }

        let obstaculo; // variável auxiliar para obstáculo
        let coletavel; // variável auxiliar para coletável

        // =================
        // CRIAÇÃO DA PEDRA
        // =================
        if (tipo == 'pedra') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaPedra)
                .refreshBody(); // cria pedra

            obstaculo.tipoObjeto = 'pedra'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.62, obstaculo.height * 0.65); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.23, obstaculo.height * 0.20); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

        // ==================
        // CRIAÇÃO DO TRONCO
        // ==================
        } else if (tipo == 'tronco') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaTronco)
                .refreshBody(); // cria tronco

            obstaculo.tipoObjeto = 'tronco'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.27, obstaculo.height * 0.13); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.36, obstaculo.height * 0.42); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

        // ===================
        // CRIAÇÃO DO ARBUSTO
        // ===================
        } else if (tipo == 'arbusto') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaArbusto)
                .refreshBody(); // cria arbusto

            obstaculo.tipoObjeto = 'arbusto'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.75, obstaculo.height * 0.6); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.15, obstaculo.height * 0.18); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

        // ================
        // CRIAÇÃO DO RATO
        // ================
        } else if (tipo == 'rato') {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(0.6)
                .refreshBody(); // cria rato

            coletavel.tipoObjeto = 'rato'; // marca tipo
            coletavel.body.setSize(coletavel.width * 0.85, coletavel.height * 0.85); // ajusta hitbox
            coletavel.body.setOffset(0, 0); // ajusta offset

            this.objetosCenario.push(coletavel); // adiciona ao array

        // ================
        // CRIAÇÃO DO OSSO
        // ================
        } else {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(1.5)
                .refreshBody(); // cria osso

            coletavel.tipoObjeto = 'osso'; // marca tipo
            coletavel.body.setSize(coletavel.width * 0.55, coletavel.height * 0.35); // ajusta hitbox
            coletavel.body.setOffset(coletavel.width * 0.1, coletavel.height * 0.1); // ajusta offset

            this.objetosCenario.push(coletavel); // adiciona ao array
        }
    }

    // ================
    // ENCERRAR O JOGO
    // ================
    encerrarJogo() {
        if (this.jogoEncerrado) return; // evita encerrar duas vezes

        this.jogoEncerrado = true; // marca estado final

        this.velocidadeDescida = 0; // para movimento vertical
        this.velocidadeLateral = 0; // para movimento lateral

        if (this.pet && this.pet.anims) {
            this.pet.anims.stop(); // para animação do pet
        }

        this.overlayPreto.setVisible(true); // mostra overlay escuro

        this.textoGameOver.setText('FIM DE JOGO\n\nPontuação final: ' + this.pontuacao); // define texto final

        this.textoGameOver.setVisible(true); // mostra texto final

        this.botaoVoltar.setVisible(true); // mostra botão
        this.botaoVoltar.setInteractive({ useHandCursor: true }); // reativa botão

        this.children.bringToTop(this.overlayPreto); // traz overlay para frente
        this.children.bringToTop(this.textoGameOver); // traz texto para frente
        this.children.bringToTop(this.botaoVoltar); // traz botão para frente
    }

    // ======================
    // INICIAR O FIM DE JOGO
    // ======================
    iniciarFimDeJogo() {
        if (this.jogoEncerrado) return; // evita repetir

        this.encerrarJogo(); // chama encerramento
    }

    update(_, delta) {

        // interrompe update se o jogo acabou
        if (this.jogoEncerrado) {
            return; 
        }

        // =============
        // TELA INICIAL 
        // =============
        if (!this.jogoIniciado) {
            this.pet.play('petIdle', true); // mantém animação idle
            return; // não continua update
        }

        // ==============================
        // CONTROLE DE ENERGIA POR TEMPO
        // ==============================
        this.contadorEnergia += delta; // soma tempo decorrido

        if (this.contadorEnergia >= 1000) {
            this.contadorEnergia -= 1000; // reinicia contador a cada 1 segundo

            statusPetEnergia.energia -= this.perdaEnergiaPorSegundo; // reduz energia
            if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0; // impede negativo

            atualizarHudEnergia(this, this.hud); // atualiza HUD

            if (statusPetEnergia.energia <= 0) {
                this.iniciarFimDeJogo(); // encerra se energia zerar
                return;
            }
        }

        // ==================
        // MOVIMENTO NORMAL
        // ==================
        let deslocamentoX = 0; // deslocamento lateral no frame
        let deslocamentoY = this.velocidadeDescida; // deslocamento vertical no frame

        if (this.keys.A.isDown) {
            deslocamentoX = -this.velocidadeLateral; // move para esquerda
            this.pet.setFlipX(true); // vira sprite
        }
        else if (this.keys.D.isDown) {
            deslocamentoX = this.velocidadeLateral; // move para direita
            this.pet.setFlipX(false); // vira sprite
        }
        else {
            this.pet.play('petIdle', true); // sem movimento lateral, fica idle
        }

        // ==============================
        // ATUALIZAÇÃO DO FUNDO INFINITO
        // ==============================
        this.fakeScrollX += deslocamentoX; // soma scroll horizontal
        this.fakeScrollY -= deslocamentoY; // soma scroll vertical

        this.fundo.tilePositionX = this.fakeScrollX; // move textura no eixo X
        this.fundo.tilePositionY = this.fakeScrollY; // move textura no eixo Y

        // ========================
        // PONTUAÇÃO POR DISTÂNCIA
        // ========================
        this.distanciaAndada += deslocamentoY; // acumula distância andada

        while (this.distanciaAndada >= this.distanciaParaPontuar) {
            this.distanciaAndada -= this.distanciaParaPontuar; // consome distância acumulada
            this.pontuacao += this.pontosPorDistancia; // soma pontos
            this.placar.setText('Pontos: ' + this.pontuacao); // atualiza placar
        }

        // ====================================
        // MOVIMENTAÇÃO DOS OBJETOS DO CENÁRIO
        // ====================================
        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            let obj = this.objetosCenario[i]; // pega objeto atual

            obj.x -= deslocamentoX; // move no sentido oposto ao player
            obj.y += deslocamentoY; // move para baixo conforme avanço

            if (obj.y >= this.alturaCena + 220) {
                obj.destroy(); // destrói ao sair da tela
                this.objetosCenario.splice(i, 1); // remove do array
            }
        }

        // ==========================
        // SPAWN CONTÍNUO DE OBJETOS
        // ==========================
        if (this.time.now >= this.proximoSpawn) {
            this.criarObjetoCenario(); // cria novo objeto
            this.proximoSpawn = this.time.now + this.intervaloSpawn; // agenda próximo spawn
        }
    }
}