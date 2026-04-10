// Código feito na sprint 2
// Esse arquivo tem as cenas: selecaoPersonagem, selecaoPet, instrucoes e loading

class selecaoPersonagem extends Phaser.Scene {
    constructor() {
        super({ key: 'selecaoPersonagem' });
    }

    // Precarrega os assets
    preload() {
        motrarLoadingEnquantoImagensNaoCarregam(this);

        this.load.image('fundoSelecao', 'assets/ambient/parados/selecao/cobasiEmbacada.png');

        this.load.image('mulherPretaSelecao', 'assets/personagens/parados/mulherPretaSelecao.png');
        this.load.image('homemPretoSelecao', 'assets/personagens/parados/homemPretoSelecao.png');
        this.load.image('mulherBrancaSelecao', 'assets/personagens/parados/mulherBrancaSelecao.png');
        this.load.image('homemBrancoSelecao', 'assets/personagens/parados/homemBrancoSelecao.png');

        this.load.image('textoPersonagem', 'assets/ambient/parados/selecao/selecionePersonagem.png');
        this.load.image('seta', 'assets/icons/seta.png');
    }

    // Cria os objetos e define as animações
    create() {
        // Cancela a transição se já tiver sido iniciada (proteção contra bugs de clique rápido)
        this.transicaoIniciada = false;

        const width = this.scale.width;   // largura do jogo
        const height = this.scale.height;  // altura do jogo

        Som.tocarLoja();

        // Garante que a letra E continue disponível para os inputs HTML mesmo após reiniciar o jogo
        this.input.keyboard.removeCapture('E');
        this.input.keyboard.removeCapture('W');
        this.input.keyboard.removeCapture('A');
        this.input.keyboard.removeCapture('S');
        this.input.keyboard.removeCapture('D');

        // Fundo cobrindo toda a tela
        this.imagemFundo = this.add.image(0, 0, 'fundoSelecao')
            .setOrigin(0, 0)
            .setDisplaySize(width, height);

        // Título da tela de seleção
        this.add.image(width / 2, height * 0.09, 'textoPersonagem')
            .setOrigin(0.5, 0.5)
            .setScale(1);

        // Lista dos personagens com:
        // id = nome salvo no gameState
        // key = nome da imagem carregada no preload
        const personagens = [
            { id: 'mulherPreta', key: 'mulherPretaSelecao' },
            { id: 'homemPreto', key: 'homemPretoSelecao' },
            { id: 'mulherBranca', key: 'mulherBrancaSelecao' },
            { id: 'homemBranco', key: 'homemBrancoSelecao' }
        ];

        this.indiceAtual = 0;

        // Campo DOM para digitar o nome do player
        // Input de texto para nome
        this.inputNomePlayer = this.add.dom(width / 2, height * 0.74).createFromHTML(`
            <input
            type="text"
            maxlength="20"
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
                fontFamily: 'pixel-font',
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
                fontFamily: 'pixel-font',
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

        botaoEsquerda.on('pointerdown', () => {
            AudioManager.tocarEfeito('assets/sons/clickBotao.mp3');
        });

        botaoDireita.on('pointerdown', () => {
            AudioManager.tocarEfeito('assets/sons/clickBotao.mp3');
        });

        // Eventos de pressionar tecla
        this.input.keyboard.on('keydown-LEFT', rodarEsquerda);
        this.input.keyboard.on('keydown-RIGHT', rodarDireita);

        // Botão proximo para confirmar a escolha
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

            // Salva a escolha atual
            gameState.player = personagens[this.indiceAtual].id;
            gameState.playerName = nomeDigitado;

            AudioManager.tocarEfeito('assets/sons/clickBotao.mp3');

            this.scene.stop('selecaoPersonagem');
            this.scene.start('selecaoPet');
        });

        // Efeito de piscar no botão avançar
        this.tweens.add({ targets: this.botaoProximo, alpha: 0.65, duration: 1500, yoyo: true, repeat: -1 });

        // Atualização inicial
        this.atualizarCarrossel(personagens);
    }

    update() {
        const validarNome = () => { //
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

        if (validarNome()) {
            if (this.botaoProximo.isTinted === true)
                ativarBotaoProximo();
        } else {
            desativarBotaoProximo();
        }
    }

    // Função que faz todos os personagens rodarem
    atualizarCarrossel(lista) {
        const total = lista.length;
        const indexEsquerdo = (this.indiceAtual - 1 + total) % total;
        const indexDireito = (this.indiceAtual + 1) % total;

        // Atualiza as três posições do carrossel
        this.spriteOpcaoEsquerda.setTexture(lista[indexEsquerdo].key);
        this.spriteOpcaoCentro.setTexture(lista[this.indiceAtual].key);
        this.spriteOpcaoDireita.setTexture(lista[indexDireito].key);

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
        this.load.audio('fundoLoja', 'assets/sons/fundoLoja.mp3');
        this.load.audio('fundoCenas', 'assets/sons/fundoCenas.mp3');

        this.load.image('fundoPet', 'assets/ambient/parados/selecao/cobasiEmbacada.png');

        this.load.image('cachorroSelecao', 'assets/personagens/parados/cachorroSelecao.png');
        this.load.image('gatoSelecao', 'assets/personagens/parados/gatoSelecao.png');
        this.load.image('textoPet', 'assets/ambient/parados/selecao/selecionePet.png');
        this.load.image('seta', 'assets/icons/seta.png');
    }

    create() {
        // Cancela a transição se já tiver sido iniciada (proteção contra bugs de clique rápido)
        this.transicaoIniciada = false;

        const width = this.scale.width;
        const height = this.scale.height;

        // Reaproveita a tela de seleção para o pet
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
            maxlength="20"
            name="nameField" 
            placeholder="Nome do pet..." 
            class="input-container"
            autocomplete="off"
            >
        `).setScale(1);

        // Cria os sprites dos pets
        dadosPets.forEach((pet, index) => {
            let spritePet = this.physics.add.sprite(pet.x, height * 0.44, pet.key);
            spritePet.setInteractive({ useHandCursor: true });
            spritePet.body.allowGravity = false;

            spritePet.petIndex = index;

            // EVENTO de clique no pet (seleção)
            spritePet.on('pointerdown', () => {
                this.indiceAtual = spritePet.petIndex;
                this.atualizarDestaque();
                AudioManager.tocarEfeito('assets/sons/clickBotao.mp3');
            });

            this.petsSprites.push(spritePet);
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
            if (this.transicaoIniciada) return; // Não deixa disparar a troca de cena várias vezes
            this.transicaoIniciada = true;

            const nomeDigitado = this.inputNomePet.getChildByName('nameField').value;

            AudioManager.tocarEfeito('assets/sons/clickBotao.mp3');

            // Salva o pet escolhido
            const selecionado = dadosPets[this.indiceAtual];
            gameState.pet = selecionado.id;
            gameState.petName = nomeDigitado;

            this.scene.stop('selecaoPet');
            this.scene.start('jardim');
        });

        // Efeito de piscar no botão avançar
        this.tweens.add({
            targets: this.botaoProximo, alpha: 0.5, duration: 1500, yoyo: true, repeat: -1
        });

        // Atualização inicial da lista de pets
        this.atualizarDestaque();
    }

    update() {
        const validarNome = () => {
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

        if (validarNome()) {
            if (this.botaoProximo.isTinted === true)
                ativarBotaoProximo();
        } else {
            desativarBotaoProximo();
        }
    }

    // Função para atualizar o destaque visual do pet selecionado
    atualizarDestaque() {
        this.petsSprites.forEach((spritePet, index) => {
            if (index === this.indiceAtual) {
                // O pet selecionado fica em destaque
                spritePet.setScale(1.7);
                spritePet.clearTint();

                this.tweens.add({
                    targets: spritePet, scale: 1.4, duration: 100, yoyo: true
                });
            } else {
                // Os outros pets ficam apagados
                spritePet.setScale(1);
                spritePet.setTint(0x444444);
            }
        });
    }
}
