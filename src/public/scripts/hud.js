console.log("Carregando hud")

// ==============================
// Config padrão da HUD
// ==============================

const statusHudConfig = {
    posicaoInicialX: 70,
    posicaoInicialY: 80,
    espacoEntreStatus: 60,
    escalaIcone: 0.3,
    distanciaBarraDoIcone: 40,
    larguraBarra: 100,
    alturaBarra: 20,
    raioBarra: 10,
    corFundoBarra: 0xffffff,
    corBordaBarra: 0x222222,
    fixaNaCamera: true
}


// ==============================
// Status atuais do pet
// ==============================

const statusPet = {
    vida: 25,
    fome: 25,
    energia: 25,
}


// ==============================
// Preload da HUD
// ==============================

function preloadHud(scene) {
    scene.load.image('iconeVida', 'assets/icons/vida.png')
    scene.load.image('iconeFome', 'assets/icons/fome.png')
    scene.load.image('iconeEnergia', 'assets/icons/energia.png')
}


// ==============================
// Criação da HUD
// ==============================

function criarHud(scene, config = {}) {

    const configFinal = { ...statusHudConfig, ...config }

    const container = scene.add.container(0, 0)

    const hud = {
        container: container,
        config: configFinal,
        icones: {},
        barras: {},
        preenchimentos: {},
        valoresAnimados: {}
    }

    const listaStatus = [
        { chave: 'vida', icone: 'iconeVida' },
        { chave: 'fome', icone: 'iconeFome' },
        { chave: 'energia', icone: 'iconeEnergia' },
    ]

    listaStatus.forEach((status, indice) => {

        const posicaoY = configFinal.posicaoInicialY + indice * configFinal.espacoEntreStatus

        const icone = scene.add.image(
            configFinal.posicaoInicialX,
            posicaoY,
            status.icone
        )
        .setOrigin(0.5)
        .setScale(configFinal.escalaIcone)

        const fundoBarra = scene.add.graphics()

        desenharFundoBarra(
            fundoBarra,
            configFinal.posicaoInicialX + configFinal.distanciaBarraDoIcone,
            posicaoY,
            configFinal.larguraBarra,
            configFinal.alturaBarra,
            configFinal.raioBarra,
            configFinal.corFundoBarra,
            configFinal.corBordaBarra
        )

        const preenchimentoBarra = scene.add.graphics()

        desenharPreenchimentoBarra(
            preenchimentoBarra,
            configFinal.posicaoInicialX + configFinal.distanciaBarraDoIcone,
            posicaoY,
            configFinal.larguraBarra,
            configFinal.alturaBarra,
            configFinal.raioBarra,
            pegarCorStatus(statusPet[status.chave]),
            statusPet[status.chave]
        )

        container.add([icone, fundoBarra, preenchimentoBarra])

        hud.icones[status.chave] = icone
        hud.barras[status.chave] = fundoBarra
        hud.preenchimentos[status.chave] = preenchimentoBarra
        hud.valoresAnimados[status.chave] = statusPet[status.chave]
    })

    if (configFinal.fixaNaCamera) {
        container.setScrollFactor(0)
    }

    container.setDepth(999)

    return hud
}


// ==============================
// Desenha fundo da barra
// ==============================

function desenharFundoBarra(
    graphics,
    posicaoX,
    posicaoY,
    largura,
    altura,
    raio,
    corFundo,
    corBorda
) {
    graphics.clear()

    graphics.lineStyle(3, corBorda, 1)
    graphics.fillStyle(corFundo, 1)

    graphics.fillRoundedRect(
        posicaoX,
        posicaoY - altura / 2,
        largura,
        altura,
        raio
    )

    graphics.strokeRoundedRect(
        posicaoX,
        posicaoY - altura / 2,
        largura,
        altura,
        raio
    )
}


// ==============================
// Desenha preenchimento da barra
// ==============================

