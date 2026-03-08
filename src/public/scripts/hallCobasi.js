// Código em desenvolvimento - Sprint 3
// Só falta definir o roteiro, de resto esta tudo certo

class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        this.load.image('fundoHall', 'assets/ambient/parados/hallCobasi.png');
        this.load.image('npcAtendente', 'assets/Personagens/atendente.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.image('camaCao', 'assets/ambient/parados/camaCao.png');

        // Carrega as spritesheets dos personagens definidas no controls.js
        preloadCharacters(this);
    }

    create() {
        // Recupera informações salvas da cena anterior
        let nomeplayer = localStorage.getItem('nomePersonagem') || "Você";
        let nomePet = localStorage.getItem('nomePet') || "Pet";
        let tipoPet = localStorage.getItem('petEscolhido') || "knight_dog"; // padrão = cachorro

        // Salva os nomes em variáveis da própria cena
        this.nomePlayer = nomeplayer;
        this.nomePet = nomePet;

        // Define os sons/textos do pet dependendo se ele é gato ou cachorro
        let somPet1 = "";
        let somPet2 = "";

        if (tipoPet === 'knight_cat') {
            // Falas do pet caso seja gato
            somPet1 = "Miau!";
            somPet2 = "Miau miau!";
        } else {
            // Falas do pet caso seja cachorro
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
        this.npc = this.add.image(width * 0.48, height * 0.18, 'npcAtendente').setScale(0.2);

        // Ícone da tecla E, inicialmente invisível
        this.letraE = this.add.image(width * 0.52, height * 0.16, 'teclaE')
            .setVisible(false)
            .setScale(0.3);

        // Caminha do cachorro no cenário
        this.add.image(width * 0.1, height * 0.55, 'camaCao');

        // Cria o jogador com física, começando virado para baixo
        this.player = this.physics.add.sprite(width * 0.312, height * 0.9, 'playerBaixo').setScale(1);
        this.player.body.setAllowGravity(false); // desativa gravidade
        this.player.setCollideWorldBounds(true); // impede sair da tela

        // Cria o pet com física, começando virado para baixo
        this.pet = this.physics.add.sprite(width * 0.307, height * 0.9, 'petBaixo').setScale(1);
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        // Cria as animações dos personagens apenas uma vez
        createCharacterAnimations(this);

        // Define o frame inicial parado
        this.player.setFrame(0);
        this.pet.setFrame(0);

        // Configura os controles a partir do arquivo controls.js
        this.keys = configControls(this);

        // =====================
        // Hitboxes invisíveis
        // =====================

        // Zona invisível ao redor do NPC para detectar proximidade
        this.npcZona = this.add.zone(this.npc.x, this.npc.y, 100, 300).setOrigin(0.5);
        this.physics.add.existing(this.npcZona, true);

        // Variável que indica se o player está perto do NPC
        this.pertoDoNPC = false;

        // Detecta quando o jogador entra na área de interação do NPC
        this.physics.add.overlap(this.player, this.npcZona, () => {
            this.pertoDoNPC = true;

            // Mostra a tecla E apenas se não estiver digitando texto e se o balão ainda não estiver aberto
            if (!this.textoDigitando && !this.balaoGrafico.visible) {
                this.letraE.setVisible(true);
            }
        }, null, this);

        // A cada frame após atualização, verifica se o player saiu da área do NPC
        this.events.on('postupdate', () => {
            if (!this.physics.overlap(this.player, this.npcZona)) {
                this.pertoDoNPC = false;
                this.letraE.setVisible(false);
                this.esconderBalao();
            }
        });

        // Hitbox invisível da porta
        this.hitboxPorta = this.add.zone(width * 0.89, height * 0.07, 160, 150).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);

        // Hitbox invisível da parede do fundo
        this.hitboxParede = this.add.zone(width * 0.5, height * 0.04, 1920, 100).setOrigin(0.5);
        this.physics.add.existing(this.hitboxParede, true);
        this.physics.add.collider(this.player, this.hitboxParede, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxParede, () => {}, null, this);

        // Hitbox invisível da bancada
        this.hitboxBancada = this.add.zone(width * 0.48, height * 0.18, 300, 200).setOrigin(0.5);
        this.physics.add.existing(this.hitboxBancada, true);
        this.physics.add.collider(this.player, this.hitboxBancada, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxBancada, () => {}, null, this);

        // Hitbox invisível do sofá
        this.hitboxSofa = this.add.zone(width * 0.15, height * 0.22, 500, 250).setOrigin(0.5);
        this.physics.add.existing(this.hitboxSofa, true);
        this.physics.add.collider(this.player, this.hitboxSofa, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxSofa, () => {}, null, this);

        // Hitbox invisível da roseira
        this.hitboxRoseira = this.add.zone(width * 0.65, height * 0.88, 1050, 230).setOrigin(0.5);
        this.physics.add.existing(this.hitboxRoseira, true);
        this.physics.add.collider(this.player, this.hitboxRoseira, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxRoseira, () => {}, null, this);

        // Hitbox invisível da casa do gato
        this.hitboxcasaGato = this.add.zone(width * 0.65, height * 0.13, 200, 100).setOrigin(0.5);
        this.physics.add.existing(this.hitboxcasaGato, true);
        this.physics.add.collider(this.player, this.hitboxcasaGato, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxcasaGato, () => {}, null, this);

        // Hitbox invisível do pote
        this.hitboxpote = this.add.zone(width * 0.78, height * 0.13, 200, 100).setOrigin(0.5);
        this.physics.add.existing(this.hitboxpote, true);
        this.physics.add.collider(this.player, this.hitboxpote, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxpote, () => {}, null, this);

        // =====================
        // Roteiro de diálogos
        // =====================

        // Início do diálogo principal da cena
        this.dialogo = [
            { nome: "Atendente", texto: "Bem vindos à primeira loja da Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre rações?" },
            { nome: nomeplayer, texto: "Com certeza! Estávamos ansiosos para vir conhecer mais sobre, afinal, não é todo dia que temos essa oportunidade." },
            { nome: "Atendente", texto: `Vejo que o(a) ${nomePet} parece com fome e cansaço. Fique tranquilo(a) que vocês vão poder experimentar muita ração ainda.` },
            { nome: nomePet, texto: somPet1 },
            { nome: "Atendente", texto: "Você já deve ter percebido a quantidade de rações diferentes que são ofertadas nas lojas, né? Mas você sabe dizer a diferença delas?", acao: "irParaMesa" },
            { nome: nomeplayer, texto: "Creio que o sabor, não?" }
        ];

        // Adiciona falas diferentes dependendo do tipo de pet
        if (tipoPet === 'knight_cat') {
            this.dialogo.push({ nome: "Atendente", texto: "Na verdade não, gatos são muito seletivos ao paladar pelo fato de não sentirem a diferença entre os sabores com a mesma sensibilidade que nós humanos…" });
            this.dialogo.push({ nome: "Atendente", texto: "Devido ao sistema biológico diferente dos gatos e cachorros, a composição das rações afeta diretamente na palatabilidade, digestibilidade e absorção de energia." });
        } else {
            this.dialogo.push({ nome: "Atendente", texto: "Também, mas devido ao sistema biológico diferente dos gatos e cachorros, a composição das rações afeta diretamente na palatabilidade, digestibilidade e absorção de energia." });
        }

        // Finaliza o roteiro
        this.dialogo.push(
            { nome: "Atendente", texto: "Venha, vamos ver este processo na prática!!" },
            { nome: nomePet, texto: somPet2 },
            { nome: "Atendente", texto: "Pois bem, sigam-me, por favor." },
            { nome: "Sistema", texto: `(${nomeplayer} acompanha o atendente até a cozinha...)`, acao: "irParaCozinha" }
        );

        // Controla qual linha do diálogo está sendo exibida
        this.linhaAtual = 0;

        // =======================
        // Balão de fala desenhado
        // =======================

        // Objeto gráfico que desenha o fundo do balão
        this.balaoGrafico = this.add.graphics().setDepth(100).setVisible(false);

        // Texto exibido dentro do balão
        this.textoBalao = this.add.text(0, 0, '', {
            fontSize: '22px', // Controla o tamanho da letra
            fontFamily: 'Arial',
            color: '#ffffff',
            align: 'left',
            wordWrap: { width: 380, useAdvancedWrap: true }, // Controla a largura do texto
            lineSpacing: 8
        })
        .setDepth(101)
        .setVisible(false)
        .setOrigin(0.5);

        // =======================
        // Controle da digitação do texto
        // =======================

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

            // Se ainda estiver digitando, mostra todo o texto de uma vez
            if (this.textoDigitando) {
                this.mostrarTextoCompleto();
                return;
            }

            // Se o balão ainda não apareceu, inicia o diálogo do zero
            if (!this.balaoGrafico.visible) {
                this.linhaAtual = 0;
                this.atualizarTextoEChecarAcoes();
                return;
            }

            // Se o diálogo já está aberto, avança para a próxima fala
            this.linhaAtual++;

            if (this.linhaAtual < this.dialogo.length) {
                this.atualizarTextoEChecarAcoes();
            } else {
                // Se acabou o diálogo, fecha o balão
                this.esconderBalao();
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
        if (fala.acao === "irParaMesa") {
            console.log("AÇÃO PENDENTE: A atendente foi para trás da mesa.");
        } else if (fala.acao === "irParaCozinha") {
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
                    this.textoDigitando = false;
                    this.podePiscarE = true;
                    this.timerDigitacao = null;
                }
            }
        });
    }

    // Mostra imediatamente o texto inteiro
    mostrarTextoCompleto() {
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.textoBalao.setText(this.textoCompletoAtual);
        this.textoBalao.setWordWrapWidth(380, true);

        // Reposiciona o balão com base em quem está falando
        if (this.dialogo[this.linhaAtual]) {
            this.posicionarBalao(this.dialogo[this.linhaAtual].nome);
        }

        this.textoDigitando = false;
        this.podePiscarE = true;
    }

    // Define a posição do balão de acordo com o personagem que está falando
    posicionarBalao(nomeFalante) {
        let personagem;

        if (nomeFalante === "Atendente") {
            personagem = this.npc;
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
        const y = personagem.y - 40;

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
        listeningControls(this.player, this.pet, this.keys);
    }
}