// Código em desenvolvimento - Sprint 3

class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    // precarrega os assets da cena
    preload() {
        this.load.image('fundoHall', 'assets/ambient/parados/hall/hallCobasi.png');
        this.load.image('npcAtendente', 'assets/personagens/atendente.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.image('camaCao', 'assets/ambient/parados/hall/camaCao.png');
        this.load.image('planta', 'assets/ambient/parados/planta.png');
        this.load.image('exclamacao', 'assets/icons/exclamacao.png');

        // Carrega as spritesheets dos personagens definidas no controls.js
        carregarPersonagens(this);
    }

    // Cria os elementos da cena
    create() {
        // Cancela a transição se já tiver sido iniciada (proteção contra bugs de clique rápido)
        this.transicaoIniciada = false;
        
        // Recupera os nomes escolhidos para o diálogo
        // Recupera informações salvas no gameState
        this.nomePlayer = gameState.playerName;
        this.nomePet = gameState.petName;
        this.tipoPet = gameState.pet;

        // Define os sons/textos do pet dependendo se ele e gato ou cachorro
        let somPet1 = "";
        let somPet2 = "";

        // Define a fala do pet (gato e cachorro)
        if (this.tipoPet === 'gato') {
            somPet1 = "Miau!";
            somPet2 = "Miau miau!";

        } else {
            somPet1 = "Au!";
            somPet2 = "Au au!";
        }

        // Obtem largura e altura da tela para posicionamento responsivo
        const width = this.scale.width;
        const height = this.scale.height;

        // Fundo da cena
        this.add.image(width / 2, height / 2, 'fundoHall').setDisplaySize(width, height);

        this.npcSprite = this.add.image(width * 0.485, height * 0.18, 'npcAtendente').setScale(0.2);

        // icone da tecla E, inicialmente invisivel
        this.letraE = this.add.image(width * 0.52, height * 0.16, 'teclaE')
            .setVisible(false)
            .setScale(0.3);

        // Caminha do cachorro no cenário
        this.add.image(width * 0.1, height * 0.55, 'camaCao');

        // Vaso de planta
        this.add.image(width * 0.35, height * 0.1, 'planta').setScale(1.5);

        // Ponto de exclamacao npc
        this.exclamacaoNPC = this.add.image(width * 0.48, height * 0.05, 'exclamacao').setScale(0.35);
        this.exclamacaoNPC.setVisible(true);

        // Animacao no exclamacao NPC
        this.tweens.add({       // Animacao de flutuacao do botao
            targets: this.exclamacaoNPC,
            y: height * 0.07,  // move o botao para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Ponto de exclamacao porta
        this.exclamacaoPorta = this.add.image(width * 0.89, height * 0.06, 'exclamacao').setScale(0.35);
        this.exclamacaoPorta.setVisible(false);

        // Animacao de flutuacao no exclamacao da porta
        this.tweens.add({       // Animacao de flutuacao do botao
            targets: this.exclamacaoPorta,
            y: height * 0.08,  // move o botao para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Cria o pet na cena com fisica usando a key nova carregada no controls.js
        this.pet = this.physics.add.sprite(width * 0.22, height * 0.9, 'pet').setScale(0.6);
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        //posicao da hitbox do pet
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);

        // Cria o jogador na cena com fisica usando a key nova carregada no controls.js
        this.player = this.physics.add.sprite(width * 0.28, height * 0.9, 'player').setScale(1);
        this.player.body.setAllowGravity(false); // desativa gravidade
        this.player.setCollideWorldBounds(true); // impede sair da tela

        // Posicao da hitbox do player
        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);

        // Cria as animações dos personagens apenas uma vez
        criarAnimacaoPersonagens(this);

        // Inicia o player parado para frente e o pet na animacao idle correta
        this.player.play('frontIdle');
        this.pet.play('petIdle');

        // Configura os controles a partir do arquivo controls.js
        this.keys = configControls(this);

        // Zona invisível ao redor do NPC para detectar proximidade
        this.npcHitbox = this.add.zone(this.npcSprite.x, this.npcSprite.y + 100, 100, 350).setOrigin(0.5);
        this.physics.add.existing(this.npcHitbox, true);

        this.playerPertoNPC = false;

        // Detecta quando o player chega perto do NPC
        this.physics.add.overlap(this.player, this.npcHitbox, () => {
            this.playerPertoNPC = true;

            // Mostra a tecla E apenas se nao estiver digitando texto e se o balão ainda não estiver aberto
            if (!this.textoDigitando && !this.balaoGrafico.visible) {
                this.letraE.setVisible(true);
            }
        }, null, this);

        // A cada frame apos atualizacao, verifica se o player saiu da area do NPC
        this.events.on('postupdate', () => {
            if (!this.physics.overlap(this.player, this.npcHitbox)) {
                this.playerPertoNPC = false;
                this.letraE.setVisible(false);

                if (this.balaoGrafico) {
                    this.esconderBalao();
                }

                // Se saiu da area sem terminar o dialogo, a exclamacao volta a aparecer
                if (!this.dialogoFinalizado) {
                    this.exclamacaoNPC.setVisible(true);
                } else {
                    this.exclamacaoNPC.setVisible(false);
                }
            }
        });

        // Hitbox invisivel da porta
        this.hitboxPorta = this.add.zone(width * 0.89, height * 0.1, 160, 150).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);

        // Colisoes
        this.hitboxObstaculos = this.physics.add.staticGroup();

        // Hitbox invisivel da parede do fundo
        this.hitboxObstaculos.add(this.add.zone(width * 0.5, height * 0.1, 1920, 100).setOrigin(0.5));

        // Hitbox invisivel da bancada
        this.hitboxObstaculos.add(this.add.zone(width * 0.48, height * 0.1, 300, 200).setOrigin(0.5));

        // Hitbox circular da bancada
        this.hitboxBancadaCircular = this.add.circle(
            width * 0.48,
            height * 0.22,
            158, // raio
            0xff0000,
            0 // 0 = invisivel
        );

        this.physics.add.existing(this.hitboxBancadaCircular, true);

        // Define corpo circular
        this.hitboxBancadaCircular.body.setCircle(158);
        // Ativa o collider com hitbox circular
        this.physics.add.collider(this.player, this.hitboxBancadaCircular);
        this.physics.add.collider(this.pet, this.hitboxBancadaCircular);

        // Hitbox invisivel do sofá
        this.hitboxObstaculos.add(this.add.zone(width * 0.14, height * 0.25, 550, 350).setOrigin(0.5));

        // Hitbox invisivel da roseira
        this.hitboxObstaculos.add(this.add.zone(width * 0.65, height * 0.88, 1050, 230).setOrigin(0.5));

        // Hitbox invisivel da casa do gato
        this.hitboxObstaculos.add(this.add.zone(width * 0.65, height * 0.18, 200, 200).setOrigin(0.5));

        // Hitbox invisivel do pote
        this.hitboxObstaculos.add(this.add.zone(width * 0.78, height * 0.15, 200, 100).setOrigin(0.5));

        // Hitbox invisivel da planta
        this.hitboxObstaculos.add(this.add.zone(width * 0.35, height * 0.1, 90, 150).setOrigin(0.5));

        // Hitbox invisivel da camaCao
        this.hitboxObstaculos.add(this.add.zone(width * 0.1, height * 0.55, 145, 95).setOrigin(0.5));

        // Aplicamos a fisica de colisao ao player e ao pet com os obstaculos
        this.physics.add.collider(this.player, this.hitboxObstaculos);
        this.physics.add.collider(this.pet, this.hitboxObstaculos);

        // Início do dialogo principal da cena
        this.dialogo = [
            { nome: "Atendente", texto: `Bem-vindos à Cobasi! Fico feliz que vieram! Como vocês podem ver, temos diversas opções de rações nas prateleiras, sendo assim, escolhe uma pode gerar dúvidas, não é?` },
            { nome: this.nomePlayer, texto: `Com certeza! Viemos justamente para entender melhor como escolher.` },
            { nome: this.nomePet, texto: somPet1 },
            { nome: "Atendente", texto: `Perfeito! Basicamente, as rações se dividem em três categorias para atender diferentes necessidades dos pets: standard, premium e super premium.` },
            { nome: this.nomePet, texto: somPet2 },
            { nome: "Atendente", texto: `Para vocês entenderem as diferenças na prática, sigam por aquela porta no fundo da loja. A experiência vai começar!` },
            { nome: this.nomePet, texto: somPet2, acao: "irParaCozinha" }
        ];


        // Controla qual linha do dialogo esta sendo exibida
        this.linhaAtual = 0;

        this.dialogoFinalizado = false;

        // Objeto gráfico que desenha o fundo do balão
        this.balaoGrafico = this.add.graphics().setDepth(100).setVisible(false);

        // Texto exibido dentro do balao
        this.textoBalao = this.add.text(0, 0, '', {
            fontSize: '25px', // Controla o tamanho da letra
            color: '#ffffff',
            align: 'left',
            wordWrap: { width: 380, useAdvancedWrap: true }, // Controla a largura do texto
            lineSpacing: 8
        })
            .setDepth(101)
            .setVisible(false)
            .setOrigin(0.5);

        // Controle da digitação do texto

        this.textoCompletoAtual = ""; // guarda a fala completa atual
        this.nomeFalanteAtual = null; // guarda quem esta falando na fala atual
        this.textoDigitando = false;  // informa se o texto está sendo digitado
        this.timerDigitacao = null;   // timer da digitação
        this.velocidadeTexto = 35;  // quanto menor, mais rapido o texto aparece
        this.larguraBalaoAtual = 420;
        this.alturaBalaoAtual = 140;

        // Controle do piscar da tecla E
        // Controle para fazer o icone E piscar
        this.podePiscarE = false;
        this.tempoPiscaE = 0;

        // Cria a tecla de interação
        let teclaInteracao = this.input.keyboard.addKey('E', false);

        // Evento ao apertar a tecla E
        teclaInteracao.on('down', () => {
            // So permite interação se estiver perto do NPC
            if (!this.playerPertoNPC) return;

            // Se o balao ainda não apareceu, inicia o dialogo do zero
            if (!this.balaoGrafico.visible) {
                this.exclamacaoNPC.setVisible(false);
                this.linhaAtual = 0;
                this.atualizarTextoEChecarAcoes();
                return;
            }

            if (this.textoDigitando) {
                this.exclamacaoNPC.setVisible(false);
                return;
            }

            // Se o dialogo ja esta aberto, avança para a proxima fala
            this.linhaAtual++;

            if (this.linhaAtual < this.dialogo.length) {
                this.atualizarTextoEChecarAcoes();
            } else {
                this.dialogoFinalizado = true;

                // Se acabou o dialogo, fecha o balao
                this.esconderBalao();
                this.exclamacaoNPC.setVisible(false);
                this.exclamacaoPorta.setVisible(true);
            }
        });
    }

    // Atualiza fala e acoes
    atualizarTextoEChecarAcoes() {

        // Busca a fala atual do roteiro
        // Pega a fala atual do roteiro
        let fala = this.dialogo[this.linhaAtual];

        // Verifica se o nome de quem fala é o nome do seu pet
        if (this.ehFalantePet(fala.nome)) {
            if (this.tipoPet === 'gato') {
                AudioManager.tocarMiau('assets/sons/somGato.mp3');
            } else {
                AudioManager.tocarAu('assets/sons/latido.mp3');
            }
        }

        // Monta o texto completo com nome + fala
        const textoFinal = fala.nome + ":\n" + fala.texto;
        this.nomeFalanteAtual = fala.nome;
        this.textoCompletoAtual = textoFinal;
        this.definirTamanhoBalao(textoFinal);

        // Limpa o texto antes de começar a digitar
        this.textoBalao.setText('');
        this.textoBalao.setWordWrapWidth(380, true);

        // Posiciona o balao de acordo com quem esta falando
        this.posicionarBalao(fala.nome);

        // Torna o balao visivel
        this.balaoGrafico.setVisible(true);
        this.textoBalao.setVisible(true);

        // Inicia o efeito de digitacao
        this.iniciarDigitacao(textoFinal, fala.nome);

        // Verifica se a fala atual possui alguma acao especial
        if (fala.acao === "irParaCozinha") {
            // Quando chegar nessa parte, ativa a transicao para a proxima cena ao tocar a porta
            this.physics.add.overlap(this.player, this.hitboxPorta, () => {
                if (this.transicaoIniciada) return; // Não deixa disparar a troca de cena várias vezes
                this.transicaoIniciada = true;

                this.scene.stop('hallCobasi');
                this.scene.start('loja');
            }, null, this);
        }
    }

    // Faz o texto aparecer letra por letra
    iniciarDigitacao(textoFinal, nomeFalante) {
        // Se ja existir timer, remove
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.textoDigitando = true;
        this.podePiscarE = false;
        this.letraE.setVisible(false);

        let i = 0;

        this.timerDigitacao = this.time.addEvent({
            delay: this.velocidadeTexto,
            repeat: textoFinal.length - 1,
            callback: () => {
                i++;

                // Mostra apenas parte do texto a cada repeticao
                this.textoBalao.setText(textoFinal.substring(0, i));
                this.textoBalao.setWordWrapWidth(380, true);

                // Reposiciona o balao caso o personagem tenha se movido
                this.posicionarBalao(nomeFalante);

                // Quando terminar a digitacao, libera o E piscando
                if (i >= textoFinal.length) {
                    this.time.delayedCall(500, () => {
                        this.textoDigitando = false;
                        this.podePiscarE = true;
                        this.timerDigitacao = null;
                    });
                }
            }
        });
    }
    //    Balao de fala

    definirTamanhoBalao(textoCompleto) {
        const textoAnterior = this.textoBalao.text;

        // Mede o texto para ajustar o tamanho do balão
        this.textoBalao.setText(textoCompleto);
        this.textoBalao.setWordWrapWidth(380, true);

        this.larguraBalaoAtual = Math.max(420, this.textoBalao.width + 80);
        this.alturaBalaoAtual = Math.max(140, this.textoBalao.height + 60);

        this.textoBalao.setText(textoAnterior);
        this.textoBalao.setWordWrapWidth(380, true);
    }

    // Define a posicao do balao de acordo com o personagem que esta falando
    // Define a posicao do balao de acordo com o personagem que está falando
    posicionarBalao(nomeFalante) {
        let personagem;

        // Valor padrao da altura do balao (igual ao original: -40)
        let ajusteY = -40;

        if (nomeFalante === "Atendente") {
            personagem = this.npcSprite;
            ajusteY = -10; // Ajuste especifico: deixa o balao um pouco mais para baixo so para o atendente
        } else if (nomeFalante === this.nomePlayer) {
            personagem = this.player;
        } else if (this.ehFalantePet(nomeFalante)) {
            personagem = this.pet;
        } else {
            // Caso seja "Sistema" ou outro nome, usa o player como referencia
            personagem = this.player;
        }

        // Mantém o tamanho do balão estável durante toda a fala
        const largura = this.larguraBalaoAtual;
        const altura = this.alturaBalaoAtual;

        // Posiciona o balao a esquerda do personagem
        const distanciaX = 300;
        const x = personagem.x - distanciaX;

        // Aplica o ajuste de altura (antes era fixo: personagem.y - 40)
        const y = personagem.y + ajusteY;

        // Desenha o balao na posição calculada
        this.desenharBalao(x, y, largura, altura, nomeFalante);

        // Posiciona o texto no centro do balao
        this.textoBalao.setPosition(x, y);
    }

    //cor dos balões dependendo de quem fala
    obterCorBalao(nomeFalante) {
        if (nomeFalante === "Atendente") {
            return 0x1f4d3a;   //verde escuro para o atendente
        }

        if (nomeFalante === this.nomePlayer) {
            return 0x1f3f6b; //azul escuro para o jogador
        }

        if (this.ehFalantePet(nomeFalante)) {
            return 0xc25e00; //laranja mais escuro para o pet no Hall Cobasi
        }

        return 0x1f1f1f;
    }

    // Identifica as falas do pet sem depender apenas do nome exibido
    ehFalantePet(nomeFalante) {
        return nomeFalante === this.nomePet
            || nomeFalante === 'pet'
            || nomeFalante === 'gato'
            || nomeFalante === 'cachorro';
    }

    // Desenha o balao graficamente
    desenharBalao(x, y, largura, altura, nomeFalante) {
        this.balaoGrafico.clear();

        const left = x - largura / 2;
        const top = y - altura / 2;
        const right = x + largura / 2;
        const middleY = y;
        const corBalao = this.obterCorBalao(nomeFalante);

        // Estilo do balao
        this.balaoGrafico.fillStyle(corBalao, 0.95);
        this.balaoGrafico.lineStyle(3, 0xffffff, 1);

        // Corpo principal do balao
        this.balaoGrafico.fillRoundedRect(left, top, largura, altura, 16);
        this.balaoGrafico.strokeRoundedRect(left, top, largura, altura, 16);

        // Seta lateral apontando para a direita
        this.balaoGrafico.beginPath();
        this.balaoGrafico.moveTo(right, middleY - 12);
        this.balaoGrafico.lineTo(right + 22, middleY);
        this.balaoGrafico.lineTo(right, middleY + 12);
        this.balaoGrafico.closePath();
        this.balaoGrafico.fillPath();
        this.balaoGrafico.strokePath();
    }

    // Esconde o balao e reseta controles do dialogo
    esconderBalao() {
        // Remove o timer atual da digitação
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.balaoGrafico.clear();
        this.balaoGrafico.setVisible(false);
        this.textoBalao.setVisible(false);

        this.nomeFalanteAtual = null;
        this.textoDigitando = false;
        this.podePiscarE = false;
        this.letraE.setVisible(false);
    }

    update() {
        // Faz a tecla E piscar quando pode avançar o dialogo
        if (this.playerPertoNPC && this.podePiscarE) {
            this.tempoPiscaE += 1;

            if (this.tempoPiscaE >= 20) {
                this.letraE.setVisible(!this.letraE.visible);
                this.tempoPiscaE = 0;
            }
        }
        // Mostra o E fixo quando está perto do NPC, sem dialogo aberto
        else if (this.playerPertoNPC && !this.textoDigitando && !this.balaoGrafico.visible) {
            this.letraE.setVisible(true);
        }
        // Esconde o E enquanto o texto estiver digitando
        else if (this.textoDigitando) {
            this.letraE.setVisible(false);
        }

        // Se o balao estiver aberto, ele acompanha o personagem que fala
        if (this.balaoGrafico.visible && this.nomeFalanteAtual) {
            this.posicionarBalao(this.nomeFalanteAtual);
        }

        // Atualiza a movimentação normal da cena
        // Atualiza movimentacao do player e do pet usando controls.js
        controleMovimentacaoGeral(this.player, this.pet, this.keys);
    }
}
