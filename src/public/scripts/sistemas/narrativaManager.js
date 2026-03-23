class NarrativeManager {
    constructor(scene) {
        this.scene = scene;
        this.passoAtual = -1;
        this.bloqueado = false;
        this.textoObj = null;
    }

    // Cria a caixa de texto na tela
    configurarTexto(x, y, estilo) {
        this.textoObj = this.scene.add.text(x, y, "", estilo).setOrigin(0.5);
        return this;
    }

    // Inicia a sequência de falas
    iniciar(textoInicial, delay = 4000) {
        this.textoObj.setText(textoInicial);
        this.scene.time.delayedCall(delay, () => {
            this.passoAtual = 0;
        });
    }

    // Avança o passo com um delay para leitura
    proximoPasso(novoTexto, delay = 1700, finalizou = false) {
        if (this.bloqueado) return;
        this.bloqueado = true;

        this.scene.time.delayedCall(delay, () => {
            this.passoAtual++;
            this.textoObj.setText(novoTexto);
            this.bloqueado = false;

            if (finalizou) {
                this.scene.time.delayedCall(3000, () => {
                    this.textoObj.setVisible(false);
                });
            }
        });
    }
}