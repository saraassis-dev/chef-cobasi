// Cena do Mini Game - Corrida Infinita

class miniGame extends Phaser.Scene {
    constructor() {
        super({
            key: 'miniGame',

            // faz com que a fisica do jogo respeite o matter physics e não o arcade physics que é o padrao do gameConfig
            physics: {
                matter: { // fisica mais complexa
                    gravity: { y: 0 }, // deixa a gravidade 0 para não afetar nada
                    debug: false // para visualizar as hitbox
                }
            }
        });
    }

    // Precarrega os assets
    preload() {
        motrarLoadingEnquantoImagensNaoCarregam(this);

        this.load.image('pontuacaoBackground', 'assets/pontuacaoBackground.png') // fundo de madeira
        this.load.image('fundoMinigame', 'assets/ambient/parados/miniGame/fundoMinigame.png'); // fundo do mini game
        this.load.image('tronco', 'assets/ambient/parados/miniGame/tronco.png'); // obstaculo tronco
        this.load.image('pedra', 'assets/ambient/parados/miniGame/pedra.png'); // obstaculo pedra
        this.load.image('arbusto', 'assets/ambient/parados/arbusto.png'); // obstaculo arbusto
        this.load.image('rato', 'assets/ambient/parados/miniGame/rato.png'); // coletavel rato
        this.load.image('osso', 'assets/ambient/parados/miniGame/osso.png'); // coletavel osso

        carregarInstrucoesMiniGame(this); // carrega imagens das instrucoes e game over
        carregarPersonagemMiniGame(this); // carrega sprites e configs dos pets
        carregarHudEnergia(this); // carrega HUD de energia
    }

