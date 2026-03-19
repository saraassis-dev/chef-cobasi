// Código feito na sprint 2
// Esse arquivo tem as cenas: selecaoPersonagem, selecaoPet, instrucoes e loading

class selecaoPersonagem extends Phaser.Scene {
    constructor() {
        super({ key: 'selecaoPersonagem' });
    }

    // Precarrega os assets
    preload() {
        this.load.image('fundoSelecao', 'assets/ambient/parados/selecao/cobasiEmbacada.png');

        this.load.image('mulherPretaSelecao', 'assets/Personagens/parados/mulherPretaSelecao.png');
        this.load.image('homemPretoSelecao', 'assets/Personagens/parados/homemPretoSelecao.png');
        this.load.image('mulherBrancaSelecao', 'assets/Personagens/parados/mulherBrancaSelecao.png');
        this.load.image('homemBrancoSelecao', 'assets/Personagens/parados/homemBrancoSelecao.png');

        this.load.image('textoPersonagem', 'assets/ambient/parados/selecao/selecionePersonagem.png');
        this.load.image('seta', 'assets/icons/seta.png');
    }

    // Cria os objetos e define as animações
    create() {
        const width = this.scale.width;   // largura do jogo
        const height = this.scale.height;  // altura do jogo

        // Fundo cobrindo toda a tela
        this.imagemFundo = this.add.image(0, 0, 'fundoSelecao')
            .setOrigin(0, 0)
            .setDisplaySize(width, height);

        // Título da tela de seleção
        this.add.image(width / 2, height * 0.09, 'textoPersonagem')
            .setOrigin(0.5, 0.5)
            .setScale(1);

        // Lista dos personagens com:
        // id = nome salvo no gameState / localStorage
        // key = nome da imagem carregada no preload
        const personagens = [
            { id: 'mulherPreta', key: 'mulherPretaSelecao' },
            { id: 'homemPreto', key: 'homemPretoSelecao' },
            { id: 'mulherBranca', key: 'mulherBrancaSelecao' },
            { id: 'homemBranco', key: 'homemBrancoSelecao' }
        ];

        this.indiceAtual = 0;

        // Input de texto para nome
        this.inputNomePlayer = this.add.dom(width / 2, height * 0.74).createFromHTML(`
            <input
            type="text" 
            name="nameField" 
            placeholder="Nome do personagem..." 
            class="input-container"
            autocomplete="off"
            >
        `).setScale(1);

        // Personagem da esquerda (fundo)
        this.spriteOpcaoEsquerda = this.physics.add
            .sprite(width * 0.18, height * 0.44, personagens[3].key)
            .setScale(0.3)
            .setAlpha(0.4);
        this.spriteOpcaoEsquerda.body.allowGravity = false;

        // Personagem central (selecionado)
        this.spriteOpcaoCentro = this.physics.add
            .sprite(width / 2, height * 0.44, personagens[0].key)
            .setScale(0.5);
        this.spriteOpcaoCentro.body.allowGravity = false;

        // Personagem da direita (fundo)
        this.spriteOpcaoDireita = this.physics.add
            .sprite(width * 0.81, height * 0.44, personagens[1].key)
            .setScale(0.3)
            .setAlpha(0.4);
        this.spriteOpcaoDireita.body.allowGravity = false;

        // Seta da esquerda (◄)
        const botaoEsquerda = this.add.text(width * 0.31, height * 0.44,
            '◄',
            {
                fontSize: '80px',
                fill: '#ffffff',
                // O 'border' do CSS
                stroke: '#000000',
                strokeThickness: 2,
            }
        )
            .setOrigin(0.5)
            .setScale(2)
            .setInteractive({ useHandCursor: true });

        // Para settar o "box-shadow: -4px 6px rgb(26, 25, 25)", é usado o Shadow nativo do Phaser:
        botaoEsquerda.setShadow(-3, 5, 'rgba(26, 25, 25, 1)', 0, false, true);

        // Eventos HOVER do botaoEsquerda --> over e out
        botaoEsquerda.on('pointerover', () => {
            botaoEsquerda.setScale(2.2);
            botaoEsquerda.setShadow(0);
        });
        botaoEsquerda.on('pointerout', () => {
            botaoEsquerda.setScale(2);
            botaoEsquerda.setShadow(-3, 5, 'rgba(26, 25, 25, 1)', 0, false, true);
        });

        // Seta da direita (►)
        const botaoDireita = this.add.text(width * 0.68, height * 0.44,
            '►',
            {
                fontSize: '80px',
                fill: '#ffffff',
                // O 'border' do CSS
                stroke: '#000000',
                strokeThickness: 2,
            }
        )
            .setOrigin(0.5)
            .setScale(2)
            .setInteractive({ useHandCursor: true });

        // Para settar o "box-shadow: -4px 6px rgb(26, 25, 25)", é usado o Shadow nativo do Phaser:
        botaoDireita.setShadow(3, 5, 'rgba(26, 25, 25, 1)', 0, false, true);

        // Eventos HOVER do botaoDireita --> over e out
        botaoDireita.on('pointerover', () => {
            botaoDireita.setScale(2.2);
            botaoDireita.setShadow(0);
        });
        botaoDireita.on('pointerout', () => {
            botaoDireita.setScale(2);
            botaoDireita.setShadow(3, 5, 'rgba(26, 25, 25, 1)', 0, false, true);
        });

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
        botaoEsquerda.on('pointerdown', rodarEsquerda);
        botaoDireita.on('pointerdown', rodarDireita);

        // Eventos de pressionar tecla
        this.input.keyboard.on('keydown-LEFT', rodarEsquerda);
        this.input.keyboard.on('keydown-RIGHT', rodarDireita);

        // Botão NEXT para confirmar a escolha
        this.botaoProximo = this.add.image(width * 0.81, height * 0.745, 'seta')
            .setInteractive({ useHandCursor: true })
            .setScale(0.7);
        this.botaoProximo.setTint(0xffffff);

        this.botaoProximo.on('pointerover', () => {
            this.botaoProximo.setScale(0.85);
        });

        this.botaoProximo.on('pointerout', () => {
            this.botaoProximo.setScale(0.7);
        });

        this.botaoProximo.on('pointerdown', () => {
            const nomeDigitado = this.inputNomePlayer.getChildByName('nameField').value;

            gameState.player = personagens[this.indiceAtual].id;
            gameState.playerName = nomeDigitado;
            localStorage.setItem('playerEscolhido', gameState.player);
            localStorage.setItem('nomePlayer', gameState.playerName);

            this.scene.stop('selecaoPersonagem');
            this.scene.start('selecaoPet');
        });

        // Efeito de piscar no botão avançar
        this.tweens.add({ targets: this.botaoProximo, alpha: 0.65, duration: 1500, yoyo: true, repeat: -1 });

        // Atualização inicial do carrossel
        this.atualizarCarrossel(personagens);
    }

