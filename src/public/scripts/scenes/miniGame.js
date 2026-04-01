// Código em desenvolvimento - Sprint 3

class miniGame extends Phaser.Scene {
    constructor() {
        super({ key: 'miniGame' });
    }

    // Precarrega os assets
    preload() {
        this.load.image('fundoGame', 'assets/ambient/parados/miniGame/fundoMinigame.png'); // fundo do mini game
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png'); // obstaculo tronco
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png'); // obstaculo pedra
        this.load.image('arbusto', 'assets/ambient/parados/arbusto.png'); // obstaculo arbusto
        this.load.image('rato', 'assets/ambient/parados/miniGame/rato.png'); // coletavel rato
        this.load.image('osso', 'assets/ambient/parados/miniGame/osso.png'); // coletavel osso

        preloadInstrusoesMiniGame(this); // carrega imagens das instrucoes e game over
        preloadCharacterMiniGame(this); // carrega sprites e configs dos pets
        preloadHudEnergia(this); // carrega HUD de energia
    }

    // Cria os objetos e define as animações
    create() {
        const width = this.scale.width; // largura da tela
        const height = this.scale.height; // altura da tela

        Som.tocarGame(); // toca musica ao iniciar a cena

        this.larguraCena = width; // salva largura da cena
        this.alturaCena = height; // salva altura da cena

        this.petEscolhido = gameState.pet; // pega pet salvo no estado do jogo

        this.fundo = this.add.tileSprite(0, 0, width, height, 'fundoGame') // cria fundo infinito
            .setOrigin(0, 0) // origem no canto superior esquerdo
            .setScrollFactor(0); // fixa na câmera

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

        // CRIAÇÃO INICIAL DOS OBJETOS DO CENÁRIO
        for (let i = 0; i < quantidade; i++) {
            const espacamentoInicial = 450; // distância inicial entre objetos
            const yInicial = -(i * espacamentoInicial) - Phaser.Math.Between(200, 400); // posição inicial acima da tela
            this.criarObjetoCenario(yInicial); // cria objeto inicial
        }

        this.pet = this.physics.add.sprite(width * 0.5, height * 0.8, 'petCostas').setScale(1.5).setDepth(1000); // cria o pet
        this.pet.body.setAllowGravity(false); // pet sem gravidade
        this.pet.setImmovable(true); // pet não é empurrado

        this.pet.body.setSize(57, 110); // ajusta largura e altura da hitbox
        this.pet.body.setOffset(70, 40); // ajusta posição da hitbox

        createCharacterAnimationsMiniGame(this); // cria animações do pet

        // começa parado
        this.pet.play('petIdleMiniGame'); // toca animação idle

        this.petEstaVermelho = false; // controla efeito visual de dano

        statusCheioEnergia(); // reseta energia da HUD no início

        this.hud = criarHud(this, {}, ['energia'], statusPetEnergia); // cria HUD com energia
        atualizarHudEnergia(this, this.hud); // atualiza HUD visualmente

        gameState.tipoRacaoAtual = 'premium'
        // CONFIGURAÇÃO DO CONSUMO DE ENERGIA
        const tipoRacaoAtual = gameState.tipoRacaoAtual;

        switch (tipoRacaoAtual) {
            case 'standard':
                statusDuranteGameStandard(this, null);
                break;
            case 'premium':
                statusDuranteGamePremium(this, null);
                break;
            case 'superPremium':
                statusDuranteGameSuperPremium(this, null);
                break;
            default:
                break;
        }

        // PONTUACAO
        this.fundoPontuacao = this.add.graphics(); // cria fundo visual do placar

        this.fundoPontuacao.fillStyle(0x000000, 0.4); // cor e transparência do fundo
        this.fundoPontuacao.fillRoundedRect(30, 190, 220, 50, 15); // desenha retangulo arredondado
        this.fundoPontuacao.setScrollFactor(0).setDepth(999); // fixa na câmera e ajusta profundidade

        this.pontuacao = 0; // pontuacao atual
        this.distanciaAndada = 0; // distancia acumulada
        this.distanciaParaPontuar = 500; // distancia necessária para ganhar ponto
        this.pontosPorDistancia = 1; // pontos ganhos por ciclo de distancia

        // texto do placar
        this.placar = this.add.text(60, 200, 'Pontos: 0', {
            fontFamily: 'pixel-font',
            fontSize: '28px',
            fill: '#ffffff'
        }).setScrollFactor(0).setDepth(1000);

        // COLISAO COM OBSTACULOS
        this.physics.add.overlap(this.pet, this.hitboxObstaculos, (_, obstaculo) => {
            if (!obstaculo.body.enable || this.jogoEncerrado || this.fimDeJogoIniciando || !this.jogoIniciado) return; // ignora colisões inválidas

            // Perde 5 de energia quando colidir
            statusPetEnergia.energia -= 5;
            // Garante que a energia não fique negativa
            if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0;

            // Desativa o obstáculo para evitar múltiplas colisões
            obstaculo.body.enable = false;

            // Verifica se a energia zerou após a colisão
            if (statusPetEnergia.energia <= 0) {
                iniciarFimDeJogoMiniGame(this); // encerra se energia zerar
                return;
            }

            atualizarHudEnergia(this, this.hud);

            // EFEITO VISUAL DE DANO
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

            this.velocidadeBase = this.velocidadeBaseNormal * 0.5; // reduz a velocidade total temporariamente

            if (this.timerVelocidade) {
                this.timerVelocidade.remove(false); // remove timer anterior
            }

            // tempo em que o pet esta lento
            this.timerVelocidade = this.time.delayedCall(1000, () => {
                if (this.jogoEncerrado || this.fimDeJogoIniciando) return;

                this.velocidadeBase = this.velocidadeBaseNormal; // volta para a velocidade normal
            });
        });

        // COLISÃO COM COLETAVEIS
        this.physics.add.overlap(this.pet, this.hitboxColetaveis, (_, coletavel) => {
            if (!this.jogoIniciado || this.jogoEncerrado || this.fimDeJogoIniciando) return;

            // Ganha 5 pontos a cada coletavel coletado
            this.pontuacao += 5;
            this.placar.setText('Pontos: ' + this.pontuacao);

            // mostra o "+5" no canto superior direito do pet
            this.mostrarFeedbackColeta(
                    this.pet.x + (this.pet.displayWidth * 0.35), // desloca para a direita
                    this.pet.y - (this.pet.displayHeight * 0.35), // desloca para cima
                    5
            );

            // Desativa o coletável para evitar múltiplas colisões
            coletavel.setVisible(false);
            coletavel.setActive(false);
            coletavel.body.enable = false;

            // Remove o coletável do array de objetos do cenário
            const index = this.objetosCenario.indexOf(coletavel);
            if (index !== -1) {
                this.objetosCenario.splice(index, 1);
            }
        });

        // CONTROLE DO FUNDO
        this.fakeScrollX = 0; // scroll horizontal simulado
        this.fakeScrollY = 0; // scroll vertical simulado

        this.velocidadeBaseNormal = 8; // velocidade padrão do jogo
        this.velocidadeBase = this.velocidadeBaseNormal; // velocidade atual

        this.timerVelocidade = null; // referencia do timer de lentidão

        this.intervaloSpawn = 200; // tempo entre spawns
        this.proximoSpawn = this.time.now + this.intervaloSpawn; // instante do proximo spawn
        this.minObjetosVisiveis = 10; // quantidade mínima de objetos visíveis ou próximos da tela

        // controla quando a reposição por quantidade mínima pode começar
        this.liberarControleObjetosVisiveis = false;

        // espera um tempo antes de ativar a reposição automática
        this.time.delayedCall(4000, () => {
            this.liberarControleObjetosVisiveis = true;
        });

        // CONTROLES DO TECLADO
        this.keys = this.input.keyboard.addKeys({
            A: Phaser.Input.Keyboard.KeyCodes.A, // mover para a esquerda
            D: Phaser.Input.Keyboard.KeyCodes.D, // mover para a direita
        });

        this.jogoEncerrado = false; // estado de encerramento do jogo
        this.fimDeJogoIniciando = false;
        this.contadorEnergia = 0; // contador para perda de energia por tempo

        // Ui de instrucao
        criarGameOverMiniGame(this);
        criarBotaoVoltarMiniGame(this);
        criarTelaInstrucaoMiniGame(this);
    }