    // Cria os objetos e define as animações
    create() {
        // Cancela a transição se já tiver sido iniciada (proteção contra bugs de clique rápido)
        this.transicaoIniciada = false;
        
        // Reset da trava de transição (evita que o botão fique preso do minijogo anterior)
        this.transicaoIniciadaVoltar = false;

        const width = this.scale.width; // largura da tela
        const height = this.scale.height; // altura da tela

        this.larguraCena = width; // salva largura da cena
        this.alturaCena = height; // salva altura da cena

        Som.registrar(this);
        Som.tocarGame(); // toca musica ao iniciar a cena

        this.fundo = this.add.tileSprite(0, 0, width, height, 'fundoMinigame') // cria fundo infinito
            .setOrigin(0, 0) // origem no canto superior esquerdo
            .setScrollFactor(0); // fixa na câmera

        this.petEscolhido = gameState.pet; // pega pet salvo no estado do jogo

        // define o tamanho do pet
        let escalaPet;
        // se o pet for cachorro a escala vai ter 1.5
        if (this.petEscolhido == 'cachorro') {
            escalaPet = 1.5;

            // se o pet for gato a escala vai ter 1.3
        } else {
            escalaPet = 1.3;
        }

        // Cria o pet usando Matter (não Arcade)
        this.pet = this.matter.add.sprite(width * 0.5, height * 0.8, 'petCostas', null);

        this.pet.setScale(escalaPet).setDepth(1000); // Mantém os ajustes visuais
        this.pet.setFixedRotation(); // Impede rotação (Matter gira por padrão)
        this.pet.setRectangle(57, 110); // Define a hitbox

        // Reaplica as propriedades físicas depois do setRectangle
        this.pet.setIgnoreGravity(true); // ignora gravidade

        // Reduz o efeito físico do corpo
        this.pet.setFrictionAir(0); // sem arrasto
        this.pet.setBounce(0); // sem quicar

        // Coloca uma label no corpo para identificar colisões
        this.pet.body.label = 'pet';

        criarAnimacaoMiniGame(this); // cria animações do pet
        this.pet.play('petIdleMiniGame'); // toca animação idle, parado

        this.petEstaVermelho = false; // controla efeito visual de dano

        // HUD
        statusCheioEnergia(); // reseta energia da HUD no início

        this.hud = criarHud(this, {}, ['energia'], statusPetEnergia); // cria HUD com energia
        atualizarHudEnergia(this, this.hud); // atualiza HUD visualmente

        // CONFIGURAÇÃO DO CONSUMO DE ENERGIA
        const tipoRacaoAtual = gameState.tipoRacaoAtual;

        switch (tipoRacaoAtual) {
            case 'standard':
                quedaEnergiaStandard(this, null);
                break;
            case 'premium':
                quedaEnergiaPremium(this, null);
                break;
            case 'superPremium':
                quedaEnergiaSuperPremium(this, null);
                break;
            default:
                break;
        }
        // PONTUACAO
        // Define as coordenadas centrais onde o placar vai ficar na tela
        const xPlacar = 12;
        const yPlacar = 220;

        this.containerPontuacao = this.add.container(xPlacar, yPlacar).setDepth(1000);

        this.fundoPontuacao = this.add.graphics(); // cria fundo visual do placar

        // Adiciona o novo fundo de madeira (imagem hudBackground)
        this.fundoPontuacao = this.add.image(
            0,
            0,
            'pontuacaoBackground'
        ).setOrigin(0)
            .setScrollFactor(0)
            .setScale(1.66, 1.2); // Aumenta o comprimento em 50% e a altura 20%

        this.pontuacao = 0; // pontuacao atual
        this.distanciaAndada = 0; // distancia acumulada
        this.distanciaParaPontuar = 500; // distancia necessária para ganhar ponto
        this.pontosPorDistancia = 1; // pontos ganhos por ciclo de distancia

        // texto do placar
        this.placar = this.add.text(
            this.fundoPontuacao.displayWidth / 2 - 65,
            32, // Ajustado para o centro visual da madeira (fundo)
            `Pontos: ${this.pontuacao}`,
            {
                fontFamily: 'pixel-font',
                fontSize: '22px',
                align: 'left',
                fill: '#000000'
            }
        ).setScrollFactor(0)
            .setDepth(1000)
            .setOrigin(0.5);

        // Adiciona os elementos ao Container
        this.containerPontuacao.add([this.fundoPontuacao, this.placar]);


        this.objetosCenario = []; // array que guarda todos os objetos ativos do cenário

        // COLISAO COM OBSTACULO E COLETAVEIS
        // No Matter, em vez de overlap(), o sistema escuta o evento global de colisão do mundo
        this.matter.world.on('collisionstart', (event) => {
            // Não processa colisão se o jogo não estiver em andamento
            if (this.jogoEncerrado || this.fimDeJogoIniciando || !this.jogoIniciado) return;

            // O Matter pode retornar vários pares de colisão no mesmo frame
            for (const parColisao of event.pairs) {
                // COLISAO COM OBSTACULOS
                const bodyA = parColisao.bodyA;
                const bodyB = parColisao.bodyB;

                const labelA = bodyA.label;
                const labelB = bodyB.label;

                // Verifica se a colisão foi entre pet e obstáculo
                const petComObstaculo =
                    (labelA === 'pet' && labelB === 'obstaculo') ||
                    (labelA === 'obstaculo' && labelB === 'pet');

                // Verifica colisão com obstáculo
                if (petComObstaculo) {
                    // Pega o body do obstáculo que participou da colisão
                    const bodyObstaculo = labelA === 'obstaculo' ? bodyA : bodyB;

                    // Pega o sprite visual correspondente
                    const obstaculoVisual = bodyObstaculo.visualRef || bodyObstaculo.gameObject;

                    // Se não encontrou o visual, ou se já colidiu antes, ignora para não aplicar dano duas vezes
                    if (!obstaculoVisual || obstaculoVisual.colidido) continue;

                    // Marca que esse obstáculo já colidiu
                    obstaculoVisual.colidido = true;

                    // Tira energia
                    statusPetEnergia.energia -= 5;
                    if (statusPetEnergia.energia < 0) statusPetEnergia.energia = 0;

                    // Se zerou energia, encerra o jogo
                    if (statusPetEnergia.energia <= 0) {
                        iniciarFimDeJogoMiniGame(this);
                        return;
                    }

                    atualizarHudEnergia(this, this.hud);

                    // Feedback visual de dano
                    if (!this.petEstaVermelho) {
                        this.petEstaVermelho = true;
                        this.pet.setTint(0xff0000);

                        this.time.delayedCall(200, () => {
                            if (this.pet) {
                                this.pet.clearTint();
                            }
                            this.petEstaVermelho = false;
                        });
                    }

                    // Diminui a velocidade temporariamente
                    this.velocidadeBase = this.velocidadeBaseNormal * 0.5;

                    if (this.timerLento) {
                        this.timerLento.remove(false);
                    }

                    // Depois de 1 segundo, volta a velocidade ao normal
                    this.timerLento = this.time.delayedCall(1000, () => {
                        if (this.jogoEncerrado || this.fimDeJogoIniciando) return;
                        this.velocidadeBase = this.velocidadeBaseNormal;
                    });
                }

                // COLISÃO COM COLETAVEIS
                const petComColetavel =
                    (labelA === 'pet' && labelB === 'coletavel') ||
                    (labelA === 'coletavel' && labelB === 'pet');

                // Verifica colisão com coletável
                if (petComColetavel) {
                    // Pega o body do coletável que participou da colisão
                    const bodyColetavel = labelA === 'coletavel' ? bodyA : bodyB;

                    // Tenta pegar o sprite visual correspondente
                    const coletavelVisual = bodyColetavel.visualRef || bodyColetavel.gameObject;

                    // Evita coletar duas vezes o mesmo item
                    if (!coletavelVisual || coletavelVisual.coletado) continue;

                    // Marca como já coletado
                    coletavelVisual.coletado = true;

                    // Soma pontos
                    this.pontuacao += 5;
                    this.placar.setText('Pontos: ' + this.pontuacao);

                    // Mostra o feedback visual de coleta
                    this.mostrarFeedbackColeta(
                        this.pet.x + (this.pet.displayWidth * 0.35),
                        this.pet.y - (this.pet.displayHeight * 0.35),
                        5
                    );

                    // Remove a hitbox física
                    if (coletavelVisual.hitboxMatter) {
                        this.matter.world.remove(coletavelVisual.hitboxMatter);
                    }
                    // Se o coletável for um sprite do Matter, remove ele diretamente
                    else if (bodyColetavel) {
                        this.matter.world.remove(bodyColetavel);
                    }

                    // Remove visualmente da cena
                    coletavelVisual.destroy();

                    // Remove do array do cenário
                    const index = this.objetosCenario.indexOf(coletavelVisual);
                    if (index !== -1) {
                        this.objetosCenario.splice(index, 1);
                    }
                }
            }
        });
        // CONTROLE DO FUNDO
        this.deslocamentoFundoX = 0; // scroll horizontal simulado
        this.deslocamentoFundoY = 0; // scroll vertical simulado

        // Define a velocidade base do jogo de acordo com o tipo de ração
        if (tipoRacaoAtual === 'premium') {
            this.velocidadeBaseNormal = 7.8;
        } else if (tipoRacaoAtual === 'superPremium') {
            this.velocidadeBaseNormal = 8.6;
        } else {
            this.velocidadeBaseNormal = 6.8;
        }

        this.velocidadeBase = this.velocidadeBaseNormal; // velocidade atual

        this.timerLento = null; // referencia do timer de lentidão

        this.intervaloSpawn = 140; // tempo entre spawns
        this.proximoSpawn = this.time.now + this.intervaloSpawn; // instante do proximo spawn
        this.minObjetosVisiveis = 10; // quantidade mínima de objetos visíveis ou próximos da tela

        // CONTROLES DO TECLADO
        this.keys = this.input.keyboard.addKeys({
            A: Phaser.Input.Keyboard.KeyCodes.A, // mover para a esquerda
            D: Phaser.Input.Keyboard.KeyCodes.D, // mover para a direita
        }, false);

        this.jogoEncerrado = false; // estado de encerramento do jogo
        this.fimDeJogoIniciando = false;
        this.contadorEnergia = 0; // contador para perda de energia por tempo

        // Ui de instrucao
        criarGameOverMiniGame(this);
        criarBotaoVoltarCozinha(this);
        criarTelaInstrucaoMiniGame(this);
    }