    update() {
        const isInputValido = () => {
            const inputLimpo = this.inputNomePlayer.getChildByName('nameField').value.replace(/[^\p{L}\p{N}]/gu, '');
            return inputLimpo.length > 0;
        };

        const ativarBotaoProximo = () => {
            this.botaoProximo.setInteractive();
            this.botaoProximo.clearTint();
        };

        const desativarBotaoProximo = () => {
            this.botaoProximo.setTint(0xff0000);
            this.botaoProximo.disableInteractive();
        };

        if (isInputValido()) {
            if (this.botaoProximo.isTinted === true)
                ativarBotaoProximo();
        } else {
            desativarBotaoProximo();
        }
    }

    // Função que faz todos os personagens rodarem
    atualizarCarrossel(lista) {
        const total = lista.length;
        const idxEsq = (this.indiceAtual - 1 + total) % total;
        const idxDir = (this.indiceAtual + 1) % total;

        this.spriteOpcaoEsquerda.setTexture(lista[idxEsq].key);
        this.spriteOpcaoCentro.setTexture(lista[this.indiceAtual].key);
        this.spriteOpcaoDireita.setTexture(lista[idxDir].key);

        // Animação de "pulo" no personagem central
        this.tweens.add({
            targets: this.spriteOpcaoCentro,
            scale: 0.6,
            duration: 100,
            yoyo: true
        });
    }
}

class selecaoPet extends Phaser.Scene {
    constructor() {
        super({ key: 'selecaoPet' });
    }

    // Precarrega os assets
    preload() {
        this.load.image('fundoPet', 'assets/ambient/parados/selecao/cobasiEmbacada.png');
        this.load.image('gatoSelecao', 'assets/Personagens/parados/gatoSelecao.png');
        this.load.image('cachorroSelecao', 'assets/Personagens/parados/cachorroSelecao.png');
        this.load.image('textoPet', 'assets/ambient/parados/selecao/selecionePet.png');
        this.load.image('seta', 'assets/icons/seta.png');
    }

    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        // Fundo cobrindo toda a tela
        this.add.image(0, 0, 'fundoPet')
            .setDisplaySize(width, height)
            .setOrigin(0, 0);

        // Título "Selecione seu pet"
        this.add.image(width / 2, height * 0.09, 'textoPet').setOrigin(0.5, 0.5).setScale(1);

