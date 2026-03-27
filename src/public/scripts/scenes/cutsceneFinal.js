//Cutscene final do game

class desfecho extends Phaser.Scene {
    constructor() {
        super({ key: 'desfecho' })
    }


    preload() {
        // Carrega o asset da imagem de fundo
        this.load.image('fundoDesfecho', 'assets/ambient/parados/desfecho/fundoaDesfecho.png');


        // =======================
        // botão voltar ao inicio
        // =======================



        preloadCharacters(this);

        // tecla E
        this.load.image('teclaE', 'assets/icons/teclaE.png')
    }

    create() {
        // Recupera informações salvas da cena anterior
        this.nomePlayer = gameState.playerName || "Você";
        this.nomePet = gameState.petName || "Pet";
        this.tipoPet = gameState.pet || "cachorro";
        let falaPet = "";

        // Definindo fala caso seja cao ou gato
        if (this.tipoPet === "gato") {
            falaPet = "MIAU";
        } else {
            falaPet = "AU AU";
        }

        Som.tocarDesfecho(); // toca ao entrar na cena

        //Aqui defino o tamanho da cena
        const width = this.scale.width;
        const height = this.scale.height;

        this.width = width;
        this.height = height;

        // Adciona a o fundo a tela
        this.add.image(width / 2, height / 2, 'fundoDesfecho').setDisplaySize(width, height);

        // Adiciona personagem a tela
        this.player

        //Adiciona o cachorro a tela
        this.pet

        // ===========
        // PERSONAGEM
        // ===========

        // =====================================
        // Setando o perosnagem e o pet na cena

        function settarPersonagensCena(scene, width, height) {
            // Cria o pet na cena com física usando a key nova carregada no controls.js
            scene.pet = scene.physics.add.sprite(width * 0.6, height * 0.9, 'pet').setScale(2.5);
            scene.pet.body.setAllowGravity(false);
            scene.pet.setCollideWorldBounds(true);

            //posicao da hitbox do pet
            scene.pet.body.setSize(135, 18);
            scene.pet.body.setOffset(48, 145);

            // Cria o jogador na cena com física usando a key nova carregada no controls.js
            scene.player = scene.physics.add.sprite(width * 0.35, height * 0.9, 'player').setScale(4);
            scene.player.body.setAllowGravity(false); // desativa gravidade
            scene.player.setCollideWorldBounds(true); // impede sair da tela

            //posicao da hitbox do player
            scene.player.body.setSize(45, 20);
            scene.player.body.setOffset(80, 160);
        }

        settarPersonagensCena(this, width, height)


        // ========
        // Fade In
        // ========


        // Faz a câmera entrar com fade suave quando a cutscene começa
        this.cameras.main.fadeIn(3000, 0, 0, 0);

        // Espera um pouco antes de começar a primeira fala
        // para a entrada da cena não ficar brusca
        this.time.delayedCall(800, () => {
            this.atualizarTextoEChecarAcoes();
        });





        // ===========================
        // Roteiro do pensamento tutor
        // Início do diálogo principal da cena
        this.dialogo = [
            { nome: this.nomePlayer, texto: `Que experiência que tivemos hoje ${this.nomePet}...` },

            { nome: this.nomePlayer, texto: `Agora sei os benefícios de cada ração... ` },
            { nome: this.nomePlayer, texto: `E minha concepção sobre cada umas delas agora é certa...` },
            { nome: this.nomePlayer, texto: `E quais são os impactos dela a longo prazo na sua vida!` },
            { nome: this.nomePlayer, texto: `Você gostou do dia hoje?` },
            { nome: this.nomePet, texto: falaPet },
            { nome: this.nomePlayer, texto: `É isso mesmo ${this.nomePet}! ` },

        ];

        this.linhaAtual = 0

        // Desenhando balão de fala

        // Objeto gráfico que desenha o fundo do balão
        this.balaoGrafico = this.add.graphics().setDepth(100).setVisible(false);

        // Texto exibido dentro do balão
        this.textoBalao = this.add.text(0, 0, '', {
            fontSize: '22px', // Controla o tamanho da letra
            fontFamily: 'Arial',
            color: '#2b2b2b',
            align: 'left',
            wordWrap: { width: 380, useAdvancedWrap: true }, // Controla a largura do texto
            lineSpacing: 8
        })
            .setDepth(101)
            .setVisible(false)
            .setOrigin(0.5);

        // Controle da digitação do texto

        this.textoCompletoAtual = ""; // guarda a fala completa atual
        this.textoDigitando = false;  // informa se o texto está sendo digitado
        this.timerDigitacao = null;   // timer da digitação
        this.velocidadeTexto = 25;  // quanto menor, mais rápido o texto aparece
        this.dialogoFinalizado = false; // controla o encerramento
        this.teclaDeInteracao = this.input.keyboard.addKey('E'); // registra a tecla E

        // configurando tecla E

        this.iconeTeclaE = this.add.image(0, 0, 'teclaE')
            .setScale(0.3)
            .setDepth(102)
            .setVisible(false)

        this.teclaDeInteracao.on('down', () => {
            if (this.dialogoFinalizado) return;

            if (!this.balaoGrafico.visible) return;

            if (this.textoDigitando) {
                if (this.timerDigitacao) {
                    this.timerDigitacao.remove(false);
                    this.timerDigitacao = null;
                }

                this.textoBalao.setText(this.textoCompletoAtual);
                this.textoBalao.setWordWrapWidth(380, true);
                this.posicionarBalao();
                this.textoDigitando = false;
                return;
            }


            this.textoBalao.setText(this.textoCompletoAtual);
            this.textoBalao.setWordWrapWidth(380, true);
            this.posicionarBalao(this.dialogo[this.linhaAtual].nome);
            this.textoDigitando = false;
            return;


            if (this.linhaAtual < this.dialogo.length) {
                this.atualizarTextoEChecarAcoes();
            } else {
                this.dialogoFinalizado = true;
                this.esconderBalao();
            }
        });

        if (this.linhaAtual < this.dialogo.length) {
            this.atualizarTextoEChecarAcoes();
        } else {
            this.dialogoFinalizado = true;
            this.mostrarTelaFinal();
        }


        // ==================
        // texto FIM DE JOGO    
        // ==================

        this.textoFim = this.add.text(this.width / 2, this.height * 0.35, 'FIM DO JOGO', {
            fontSize: '80px',
            fontFamily: 'Arial',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 15
        })
            .setOrigin(0.5)
            .setDepth(120)
            .setVisible(false);

        // ==========================
        // adicionando o botao a cena
        // ==========================
        // Adicionando o botao
        this.fundoBotaoVoltar = this.add.rectangle(this.width / 2, this.height * 0.72, 360, 90, 0xffaa500)
            .setStrokeStyle(4, 0x5c4033)
            .setDepth(120)
            .setVisible(false);
        // =====================
        // texto dentro do botao
        // =====================
        this.textoBotaoVoltar = this.add.text(this.width / 2, this.height * 0.72, 'Voltar ao inicio', {
            fontSize: '34px',
            fontFamily: 'Arial',
            color: '#000000'
        })
            .setOrigin(0.5)
            .setDepth(121)
            .setVisible(false);


        this.fundoBotaoVoltar.on('pointerdown', () => {
            this.scene.stop('desfecho');
            this.scene.start('telaInicial');
        });



        // Tornando o botao clicavel
        this.fundoBotaoVoltar.setInteractive({ useHandCursor: true });

        this.fundoBotaoVoltar.on('pointerover', () => {
            this.fundoBotaoVoltar.setFillStyle(0xe0e0e0);
        });

        this.fundoBotaoVoltar.on('pointerout', () => {
            this.fundoBotaoVoltar.setFillStyle(0xffa500);
        });


        // Fundo escuro
        this.painelFinal = this.add.rectangle(this.width / 2, this.height / 2, this.width, this.height, 0x000000, 0)
            .setDepth(115)
            .setVisible(false);




    }




