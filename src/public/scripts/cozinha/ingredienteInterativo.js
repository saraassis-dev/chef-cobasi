// IngredienteInterativo.js
// Define a classe IngredienteInterativo, que representa um ingrediente que o player pode interagir e pegar
class IngredienteInterativo extends ElementoInterativo {
    constructor(scene, x, y, textura, dadosIngrediente) {
        super(scene, x, y, {
            texture: textura,
            scale: 0.15 * (dadosIngrediente.escala || 1),
            // frame: dadosIngrediente.estaTrancado ? 2 : 0,
            // COLISÃO MANUAL (Ajuste da linha roxa)
            // colW: 255,     // Largura
            // colH: 270,     // Altura
            colOffX: 120,  // Eixo X (posição)
            colOffY: 80,  // Eixo Y (posição)

            // INTERAÇÃO (Área para o "E" aparecer)
            zonaW: 50,
            zonaH: 100,
            elementoInterativoPosX: 40,
            elementoInterativoPosY: -45,
            podeInteragir: dadosIngrediente.interagivel
        });

        this.onInteragir = () => this.mudarEstadoIngrediente();

        this.dados = dadosIngrediente; // standard, premium, etc.
        this.textura = textura;

        this.segurandoIngrediente = false;
        // Faz o ingrediente acompanhar o player quando estiver sendo segurado
        // Adiciona um listener para o evento de update da cena
        this.scene.events.on('update', this.update, this);

        // Garante que o listener seja removido se o ingrediente for destruído
        this.on('destroy', () => {
            if (this.scene) {
                this.scene.events.off('update', this.update, this);

                // Remove do grupo de ingredientes inseridos da cena para manter o tutorial sincronizado
                if (this.scene.grupoIngredientesInseridos) {
                    this.scene.grupoIngredientesInseridos = this.scene.grupoIngredientesInseridos.filter(item => item !== this);
                }
            }
        });
    }

    // Método para tornar o ingrediente interagível (chamado pela cena quando for o momento de permitir interação)
    tornarInteragivel() {
        this.podeInteragir = true;
    }

    // Método de update chamado a cada frame, para fazer o ingrediente seguir o player suavemente quando estiver sendo segurado
    update() {
        if (this.segurandoIngrediente && this.scene && this.scene.player) {
            const suavidade = 0.7; // Entre 0 e 1 (quanto menor, mais lento segue)

            // Faz o ingrediente seguir o player com movimento suave
            this.x = Phaser.Math.Linear(
                this.x,
                this.scene.player.x,
                suavidade
            );

            this.y = Phaser.Math.Linear(
                this.y,
                this.scene.player.y + 30,
                suavidade
            );
        }
    }

    mudarEstadoIngrediente() {
        // Se o próprio ingrediente já estiver sendo segurado, não faz nada
        if (this.segurandoIngrediente) return;

        // Se o player já estiver segurando ALGUM ingrediente, impede de pegar outro
        if (this.scene && this.scene.player) {
            if (this.scene.player.ingredienteSegurado) {
                return;
            }
        }

        // Alterna o estado para "segurando"
        this.segurandoIngrediente = true;

        // Traz o ingrediente para a frente do player
        this.setDepth(this.scene.player ? this.scene.player.depth + 1 : 10);

        // Desativa a interação com este objeto, esconde o botão "E" e limpa da cena
        this.podeInteragir = false;
        if (this.iconeE) {
            this.iconeE.setVisible(false);
        }

        // Procura a descrição do ingrediente na narrativa
        const narrativaDoIngrediente = this.scene.narrativa.find(txt => txt.ingredienteNome === this.textura);
        if (narrativaDoIngrediente && this.scene.atualizarDescricaoIngrediente) {
            this.scene.atualizarDescricaoIngrediente(this.textura, narrativaDoIngrediente.texto);
        }

        // Remove o ingrediente como alvo atual de interação da cena (para não continuar detectando apertos da tecla E)
        if (this.scene && this.scene.elementoAlvo === this) {
            this.scene.elementoAlvo = null;
        }

        // Integração para o caldeirão: Registra no player qual ingrediente está sendo segurado
        if (this.scene && this.scene.player) {
            this.scene.player.ingredienteSegurado = this;
        }

        // Avisa a cena para atualizar o tutorial visual
        if (this.scene && typeof this.scene.aoPegarIngrediente === 'function') {
            this.scene.aoPegarIngrediente(this);
        }
    }
}
