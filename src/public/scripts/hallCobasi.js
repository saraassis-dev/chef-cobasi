// Código TESTE - não é necessário para o jogo no momento -- feito na sprint 2
//Codigo em desenvolvimento sprint 3


class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        // Nao temos os assets para essa cena ainda, mas quando tivermos é só descomentar
        this.load.image('fundoHall', 'assets/ambient/parados/hallCobasi.png');
        this.load.image('npcAtendente', 'assets/Personagens/homem.branco.png');
        this.load.image('portaParaCozinha', 'assets/ambient/parados/dog.png');
        this.load.spritesheet('jogador', 'assets/Personagens/bird-green.png', { frameWidth: 75, frameHeight: 75});
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.image('casaGato', 'assets/ambient/parados/casaGato.png');
        this.load.image('roseira', 'assets/ambient/parados/roseira.png');
        this.load.image('sofa', 'assets/ambient/parados/sofa.png');
    }

    create() {

        // Puxando da Cena 2
        let nomeJogador = localStorage.getItem('nomePersonagem') || "Você";
        let nomePet = localStorage.getItem('nomePet') || "Pet";
        let tipoPet = localStorage.getItem('petEscolhido') || "knight_dog"; // Padrão é cachorro

        // 2. LÓGICA DO TIPO DE PET (Cão ou Gato?)
        let somPet1 = "";
        let somPet2 = "";

        // Se escolheu o gato
        if (tipoPet === 'knight_cat') {
            somPet1 = "Miau!";
            somPet2 = "Miau miau!";
        }
        // Se escolheu o cachorro.
        else {
            somPet1 = "Au!";
            somPet2 = "Au au!";
        }

        //===========Carregando Desenhos ====================
        //Desenho fixo
        this.add.image(0, 0, 'fundoHall').setDisplaySize(gameState.tamanhoTelaX, gameState.tamanhoTelaY).setOrigin(0, 0);

        //NPC
        this.npc = this.add.image(930, 170, 'npcAtendente').setScale(0.2);
        //Tecla E
        this.letraE = this.add.image(1000, 170, 'teclaE').setVisible(false).setScale(0.3);
        
        
        //jogador
        this.jogador = this.physics.add.sprite(900, 470, 'jogador').setScale(1);
        this.jogador.body.setAllowGravity(false);
        this.jogador.setCollideWorldBounds(true);


        //cria a animacao do jogador
        this.anims.create({
            key: 'fly', //nome da animacao
            frames: this.anims.generateFrameNumbers('jogador', { start: 0, end: 7 }), //quantidade de frame que tem spritesheet do passaro
            frameRate: 10, //velocidade da animacao
            repeat: -1 //repete infinitamente
        });

        //=============== Captura as  WASD =====================
        this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });


        this.sofa = this.add.image(280, 288, 'sofa').setScale(2.15);
        this.sofa.setInteractive(
            this.sofa.setInteractive({
                useHandCursor: true,
                pixelPerfect: true, //todos os pixels visiveis sao hitbox, os que sao invisiveis nao sao hitbox
                alphaTolerance: 10
            })
        );
        this.physics.add.collider(this.jogador, this.sofa);


        //============= Hitbox Invisiveis ==================
        // hitbox invisível ao redor do NPC (para detectar proximidade)
        this.npcZona = this.add.zone(this.npc.x, this.npc.y, 150, 360).setOrigin(0.5);
        this.physics.add.existing(this.npcZona, true);

        this.pertoDoNPC = false;

        this.physics.add.overlap(this.jogador, this.npcZona, () => {
            this.pertoDoNPC = true;
            this.letraE.setVisible(true);
        }, null, this);

        // Reset por frame (se não estiver sobrepondo, volta pra false)
        this.events.on('postupdate', () => {
            if (!this.physics.overlap(this.jogador, this.npcZona)) {
                this.pertoDoNPC = false;
                this.letraE.setVisible(false);
                this.caixaTexto.setVisible(false);
            }
        });


        //Cria uma hitbox invisível porta
        this.hitboxPorta = this.add.zone(1715, 80, 160, 150).setOrigin(0.5);
        this.physics.add.existing(this.hitboxPorta, true);   //Dá física pra zona (static = true)
        this.physics.add.overlap(this.jogador, this.hitboxPorta, () => { //Overlap do jogador com a zona
            this.scene.start('instrucoes'); // trocar instrucoes por cozinha/hall2
        }, null, this);

        //Cria uma hitbox invisível bancada
        this.hitboxBancada = this.add.zone(930, 270, 300, 60).setOrigin(0.5);
        this.physics.add.existing(this.hitboxBancada, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.jogador, this.hitboxBancada, () => { //Overlap do jogador com a zona
            console.log("Jogador entrou na área invisível bancada!");
        }, null, this);


        //=============== ROTEIRO ======================
        this.dialogo = [
            { nome: "Atendente", texto: "Bem vindos à primeira loja da Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre rações?" },
            { nome: nomeJogador, texto: "Com certeza! Estávamos ansiosos para vir conhecer mais sobre, afinal, não é todo dia que temos essa oportunidade." },
            { nome: "Atendente", texto: `Vejo que o(a) ${nomePet} parece com fome e cansaço. Fique tranquilo(a) que vocês vão poder experimentar muita ração ainda.` },
            { nome: nomePet, texto: somPet1 }, // Aqui entra o som dinâmico!
            { nome: "Atendente", texto: "Você já deve ter percebido a quantidade de rações diferentes que são ofertadas nas lojas, né? Mas você sabe dizer a diferença delas?", acao: "irParaMesa" },
            { nome: nomeJogador, texto: "Creio que o sabor, não?" }
        ];

        //Dividindo a história de acordo com o pet!
        if (tipoPet === 'knight_cat') {
            this.dialogo.push({ nome: "Atendente", texto: "Na verdade não, gatos são muito seletivos ao paladar pelo fato de não sentirem a diferença entre os sabores com a mesma sensibilidade que nós humanos…" });
            this.dialogo.push({ nome: "Atendente", texto: "Devido ao sistema biológico diferente dos gatos e cachorros, a composição das rações afeta diretamente na palatabilidade, digestibilidade e absorção de energia." });
        } else {
            this.dialogo.push({ nome: "Atendente", texto: "Também, mas devido ao sistema biológico diferente dos gatos e cachorros, a composição das rações afeta diretamente na palatabilidade, digestibilidade e absorção de energia." });
        }

        //finalizando o roteiro inicial
        this.dialogo.push(
            { nome: "Atendente", texto: "Venha, vamos ver este processo na prática!!" },
            { nome: nomePet, texto: somPet2 }, // Segundo som dinâmico!
            { nome: "Atendente", texto: "Pois bem, sigam-me, por favor." },
            { nome: "Sistema", texto: `(${nomeJogador} acompanha o atendente até a cozinha...)`, acao: "irParaCozinha" }
        );

        this.linhaAtual = 0;

        //CAIXA DE TEXTO
        this.caixaTexto = this.add.text(958, 850, '', {
            fontSize: '32px', fill: '#ffffff', backgroundColor: '#000000',
            padding: { x: 20, y: 20 }, align: 'left', wordWrap: { width: 1200 }
        }).setOrigin(0.5);
        this.caixaTexto.setVisible(false);

        // codigo que roda  o roteiro quando o personagem estiver perto do npc
        let teclaInteracao = this.input.keyboard.addKey('E');

        teclaInteracao.on('down', () => {
            if (!this.pertoDoNPC) return;

            if (!this.caixaTexto.visible) {
                this.linhaAtual = 0;
                this.atualizarTextoEChecarAcoes();
                this.caixaTexto.setVisible(true);
            } else {
                this.linhaAtual++;
                if (this.linhaAtual < this.dialogo.length) {
                    this.atualizarTextoEChecarAcoes();
                } else {
                    this.caixaTexto.setVisible(false);
                }
            }
        });
    }
    
    // 7. CHECAGEM DE AÇÕES
    atualizarTextoEChecarAcoes() {
        let fala = this.dialogo[this.linhaAtual];
        this.caixaTexto.setText(fala.nome + ": " + fala.texto);

        if (fala.acao === "irParaMesa") {
            console.log("AÇÃO PENDENTE: A atendente foi para trás da mesa.");
        }
        else if (fala.acao === "irParaCozinha") {
            console.log("AÇÃO PENDENTE: Carregando a cena da Cozinha...");
        }
    }


    update() { 
        //retirar depois
        if (this.pertoDoNPC) {
            this.npc.setTint(0x999999);
        }else {
            this.npc.clearTint();
        }

        //========== Movimento do Jogador =====================
        const speed = 180; //velocidade

        // zera a velocidade antes (fica mais simples)
        this.jogador.setVelocity(0);

        // horizontal (A/D)
        if (this.keys.left.isDown) {
            this.jogador.setVelocityX(-speed);
            this.jogador.setFlipX(true);
        } else if (this.keys.right.isDown) {
            this.jogador.setVelocityX(speed);
            this.jogador.setFlipX(false);
        }

        // vertical (W/S)
        if (this.keys.up.isDown) {
            this.jogador.setVelocityY(-speed);
        } else if (this.keys.down.isDown) {
            this.jogador.setVelocityY(speed);
        }

        // animação: toca quando tiver se movendo, para quando parar
        const moving = this.jogador.body.velocity.x !== 0 || this.jogador.body.velocity.y !== 0;

        if (moving) {
            if (!this.jogador.anims.isPlaying) {
                this.jogador.anims.play('fly', true);
            }
        } else {
            this.jogador.anims.stop();
            // (opcional) define um frame parado específico
            // this.jogador.setFrame(0);
        }
       
    }
}