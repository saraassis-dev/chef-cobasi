class TutorialHud {
    constructor(scene) {
        this.scene = scene;
        this.currentStep = 0;
        this.onComplete = null;

        const { width, height } = scene.scale;

        // Criar o overlay escuro
        // Usa-se o Graphics para preencher a tela toda
        this.overlay = scene.add.graphics()
            .setDepth(10000)
            .setVisible(false);

        // Container para as mensagens do tutorial
        this.containerMsg = scene.add.container(width / 2 - 350, height * 0.7)
            .setDepth(10002)
            .setVisible(false);

        // Fundo premium da mensagem (estilo glassmorphism)
        this.bgMsg = scene.add.rectangle(0, 0, 600, 150, 0x000000, 0.8)
        // .setStrokeStyle(2, 0xffffff, 0.5);

        this.textoMsg = scene.add.text(0, -10, '', {
            fontSize: '24px',
            fontFamily: 'pixel-font',
            color: '#ffffff',
            align: 'center',
            wordWrap: { width: 550 }
        }).setOrigin(0.5);

        this.textoHint = scene.add.text(0, 50, '[E] Próximo', {
            fontSize: '18px',
            fontFamily: 'pixel-font',
            color: '#ffff00'
        }).setOrigin(0.5);

        this.containerMsg.add([this.bgMsg, this.textoMsg, this.textoHint]);

        // Configurações dos passos do tutorial com as posições baseadas no hud.js (X: 70, Y: 80, 140, 200)
        this.steps = [
            {
                status: 'vida',
                y: 80,
                texto: "Esta é a barra de LONGEVIDADE. Ela indica a longevidade estimada do seu pet. Uma boa alimentação mantém a longevidade sempre alta!"
            },
            {
                status: 'fome',
                y: 140,
                texto: "Esta é a barra de FOME. Mantenha seu pet alimentado para que ele tenha forças para brincar e crescer saudável."
            },
            {
                status: 'energia',
                y: 200,
                texto: "Esta é a barra de ENERGIA. Ela é consumida quando seu pet brinca. Rações de melhor qualidade fornecem mais energia!"
            }
        ];

        // Tecla de interação
        this.keyE = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);

        // Máscara de spotlight
        // Cria-se um RenderTexture ou um Graphics para a máscara
        this.maskGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        this.mask = this.maskGraphics.createGeometryMask();
        this.overlay.setMask(this.mask);
    }

    start(onComplete = null) {
        this.onComplete = onComplete;
        this.currentStep = 0;
        this.overlay.setVisible(true);
        this.containerMsg.setVisible(true);

        // Desabilita controles do player se houver na cena
        if (this.scene.player && this.scene.player.body) {
            this.scene.player.body.setVelocity(0);
        }

        this.showStep();
    }

    showStep() {
        if (this.currentStep < this.steps.length) {
            const step = this.steps[this.currentStep];
            this.textoMsg.setText(step.texto);

            // Atualiza a posição do spotlight
            this.updateSpotlight(step.y);

            // Atualiza a posição da caixa de texto
            const posY = step.y;

            // Animação de entrada do texto acompanhando a posição Y
            this.scene.tweens.add({
                targets: this.containerMsg,
                alpha: { from: 0, to: 1 },
                y: { from: this.scene.scale.height * 0.75, to: posY }, // Pequeno efeito de subida até o nível do spotlight
                duration: 300,
                ease: 'Power2'
            });
        } else {
            this.finish();
        }
    }

    updateSpotlight(targetY) {
        const { width, height } = this.scene.scale;

        // Limpa e redesenha o overlay escuro
        this.overlay.clear();
        this.overlay.fillStyle(0x000000, 0.75); // Transparência preta
        this.overlay.fillRect(0, 0, width, height);

        // Limpa e redesenha a geometria da máscara (o "buraco")
        // O spotlight será um retângulo arredondado sobre a barra de status
        this.maskGraphics.clear();

        // Desenha a máscara (áreas ONDE o overlay SERÁ visível)
        // Para fazer um "buraco", usa-se o modo DRAW_ONLY_OUTSIDE ou inverte-se a máscara.
        // Em Phaser, a máscara geométrica define onde o objeto É VISÍVEL.
        // Queremos que o overlay seja visível EM TODO LUGAR, EXCETO no spotlight.

        // Estratégia: desenha-se um retângulo gigante e subtrai-se o spotlight? 
        // Phaser 3 GeometryMask não suporta subtração direta facilmente.
        // Alternativa: Usar BitmapMask ou desenhar múltiplos retângulos ao redor do ponto de foco.

        // Vamos usar a técnica de 4 retângulos ao redor do foco para simular o buraco.
        const focusX = 30; // Início do background da HUD
        const focusY = targetY - 40; // Centralizado na barra
        const focusW = 240; // Largura do foco
        const focusH = 80;  // Altura do foco

        this.maskGraphics.fillStyle(0xffffff);

        // Retângulo acima
        this.maskGraphics.fillRect(0, 0, width, focusY);
        // Retângulo abaixo
        this.maskGraphics.fillRect(0, focusY + focusH, width, height - (focusY + focusH));
        // Retângulo à esquerda do foco
        this.maskGraphics.fillRect(0, focusY, focusX, focusH);
        // Retângulo à direita do foco
        this.maskGraphics.fillRect(focusX + focusW, focusY, width - (focusX + focusW), focusH);

        // Adiciona borda e brilho ao redor do foco (estético)
        this.overlay.lineStyle(3, 0xffffff, 1);
        this.overlay.strokeRoundedRect(focusX, focusY, focusW, focusH, 10);

        // Brilho externo simples (usando transparência)
        this.overlay.lineStyle(6, 0xffffff, 0.3);
        this.overlay.strokeRoundedRect(focusX - 3, focusY - 3, focusW + 6, focusH + 6, 12);
    }

    finish() {
        this.overlay.setVisible(false);
        this.containerMsg.setVisible(false);
        if (this.onComplete) {
            this.onComplete();
        }
    }

    update() {
        // Só processa a tecla E se o tutorial estiver ativo (overlay visível)
        if (this.overlay.visible && Phaser.Input.Keyboard.JustDown(this.keyE)) {
            this.currentStep++;
            this.showStep();
        }
    }
}