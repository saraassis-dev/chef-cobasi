

class selecaoPersonagem extends Phaser.Scene {
    constructor() {
        super({ key: 'selecaoPersonagem' });
    }
    

    preload() {
        this.load.image('subs', 'assets/ambient/fun.png');
        this.load.image('blue', 'assets/ambient/azul.png');
        this.load.image('green', 'assets/ambient/green.png');
        this.load.image('red', 'assets/ambient/red.png');
        this.load.image('yel', 'assets/ambient/yellow.png');
    }

    create() {
        this.add.image(400, 300, 'subs').setScale(5);

        const personagens = [
            { id: 'knight_blue', key: 'blue' },
            { id: 'knight_red',  key: 'red' },
            { id: 'knight_yel',  key: 'yel' },
            { id: 'knight_green', key: 'green' }
        ];
        
        this.indiceAtual = 0;

        // --- Título e Input ---
        this.add.text(400, 100, 'Seleção de personagens', {
            fontSize: '32px',
            fill: '#fff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        this.inputNome = this.add.dom(400, 60).createFromHTML(`
            <input type="text" name="nameField" placeholder="Nome do personagem" 
            style="width: 200px; height: 30px; padding: 5px; font-size: 18px; 
            border: 2px solid #000; text-align: center; font-family: 'Arial';">
        `);

        // --- Sprites dos Personagens (A Fila) ---
        // Personagem que vem da esquerda (fundo) - usar physics para mostrar hitbox
        this.spriteEsq = this.physics.add.sprite(250, 300, '').setScale(1.2).setAlpha(0.4);
        this.spriteEsq.body.allowGravity = false;
        this.spriteEsq.setImmovable(true);
        
        // Personagem selecionado (frente)
        this.spriteCentro = this.physics.add.sprite(400, 300, '').setScale(2);
        this.spriteCentro.body.allowGravity = false;
        this.spriteCentro.setImmovable(true);

        // Personagem que vem da direita (fundo)
        this.spriteDir = this.physics.add.sprite(550, 300, '').setScale(1.2).setAlpha(0.4);
        this.spriteDir.body.allowGravity = false;
        this.spriteDir.setImmovable(true);

        // --- Controles Visuais (Setas) ---
        const btnEsquerda = this.add.text(150, 300, '◄', { fontSize: '64px', fill: '#b042ff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        const btnDireita = this.add.text(650, 300, '►', { fontSize: '64px', fill: '#b042ff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        // --- Controles de Teclado ---
        this.teclado = this.input.keyboard.createCursorKeys();

        // --- Lógica de Rotação ---
        const rodarDireita = () => {
            this.indiceAtual = (this.indiceAtual + 1) % personagens.length;
            this.atualizarCarrossel(personagens);
        };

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

        // --- Botão Next ---
        const btnNext = this.add.text(650, 530, 'NEXT', { fontSize: '28px', fill: '#fff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        btnNext.on('pointerdown', () => {
            const nomeDigitado = this.inputNome.getChildByName('nameField').value;
            if (nomeDigitado.trim() === "") {
                alert("Por favor, digite um nome!");
                return;
            }
            localStorage.setItem('personagemEscolhido', personagens[this.indiceAtual].id);
            localStorage.setItem('nomePersonagem', nomeDigitado);
            this.scene.start('selecaoPet');
        });

        // Efeito visual no botão
        this.tweens.add({ targets: btnNext, alpha: 0, duration: 1500, yoyo: true, repeat: -1 });

        // Inicializa a posição inicial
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

        // Animação suave de escala para o personagem que entra no centro
        this.tweens.add({
            targets: this.spriteCentro,
            scale: 2.2,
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

    preload() {
        this.load.image('subs', 'assets/ambient/fun.png');
        this.load.image('dragao', 'assets/ambient/dragao.png');
        this.load.image('monstro', 'assets/ambient/monstro].png');
    }

    create() {
        this.add.image(400, 300, 'subs').setScale(5);

        // Configuração dos Pets com posições fixas
        const dadosPets = [
            { id: 'knight_dragao', key: 'dragao', x: 280 },
            { id: 'knight_monstro', key: 'monstro', x: 520 }
        ];
        
        this.indiceAtual = 0; // Começa com o Dragão selecionado
        this.petsSprites = [];

        // Título da tela
        this.add.text(400, 100, 'Seleção de pets', {
            fontSize: '32px',
            fill: '#fff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // Input de Nome
        this.inputNome = this.add.dom(400, 60).createFromHTML(`
            <input type="text" name="nameField" placeholder="Nome do pet" 
            style="width: 200px; height: 30px; padding: 5px; font-size: 18px; 
            border: 2px solid #000; text-align: center; font-family: 'Arial';">
        `);

        // Criar os sprites
        dadosPets.forEach((pet, index) => {
            let sprite = this.physics.add.sprite(pet.x, 300, pet.key);
            sprite.setInteractive({ useHandCursor: true });
            sprite.body.allowGravity = false;
            sprite.setImmovable(true);
            // Ajusta o corpo para seguir o contorno do sprite (centralizado)
            // inicializa uma escala de hitbox (1 = igual ao display)
            
            // Armazenamos o índice dentro do próprio sprite para não haver erro de referência
            sprite.petIndex = index;

            sprite.on('pointerdown', () => {
                this.indiceAtual = sprite.petIndex; // Atualiza para o índice deste sprite específico
                this.atualizarDestaque();
            });

            this.petsSprites.push(sprite);
        });

        // Botão NEXT
        const btnStart = this.add.text(650, 530, 'NEXT', { fontSize: '28px', fill: '#fff' })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        btnStart.on('pointerdown', () => {
            const campoInput = this.inputNome.getChildByName('nameField');
            const nomeDigitado = campoInput.value.trim();
            
            if (nomeDigitado === "") {
                alert("Por favor, digite um nome para seu pet!");
                return;
            }

            const selecionado = dadosPets[this.indiceAtual];
            localStorage.setItem('petEscolhido', selecionado.id);
            localStorage.setItem('nomePet', nomeDigitado);
            
            console.log(`Pet Escolhido: ${selecionado.id}`);
            // this.scene.start('fase1'); 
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

    atualizarDestaque() {
        this.petsSprites.forEach((sprite, index) => {
            if (index === this.indiceAtual) {
                // Pet Selecionado: Maior e com cor normal
                sprite.setScale(1.0); 
                sprite.clearTint();
                
                // Animação de "pulo" ao selecionar (teu modelo de feedback)
                this.tweens.add({
                    targets: sprite,
                    scale: 1.1,
                    duration: 100,
                    yoyo: true
                });
                // Atualiza o tamanho do corpo após mudança de escala
                if (sprite.body && sprite.displayWidth && sprite.displayHeight) {
                    sprite.body.setSize(sprite.displayWidth, sprite.displayHeight, true);
                }
            } else {
                // Pet não selecionado: Menor e escurecido
                sprite.setScale(0.7);
                sprite.setTint(0x444444); // Fica cinza escuro
                // Atualiza o corpo para nova escala menor
                if (sprite.body && sprite.displayWidth && sprite.displayHeight) {
                    sprite.body.setSize(sprite.displayWidth, sprite.displayHeight, true);
                }
            }
        });
    }

    update() {

    }
}