    // CRIAÇÃO DE OBJETOS DO CENÁRIO
    criarObjetoCenario(yPersonalizado = null) {
        // lista base de tipos de objetos
        const tiposObjetos = ['pedra', 'tronco', 'arbusto'];

        if (this.petEscolhido === 'cachorro') {
            tiposObjetos.push('osso', 'osso'); // adiciona osso para cachorro, escrito duas vezes para aumentar chance de aparecer
        } else {
            tiposObjetos.push('rato', 'rato'); // adiciona rato para gato, escrito duas vezes para aumentar chance de aparecer
        }

        const objetoAleatorio = Phaser.Utils.Array.GetRandom(tiposObjetos); // sorteia tipo do objeto

        const escalaPedra = Phaser.Math.FloatBetween(0.6, 1); // escala aleatoria da pedra
        const escalaTronco = Phaser.Math.FloatBetween(1.2, 3); // escala aleatoria do tronco
        const escalaArbusto = Phaser.Math.FloatBetween(0.6, 1); // escala aleatoria do arbusto

        let x; // posicao x do objeto
        let y; // posicao y do objeto
        let posicaoValida = false; // controle para evitar sobreposicao
        let tentativas = 0; // contador de tentativas   
        const margemSpawnX = 700; // aumenta a área horizontal de spawn para permitir nascer fora da tela

        // BUSCA DE POSICAO VALIDA
        while (!posicaoValida && tentativas < 50) {
            const xPet = this.pet ? this.pet.x : this.larguraCena * 0.5;

            // tem 60% de chance de apareceer mais perto do pet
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

        // CRIAÇÃO DA PEDRA
        if (objetoAleatorio === 'pedra') {
            // Hitbox 
            const hitboxPedra = this.matter.add.rectangle(
                x, // posição X da hitbox
                y, // posição Y da hitbox
                190 * escalaPedra, // largura da hitbox
                170 * escalaPedra, // altura da hitbox
                {
                    isStatic: true, // não se move pela física
                    isSensor: true, // detecta colisão sem empurrar
                    ignoreGravity: true // sem gravidade
                }
            );

            hitboxPedra.label = 'obstaculo'; // Label para identificar como obstáculo na colisão

            // Asset visual 
            const spritePedra = this.add.image(
                x - (10 * escalaPedra), // desloca só a imagem
                y, // posição Y da imagem
                objetoAleatorio
            );

            spritePedra.setScale(escalaPedra); // Ajusta a escala visual
            spritePedra.hitboxMatter = hitboxPedra; // Guarda referência da hitbox dentro do sprite
            spritePedra.colidido = false; // controle para não colidir várias vezes

            // Liga a hitbox ao sprite visual
            hitboxPedra.visualRef = spritePedra;

            // Guarda nos arrays
            this.objetosCenario.push(spritePedra);

            // CRIACAO DO TRONCO
        } else if (objetoAleatorio === 'tronco') {
            // Cria o obstáculo usando Matter
            const obstaculo = this.matter.add.sprite(x, y, objetoAleatorio, null)

            obstaculo.setScale(escalaTronco); // Ajusta a escala visual
            // Faz a hitbox acompanhar a escala do tronco
            obstaculo.setRectangle(
                80 * escalaTronco, // largura da hitbox ajustada pela escala
                35 * escalaTronco // altura da hitbox ajustada pela escala
            );

            // Reaplica as propriedades físicas depois do setRectangle
            obstaculo.setStatic(true); // não é empurrado pela física
            obstaculo.setSensor(true); // detecta colisão sem empurrar ninguém
            obstaculo.setIgnoreGravity(true) // sem gravidade

            obstaculo.body.label = 'obstaculo'; // Label para identificar como obstáculo na colisão

            // Guarda nos arrays de controle
            this.objetosCenario.push(obstaculo);

            // CRIAÇÃO DO ARBUSTO
        } else if (objetoAleatorio === 'arbusto') {
            // Hitbox 
            const hitboxArbusto = this.matter.add.rectangle(
                x, // posição X da hitbox
                y, // posição Y da hitbox
                185 * escalaArbusto, // largura da hitbox
                140 * escalaArbusto, // altura da hitbox
                {
                    isStatic: true, // não se move pela física
                    isSensor: true, // detecta colisão sem empurrar
                    ignoreGravity: true // sem gravidade
                }
            );

            hitboxArbusto.label = 'obstaculo'; // Label para identificar como obstáculo na colisão

            // Asset visual 
            const spriteArbusto = this.add.image(
                x - (8 * escalaArbusto), // desloca só a imagem
                y + (8 * escalaArbusto), // posição Y da imagem
                objetoAleatorio
            );

            spriteArbusto.setScale(escalaArbusto); // Ajusta a escala visual
            spriteArbusto.hitboxMatter = hitboxArbusto; // Guarda referência da hitbox dentro do sprite
            spriteArbusto.colidido = false; // controle para não colidir várias vezes

            // Liga a hitbox ao sprite visual
            hitboxArbusto.visualRef = spriteArbusto;

            // Guarda nos arrays
            this.objetosCenario.push(spriteArbusto);

            // CRIACAO DO RATO
        } else if (objetoAleatorio === 'rato') {
            // Cria o coletável usando Matter
            const coletavel = this.matter.add.sprite(x, y, objetoAleatorio, null)

            coletavel.setScale(0.8); // Ajusta a escala visual
            coletavel.setRectangle(60, 60); // Define um corpo retangular para colisão

            // Reaplica as propriedades físicas depois do setRectangle
            coletavel.setStatic(true); // não é empurrado pela física
            coletavel.setSensor(true); // detecta colisão sem empurrar ninguém
            coletavel.setIgnoreGravity(true) // sem gravidade

            coletavel.body.label = 'coletavel'; // Label para identificar como coletável na colisão
            coletavel.coletado = false; // controle para não coletar várias vezes

            // Guarda nos arrays
            this.objetosCenario.push(coletavel);

            // CRIACAO DO OSSO
        } else {
            // Hitbox 
            const hitboxOsso = this.matter.add.rectangle(
                x, // posição X da hitbox
                y, // posição Y da hitbox
                70, // largura da hitbox
                27, // altura da hitbox
                {
                    isStatic: true, // não se move pela física
                    isSensor: true, // detecta colisão sem empurrar
                    ignoreGravity: true // sem gravidade
                }
            );

            hitboxOsso.label = 'coletavel'; // Label para identificar como coletavel na colisão

            // Asset visual 
            const spriteOsso = this.add.image(
                x + 15, // desloca só a imagem
                y + 30, // desloca só a imagem
                objetoAleatorio
            );

            spriteOsso.setScale(2); // Ajusta a escala visual
            spriteOsso.hitboxMatter = hitboxOsso; // Guarda referência da hitbox dentro do sprite
            spriteOsso.coletado = false; // controle para não coletar várias vezes

            // Liga a hitbox ao sprite visual
            hitboxOsso.visualRef = spriteOsso;

            // Guarda nos arrays
            this.objetosCenario.push(spriteOsso);
        }
    }

    // Função responsável por mostrar o "+5" na tela
    // x e y = posição onde o coletável foi pego
    mostrarFeedbackColeta(x, y, valor = 5) {
        // Cria o texto de feedBack na posição exata do coletável
        const feedBack = this.add.text(x, y, `+${valor}`, {
            fontFamily: 'pixel-font', // fonte do jogo
            fontSize: '128px', // tamanho do feedBack
            color: '#00ffc8', // cor
            stroke: '#000000', // borda preta
            strokeThickness: 4 // espessura da borda
        })
            .setOrigin(0.5) // centraliza o feedBack no ponto (x, y)
            .setDepth(999) // garante que fique na frente de tudo
            .setScale(0.5); // começa pequeno para animar crescendo

        this.time.delayedCall(500, () => {
            // Tween = animação
            this.tweens.add({
                targets: feedBack,
                y: y - 40, // faz o feedBack subir (efeito "flutuando")
                alpha: 0, // fade out (vai sumindo)
                scale: 1.1, // cresce levemente
                duration: 500, // duração da animação
                ease: 'Back.Out', // tipo de animação

                // Quando terminar, remove o feedBack da memória
                onComplete: () => {
                    feedBack.destroy();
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

        // ajusta o movimento pelo tempo do frame
        const fator = delta / 16.6667; // referência de 60 FPS

        // Normaliza a diagonal para manter a velocidade total igual à velocidade base.
        let direcaoX = moveX;
        let direcaoY = moveY;

        if (direcaoX !== 0 && direcaoY !== 0) {
            direcaoX *= Math.SQRT1_2;
            direcaoY *= Math.SQRT1_2;
        }

        const deslocamentoX = direcaoX * this.velocidadeBase * fator;
        const deslocamentoY = direcaoY * this.velocidadeBase * fator;

        // ATUALIZAÇÃO DO FUNDO INFINITO
        this.deslocamentoFundoX += deslocamentoX; // soma deslocamento horizontal
        this.deslocamentoFundoY -= deslocamentoY; // soma desclocamento vertical (inverso para dar sensação de descida)

        this.fundo.tilePositionX = this.deslocamentoFundoX; // move textura no eixo X
        this.fundo.tilePositionY = this.deslocamentoFundoY; // move textura no eixo Y

        // PONTUAÇÃO POR DISTANCIA
        this.distanciaAndada += deslocamentoY; // acumula distancia andada

        while (this.distanciaAndada >= this.distanciaParaPontuar) {
            this.distanciaAndada -= this.distanciaParaPontuar; // consome distancia acumulada
            this.pontuacao += this.pontosPorDistancia; // soma pontos
            this.placar.setText('Pontos: ' + this.pontuacao); // atualiza placar
        }

        // MOVIMENTAÇÃO DOS OBJETOS DO CENÁRIO
        for (let i = this.objetosCenario.length - 1; i >= 0; i--) {
            const obj = this.objetosCenario[i]; // pega objeto atual

            // Move a imagem visual
            obj.x -= deslocamentoX;
            obj.y += deslocamentoY;

            // Se esse objeto tiver uma hitbox separada no Matter, move a hitbox também
            if (obj.hitboxMatter) {
                this.matter.body.setPosition(obj.hitboxMatter, {
                    x: obj.hitboxMatter.position.x - deslocamentoX,
                    y: obj.hitboxMatter.position.y + deslocamentoY
                });
            }

            if (obj.y >= this.alturaCena + 220) {
                // Esconde e desativa o objeto
                obj.setVisible(false);
                obj.setActive(false);

                // Remove a hitbox, se existir
                if (obj.hitboxMatter) {
                    this.matter.world.remove(obj.hitboxMatter);
                }

                // Remove do array do cenário
                this.objetosCenario.splice(i, 1);
            }
        }

        // conta apenas objetos que estão visíveis ou perto de entrar na tela
        const objetosVisiveisOuProximos = this.objetosCenario.filter(obj => {
            if (!obj.active) return false;

            return (
                obj.y > -500 && obj.y < this.alturaCena + 220 && // faixa vertical útil
                obj.x > -700 && obj.x < this.larguraCena + 700   // faixa horizontal útil
            );
        }).length;

        // só começa a completar objetos visíveis depois de um pequeno atraso inicial
        if (objetosVisiveisOuProximos < this.minObjetosVisiveis) {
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
