// ==============================
// CONFIG PADRÃO DA HUD
// ==============================

const statusHudConfig = {
    posicaoInicialX: 70, // posição inicial no eixo X
    posicaoInicialY: 80, // posição inicial no eixo Y
    espacoEntreStatus: 60, // espaço vertical entre cada status
    escalaIcone: 0.3, // escala dos ícones
    distanciaBarraDoIcone: 40, // distância horizontal entre ícone e barra
    larguraBarra: 100, // largura padrão da barra
    alturaBarra: 20, // altura padrão da barra
    raioBarra: 10, // arredondamento das barras
    corFundoBarra: 0xffffff, // cor de fundo da barra
    corBordaBarra: 0x222222, // cor da borda da barra
    fixaNaCamera: true // define se a HUD fica fixa na câmera
}


// ==================
// STATUS BASE DO PET
// ===================

// Para cenas completas
const statusPetCompleto = {
    vida: 25, // valor inicial de vida
    fome: 25, // valor inicial de fome
    energia: 25, // valor inicial de energia
}

// Para cenas que usam só energia
const statusPetEnergia = {
    energia: 100, // valor inicial de energia
}


// ==============
// PRELOAD DA HUD
// ================

function preloadHudAll(scene) {
    scene.load.image('iconeVida', 'assets/icons/vida.png') // carrega ícone de vida
    scene.load.image('iconeFome', 'assets/icons/fome.png') // carrega ícone de fome
    scene.load.image('iconeEnergia', 'assets/icons/energia.png') // carrega ícone de energia
}

function preloadHudEnergia(scene) {
    scene.load.image('iconeEnergia', 'assets/icons/energia.png') // carrega apenas ícone de energia
}


// ===============
// CRIAÇÃO DA HUD
// ===============