    // CRIAÇÃO DE OBJETOS DO CENÁRIO
    criarObjetoCenario(yPersonalizado = null) {

        // lista base de tipos
        const tipos = ['pedra', 'tronco', 'arbusto'];

        if (this.petEscolhido === 'cachorro') {
            tipos.push('osso', 'osso'); // adiciona osso para cachorro, escrito duas vezes para aumentar chance de aparecer
        } else {
            tipos.push('rato', 'rato'); // adiciona rato para gato, escrito duas vezes para aumentar chance de aparecer
        }

        let tipo = Phaser.Utils.Array.GetRandom(tipos); // sorteia tipo do objeto

        let escalaPedra = Phaser.Math.FloatBetween(0.6, 1); // escala aleatoria da pedra
        let escalaTronco = Phaser.Math.FloatBetween(1.2, 3); // escala aleatoria do tronco
        let escalaArbusto = Phaser.Math.FloatBetween(0.6, 1); // escala aleatoria do arbusto

        let x; // posicao x do objeto
        let y; // posicao y do objeto
        let posicaoValida = false; // controle para evitar sobreposicao
        let tentativas = 0; // contador de tentativas   
        const margemSpawnX = 700; // aumenta a área horizontal de spawn para permitir nascer fora da tela

        // BUSCA DE POSICAO VALIDA
        while (!posicaoValida && tentativas < 50) {
            const xPet = this.pet ? this.pet.x : this.larguraCena * 0.5;

            if (Math.random() < 0.6) {
                x = Phaser.Math.Between(
                    Math.max(120, xPet - 120),
                    Math.min(this.larguraCena - 120, xPet + 120)
                );
            } else {
                x = Phaser.Math.Between(-margemSpawnX, this.larguraCena + margemSpawnX);
            }

            y = yPersonalizado !== null ? yPersonalizado : -Phaser.Math.Between(200, 400);

            posicaoValida = true;

            for (let obj of this.objetosCenario) {
                if (!obj.active) continue;

                const distanciaX = Math.abs(x - obj.x);
                const distanciaY = Math.abs(y - obj.y);

                // exige separacao horizontal e vertical minima
                if (distanciaX < 180 && distanciaY < 220) {
                    posicaoValida = false;
                    break;
                }
            }

            tentativas++;
        }

        let obstaculo; // variavel auxiliar para obstaculo
        let coletavel; // variavel auxiliar para coletavel

        // CRIAÇÃO DA PEDRA
        if (tipo === 'pedra') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaPedra)
                .refreshBody(); // cria pedra

