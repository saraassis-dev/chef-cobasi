class IngredienteInterativo extends ElementoInterativo {
    constructor(scene, x, y, textura, dadosIngrediente) {
        super(scene, x, y, {
            texture: textura,
            // frame: dadosIngrediente.estaTrancado ? 2 : 0,
            // COLISÃO MANUAL (Ajuste da linha roxa)
            colW: 255,     // Largura
            colH: 270,     // Altura
            colOffX: 120,  // Eixo X (posição)
            colOffY: 80,  // Eixo Y (posição)

            // INTERAÇÃO (Área para o "E" aparecer)
            zonaW: 255,
            zonaH: 340,
            // podeInteragir: !dadosIngrediente.estaTrancado,
            onInteragir: () => this.toggleArmario()
        });

        this.dados = dadosArmario; // standard, premium, etc.
        scene.physics.add.collider(scene.player, this.sprite);
    }

    
}