    // =============================
    // Atualiza as funções do balão

    atualizarTextoEChecarAcoes() {
        // Pega a fala atual do roteiro
        let fala = this.dialogo[this.linhaAtual];

        // tocando som do gato ou cachorro
        if (fala.nome === this.nomePet) {
            if (this.tipoPet === "gato") {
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

        // Posiciona o balão
        this.posicionarBalao(fala.nome);

        // Torna o balão visível
        this.balaoGrafico.setVisible(true);
        this.textoBalao.setVisible(true);

        // Inicia o efeito de digitação
        this.iniciarDigitacao(textoFinal, fala.nome);



    }

    // Faz a animação letra por letra no balão de fala

    // Faz o texto aparecer letra por letra
    iniciarDigitacao(textoFinal, nomeFalante) {
        // Se já existir timer, remove
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.textoDigitando = true;
        this.iconeTeclaE.setVisible(false);


        let i = 0;

        this.timerDigitacao = this.time.addEvent({
            delay: this.velocidadeTexto,
            repeat: textoFinal.length - 1,
            callback: () => {
                i++;

                // Mostra apenas parte do texto a cada repetição
                this.textoBalao.setText(textoFinal.substring(0, i));
                this.textoBalao.setWordWrapWidth(380, true);

                // Fazer o balao acompanhar o texto
                this.posicionarBalao(nomeFalante);

                if (i >= textoFinal.length) {
                    this.textoDigitando = false;
                    this.timerDigitacao = null;
                    this.posicionarTeclaE();
                    this.iconeTeclaE.setVisible(true);
                }





            }
        });
    }
    //    Balao de fala

    posicionarBalao(nomeFalante) {
        // Adapta o balao ao texto
        const largura = Math.max(420, this.textoBalao.width + 80);
        const altura = Math.max(140, this.textoBalao.height + 60);

        // Posiciona o balao 
        let personagemFalando;

        if (nomeFalante === this.nomePlayer) {
            personagemFalando = this.player;
        } else if (nomeFalante === this.nomePet) {
            personagemFalando = this.pet;
        } else {
            personagemFalando = this.player;
        }

        // Posiciona o balao acima de quem esta falando
        const x = personagemFalando.x - 420;
        const y = personagemFalando.y - 150;


        // Desenha o balao
        this.desenharBalao(x, y, largura, altura);

        // Posiciona o texto
        this.textoBalao.setPosition(x, y);

        this.posicionarTeclaE();

    }

    posicionarTeclaE() {
        const x = this.balaoRight - 30;
        const y = this.balaoBottom - 25;

        this.iconeTeclaE.setPosition(x, y);


    }





    // Desenha o balão graficamente
    desenharBalao(x, y, largura, altura) {
        this.balaoGrafico.clear();

        const left = x - largura / 2;
        const top = y - altura / 2;
        const right = x + largura / 2;
        const middleY = y;
        const bottom = y + altura / 2;

        this.balaoLeft = left;
        this.balaoTop = top;
        this.balaoRight = right;
        this.balaoBottom = bottom;


        // Estilo do balão
        this.balaoGrafico.fillStyle(0xf6f1e8, 1);
        this.balaoGrafico.lineStyle(5, 0x5c4033, 1);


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
        this.iconeTeclaE.setVisible(false);


        this.textoDigitando = false;

    }

    // =========================
    // Criando a funcao do botao
    // =========================

    mostrarTelaFinal() {
        this.esconderBalao();
        this.painelFinal.setVisible(true);

        this.tweens.add({
            targets: [this.player, this.pet],
            alpha: 0,
            duration: 1500,
            ease: 'Sine.Out'
        });

        this.tweens.add({
            targets: this.painelFinal,
            alpha: 0.65,
            duration: 1500,
            ease: 'Sine.Out',
            onComplete: () => {
                this.textoFim.setVisible(true);
                this.fundoBotaoVoltar.setVisible(true);
                this.textoBotaoVoltar.setVisible(true);

            }
        });
    }



    update() {

        // Se o balão estiver aberto, ele acompanha o personagem que fala
        if (this.balaoGrafico.visible && this.dialogo[this.linhaAtual]) {
            this.posicionarBalao(this.dialogo[this.linhaAtual].nome);
        }

    }

}