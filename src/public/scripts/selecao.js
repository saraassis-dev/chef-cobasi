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

        // Chat mandou colocar isso pois meu codigo nao estava rodando 
        this.inputNome = this.add.dom(958, 800).createFromHTML(`
            <input type="text" name="nameField" placeholder="Nome do personagem" 
            style="width: 600px; height: 50px; padding: 5px; font-size: 32px; 
            border: 2px solid #ffffff; text-align: center; font-family: 'Arcade game';">
        `);

        // Personagem que vem da esquerda (fundo)
        this.spriteEsq = this.physics.add.sprite(350, 473, 'HomPr').setScale(0.3).setAlpha(0.4); // posicionamento, proporcao e transparencia do personagem da esquerda
        this.spriteEsq.body.allowGravity = false; // impede que seja afetado pela gravidade
        
        // Personagem central (selecionado)
        this.spriteCentro = this.physics.add.sprite(958, 473, 'MuPr').setScale(0.5); // posicionamento e proporcao do personagem central
        this.spriteCentro.body.allowGravity = false; // impede que seja afetado pela gravidade

        // Personagem que vem da direita (fundo)
        this.spriteDir = this.physics.add.sprite(1550, 473, 'HomBr').setScale(0.3).setAlpha(0.4); // posicionamento, proporcao e transparencia do personagem da direita
        this.spriteDir.body.allowGravity = false; // impede que seja afetado pela gravidade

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

    update() {

    }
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
        this.add.image(958, 473, 'fundo'); // carrega a tela de fundo centralizada
        this.add.image(958, 100, 'pet').setOrigin(0.5, 0.5).setScale(2); // carrega o título da tela de seleção de pets

        // Configuracao dos Pets com posições fixas
        const dadosPets = [
            { id: 'knight_dog', key: 'dog', x: 646 },
            { id: 'knight_cat', key: 'cat', x: 1270 }
        ];
        
        this.indiceAtual = 0; // Começa com o Dog selecionado
        this.petsSprites = []; // Armazena os sprites dos pets para fácil acesso

        // MESMA COISA DA PRIMEIRA COISA, COLOQUEI PORQUE O CHAT MANDOU 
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
            
            sprite.petIndex = index; // NAO SEI PORQUE TEM ISSO TBM, MAS O CHAT MANDOU COLOCAR ENTÃO DEIXEI AQUI

            // Evento de clique para selecionar o pet
            sprite.on('pointerdown', () => {
                this.indiceAtual = sprite.petIndex; // Atualiza para o índice deste sprite específico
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
            
            // Validação para garantir que o nome do pet não esteja vazio
            if (nomeDigitado === "") {
                alert("Por favor, digite um nome para seu pet!");
                return;
            }

            // Salva o pet escolhido e o nome digitado no localStorage para usar na próxima cena
            const selecionado = dadosPets[this.indiceAtual];
            localStorage.setItem('petEscolhido', selecionado.id);
            localStorage.setItem('nomePet', nomeDigitado);
            this.scene.start('instrucoes'); // Vai para a próxima cena (instruções)
            
            console.log(`Pet Escolhido: ${selecionado.id}`);
        });

        // Efeito de piscar no NEXT
        this.tweens.add({
            targets: btnStart,
            alpha: 0,
            duration: 1500,
            yoyo: true,
            repeat: -1
        });

        // Executa o destaque inicial
        this.atualizarDestaque();
    }

    // Função para atualizar o destaque visual dos pets (selecionado vs não selecionado)
    atualizarDestaque() {
        this.petsSprites.forEach((sprite, index) => {
            if (index === this.indiceAtual) {

                sprite.setScale(2.9); 
                sprite.clearTint();
                
                // Animação de "pulo" ao selecionar 
                this.tweens.add({
                    targets: sprite,
                    scale: 1.4,
                    duration: 100,
                    yoyo: true
                })

            } else {
                
                // Pet não selecionado: Menor e escurecido
                sprite.setScale(2.4);
                sprite.setTint(0x444444); 
            }
        });
    }

    update() {

    }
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
        this.add.image(958, 473, 'inst'); // carrega a tela de instruções centralizada

        const seta = this.add.sprite(1650, 700, 'seta').setOrigin(0.5, 0.5).setScale(0.7); // cria o botão de iniciar
        this.tweens.add({       // Animação de flutuação do botão
            targets: seta,
            y: 720,  // move o botão para cima
            duration: 1000,  // 1.5 segundos
            repeat: -1,  // repetir infinitas vezes
            yoyo: true,  // volta para a posição original 
            ease: 'Sine.inOut'  // movimento suave
        });
        // tornar o botão "clicável" com hitbox que respeita cantos arredondados
        seta.setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 16 });

        seta.on('pointerover', () => { // mouse passou por cima do botão
            seta.setTint(0x999999); // aplica tom cinza ao passar o mouse
        });

        seta.on('pointerout', () => { // mouse saiu de cima
            seta.clearTint(); // volta ao normal
        });

        seta.on('pointerdown', () => {  // clicou no botão
            this.scene.stop('telaInicial'); // para a cena de início
            this.scene.start('loading')
        });


    }

    update() {
    }

}

class loading extends Phaser.Scene {
     constructor() {
        super({ key: 'loading' });
    }

    preload() {
        this.load.image('tela', 'assets/ambient/logodojogo.png');

    }

    create() {
        this.add.image(958, 473, 'tela');// carrega a tela de fundo centralizada

        this.add.text(958, 850, 'Loading...', {
            fontSize: '64px',
            fill: '#000000',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

    }

    update() {

    }
}