            obstaculo.tipoObjeto = 'pedra'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.62, obstaculo.height * 0.65); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.23, obstaculo.height * 0.20); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

            // CRIACAO DO TRONCO
        } else if (tipo === 'tronco') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaTronco)
                .refreshBody(); // cria tronco

            obstaculo.tipoObjeto = 'tronco'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.27, obstaculo.height * 0.13); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.36, obstaculo.height * 0.42); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

            // CRIAÇÃO DO ARBUSTO
        } else if (tipo === 'arbusto') {
            obstaculo = this.hitboxObstaculos.create(x, y, tipo)
                .setScale(escalaArbusto)
                .refreshBody(); // cria arbusto

            obstaculo.tipoObjeto = 'arbusto'; // marca tipo
            obstaculo.body.setSize(obstaculo.width * 0.75, obstaculo.height * 0.6); // ajusta hitbox
            obstaculo.body.setOffset(obstaculo.width * 0.15, obstaculo.height * 0.18); // ajusta offset

            this.objetosCenario.push(obstaculo); // adiciona ao array

            // CRIACAO DO RATO
        } else if (tipo === 'rato') {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(0.8)
                .refreshBody(); // cria rato

            coletavel.tipoObjeto = 'rato'; // marca tipo
            coletavel.body.setSize(coletavel.width * 0.85, coletavel.height * 0.85); // ajusta hitbox
            coletavel.body.setOffset(0, 0); // ajusta offset

            this.objetosCenario.push(coletavel); // adiciona ao array

            // CRIACAO DO OSSO
        } else {
            coletavel = this.hitboxColetaveis.create(x, y, tipo)
                .setScale(2)
                .refreshBody(); // cria osso

            coletavel.tipoObjeto = 'osso'; // marca tipo
            coletavel.body.setSize(coletavel.width * 0.55, coletavel.height * 0.35); // ajusta hitbox
            coletavel.body.setOffset(coletavel.width * 0.1, coletavel.height * 0.1); // ajusta offset

            this.objetosCenario.push(coletavel); // adiciona ao array
        }
    }

    // Função responsável por mostrar o "+5" na tela
    // x e y = posição onde o coletável foi pego
    mostrarFeedbackColeta(x, y, valor = 5) {
        // Cria o texto na posição exata do coletável
        const texto = this.add.text(x, y, `+${valor}`, {
            fontFamily: 'pixel-font',   // fonte do jogo
            fontSize: '128px',           // tamanho do texto
            color: '#00ffc8',           // cor
            stroke: '#000000',          // borda preta
            strokeThickness: 4          // espessura da borda
        })
        .setOrigin(0.5)   // centraliza o texto no ponto (x, y)
        .setDepth(999)    // garante que fique na frente de tudo
        .setScale(0.5);   // começa pequeno para animar crescendo

        this.time.delayedCall(500, () => {
            // Tween = animação do texto
            this.tweens.add({
                targets: texto,

                y: y - 40,     // faz o texto subir (efeito "flutuando")
                alpha: 0,      // fade out (vai sumindo)
                scale: 1.1,    // cresce levemente

                duration: 500, // duração da animação
                ease: 'Back.Out', // tipo de animação (mais suave)

                // Quando terminar, remove o texto da memória
                onComplete: () => {
                    texto.destroy();
                }
            });
        })
    }

    update(_, delta) {
        // interrompe update se o jogo acabou
        if (this.jogoEncerrado || this.fimDeJogoIniciando) {
            return;
        }

        // TELA INICIAL 
        if (!this.jogoIniciado) {
            return; // não continua update
        }

        // CONTROLE DE ENERGIA POR TEMPO
        this.contadorEnergia += delta; // soma tempo decorrido

        if (this.contadorEnergia >= 1000) {
            this.contadorEnergia -= 1000; // reinicia contador a cada 1 segundo

            statusPetEnergia.energia -= this.perdaEnergiaPorSegundo; // reduz energia
            if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0; // impede negativo

            if (statusPetEnergia.energia <= 0) {
                iniciarFimDeJogoMiniGame(this); // encerra se energia zerar
                return;
            }

            atualizarHudEnergia(this, this.hud); // atualiza HUD
        }

        // MOVIMENTO NORMAL
        let moveX = 0; // direção horizontal
        let moveY = 1; // sempre descendo

        if (this.keys.A.isDown) {
            moveX = -1; // esquerda
            this.pet.setAngle(-45); // inclina sprite para esquerda
        }
        else if (this.keys.D.isDown) {
            moveX = 1; // direita
            this.pet.setAngle(45); // inclina sprite para direita
        }
        else {
            this.pet.setAngle(0); // posição normal, sem inclinacao
        }

        // cria vetor de direção e normaliza
        // isso impede que o movimento diagonal fique mais rápido
        const vetor = new Phaser.Math.Vector2(moveX, moveY).normalize();

        // ajusta o movimento pelo tempo do frame
        const fator = delta / 16.6667; // referência de 60 FPS

        // usa uma velocidade única para manter a mesma velocidade total
        const deslocamentoX = vetor.x * this.velocidadeBase * fator;
        const deslocamentoY = vetor.y * this.velocidadeBase * fator;

        // ATUALIZAÇÃO DO FUNDO INFINITO
        this.fakeScrollX += deslocamentoX; // soma scroll horizontal
        this.fakeScrollY -= deslocamentoY; // soma scroll vertical

        this.fundo.tilePositionX = this.fakeScrollX; // move textura no eixo X
        this.fundo.tilePositionY = this.fakeScrollY; // move textura no eixo Y

        // PONTUAÇÃO POR DISTANCIA
        this.distanciaAndada += deslocamentoY; // acumula distancia andada

        while (this.distanciaAndada >= this.distanciaParaPontuar) {
            this.distanciaAndada -= this.distanciaParaPontuar; // consome distancia acumulada
            this.pontuacao += this.pontosPorDistancia; // soma pontos
            this.placar.setText('Pontos: ' + this.pontuacao); // atualiza placar
        }

        // MOVIMENTAÇÃO DOS OBJETOS DO CENÁRIO
        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            let obj = this.objetosCenario[i]; // pega objeto atual

            obj.x -= deslocamentoX; // move no sentido oposto ao player
            obj.y += deslocamentoY; // move para baixo conforme avanço

            if (obj.y >= this.alturaCena + 220) {
                if (obj.body) {
                    obj.body.enable = false;
                }

                obj.setVisible(false);
                obj.setActive(false);
                this.objetosCenario.splice(i, 1);
            }
        }

        // conta apenas objetos que estão visíveis ou perto de entrar na tela
        const objetosVisiveisOuProximos = this.objetosCenario.filter(obj => {
            if (!obj.active) return false;

            return (
                obj.y > -200 && obj.y < this.alturaCena + 220 && // faixa vertical útil
                obj.x > -700 && obj.x < this.larguraCena + 700   // faixa horizontal útil
            );
        }).length;

        // só começa a completar objetos visíveis depois de um pequeno atraso inicial
        if (this.liberarControleObjetosVisiveis && objetosVisiveisOuProximos < this.minObjetosVisiveis) {
            const faltando = this.minObjetosVisiveis - objetosVisiveisOuProximos;

            for (let i = 0; i < faltando; i++) {
                this.criarObjetoCenario();
            }
        }

        // mantém o spawn por tempo para dar variação natural
        if (this.time.now >= this.proximoSpawn) {
            this.criarObjetoCenario(); // cria novo objeto
            this.proximoSpawn = this.time.now + this.intervaloSpawn; // agenda proximo spawn
        }
    }
}