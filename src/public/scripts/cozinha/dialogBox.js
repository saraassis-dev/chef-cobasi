class DialogBox {
    constructor(scene) {
        // Guarda a cena e inicializa o estado base da sequência de falas
        this.scene = scene;
        this.messages = [];
        this.currentMessageIndex = 0;
        this.onComplete = null;

        // Configurações visuais da caixa
        this.larguraMaxima = scene.cameras.main.width * 0.8;
        this.larguraMinima = 250;
        this.margemInterna = 30;

        // Controle do efeito de digitação
        this.timerDigitacao = null;
        this.textoDigitando = false;
        this.velocidadeTexto = 30;
        this.textoCompleto = "";

        // Cria a camada escura que destaca o diálogo na tela
        this.camadaFundo = scene.add.graphics();
        this.camadaFundo.fillStyle(0x000000, 0.5);
        this.camadaFundo.fillRect(0, 0, scene.cameras.main.width, scene.cameras.main.height);
        this.camadaFundo.setDepth(999);
        this.camadaFundo.setVisible(false);

        // Cria o container principal com posição inicial temporária
        // A posição final é ajustada sempre que uma nova mensagem aparece
        this.caixa = scene.add.container(scene.scale.width, scene.scale.height / 2).setDepth(1000).setVisible(false);

        this.fundo = scene.add.graphics();

        // Configura o texto principal com quebra automática dentro da caixa
        this.texto = scene.add.text(this.margemInterna, this.margemInterna + 20, '', {
            fontSize: '20px',
            fontFamily: 'pixel-font',
            wordWrap: { width: this.larguraMaxima - (this.margemInterna * 2) },
            color: '#ffffff',
            lineSpacing: 10
        });

        // Cria a dica visual exibida quando o jogador pode avançar
        this.dica = scene.add.text(0, 0, '[E] Próximo', {
            fontSize: '20px',
            fontFamily: 'pixel-font',
            color: '#ffff00'
        });

        this.caixa.add([this.fundo, this.texto, this.dica]);

        // Registra a tecla usada para continuar a conversa
        this.teclaE = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E, false);
    }

    comecarDialogo(mensagens, aoConcluir = null) {
        // Remove digitação anterior, se existir
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        // Reinicia o fluxo com a nova lista de falas e callback opcional
        this.mensagens = mensagens;
        this.aoConcluir = aoConcluir;
        this.indiceMensagemAtual = 0;
        this.caixa.setVisible(true);
        this.camadaFundo.setVisible(true);
        this.proximaMensagem();
    }

    proximaMensagem() {
        if (this.indiceMensagemAtual < this.mensagens.length) {
            const message = this.mensagens[this.indiceMensagemAtual];
            this.textoCompleto = message;

            // Calcula o tamanho final da caixa antes de mostrar
            this.texto.setText(message);
            const measuredWidth = this.texto.width + (this.margemInterna * 2);
            // Garante que a largura esteja entre larguraMinima e larguraMaxima
            const boxWidth = Math.max(this.larguraMinima, Math.min(this.larguraMaxima, measuredWidth));
            const boxHeight = this.texto.height + ((this.margemInterna + 20) * 2) + 20;

            // Redesenha o fundo com o tamanho final
            this.fundo.clear();
            this.fundo.fillStyle(0x000000, 0.8);
            this.fundo.fillRect(0, 0, boxWidth, boxHeight);
            this.fundo.lineStyle(4, 0xffffff, 1);
            this.fundo.strokeRect(2, 2, boxWidth - 4, boxHeight - 4);

            // Reposiciona o container para manter centralizado
            this.caixa.x = (this.scene.cameras.main.width - boxWidth) / 2;
            this.caixa.y = this.scene.cameras.main.height / 2;

            // Reposiciona o dica de acordo com o novo tamanho da caixa
            this.dica.setPosition(boxWidth - 150, boxHeight - 35);
            this.dica.setVisible(false);

            // Inicia a animação de digitação da fala atual
            this.iniciarDigitacao(message);

            this.indiceMensagemAtual++;
        } else {
            // Quando acaba a sequência, limpa a interface e dispara o callback
            this.exibir(false);
            this.texto.setText('');
            this.dica.setVisible(false);
            this.fundo.clear();
            this.textoDigitando = false;

            if (this.aoConcluir) {
                this.aoConcluir();
                this.aoConcluir = null;
            }
        }
    }

    // Faz o texto aparecer letra por letra
    iniciarDigitacao(textoFinal) {
        // Se já existir timer, remove
        if (this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.textoDigitando = true;
        this.dica.setVisible(false);
        this.texto.setText('');

        let i = 0;

        // Atualiza o texto gradualmente para simular a escrita da fala
        this.timerDigitacao = this.scene.time.addEvent({
            delay: this.velocidadeTexto,
            repeat: textoFinal.length - 1,
            callback: () => {
                i++;
                // Mostra apenas parte do texto a cada repetição
                this.texto.setText(textoFinal.substring(0, i));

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
        this.dica.setVisible(true);
    }

    exibir(visible) {
        // Se fechar a caixa, limpa o timer atual
        if (!visible && this.timerDigitacao) {
            this.timerDigitacao.remove(false);
            this.timerDigitacao = null;
        }

        this.caixa.setVisible(visible);
        this.camadaFundo.setVisible(visible);
    }

    update() {
        // Só processa a tecla E se o diálogo estiver ativo
        if (this.camadaFundo.visible && Phaser.Input.Keyboard.JustDown(this.teclaE)) {
            // Só avança se o texto já terminou de digitar
            if (!this.textoDigitando) {
                this.proximaMensagem();
            }
        }
    }
}
