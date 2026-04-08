class DialogBox {
    constructor(scene) {
        this.scene = scene;
        this.messages = [];
        this.currentMessageIndex = 0;
        this.onComplete = null;

        // Configurações visuais da caixa
        this.maxWidth = scene.cameras.main.width * 0.8;
        this.padding = 30;

        // Controle do efeito de digitação
        this.timerDigitacao = null;
        this.textoDigitando = false;
        this.velocidadeTexto = 30;
        this.textoCompleto = "";

        // 0. Criar o fundo de sobreposição (dim)
        this.overlay = scene.add.graphics();
        this.overlay.fillStyle(0x000000, 0.5);
        this.overlay.fillRect(0, 0, scene.cameras.main.width, scene.cameras.main.height);
        this.overlay.setDepth(999);
        this.overlay.setVisible(false);

        // 1. Criar o fundo da caixa
        // Usamos uma posição inicial que será atualizada no showNextMessage
        this.container = scene.add.container(scene.scale.width, scene.scale.height / 2).setDepth(1000).setVisible(false);

        this.background = scene.add.graphics();

        // 2. Texto do Diálogo
        this.text = scene.add.text(this.padding, this.padding + 20, '', {
            fontSize: '20px',
            fontFamily: 'pixel-font',
            wordWrap: { width: this.maxWidth - (this.padding * 2) },
            color: '#ffffff',
            lineSpacing: 10
        });

        // 3. Indicador de "Aperte E" (hint)
        this.hint = scene.add.text(0, 0, '[E] Próximo', {
            fontSize: '20px',
            fontFamily: 'pixel-font',
            color: '#ffff00'
        });

        this.container.add([this.background, this.text, this.hint]);

        // 4. Input da tecla E
        this.keyE = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E, false);
    }

    startDialog(messages, onComplete = null) {
        // Remove digitação anterior, se existir
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.messages = messages;
        this.onComplete = onComplete;
        this.currentMessageIndex = 0;
        this.container.setVisible(true);
        this.overlay.setVisible(true);
        this.showNextMessage();
    }

    showNextMessage() {
        if (this.currentMessageIndex < this.messages.length) {
            const message = this.messages[this.currentMessageIndex];
            this.textoCompleto = message;

            // Calcula o tamanho final da caixa antes de mostrar
            this.text.setText(message);
            const boxWidth = Math.min(this.maxWidth, this.text.width + (this.padding * 2));
            const boxHeight = this.text.height + ((this.padding + 20) * 2) + 20;

            // Redesenha o fundo com o tamanho final
            this.background.clear();
            this.background.fillStyle(0x000000, 0.8);
            this.background.fillRect(0, 0, boxWidth, boxHeight);
            this.background.lineStyle(4, 0xffffff, 1);
            this.background.strokeRect(2, 2, boxWidth - 4, boxHeight - 4);

            // Reposiciona o container para manter centralizado
            this.container.x = (this.scene.cameras.main.width - boxWidth) / 2;
            this.container.y = this.scene.cameras.main.height / 2;

            // Reposiciona o hint
            this.hint.setPosition(boxWidth - 150, boxHeight - 35);
            this.hint.setVisible(false);

            //  Inicia a animação de digitação
            this.iniciarDigitacao(message);

            this.currentMessageIndex++;
        } else {
            this.setVisible(false);
            this.text.setText('');
            this.hint.setVisible(false);
            this.background.clear();
            this.textoDigitando = false;

            if (this.onComplete) {
                this.onComplete();
                this.onComplete = null;
            }
        }
    }

    // Faz o texto aparecer letra por letra (Adaptado do hallCobasi)
    iniciarDigitacao(textoFinal) {
        // Se já existir timer, remove
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.textoDigitando = true;
        this.hint.setVisible(false);
        this.text.setText('');

        let i = 0;

        this.timerDigitacao = this.scene.time.addEvent({
            delay: this.velocidadeTexto,
            repeat: textoFinal.length - 1,
            callback: () => {
                i++;
                // Mostra apenas parte do texto a cada repetição
                this.text.setText(textoFinal.substring(0, i));

                if (i >= textoFinal.length) {
                    this.finalizarDigitacao();
                }
            }
        });
    }

    finalizarDigitacao() {
        // Libera o avanço para a próxima fala
        this.textoDigitando = false;
        this.timerDigitacao = null;
        this.hint.setVisible(true);
    }

    setVisible(visible) {
        // Se fechar a caixa, limpa o timer atual
        if (!visible && this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.container.setVisible(visible);
        this.overlay.setVisible(visible);
    }

    setText(message) {
        this.messages = [message];
        this.currentMessageIndex = 0;
        this.container.setVisible(true);
        this.overlay.setVisible(true);
        this.showNextMessage();
    }

    update() {
        // Só processa a tecla E se o diálogo estiver ativo (overlay visível)
        if (this.overlay.visible && Phaser.Input.Keyboard.JustDown(this.keyE)) {
            // Só avança se o texto já terminou de digitar
            if (!this.textoDigitando) {
                this.showNextMessage();
            }
        }
    }
}
