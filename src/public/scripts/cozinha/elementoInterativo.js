// Classe base para elementos interativos na cozinha, como fogão, pia, geladeira, etc.
class ElementoInterativo extends Phaser.GameObjects.Container {
    constructor(scene, x, y, config) {
        super(scene, x, y);
        scene.add.existing(this); // Insere o Container na cena
        const margemDireitaAsset = (config.colW / 2) || 150; // Pega a posição da margem direita do asset

        // Configuração padrão para qualquer elemento interativo
        config = {
            scale: 1,
            texture: null,
            frame: 0,
            elementoInterativoPosX: margemDireitaAsset + 40,
            elementoInterativoPosY: -30,
            podeInteragir: true,
            onInteragir: () => { },
            colW: 150,     // Largura da colisão (corpo físico)
            colH: null,    // Altura da colisão
            colOffX: 0,    // Offset X da colisão
            colOffY: 0,    // Offset Y da colisão
            zonaW: null,    // Largura da zona de interação
            zonaH: null,     // Altura da zona de interação
            ...config
        }

        // Variáveis de controle de interação
        this.playerPerto = false;
        this.podeInteragir = config.podeInteragir !== undefined ? config.podeInteragir : true;
        this.onInteragir = config.onInteragir;

        // Sprite principal do objeto
        // Insere o asset na cena como sprite
        this.sprite = scene.add.sprite(0, 0, config.texture, config.frame || 0);
        this.sprite.setDepth(0);
        this.sprite.setScale(config.scale);
        this.add(this.sprite);
        // Aplica configurações de física
        scene.physics.add.existing(this.sprite);
        this.sprite.body.setImmovable(true).setAllowGravity(false);

        // Ícone da tecla E para feedback de interação
        this.iconeE = scene.add.image(config.elementoInterativoPosX, config.elementoInterativoPosY, 'teclaE')
            .setScale(0.4)
            .setVisible(false)
            .setDepth(2);
        this.add(this.iconeE);

        // Ícone de exclamação para o tutorial
        // Inicialmente invisível e acima do objeto
        this.exclamacao = scene.add.image(-10, -60, 'exclamacao')
            .setScale(0.22)
            .setVisible(false)
            .setDepth(20);
        this.add(this.exclamacao);
        this.tweenExclamacao = null;

        // Se você passar valores no config, ele usa. Se não, usa o tamanho do asset.
        const width = config.colW || this.sprite.width;
        const height = config.colH || this.sprite.height;
        const offsetX = config.colOffX || 0;
        const offsetY = config.colOffY || 0;

        this.sprite.body.setSize(width, height).setOffset(offsetX, offsetY); // setta a posição da hitbox em relação a imagem do asset

        // Cria a zona invisível que detecta proximidade do player
        // Configura a área de interação do elemento
        this.hitbox = scene.add.zone(0, 0, config.zonaW, config.zonaH);
        scene.physics.add.existing(this.hitbox);
        this.hitbox.body.setAllowGravity(false);
        this.hitbox.body.moves = false;
        this.add(this.hitbox); // Adiciona a hitbox ao Container

        // Garante que a hitbox e área de interação estejam todas alinhadas ao asset, conforme configurado
        scene.events.once('update', () => {
            this.sprite.body.updateFromGameObject(); // Garante que o corpo siga o container
            this.hitbox.body.x = this.x - (config.zonaW / 2);
            this.hitbox.body.y = this.y - (config.zonaH / 2);
        });

        // Controla o evento de sobreposição do player com a área de interação
        scene.physics.add.overlap(scene.player, this.hitbox, this.aoEntrar, null, this);
    }

    // Método chamado quando o player entra na zona de interação
    aoEntrar() {
        if (!this.playerPerto && this.podeInteragir) {
            this.playerPerto = true;
            this.iconeE.setVisible(true); // mostra o botão de interação
            this.scene.elementoAlvo = this; // Avisa a cena que este é o objeto atual
        }
    }

    // Método para ser chamado no UPDATE da cena
    checarSaiuCena(player) {
        if (!this.scene || !this.active) return; // Segurança caso o objeto tenha sido destruído

        if (this.playerPerto && !this.scene.physics.overlap(player, this.hitbox)) {
            this.playerPerto = false;
            if (this.iconeE) this.iconeE.setVisible(false);
            if (this.scene.elementoAlvo === this) this.scene.elementoAlvo = null;
        }
    }

    // Exibe ou esconde a exclamação com animação de flutuação
    exibirExclamacao(visible) {
        if (!this.exclamacao) return;

        this.exclamacao.setVisible(visible);

        if (visible) {
            // Se já tiver um tween rodando, não cria outro
            if (this.tweenExclamacao) return;

            this.tweenExclamacao = this.scene.tweens.add({
                targets: this.exclamacao,
                y: -75, // Flutua um pouco para cima
                duration: 800,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        } else {
            if (this.tweenExclamacao) {
                this.tweenExclamacao.stop();
                this.tweenExclamacao = null;
                this.exclamacao.y = -60; // Reseta posição
            }
        }
    }
}
