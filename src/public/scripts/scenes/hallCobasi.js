// Código em desenvolvimento - Sprint 3

class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        this.load.image('fundoHall', 'assets/ambient/parados/hall/hallCobasi.png');
        this.load.image('npcAtendente', 'assets/personagens/atendente.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.image('camaCao', 'assets/ambient/parados/hall/camaCao.png');
        this.load.image('planta', 'assets/ambient/parados/planta.png');
        this.load.image('exclamacao', 'assets/icons/exclamacao.png');

        // Carrega as spritesheets dos personagens definidas no controls.js
        preloadCharacters(this);
    }

    create() {

        Som.tocarLoja(); //  toca ao entrar na cena

        // Recupera informações salvas no gameState
        this.nomePlayer = gameState.playerName;
        this.nomePet = gameState.petName;
        this.tipoPet = gameState.pet;

        // Define os sons/textos do pet dependendo se ele é gato ou cachorro
        let somPet1 = "";
        let somPet2 = "";

        //fala do gato e cachorro
        if (this.tipoPet === 'gato') {
            somPet1 = "Miau!";
            somPet2 = "Miau miau!";

        } else {
            somPet1 = "Au!";
            somPet2 = "Au au!";
        }

        // Obtém largura e altura da tela para posicionamento responsivo
        const width = this.scale.width;
        const height = this.scale.height;

        // =====================
        // Criação dos elementos visuais
        // =====================

        // Fundo da cena
        this.add.image(width / 2, height / 2, 'fundoHall').setDisplaySize(width, height);

        // NPC atendente
        this.npc = this.add.image(width * 0.485, height * 0.18, 'npcAtendente').setScale(0.2);

        // Ícone da tecla E, inicialmente invisível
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
        this.tweens.add({       // Animação de flutuação do botão
            targets: this.exclamacaoNPC,
            y: height * 0.07,  // move o botão para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Ponto de exclamacao porta
        this.exclamacaoPorta = this.add.image(width * 0.89, height * 0.06, 'exclamacao').setScale(0.35);
        this.exclamacaoPorta.setVisible(false);

        // Animacao de flutuação no exclamacao da porta
        this.tweens.add({       // Animação de flutuação do botão
            targets: this.exclamacaoPorta,
            y: height * 0.08,  // move o botão para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Cria o pet na cena com física usando a key nova carregada no controls.js
        this.pet = this.physics.add.sprite(width * 0.22, height * 0.9, 'pet').setScale(0.6);
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        //posicao da hitbox do pet
        this.pet.body.setSize(135, 18);
        this.pet.body.setOffset(48, 145);

        // Cria o jogador na cena com física usando a key nova carregada no controls.js
        this.player = this.physics.add.sprite(width * 0.28, height * 0.9, 'player').setScale(1);
        this.player.body.setAllowGravity(false); // desativa gravidade
        this.player.setCollideWorldBounds(true); // impede sair da tela

        //posicao da hitbox do player
        this.player.body.setSize(45, 20);
        this.player.body.setOffset(80, 160);

        // Cria as animações dos personagens apenas uma vez
        createCharacterAnimations(this);

        // Inicia o player parado para frente e o pet na animação idle correta
        this.player.play('frontIdle');
        this.pet.play('petIdle');

        // Configura os controles a partir do arquivo controls.js
        this.keys = configControls(this);

        // =====================
        // Hitboxes invisíveis
        // =====================

        // Zona invisível ao redor do NPC para detectar proximidade
        this.npcHitbox = this.add.zone(this.npc.x, this.npc.y + 100, 100, 350).setOrigin(0.5);
        this.physics.add.existing(this.npcHitbox, true);

        // Variável que indica se o player está perto do NPC
        this.playerPertoNPC = false;

        // Detecta quando o jogador entra na área de interação do NPC
        this.physics.add.overlap(this.player, this.npcHitbox, () => {
            this.playerPertoNPC = true;

            // Mostra a tecla E apenas se não estiver digitando texto e se o balão ainda não estiver aberto
            if (!this.textoDigitando && !this.balaoGrafico.visible) {
                this.letraE.setVisible(true);
            }
        }, null, this);

        // A cada frame após atualização, verifica se o player saiu da área do NPC
        this.events.on('postupdate', () => {
            if (!this.physics.overlap(this.player, this.npcHitbox)) {
                this.playerPertoNPC = false;
                this.letraE.setVisible(false);

                // Guarda: só chama esconderBalao se o balão já foi criado
                if (this.balaoGrafico) {
                    this.esconderBalao();
                }

                // Se saiu da área sem terminar o diálogo, a exclamação volta a aparecer
                if (!this.dialogoFinalizado) {
                    this.exclamacaoNPC.setVisible(true);
                } else {
                    this.exclamacaoNPC.setVisible(false);
                }
            }
        });

        // Hitbox invisível da porta
        this.hitboxPorta = this.add.zone(width * 0.89, height * 0.1, 160, 150).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);

        // Colisões
        this.hitboxObstaculos = this.physics.add.staticGroup();

        // Hitbox invisível da parede do fundo
        this.hitboxObstaculos.add(this.add.zone(width * 0.5, height * 0.1, 1920, 100).setOrigin(0.5));

        // Hitbox invisível da bancada
        this.hitboxObstaculos.add(this.add.zone(width * 0.48, height * 0.1, 300, 200).setOrigin(0.5));

        // Hitbox circular da bancada
        this.hitboxBancadaCircular = this.add.circle(
            width * 0.48,
            height * 0.22,
            158, // raio
            0xff0000,
            0 // 0 = invisível
        );

        this.physics.add.existing(this.hitboxBancadaCircular, true);

        // Define corpo circular
        this.hitboxBancadaCircular.body.setCircle(158);
        // Ativa o collider com hitbox circular
        this.physics.add.collider(this.player, this.hitboxBancadaCircular);
        this.physics.add.collider(this.pet, this.hitboxBancadaCircular);

        // Hitbox invisível do sofá
        this.hitboxObstaculos.add(this.add.zone(width * 0.14, height * 0.25, 550, 350).setOrigin(0.5));

        // Hitbox invisível da roseira
        this.hitboxObstaculos.add(this.add.zone(width * 0.65, height * 0.88, 1050, 230).setOrigin(0.5));

        // Hitbox invisível da casa do gato
        this.hitboxObstaculos.add(this.add.zone(width * 0.65, height * 0.18, 200, 200).setOrigin(0.5));

        // Hitbox invisível do pote
        this.hitboxObstaculos.add(this.add.zone(width * 0.78, height * 0.15, 200, 100).setOrigin(0.5));

        // Hitbox invisível da planta
        this.hitboxObstaculos.add(this.add.zone(width * 0.35, height * 0.1, 90, 150).setOrigin(0.5));

        // Hitbox invisível da camaCao
        this.hitboxObstaculos.add(this.add.zone(width * 0.1, height * 0.55, 145, 95).setOrigin(0.5));

        // Aplicamos a física de colisão ao player e ao pet com os obstáculos
        this.physics.add.collider(this.player, this.hitboxObstaculos);
        this.physics.add.collider(this.pet, this.hitboxObstaculos);

        // =====================
        // Roteiro de diálogos
        // =====================

        // Início do diálogo principal da cena
        this.dialogo = [
            { nome: "Atendente", texto: `Bem-vindos à primeira loja da Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre as rações?` },
            { nome: this.nomePlayer, texto: `Estamos curiosos para entender melhor sobre as rações. Afinal, existem tantas opções nas lojas.` },
            { nome: this.nomePet, texto: somPet1 },
            { nome: "Atendente", texto: `Pois é! Quando entramos em uma loja pet, encontramos várias marcas e tipos de ração. Mas você já reparou que elas geralmente se dividem em três categorias principais?` },
            { nome: this.nomePlayer, texto: `Três categorias? Eu não sabia disso.` },
            { nome: "Atendente", texto: `Sim! De forma geral, as rações são classificadas como standard, premium e super premium.` },
            { nome: "Atendente", texto: `Cada uma dessas categorias foi desenvolvida para atender diferentes preferências e necessidades de alimentação dos pets.` },
            { nome: this.nomePet, texto: somPet2 },
            { nome: "Atendente", texto: `Lá do fundo da loja existe um espaço especial onde vocês podem viver uma pequena experiência para entender melhor essas diferenças.` },
            { nome: "Atendente", texto: `Sigam por aquela porta para prosseguir na experiência.` },
            { nome: this.nomePet, texto: somPet2, acao: "irParaCozinha" }
        ];

        // Controla qual linha do diálogo está sendo exibida
        this.linhaAtual = 0;

        this.dialogoFinalizado = false;

        // =======================
        // Balão de fala desenhado
        // =======================

        // Objeto gráfico que desenha o fundo do balão
        this.balaoGrafico = this.add.graphics().setDepth(100).setVisible(false);

        // Texto exibido dentro do balão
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

        // ==============================
        // Controle da digitação do texto
        // ==============================

        this.textoCompletoAtual = ""; // guarda a fala completa atual
        this.textoDigitando = false;  // informa se o texto está sendo digitado
        this.timerDigitacao = null;   // timer da digitação
        this.velocidadeTexto = 35;  // quanto menor, mais rápido o texto aparece

        // Controle para fazer o ícone E piscar
        this.podePiscarE = false;
        this.tempoPiscaE = 0;

        // Cria a tecla de interação
        let teclaInteracao = this.input.keyboard.addKey('E');

        // Evento ao apertar a tecla E
        teclaInteracao.on('down', () => {
            // Só permite interação se estiver perto do NPC
            if (!this.playerPertoNPC) return;

            // Se o balão ainda não apareceu, inicia o diálogo do zero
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

            // Se o diálogo já está aberto, avança para a próxima fala
            this.linhaAtual++;

            if (this.linhaAtual < this.dialogo.length) {
                this.atualizarTextoEChecarAcoes();
            } else {
                this.dialogoFinalizado = true;

                // Se acabou o diálogo, fecha o balão
                this.esconderBalao();
                this.exclamacaoNPC.setVisible(false);
                this.exclamacaoPorta.setVisible(true);
            }
        });
    }

    // =====================
    // Atualiza fala e ações
    // =====================
    atualizarTextoEChecarAcoes() {
    
        // Pega a fala atual do roteiro
        let fala = this.dialogo[this.linhaAtual];

        // --- LOGICA DE SOM DO PET ---
        // Verifica se o nome de quem fala é o nome do seu pet
        if (fala.nome === this.nomePet) {
            if (this.tipoPet === 'gato') {
                AudioManager.tocarMiau('assets/sons/somGato.mp3');
            } else {
                AudioManager.tocarAu('assets/sons/latido.mp3');
            }
        }

        // Monta o texto completo com nome + fala
        const textoFinal = fala.nome + ":\n" + fala.texto;
        this.textoCompletoAtual = textoFinal;

        // Limpa o texto antes de começar a digitar
        this.textoBalao.setText('');
        this.textoBalao.setWordWrapWidth(380, true);

        // Posiciona o balão de acordo com quem está falando
        this.posicionarBalao(fala.nome);

        // Torna o balão visível
        this.balaoGrafico.setVisible(true);
        this.textoBalao.setVisible(true);

        // Inicia o efeito de digitação
        this.iniciarDigitacao(textoFinal, fala.nome);

        // Verifica se a fala atual possui alguma ação especial
        if (fala.acao === "irParaCozinha") {
            // Quando chegar nessa parte, ativa a transição para a próxima cena ao tocar a porta
            this.physics.add.overlap(this.player, this.hitboxPorta, () => {
                this.scene.stop('hallCobasi');
                this.scene.start('loja');
            }, null, this);
        }
    }

    // Faz o texto aparecer letra por letra
    iniciarDigitacao(textoFinal, nomeFalante) {
        // Se já existir timer, remove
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

                // Mostra apenas parte do texto a cada repetição
                this.textoBalao.setText(textoFinal.substring(0, i));
                this.textoBalao.setWordWrapWidth(380, true);

                // Reposiciona o balão caso o personagem tenha se movido
                this.posicionarBalao(nomeFalante);

                // Quando terminar a digitação, libera o E piscando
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
    //  ==================
    //    Balao de fala
    //  ==================

    // Define a posição do balão de acordo com o personagem que está falando
    // Define a posição do balão de acordo com o personagem que está falando
    posicionarBalao(nomeFalante) {
        let personagem;

        // Valor padrão da altura do balão (igual ao original: -40)
        let ajusteY = -40;

        if (nomeFalante === "Atendente") {
            personagem = this.npc;
            ajusteY = -10; // Ajuste específico: deixa o balão um pouco mais para baixo só para o atendente
        } else if (nomeFalante === this.nomePlayer) {
            personagem = this.player;
        } else if (nomeFalante === this.nomePet) {
            personagem = this.pet;
        } else {
            // Caso seja "Sistema" ou outro nome, usa o player como referência
            personagem = this.player;
        }

        // Define tamanho mínimo do balão com base no tamanho do texto
        const largura = Math.max(420, this.textoBalao.width + 80);
        const altura = Math.max(140, this.textoBalao.height + 60);

        // Posiciona o balão à esquerda do personagem
        const distanciaX = 300;
        const x = personagem.x - distanciaX;

        // Aplica o ajuste de altura (antes era fixo: personagem.y - 40)
        const y = personagem.y + ajusteY;

        // Desenha o balão na posição calculada
        this.desenharBalao(x, y, largura, altura);

        // Posiciona o texto no centro do balão
        this.textoBalao.setPosition(x, y);
    }


    // Desenha o balão graficamente
    desenharBalao(x, y, largura, altura) {
        this.balaoGrafico.clear();

        const left = x - largura / 2;
        const top = y - altura / 2;
        const right = x + largura / 2;
        const middleY = y;

        // Estilo do balão
        this.balaoGrafico.fillStyle(0x1f1f1f, 0.95);
        this.balaoGrafico.lineStyle(3, 0xffffff, 1);

        // Corpo principal do balão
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

    // Esconde o balão e reseta controles do diálogo
    esconderBalao() {
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.balaoGrafico.clear();
        this.balaoGrafico.setVisible(false);
        this.textoBalao.setVisible(false);

        this.textoDigitando = false;
        this.podePiscarE = false;
        this.letraE.setVisible(false);
    }

    update() {
        //console.log(tipoPet);
        // Faz a tecla E piscar quando pode avançar o diálogo
        if (this.playerPertoNPC && this.podePiscarE) {
            this.tempoPiscaE += 1;

            if (this.tempoPiscaE >= 20) {
                this.letraE.setVisible(!this.letraE.visible);
                this.tempoPiscaE = 0;
            }
        }
        // Mostra o E fixo quando está perto do NPC, sem diálogo aberto
        else if (this.playerPertoNPC && !this.textoDigitando && !this.balaoGrafico.visible) {
            this.letraE.setVisible(true);
        }
        // Esconde o E enquanto o texto estiver digitando
        else if (this.textoDigitando) {
            this.letraE.setVisible(false);
        }

        // Se o balão estiver aberto, ele acompanha o personagem que fala
        if (this.balaoGrafico.visible && this.dialogo[this.linhaAtual]) {
            this.posicionarBalao(this.dialogo[this.linhaAtual].nome);
        }

        // Atualiza movimentação do player e do pet usando controls.js
        listeningControls(this.player, this.pet, this.keys);
    }
}