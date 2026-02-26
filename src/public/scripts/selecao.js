class selecaoPersonagem extends Phaser.Scene {
    constructor() {
        super({ key: 'selecaoPersonagem' });
    }
    
    // Precarrega os assets
    preload() {
        this.load.image('fundo', 'assets/ambient/fundo_escolha_personagens.png');
        this.load.image('MuPr', 'assets/ambient/mulher.preta.png');
        this.load.image('HomPr', 'assets/ambient/homem.preto.png');
        this.load.image('MuBr', 'assets/ambient/mulher.branca.png');
        this.load.image('HomBr', 'assets/ambient/homem.branco.png');
        this.load.image('persona', 'assets/ambient/selecione_personagem.png'); 
    }

    // Cria os objetos e define as animações
    create() {
        this.add.image(958, 473, 'fundo').setScale(1);// carrega a tela de fundo centralizada
        this.add.image(958, 100, 'persona').setOrigin(0.5, 0.5).setScale(2); // carrega o título da tela de seleção de personagens

        const personagens = [ // Configurações dos personagens com IDs e chaves de textura
            { id: 'knight_MuPr', key: 'MuPr' },
            { id: 'knight_HomPr',  key: 'HomPr' },
            { id: 'knight_MuBr',  key: 'MuBr' },
            { id: 'knight_HomBr', key: 'HomBr'}
        ];
        
        this.indiceAtual = 0; // Controla qual personagem está no centro (selecionado)

        this.inputNome = this.add.dom(958, 800).createFromHTML(`
            <input type="text" name="nameField" placeholder="Nome do personagem" 
            style="width: 600px; height: 50px; padding: 5px; font-size: 32px; 
            border: 2px solid #ffffff; text-align: center; font-family: 'Arcade game';">
        `);

        // Personagem que vem da esquerda (fundo)
        this.spriteEsq = this.physics.add.sprite(350, 473, 'HomPr').setScale(0.3).setAlpha(0.4); 
        this.spriteEsq.body.allowGravity = false; 
        
        // Personagem central (selecionado)
        this.spriteCentro = this.physics.add.sprite(958, 473, 'MuPr').setScale(0.5); 
        this.spriteCentro.body.allowGravity = false; 

        // Personagem que vem da direita (fundo)
        this.spriteDir = this.physics.add.sprite(1550, 473, 'HomBr').setScale(0.3).setAlpha(0.4); 
        this.spriteDir.body.allowGravity = false; 

        // Configuracoes da seta da esquerda (◄) 
        const btnEsquerda = this.add.text(600, 473, '◄', { fontSize: '80px', fill: '#ffffff' })
            .setOrigin(0.5) 
            .setInteractive({ useHandCursor: true });

        // Configuracoes da seta da direita (►)
        const btnDireita = this.add.text(1300, 473, '►', { fontSize: '80px', fill: '#ffffff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        // Configurações do teclado para setas esquerda e direita
        this.teclado = this.input.keyboard.createCursorKeys();

        // Funcao para rodar os personagens para a direita (próximo)
        const rodarDireita = () => {
            this.indiceAtual = (this.indiceAtual + 1) % personagens.length;
            this.atualizarCarrossel(personagens);
        };

        // Funcao para rodar os personagens para a esquerda (anterior)
        const rodarEsquerda = () => {
            this.indiceAtual = (this.indiceAtual - 1 + personagens.length) % personagens.length;
            this.atualizarCarrossel(personagens);
        };

        // Eventos de clique nas setas da tela
        btnEsquerda.on('pointerdown', rodarEsquerda);
        btnDireita.on('pointerdown', rodarDireita);

        // Eventos de pressionar tecla (apenas uma vez por toque)
        this.input.keyboard.on('keydown-LEFT', rodarEsquerda);
        this.input.keyboard.on('keydown-RIGHT', rodarDireita);

        // Botão NEXT para confirmar a escolha do personagem
        const btnNext = this.add.text(1700, 800, 'PRÓXIMO', { fontSize: '64px', fill: '#ffffff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        // Evento de clique no botão NEXT
        btnNext.on('pointerdown', () => {
            const nomeDigitado = this.inputNome.getChildByName('nameField').value;
            
            // Validação para garantir que o nome não esteja vazio
            if (nomeDigitado.trim() === "") {
                alert("Por favor, digite um nome!");
                return;
            }

            // Salva o personagem escolhido e o nome digitado no localStorage para usar na próxima cena
            localStorage.setItem('personagemEscolhido', personagens[this.indiceAtual].id);
            localStorage.setItem('nomePersonagem', nomeDigitado);
            this.scene.start('selecaoPet'); // Vai para a próxima cena (seleção de pet)
        });

        // Efeito de piscar no botão NEXT
        this.tweens.add({ targets: btnNext, alpha: 0, duration: 1500, yoyo: true, repeat: -1 });

        // Executa a atualização inicial para mostrar o personagem correto no centro
        this.atualizarCarrossel(personagens);
    }

    // Função que faz todos os personagens rodarem
    atualizarCarrossel(lista) {
        const total = lista.length;
        const idxEsq = (this.indiceAtual - 1 + total) % total;
        const idxDir = (this.indiceAtual + 1) % total;

        // Atualiza as texturas de todos ao mesmo tempo
        this.spriteEsq.setTexture(lista[idxEsq].key);
        this.spriteCentro.setTexture(lista[this.indiceAtual].key);
        this.spriteDir.setTexture(lista[idxDir].key);

        // Animação de "pulo" no personagem central ao atualizar o carrossel
        this.tweens.add({
            targets: this.spriteCentro,
            scale: 0.6,
            duration: 100,
            yoyo: true
        });
    }

    update() {}
}

class selecaoPet extends Phaser.Scene {
    constructor() {
        super({ key: 'selecaoPet' });
    }

    //Precarrega os assets
    preload() {
        this.load.image('fundo', 'assets/ambient/fundo_escolha_personagens.png');
        this.load.image('dog', 'assets/ambient/dog.png');
        this.load.image('cat', 'assets/ambient/cat.png');
        this.load.image('pet', 'assets/ambient/selecionepet.png');
    }

    // Cria os objetos e define as animações
    create() {
        this.add.image(958, 473, 'fundo'); 
        this.add.image(958, 100, 'pet').setOrigin(0.5, 0.5).setScale(2); 

        // Configuracao dos Pets com posições fixas
        const dadosPets = [
            { id: 'knight_dog', key: 'dog', x: 646 },
            { id: 'knight_cat', key: 'cat', x: 1270 }
        ];
        
        this.indiceAtual = 0; // Começa com o Dog selecionado
        this.petsSprites = []; 

        this.inputNome = this.add.dom(958, 800).createFromHTML(`
            <input type="text" name="nameField" placeholder="Nome do pet" 
            style="width: 600px; height: 50px; padding: 5px; font-size: 32px; 
            border: 2px solid #ffffff; text-align: center; font-family: 'Arcade game';">
        `);

        // Cria os sprites dos pets e adiciona interatividade
        dadosPets.forEach((pet, index) => {
            let sprite = this.physics.add.sprite(pet.x, 473, pet.key);
            sprite.setInteractive({ useHandCursor: true });
            sprite.body.allowGravity = false;
            
            sprite.petIndex = index; 

            // Evento de clique para selecionar o pet
            sprite.on('pointerdown', () => {
                this.indiceAtual = sprite.petIndex; 
                this.atualizarDestaque();
            });

            this.petsSprites.push(sprite); 
        });

        // Botão NEXT para confirmar a escolha do pet
        const btnStart = this.add.text(1700, 800, 'PRÓXIMO', { fontSize: '64px', fill: '#fff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        // Evento de clique no botão NEXT
        btnStart.on('pointerdown', () => {
            const campoInput = this.inputNome.getChildByName('nameField');
            const nomeDigitado = campoInput.value.trim();
            
            // Validação
            if (nomeDigitado === "") {
                alert("Por favor, digite um nome para seu pet!");
                return;
            }

            // Salva o pet escolhido
            const selecionado = dadosPets[this.indiceAtual];
            localStorage.setItem('petEscolhido', selecionado.id);
            localStorage.setItem('nomePet', nomeDigitado);
            this.scene.start('instrucoes'); 
            
            console.log(`Pet Escolhido: ${selecionado.id}`);
        });

        // Efeito de piscar no NEXT
        this.tweens.add({
            targets: btnStart, alpha: 0, duration: 1500, yoyo: true, repeat: -1
        });

        // Executa o destaque inicial
        this.atualizarDestaque();
    }

    // Função para atualizar o destaque visual dos pets
    atualizarDestaque() {
        this.petsSprites.forEach((sprite, index) => {
            if (index === this.indiceAtual) {
                sprite.setScale(2.9); 
                sprite.clearTint();
                
                // Animação de "pulo" ao selecionar 
                this.tweens.add({
                    targets: sprite, scale: 1.4, duration: 100, yoyo: true
                });
            } else {
                // Pet não selecionado: Menor e escurecido
                sprite.setScale(2.4);
                sprite.setTint(0x444444); 
            }
        });
    }

    update() {}
}

class instrucoes extends Phaser.Scene {
     constructor() {
        super({ key: 'instrucoes' });
    }
    
    // Precarrega os assets
    preload() {
        this.load.image('inst', 'assets/ambient/mecânica_certa.png');    
        this.load.image('seta', 'assets/ambient/seta.png');   
    }

    // Cria os objetos e define as animações
    create() {
        this.add.image(958, 473, 'inst'); 

        const seta = this.add.sprite(1650, 700, 'seta').setOrigin(0.5, 0.5).setScale(0.7); 
        this.tweens.add({       
            targets: seta,
            y: 720,  
            duration: 1000,  
            repeat: -1,  
            yoyo: true,  
            ease: 'Sine.inOut'  
        });
        
        seta.setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 16 });

        seta.on('pointerover', () => { 
            seta.setTint(0x999999); 
        });

        seta.on('pointerout', () => { 
            seta.clearTint(); 
        });

        seta.on('pointerdown', () => {  
            // Se 'telaInicial' for uma cena antiga sua rodando no fundo, ok parar ela.
            this.scene.stop('telaInicial'); 
            this.scene.start('loading'); // Vai para o Loading!
        });
    }

    update() {}
}

class loading extends Phaser.Scene {
     constructor() {
        super({ key: 'loading' });
    }

    preload() {
        this.load.image('tela', 'assets/ambient/logodojogo.png');
    }

    create() {
        this.add.image(958, 473, 'tela');

        this.add.text(958, 850, 'Loading...', {
            fontSize: '64px',
            fill: '#000000',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // ==========================================
        // MÁGICA DA TRANSIÇÃO
        // Espera 3 segundos (3000 ms) e vai para o Hall!
        // ==========================================
        this.time.delayedCall(3000, () => {
            this.scene.start('hallCobasi');
        });
    }

    update() {}
}

// ==========================================
// A NOVA CENA (INSERIDA LOGO APÓS O LOADING)
// ==========================================
class hallCobasi extends Phaser.Scene {
    constructor() {
        super({ key: 'hallCobasi' });
    }

    preload() {
        // ATENÇÃO: Coloquei o caminho das imagens como texto para não dar erro de variável.
        // Ajuste 'assets/ambient/fundo_hall.png' para o local correto das suas imagens!
        this.load.image('fundoHall', 'assets/ambient/fundo_hall.png');
        this.load.image('npcAtendente', 'assets/ambient/atendente.png');
    }

    create() {
        // 1. FUNDO DA LOJA (Ajustei para as coordenadas 958, 473 para ficar igual às suas outras telas!)
        this.add.image(958, 473, 'fundoHall').setOrigin(0.5, 0.5);

        // 2. O NPC (A Atendente) - Ajuste a posição X e Y dela como preferir
        this.npc = this.add.image(958, 473, 'npcAtendente'); 

        // 3. O ROTEIRO DE DIÁLOGO
        this.dialogo = [
            { nome: "Atendente", texto: "Bem vindos à primeira loja Cobasi! Fico feliz que vieram! Preparados para conhecer um pouco mais sobre rações?" },
            { nome: "Você", texto: "Com certeza! Estávamos ansiosos para vir conhecer mais sobre, afinal, não é todo dia que temos essa oportunidade." },
            { nome: "Atendente", texto: "Vejo que o pet de vocês parece faminto e cansado. Fique tranquila que vocês vão poder experimentar muita ração ainda." },
            { nome: "Pet", texto: "Au!" },
            { nome: "Atendente", texto: "Você já deve ter percebido a quantidade de rações diferentes que são ofertadas nas lojas, né? Mas você sabe dizer a diferença delas?", acao: "irParaMesa" },
            { nome: "Você", texto: "Creio que o sabor, não?" },
            { nome: "Atendente", texto: "Também, mas devido ao sistema biológico diferente dos gatos e cachorros, a composição das rações afeta diretamente na palatabilidade, digestibilidade e absorção de energia." },
            { nome: "Atendente", texto: "Venha, vamos ver este processo na prática!!" },
            { nome: "Pet", texto: "Au au!" },
            { nome: "Atendente", texto: "Pois bem, sigam-me, por favor." },
            { nome: "Sistema", texto: "(Você acompanha o atendente até a cozinha...)", acao: "irParaCozinha" }
        ];
        this.linhaAtual = 0;

        // Caixa de texto preta com letras brancas (Centralizada na parte inferior)
        this.caixaTexto = this.add.text(958, 850, '', {
            fontSize: '32px', fill: '#ffffff', backgroundColor: '#000000',
            padding: { x: 20, y: 20 }, align: 'left', wordWrap: { width: 1200 }
        }).setOrigin(0.5);
        this.caixaTexto.setVisible(false);

        // 4. LÓGICA: CURSOR É O JOGADOR + TECLA E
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

    // 5. FUNÇÃO PARA ATUALIZAR O TEXTO E RODAR AÇÕES PENDENTES
    atualizarTextoEChecarAcoes() {
        let fala = this.dialogo[this.linhaAtual];
        this.caixaTexto.setText(fala.nome + ": " + fala.texto);

        if (fala.acao === "irParaMesa") {
            console.log("AÇÃO PENDENTE: A atendente foi para trás da mesa.");
            // FUTURO: this.npc.setPosition(x, y); 
        } 
        else if (fala.acao === "irParaCozinha") {
            console.log("AÇÃO PENDENTE: Carregando a cena da Cozinha...");
            // FUTURO: this.scene.start('cenaCozinha'); 
        }
    }

    update() {}
}