function criarHud(scene, config = {}, statusVisiveis = ['vida', 'fome', 'energia'], statusBase = statusPetCompleto) {

    // ==========================
    // CONFIGURAÇÃO FINAL DA HUD
    // ===========================
    const configFinal = { ...statusHudConfig, ...config } // mistura config padrão com config personalizada

    // ============================
    // CONTAINER PRINCIPAL DA HUD
    // ============================
    const container = scene.add.container(0, 0) // container que agrupa toda a HUD

    const fundoHud = scene.add.graphics() // gráfico de fundo da HUD

    // calcula altura do fundo conforme quantidade de status
    const alturaFundo = 80 + (statusVisiveis.length - 1) * configFinal.espacoEntreStatus 

    fundoHud.fillStyle(0x000000, 0.4) // define cor e transparência do fundo
    fundoHud.fillRoundedRect(
        configFinal.posicaoInicialX - 40, // posição X do fundo
        configFinal.posicaoInicialY - 40, // posição Y do fundo
        220, // largura do fundo
        alturaFundo, // altura do fundo
        15 // arredondamento do fundo
    )

    container.add(fundoHud) // adiciona fundo ao container

    // ===========================
    // OBJETO DE CONTROLE DA HUD
    // ===========================
    const hud = {
        container: container, // guarda container principal
        config: configFinal, // guarda config final
        icones: {}, // guarda ícones por status
        barras: {}, // guarda fundos das barras
        preenchimentos: {}, // guarda preenchimentos das barras
        valoresAnimados: {}, // guarda valores usados na animação
        statusBase: statusBase // guarda referência dos status base
    }

    // =========================
    // MAPA DE STATUS E ÍCONES
    // =========================
    const mapaStatus = {
        vida: 'iconeVida', // status vida usa ícone vida
        fome: 'iconeFome', // status fome usa ícone fome
        energia: 'iconeEnergia' // status energia usa ícone energia
    }

    // =============================
    // CRIAÇÃO DOS STATUS VISÍVEIS
    // =============================
    statusVisiveis.forEach((chaveStatus, indice) => {

        const posicaoY = configFinal.posicaoInicialY + indice * configFinal.espacoEntreStatus // calcula posição vertical do status

        const icone = scene.add.image(
            configFinal.posicaoInicialX, // posição X do ícone
            posicaoY, // posição Y do ícone
            mapaStatus[chaveStatus] // textura do ícone
        )
        .setOrigin(0.5) // centraliza origem
        .setScale(configFinal.escalaIcone) // aplica escala

        const fundoBarra = scene.add.graphics() // cria fundo da barra

        desenharFundoBarra(
            fundoBarra, // gráfico usado no fundo
            configFinal.posicaoInicialX + configFinal.distanciaBarraDoIcone, // posição X da barra
            posicaoY, // posição Y da barra
            configFinal.larguraBarra, // largura da barra
            configFinal.alturaBarra, // altura da barra
            configFinal.raioBarra, // raio de arredondamento
            configFinal.corFundoBarra, // cor do fundo
            configFinal.corBordaBarra // cor da borda
        )

        const preenchimentoBarra = scene.add.graphics() // cria preenchimento da barra

        desenharPreenchimentoBarra(
            preenchimentoBarra, // gráfico usado no preenchimento
            configFinal.posicaoInicialX + configFinal.distanciaBarraDoIcone, // posição X da barra
            posicaoY, // posição Y da barra
            configFinal.larguraBarra, // largura máxima
            configFinal.alturaBarra, // altura
            configFinal.raioBarra, // raio de arredondamento
            pegarCorStatus(statusBase[chaveStatus]), // cor inicial conforme valor
            statusBase[chaveStatus] // valor inicial do status
        )

        container.add([icone, fundoBarra, preenchimentoBarra]) // adiciona elementos ao container

        hud.icones[chaveStatus] = icone // salva ícone no objeto hud
        hud.barras[chaveStatus] = fundoBarra // salva fundo da barra
        hud.preenchimentos[chaveStatus] = preenchimentoBarra // salva preenchimento da barra
        hud.valoresAnimados[chaveStatus] = statusBase[chaveStatus] // salva valor inicial animado
    })

    // ==================================
    // CONFIGURAÇÃO DE FIXAÇÃO NA CÂMERA
    // ==================================
    if (configFinal.fixaNaCamera) {
        container.setScrollFactor(0) // fixa HUD na câmera
    }

    container.setDepth(999) // define profundidade da HUD

    return hud // retorna objeto completo da HUD
}


// ========================
// DESENHA FUNDO DA BARRA
// ========================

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
    graphics.clear() // limpa desenho anterior

    graphics.lineStyle(3, corBorda, 1) // define estilo da borda
    graphics.fillStyle(corFundo, 1) // define cor do fundo

    graphics.fillRoundedRect(
        posicaoX, // posição X
        posicaoY - altura / 2, // posição Y centralizada
        largura, // largura da barra
        altura, // altura da barra
        raio // raio de arredondamento
    )

    graphics.strokeRoundedRect(
        posicaoX, // posição X
        posicaoY - altura / 2, // posição Y centralizada
        largura, // largura da barra
        altura, // altura da barra
        raio // raio de arredondamento
    )
}


// ===============================
// DESENHA PREENCHIMENTO DA BARRA
// ===============================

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
    graphics.clear() // limpa desenho anterior

    const valorSeguro = Phaser.Math.Clamp(valor, 0, 100) // limita valor entre 0 e 100
    const larguraPreenchimento = valorSeguro / 100 * largura // calcula largura proporcional

    if (larguraPreenchimento <= 0) return // não desenha se estiver vazio

    graphics.fillStyle(cor, 1) // define cor do preenchimento

    graphics.fillRoundedRect(
        posicaoX, // posição X
        posicaoY - altura / 2, // posição Y centralizada
        larguraPreenchimento, // largura preenchida
        altura, // altura da barra
        raio // raio de arredondamento
    )
}


// ===========================
// DEFINE COR CONFORME VALOR
// ===========================

function pegarCorStatus(valor) {
    if (valor >= 70) {
        return 0x16a34a // verde para valor alto
    }

    if (valor >= 35) {
        return 0xf97316 // laranja para valor médio
    }

    return 0xef4444 // vermelho para valor baixo
}


