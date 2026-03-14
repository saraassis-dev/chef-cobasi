// Código em desenvolvimento - Sprint 3
// Só falta definir o roteiro, de resto esta tudo certo

class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        this.load.image('fundoHall', 'assets/ambient/parados/hall/hallCobasi.png');
        this.load.image('npcAtendente', 'assets/Personagens/atendente.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.image('camaCao', 'assets/ambient/parados/hall/camaCao.png');
        this.load.image('planta', 'assets/ambient/parados/planta.png');
        this.load.image('exclamacao', 'assets/icons/exclamacao.png');

        // Carrega as spritesheets dos personagens definidas no controls.js
        precarregarPersonagens(this);
    }

    create() {
        // Recupera informações salvas da cena anterior
        let nomePlayer = localStorage.getItem('nomePlayer') || "Você";
        let nomePet = localStorage.getItem('nomePet') || "Pet";
        let tipoPet = localStorage.getItem('petEscolhido') || "dog"; // padrão = cachorro

        // Salva os nomes em variáveis da própria cena
        this.nomePlayer = nomePlayer;
        this.nomePet = nomePet;

        // Define os sons/textos do pet dependendo se ele é gato ou cachorro
        let somPet1 = "";
        let somPet2 = "";

        // fala do gato e cachorro
        if (tipoPet === 'cat') {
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
        this.fundoImagem = this.add.image(0, 0, 'fundoHall').setOrigin(0, 0);
        this.fundoImagem.setDisplaySize(width, height);

        // NPC atendente
        this.npcImagem = this.add.image(width * 0.485, height * 0.18, 'npcAtendente').setScale(0.2);

        // Ícone da tecla E, inicialmente invisível
        this.letraE = this.add.image(width * 0.52, height * 0.16, 'teclaE')
            .setVisible(false)
            .setScale(0.3);

        // Caminha do cachorro no cenário
        this.camaCaoImagem = this.add.image(width * 0.1, height * 0.55, 'camaCao');

        // Vaso de planta
        this.plantaImagem = this.add.image(width * 0.35, height * 0.18, 'planta').setScale(1.5);

        // Ponto de exclamacao npc
        this.exclamacaoNPCImagem = this.add.image(width * 0.48, height * 0.05, 'exclamacao').setScale(0.35);
        this.exclamacaoNPCImagem.setVisible(true);

        // Animacao no exclamacao NPC
        this.tweens.add({       // Animação de flutuação do botão
            targets: this.exclamacaoNPCImagem,
            y: height * 0.07,  // move o botão para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Ponto de exclamacao porta
        this.exclamacaoPortaImagem = this.add.image(width * 0.89, height * 0.06, 'exclamacao').setScale(0.35);
        this.exclamacaoPortaImagem.setVisible(false);

        // Animacao de flutuação no exclamacao da porta
        this.tweens.add({       // Animação de flutuação do botão
            targets: this.exclamacaoPortaImagem,
            y: height * 0.08,  // move o botão para cima
            duration: 1500,
            repeat: -1,
            yoyo: true,
            ease: 'Sine.inOut'
        });

        // Cria o pet com física usando a key nova carregada no controls.js
        this.petSprite = this.physics.add.sprite(width * 0.22, height * 0.9, 'pet').setScale(0.6);
        this.petSprite.body.setAllowGravity(false);
        this.petSprite.setCollideWorldBounds(true);

        // posicao da hitbox do pet
        this.petSprite.body.setSize(135, 18);
        this.petSprite.body.setOffset(48, 145);

        // Cria o jogador com física usando a key nova carregada no controls.js
        this.playerSprite = this.physics.add.sprite(width * 0.28, height * 0.9, 'player').setScale(1);
        this.playerSprite.body.setAllowGravity(false); // desativa gravidade
        this.playerSprite.setCollideWorldBounds(true); // impede sair da tela

        // posicao da hitbox do player
        this.playerSprite.body.setSize(45, 20);
        this.playerSprite.body.setOffset(80, 160);

        // Cria as animações dos personagens apenas uma vez
        criarAnimacoesPersonagens(this);

        // Inicia le player parado para frente e o pet na animação idle correta
        this.playerSprite.play('frontIdle');
        this.petSprite.play('petIdle');

        // Configura os controles a partir do arquivo controls.js
        this.keys = configurarControles(this);

        // =====================
        // Hitboxes invisíveis
        // =====================

        // Zona invisível ao redor do NPC para detectar proximidade
        this.npcZona = this.add.zone(this.npcImagem.x, this.npcImagem.y + 100, 100, 350).setOrigin(0.5);
        this.physics.add.existing(this.npcZona, true);

        // Variável que indica se o player está perto do NPC
        this.pertoDoNPC = false;

        // Detecta quando o jogador entra na área de interação do NPC
        this.physics.add.overlap(this.playerSprite, this.npcZona, () => {
            this.pertoDoNPC = true;

            // Mostra a tecla E apenas se não estiver digitando texto e se o balão ainda não estiver aberto
            if (!this.textoDigitando && !this.balaoGrafico.visible) {
                this.letraE.setVisible(true);
            }
        }, null, this);

        // A cada frame após atualização, verifica se o player saiu da área do NPC
        this.events.on('postupdate', () => {
            if (!this.physics.overlap(this.playerSprite, this.npcZona)) {
                this.pertoDoNPC = false;
                this.letraE.setVisible(false);

                // Guarda: só chama esconderBalao se le balão já foi criado
                if (this.balaoGrafico) {
                    this.esconderBalao();
                }

                // Se saiu da área sem terminar o diálogo, a exclamação volta a aparecer
                if (!this.dialogoFinalizado) {
                    this.exclamacaoNPCImagem.setVisible(true);
                } else {
                    this.exclamacaoNPCImagem.setVisible(false);
                }
            }
        });

        // Hitbox invisível da porta
        this.hitboxPortaZona = this.add.zone(width * 0.89, height * 0.1, 160, 150).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPortaZona, true);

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
        // Ativa le collider com hitbox circular
        this.physics.add.collider(this.playerSprite, this.hitboxBancadaCircular);
        this.physics.add.collider(this.petSprite, this.hitboxBancadaCircular);

        // Hitbox invisível do sofá
        this.hitboxObstaculos.add(this.add.zone(width * 0.14, height * 0.25, 550, 350).setOrigin(0.5));

        // Hitbox invisível da roseira
        this.hitboxObstaculos.add(this.add.zone(width * 0.65, height * 0.88, 1050, 230).setOrigin(0.5));

        // Hitbox invisível da casa do gato
        this.hitboxObstaculos.add(this.add.zone(width * 0.65, height * 0.18, 200, 200).setOrigin(0.5));

        // Hitbox invisível do pote
        this.hitboxObstaculos.add(this.add.zone(width * 0.78, height * 0.15, 200, 100).setOrigin(0.5));

        // Hitbox invisível da planta
        this.hitboxObstaculos.add(this.add.zone(width * 0.35, height * 0.18, 90, 150).setOrigin(0.5));

        // Aplicamos a física de colisão ao player e ao pet com os obstáculos
        this.physics.add.collider(this.playerSprite, this.hitboxObstaculos);
        this.physics.add.collider(this.petSprite, this.hitboxObstaculos);

        // =====================
        // Roteiro de diálogos
        // =====================

        // Início do diálogo principal da cena
        this.dialogo = [
            { nome: "Atendente", texto: `Bem-vindos à primeira loja da Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre as rações?` },
            { nome: nomePlayer, texto: `Estamos curiosos para entender melhor sobre as rações. Afinal, existem tantas opções nas lojas.` },
            { nome: nomePet, texto: somPet1 },
            { nome: "Atendente", texto: `Pois é! Quando entramos em uma loja pet, encontramos várias marcas e tipos de ração. Mas você já reparou que elas geralmente se dividem em três categorias principais?` },
            { nome: nomePlayer, texto: `Três categorias? Eu não sabia disso.` },
            { nome: "Atendente", texto: `Sim! De forma geral, as rações são classificadas como standard, premium e super premium.` },
            { nome: "Atendente", texto: `Cada uma dessas categorias foi desenvolvida para atender diferentes preferências e necessidades de alimentação dos pets.` },
            { nome: nomePet, texto: somPet2 },
            { nome: "Atendente", texto: `Lá no fundo da loja existe um espaço especial onde vocês podem viver uma pequena experiência para entender melhor essas diferenças.` },
            { nome: "Atendente", texto: `Sigam por aquela porta para prosseguir na experiência.` },
            { nome: nomePet, texto: somPet2, acao: "irParaCozinha" }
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
        this.balaoTexto = this.add.text(0, 0, '', {
            fontSize: '22px', // Controla le tamanho da letra
            fontFamily: 'Arial',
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
        this.velocidadeTexto = 25;  // quanto menor, mais rápido o texto aparece

        // Controle para fazer o ícone E piscar
        this.podePiscarE = false;
        this.tempoPiscaE = 0;

        // Cria a tecla de interação
        let teclaInteracao = this.input.keyboard.addKey('E');

        // Evento ao apertar a tecla E
        teclaInteracao.on('down', () => {
            // Só permite interação se estiver perto do NPC
            if (!this.pertoDoNPC) return;

            // Se o balão ainda não apareceu, inicia o diálogo do zero
            if (!this.balaoGrafico.visible) {
                this.exclamacaoNPCImagem.setVisible(false);
                this.linhaAtual = 0;
                this.atualizarTextoEChecarAcoes();
                return;
            }

            if (this.textoDigitando) {
                this.exclamacaoNPCImagem.setVisible(false);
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
                this.exclamacaoNPCImagem.setVisible(false);
                this.exclamacaoPortaImagem.setVisible(true);
            }
        });
    }

    // =====================
    // Atualiza fala e ações
    // =====================
    atualizarTextoEChecarAcoes() {
        // Pega a fala atual do roteiro
        let fala = this.dialogo[this.linhaAtual];

        // Monta o texto completo com nome + fala
        const textoFinal = fala.nome + ":\n" + fala.texto;
        this.textoCompletoAtual = textoFinal;

        // Limpa le texto antes de começar a digitar
        this.balaoTexto.setText('');
        this.balaoTexto.setWordWrapWidth(380, true);

        // Posiciona o balão de acordo com quem está falando
        this.posicionarBalao(fala.nome);

        // Torna o balão visível
        this.balaoGrafico.setVisible(true);
        this.balaoTexto.setVisible(true);

        // Inicia o efeito de digitação
        this.iniciarDigitacao(textoFinal, fala.nome);

        // Verifica se a fala atual possui alguma ação especial
        if (fala.acao === "irParaCozinha") {
            // Quando chegar nessa parte, ativa a transição para a próxima cena ao tocar a porta
            this.physics.add.overlap(this.playerSprite, this.portaHitboxZona, () => {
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
                this.balaoTexto.setText(textoFinal.substring(0, i));
                this.balaoTexto.setWordWrapWidth(380, true);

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
    posicionarBalao(nomeFalante) {
        let personagem;

        if (nomeFalante === "Atendente") {
            personagem = this.npcImagem;
        } else if (nomeFalante === this.nomePlayer) {
            personagem = this.playerSprite;
        } else if (nomeFalante === this.nomePet) {
            personagem = this.petSprite;
        } else {
            // Caso seja "Sistema" ou outro nome, usa le player como referência
            personagem = this.playerSprite;
        }

        // Define tamanho mínimo do balão com base no tamanho do texto
        const largura = Math.max(420, this.balaoTexto.width + 80);
        const altura = Math.max(140, this.balaoTexto.height + 60);

        // Posiciona o balão à esquerda do personagem
        const distanciaX = 300;
        const x = personagem.x - distanciaX;
        const y = personagem.y - 40;

        // Desenha o balão na posição calculada
        this.desenharBalao(x, y, largura, altura);

        // Posiciona le texto no centro do balão
        this.balaoTexto.setPosition(x, y);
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
        this.balaoTexto.setVisible(false);

        this.textoDigitando = false;
        this.podePiscarE = false;
        this.letraE.setVisible(false);
    }

    update() {
        // Faz a tecla E piscar quando pode avançar o diálogo
        if (this.pertoDoNPC && this.podePiscarE) {
            this.tempoPiscaE += 1;

            if (this.tempoPiscaE >= 20) {
                this.letraE.setVisible(!this.letraE.visible);
                this.tempoPiscaE = 0;
            }
        }
        // Mostra o E fixo quando está perto do NPC, sem diálogo aberto
        else if (this.pertoDoNPC && !this.textoDigitando && !this.balaoGrafico.visible) {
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
        escutarControles(this.playerSprite, this.petSprite, this.keys);
    }
}