        // Configuracao dos Pets com posições proporcionais
        const dadosPets = [
            { id: 'cachorro', key: 'cachorroSelecao', x: width * 0.34 },
            { id: 'gato', key: 'gatoSelecao', x: width * 0.66 }
        ];

        this.indiceAtual = 0;
        this.petsSprites = [];

        // Campo de texto para nome do pet
        this.inputNomePet = this.add.dom(width / 2, height * 0.74).createFromHTML(`
            <input 
            type="text" 
            name="nameField" 
            placeholder="Nome do pet..." 
            class="input-container"
            autocomplete="off"
            >
        `).setScale(1);

        // Cria os sprites dos pets
        dadosPets.forEach((pet, index) => {
            let sprite = this.physics.add.sprite(pet.x, height * 0.44, pet.key);
            sprite.setInteractive({ useHandCursor: true });
            sprite.body.allowGravity = false;

            sprite.petIndex = index;

            // EVENTO de clique no pet (seleção)
            sprite.on('pointerdown', () => {
                this.indiceAtual = sprite.petIndex;
                this.atualizarDestaque();
            });

            this.petsSprites.push(sprite);
        });

        // Botão para avançar para a próxima cena
        this.botaoProximo = this.add.image(width * 0.81, height * 0.74, 'seta')
            .setInteractive({ useHandCursor: true })
            .setScale(0.7);

        this.botaoProximo.on('pointerover', () => {
            this.botaoProximo.setScale(0.85);
        });

        this.botaoProximo.on('pointerout', () => {
            this.botaoProximo.setScale(0.7);
        });

        this.botaoProximo.on('pointerdown', () => {
            const nomeDigitado = this.inputNomePet.getChildByName('nameField').value;

            const selecionado = dadosPets[this.indiceAtual];
            gameState.pet = selecionado.id;
            gameState.petName = nomeDigitado;
            localStorage.setItem('petEscolhido', gameState.pet);
            localStorage.setItem('nomePet', gameState.petName);

            this.scene.stop('selecaoPet');
            this.scene.start('miniGame');
        });

        // Efeito de piscar no botão avançar
        this.tweens.add({
            targets: this.botaoProximo, alpha: 0.5, duration: 1500, yoyo: true, repeat: -1
        });

        // Atualização inicial da lista de pets
        this.atualizarDestaque();
    }

    update() {
        const isInputValido = () => {
            const inputLimpo = this.inputNomePet.getChildByName('nameField').value.replace(/[^\p{L}\p{N}]/gu, '');
            return inputLimpo.length > 0;
        };

        const ativarBotaoProximo = () => {
            this.botaoProximo.setInteractive();
            this.botaoProximo.clearTint();
        };

        const desativarBotaoProximo = () => {
            this.botaoProximo.setTint(0xff0000);
            this.botaoProximo.disableInteractive();
        };

        if (isInputValido()) {
            if (this.botaoProximo.isTinted === true)
                ativarBotaoProximo();
        } else {
            desativarBotaoProximo();
        }
    }

    // Função para atualizar o destaque visual do pet selecionado
    atualizarDestaque() {
        this.petsSprites.forEach((sprite, index) => {
            if (index === this.indiceAtual) {
                sprite.setScale(1.7);
                sprite.clearTint();

                this.tweens.add({
                    targets: sprite, scale: 1.4, duration: 100, yoyo: true
                });
            } else {
                sprite.setScale(1);
                sprite.setTint(0x444444);
            }
        });
    }
}

class loading extends Phaser.Scene {
    constructor() {
        super({ key: 'loading' });
    }

    preload() {
        this.load.image('fundo', 'assets/ambient/parados/selecao/cobasiEmbacada.png');
        this.load.image('logo', 'assets/icons/logoCobasi.png');
    }

    create() {
        // Padrao do tamanho da tela 1920x1080
        const { width, height } = this.scale;

        // Salva a imagem na variável 'fundo'
        this.add.image(0, 0, 'fundo').setDisplaySize(width, height).setOrigin(0, 0);

        // Carrega a logo do jogo
        this.add.image(width / 2, height / 2, 'logo').setScale(0.9);

        // Coloca texto escrito "carregando..."
        this.add.text(width / 2, height * 0.9, 'Carregando...', {
            fontSize: '50px',
            fill: '#ffffff',
            fontFamily: 'pixel-font'
        }).setOrigin(0.5);

        // Depois de 2 segundos a cena para e troca para a próxima
        this.time.delayedCall(2000, () => {
            this.scene.stop('loading');
            this.scene.start('telaInicial');
        });
    }
}