class ArmarioInterativo extends ElementoInterativo {
    constructor(scene, x, y, dadosArmario) {
        super(scene, x, y, {
            texture: 'armario',
            frame: dadosArmario.estaTrancado ? 2 : 0,
            // COLISÃO MANUAL (Ajuste da linha roxa)
            colW: 255,     // Largura
            colH: 270,     // Altura
            colOffX: 120,  // Eixo X (posição)
            colOffY: 80,  // Eixo Y (posição)

            // INTERAÇÃO (Área para o "E" aparecer)
            zonaW: 255,
            zonaH: 340,
            podeInteragir: !dadosArmario.estaTrancado,
            onInteragir: () => this.toggleArmario()
        });

        this.dados = dadosArmario; // standard, premium, etc.
        scene.physics.add.collider(scene.player, this.sprite);
    }

    toggleArmario() {
        if (this.dados.estaAberto) {
            this.sprite.play('closeCupboard', true);
            this.dados.estaAberto = false;
        } else {
            this.sprite.play('openCupboard', true);
            this.dados.estaAberto = true;
        }
    }

    destrancarArmario() {
        this.dados.estaAberto = false;
        this.dados.estaTrancado = false;
        this.podeInteragir = true;
        this.sprite.setFrame(0);

        console.log(`Sistema: O armário ${this.dados.tipo} agora está acessível.`);
    }
}