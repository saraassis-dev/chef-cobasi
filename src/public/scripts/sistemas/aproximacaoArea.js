class zonaInteracao {
    zoneConfigs = {
        posXelemento: 0,
        poxYelemento: 0,
        width: 0,
        height: 0,
        colorHex: 0,
        colorOpacity: 0
    };

    settarZoneConfigs(newZoneConfigs) {
        this.zoneConfigs = newZoneConfigs;
    }

    inserirZonaElementoCena(scene) {
        let elemento = scene.add.zone(
            this.zoneConfigs.posXelemento,
            this.zoneConfigs.poxYelemento,
            this.zoneConfigs.width,
            this.zoneConfigs.height
        );
        scene.physics.world.enable(elemento);
        scene.playerPertoNPC = false;
        return elemento;
    }

    aoUsuarioEntrarZona(scene, player, hitBoxElemento) {
        // Detecta quando o jogador entra na área de interação do NPC
        scene.physics.add.overlap(player, hitBoxElemento, () => {
            scene.playerPertoNPC = true;

            // Mostra a tecla E apenas se não estiver digitando texto e se o balão ainda não estiver aberto
            scene.letraE.setVisible(true);
        }, null, scene);
    }

    aoUsuarioSairZona(scene, player, hitBoxElemento) {
        scene.events.on('update', () => {
            // Verifica se o corpo do player ainda está sobrepondo a zona
            if (scene.playerPertoNPC && !scene.physics.overlap(player, hitBoxElemento)) {
                scene.playerPertoNPC = false;
                scene.letraE.setVisible(false);
            }
        });
    }
}