// Código TESTE - não é necessário para o jogo no momento -- feito na sprint 2
//Codigo em desenvolvimento sprint 3

class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        // Nao temos os assets para essa cena ainda, mas quando tivermos é só descomentar
        this.load.image('fundoHall', 'assets/ambient/parados/hallCobasi.png');
        this.load.image('npcAtendente', 'assets/Personagens/atendente.png');
        this.load.image('teclaE', 'assets/icons/teclaE.png');
        this.load.image('camaCao', 'assets/ambient/parados/camaCao.png');
        preloadCharacters(this)
    }

    create() {

        // Puxando da Cena 2
        let nomeplayer = localStorage.getItem('nomePersonagem') || "Você";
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

        const width = this.scale.width;
        const height = this.scale.height;

        //Desenho fixo
        this.add.image(width / 2, height / 2, 'fundoHall').setDisplaySize(width, height);

        //NPC
        this.npc = this.add.image(width * 0.48, height * 0.18, 'npcAtendente').setScale(0.2); //930, 200
        //Tecla E
        this.letraE = this.add.image(width * 0.52, height * 0.16, 'teclaE').setVisible(false).setScale(0.3); //1000, 170
        
        //caminha de cachorro
        this.add.image(width * 0.1, height * 0.55, 'camaCao'); //200, 600
        

        // player (começa olhando para baixo)
        this.player = this.physics.add.sprite(width * 0.312, height * 0.9, 'playerBaixo').setScale(1); //600, 970
        this.player.body.setAllowGravity(false);
        this.player.setCollideWorldBounds(true);

        // pet (começa olhando para baixo)
        this.pet = this.physics.add.sprite(width * 0.307, height * 0.9, 'petBaixo').setScale(1); //590, 970
        this.pet.body.setAllowGravity(false);
        this.pet.setCollideWorldBounds(true);

        // cria animações 1x
        createCharacterAnimations(this);

        // começar já com frame parado
        this.player.setFrame(0);
        this.pet.setFrame(0);

        // controles
        this.keys = configControls(this);


        //============= Hitbox Invisiveis ==================
        // hitbox invisível ao redor do NPC (para detectar proximidade)
        this.npcZona = this.add.zone(this.npc.x, this.npc.y, 150, 300).setOrigin(0.5);
        this.physics.add.existing(this.npcZona, true);

        this.pertoDoNPC = false;

        //overlap player com npcZona e overlap pet com npcZona
        this.physics.add.overlap(this.player, this.npcZona, () => {
            this.pertoDoNPC = true;
            this.letraE.setVisible(true);
        }, null, this);
        this.physics.add.overlap(this.pet, this.npcZona, () => {}, null, this);

        // Reset por frame (se não estiver sobrepondo, volta pra false)
        this.events.on('postupdate', () => {
            if (!this.physics.overlap(this.player, this.npcZona)) {
                this.pertoDoNPC = false;
                this.letraE.setVisible(false);
                this.caixaTexto.setVisible(false);
            }
        });

        


        //Cria uma hitbox invisível porta
        this.hitboxPorta = this.add.zone(width * 0.89, height * 0.07, 160, 150).setOrigin(0.5); //1715, 80
        this.physics.add.existing(this.hitboxPorta, true);   //Dá física pra zona (static = true)
        
        
        //Cria uma hitbox invisível parede do fundo
        this.hitboxParede = this.add.zone(width * 0.5, height * 0.04, 1920, 100).setOrigin(0.5); //960, 50
        this.physics.add.existing(this.hitboxParede, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.player, this.hitboxParede, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxParede, () => {}, null, this);

        //Cria uma hitbox invisível bancada
        this.hitboxBancada = this.add.zone(width * 0.48, height * 0.18, 300, 200).setOrigin(0.5); //930, 200
        this.physics.add.existing(this.hitboxBancada, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.player, this.hitboxBancada, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxBancada, () => {}, null, this);

        //Cria uma hitbox invisível sofa
        this.hitboxSofa = this.add.zone(width * 0.15, height * 0.26, 500, 300).setOrigin(0.5); //285, 288
        this.physics.add.existing(this.hitboxSofa, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.player, this.hitboxSofa, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxSofa, () => {}, null, this);

        //Cria uma hitbox invisível roseira
        this.hitboxRoseira = this.add.zone(width * 0.65, height * 0.88, 1050, 230).setOrigin(0.5); //1250, 950
        this.physics.add.existing(this.hitboxRoseira, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.player, this.hitboxRoseira, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxRoseira, () => {}, null, this);

        //Cria uma hitbox invisível roseira
        this.hitboxcasaGato = this.add.zone(width * 0.65, height * 0.14, 200, 260).setOrigin(0.5); //1255,150
        this.physics.add.existing(this.hitboxcasaGato, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.player, this.hitboxcasaGato, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxcasaGato, () => {}, null, this);

        //Cria uma hitbox invisível pote
        this.hitboxpote = this.add.zone(width * 0.78, height * 0.16, 200, 85).setOrigin(0.5); //1500, 170
        this.physics.add.existing(this.hitboxpote, true);   //Dá física pra zona (static = true)
        this.physics.add.collider(this.player, this.hitboxpote, () => {}, null, this);
        this.physics.add.collider(this.pet, this.hitboxpote, () => {}, null, this);

        //=============== ROTEIRO ======================
        this.dialogo = [
            { nome: "Atendente", texto: "Bem vindos à primeira loja da Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre rações?" },
            { nome: nomeplayer, texto: "Com certeza! Estávamos ansiosos para vir conhecer mais sobre, afinal, não é todo dia que temos essa oportunidade." },
            { nome: "Atendente", texto: `Vejo que o(a) ${nomePet} parece com fome e cansaço. Fique tranquilo(a) que vocês vão poder experimentar muita ração ainda.` },
            { nome: nomePet, texto: somPet1 }, // Aqui entra o som dinâmico!
            { nome: "Atendente", texto: "Você já deve ter percebido a quantidade de rações diferentes que são ofertadas nas lojas, né? Mas você sabe dizer a diferença delas?", acao: "irParaMesa" },
            { nome: nomeplayer, texto: "Creio que o sabor, não?" }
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
            { nome: "Sistema", texto: `(${nomeplayer} acompanha o atendente até a cozinha...)`, acao: "irParaCozinha" }
        );

        this.linhaAtual = 0;

        //CAIXA DE TEXTO
        this.caixaTexto = this.add.text(958, 850, '', { //958, 850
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

        if (fala.acao === "irParaMesa") { //retirar se nao for utilizado
            console.log("AÇÃO PENDENTE: A atendente foi para trás da mesa.");
        }else if (fala.acao === "irParaCozinha") {
            this.physics.add.overlap(this.player, this.hitboxPorta, () => { //Overlap do player com a hitbox da porta
                this.scene.stop('hallCobasi');
                this.scene.start('loja');
            }, null, this);
        }
    }


    update() { 
        //retirar depois
        if (this.pertoDoNPC) {
            this.npc.setTint(0x999999);
        }else {
            this.npc.clearTint();
        }


        listeningControls(this.player, this.pet, this.keys);
    }
}