// =====================
// REDESENHA UM STATUS
// =====================

function redesenharHudStatus(scene, hud, nomeStatus, valor) {
    const cor = pegarCorStatus(valor) // pega cor com base no valor

    desenharPreenchimentoBarra(
        hud.preenchimentos[nomeStatus], // gráfico do preenchimento
        hud.config.posicaoInicialX + hud.config.distanciaBarraDoIcone, // posição X da barra
        hud.icones[nomeStatus].y, // posição Y baseada no ícone
        hud.config.larguraBarra, // largura máxima
        hud.config.alturaBarra, // altura da barra
        hud.config.raioBarra, // raio da barra
        cor, // cor atual
        valor // valor atual
    )
}


// ================================
// ATUALIZA UM STATUS COM ANIMAÇÃO
// ================================

function atualizarHudStatus(scene, hud, nomeStatus, novoValor) {
    const valorFinal = Phaser.Math.Clamp(novoValor, 0, 100) // limita valor final
    const valorInicial = hud.valoresAnimados[nomeStatus] // pega valor atual animado

    hud.statusBase[nomeStatus] = valorFinal // atualiza valor base do status

    const controleAnimacao = {
        valor: valorInicial // objeto intermediário usado pelo tween
    }

    scene.tweens.add({
        targets: controleAnimacao, // alvo da animação
        valor: valorFinal, // valor final da animação
        duration: 500, // duração em ms
        ease: 'Sine.easeOut', // tipo de easing
        onUpdate: () => {
            hud.valoresAnimados[nomeStatus] = controleAnimacao.valor // atualiza valor intermediário
            redesenharHudStatus(scene, hud, nomeStatus, controleAnimacao.valor) // redesenha durante animação
        },
        onComplete: () => {
            hud.valoresAnimados[nomeStatus] = valorFinal // garante valor final correto
            redesenharHudStatus(scene, hud, nomeStatus, valorFinal) // redesenha no valor final
        }
    })
}


// =========================
// ATUALIZA TODOS OS STATUS
// =========================

function atualizarHudCompleta(scene, hud) {
    atualizarHudStatus(scene, hud, 'vida', hud.statusBase.vida) // atualiza vida
    atualizarHudStatus(scene, hud, 'fome', hud.statusBase.fome) // atualiza fome
    atualizarHudStatus(scene, hud, 'energia', hud.statusBase.energia) // atualiza energia
}

function atualizarHudEnergia(scene, hud) {
    atualizarHudStatus(scene, hud, 'energia', hud.statusBase.energia) // atualiza apenas energia
}


// ==============================
// MUDANÇAS DE STATUS
// ==============================

// STATUS COMPLETO
function statusVazioCompleto() {
    statusPetCompleto.vida = 25 // define vida baixa
    statusPetCompleto.fome = 25 // define fome baixa
    statusPetCompleto.energia = 25 // define energia baixa
}

function statusCheioCompleto() {
    statusPetCompleto.vida = 100 // define vida cheia
    statusPetCompleto.fome = 100 // define fome cheia
    statusPetCompleto.energia = 100 // define energia cheia
}

// STATUS SÓ ENERGIA
function statusVazioEnergia() {
    statusPetEnergia.energia = 25 // define energia baixa
}

function statusCheioEnergia() {
    statusPetEnergia.energia = 100 // define energia cheia
}

// ==============================
// DRENAGEM POR TIPO DE RAÇÃO
// ==============================

// Standard
function statusDuranteGameStandard(scene, hud = null) {
    scene.perdaEnergiaPorSegundo = 100 / 30 // energia total acaba em 30 segundos
}

// Premium
function statusDuranteGamePremium(scene, hud = null) {
    scene.perdaEnergiaPorSegundo = 100 / 60 // energia total acaba em 1 minuto
}

// Super Premium
function statusDuranteGameSuperPremium(scene, hud = null) {
    scene.perdaEnergiaPorSegundo = 100 / 90 // energia total acaba em 1 minuto e 30 segundos
}