function desenharPreenchimentoBarra(
    graphics,
    posicaoX,
    posicaoY,
    largura,
    altura,
    raio,
    cor,
    valor
) {
    graphics.clear()

    const valorSeguro = Phaser.Math.Clamp(valor, 0, 100)
    const larguraPreenchimento = valorSeguro / 100 * largura

    if (larguraPreenchimento <= 0) return

    graphics.fillStyle(cor, 1)

    graphics.fillRoundedRect(
        posicaoX,
        posicaoY - altura / 2,
        larguraPreenchimento,
        altura,
        raio
    )
}


// ==============================
// Define cor conforme valor
// ==============================

function pegarCorStatus(valor) {

    if (valor >= 70) {
        return 0x16a34a
    }

    if (valor >= 35) {
        return 0xf97316
    }

    return 0xef4444
}


// ==============================
// Redesenha um status
// ==============================

function redesenharHudStatus(scene, hud, nomeStatus, valor) {

    const cor = pegarCorStatus(valor)

    desenharPreenchimentoBarra(
        hud.preenchimentos[nomeStatus],
        hud.config.posicaoInicialX + hud.config.distanciaBarraDoIcone,
        hud.icones[nomeStatus].y,
        hud.config.larguraBarra,
        hud.config.alturaBarra,
        hud.config.raioBarra,
        cor,
        valor
    )
}


// ==============================
// Atualiza um status com animação
// ==============================

function atualizarHudStatus(scene, hud, nomeStatus, novoValor) {

    const valorFinal = Phaser.Math.Clamp(novoValor, 0, 100)
    const valorInicial = hud.valoresAnimados[nomeStatus]

    statusPet[nomeStatus] = valorFinal

    const controleAnimacao = {
        valor: valorInicial
    }

    scene.tweens.add({
        targets: controleAnimacao,
        valor: valorFinal,
        duration: 500,
        ease: 'Sine.easeOut',
        onUpdate: () => {
            hud.valoresAnimados[nomeStatus] = controleAnimacao.valor
            redesenharHudStatus(scene, hud, nomeStatus, controleAnimacao.valor)
        },
        onComplete: () => {
            hud.valoresAnimados[nomeStatus] = valorFinal
            redesenharHudStatus(scene, hud, nomeStatus, valorFinal)
        }
    })
}


// ==============================
// Atualiza todos os status
// ==============================

function atualizarHudCompleta(scene, hud) {
    atualizarHudStatus(scene, hud, 'vida', statusPet.vida)
    atualizarHudStatus(scene, hud, 'fome', statusPet.fome)
    atualizarHudStatus(scene, hud, 'energia', statusPet.energia)
}


// ==============================
// Mudanças de status do pet
// ==============================

function statusAntesStandard() {
    statusPet.vida = 25
    statusPet.fome = 25
    statusPet.energia = 25
}

function statusStandard() {
    statusPet.vida = 50
    statusPet.fome = 50
    statusPet.energia = 50
}


function statusAntesMiniGame(scene, hud = null) {
    for (let i = 0; i < 5; i++) {
        scene.time.delayedCall(1000 * (i + 1), () => {
            statusPet.vida = Phaser.Math.Clamp(statusPet.vida - 5, 0, 100)
            statusPet.fome = Phaser.Math.Clamp(statusPet.fome - 5, 0, 100)
            statusPet.energia = Phaser.Math.Clamp(statusPet.energia - 5, 0, 100)

            if (hud) {
                atualizarHudCompleta(scene, hud)
            }
        })
    }
}

function statusDepoisMiniGameStandard() {
    statusPet.vida = 30
    statusPet.fome = 30
    statusPet.energia = 30
}

function statusPremium() {
    statusPet.vida = 75
    statusPet.fome = 75
    statusPet.energia = 75
}

function statusDepoisMiniGamePremium() {
    statusPet.vida = 55
    statusPet.fome = 55
    statusPet.energia = 55
}

function statusSuperPremium() {
    statusPet.vida = 100
    statusPet.fome = 100
    statusPet.energia = 100
}