// Código TESTE - não é necessário para o jogo no momento -- feito na sprint 2


class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        // Nao temos os assets para essa cena ainda, mas quando tivermos é só descomentar
        // this.load.image('fundoHall', 'assets/ambient/fundo_hall.png');
        // this.load.image('npcAtendente', 'assets/ambient/atendente.png');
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

        //DESENHANDO A TELA
        // this.add.image(958, 473, 'fundoHall').setOrigin(0.5, 0.5);
        // this.npc = this.add.image(958, 473, 'npcAtendente');

        //ROTEIRO 
        this.dialogo = [
            { nome: "Atendente", texto: "Bem vindos à primeira loja Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre rações?" },
            { nome: nomeJogador, texto: "Com certeza! Estávamos ansiosos para vir conhecer mais sobre, afinal, não é todo dia que temos essa oportunidade." },
            { nome: "Atendente", texto: `Vejo que o(a) ${nomePet} parece com fome e cansaço. Fique tranquila que vocês vão poder experimentar muita ração ainda.` },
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

        // 6. INTERAÇÃO E CLIQUES
        let mouseNoNPC = false;

        this.npc.setInteractive({ useHandCursor: true });

        this.npc.on('pointerover', () => {
            this.npc.setTint(0x999999);
            mouseNoNPC = true;
        });

        this.npc.on('pointerout', () => {
            this.npc.clearTint();
            mouseNoNPC = false;
        });

        let teclaInteracao = this.input.keyboard.addKey('E');

        teclaInteracao.on('down', () => {
            if (mouseNoNPC === true) {

                if (!this.caixaTexto.visible) {
                    this.linhaAtual = 0;
                    this.atualizarTextoEChecarAcoes();
                    this.caixaTexto.setVisible(true);
                }
                else {
                    this.linhaAtual++;

                    if (this.linhaAtual < this.dialogo.length) {
                        this.atualizarTextoEChecarAcoes();
                    } else {
                        this.caixaTexto.setVisible(false);
                    }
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

    update() { }
}