// CONFIG PADRÃO DA HUD
const statusHudConfig = {
    posicaoInicialX: 80, // posição inicial no eixo X
    posicaoInicialY: 80, // posição inicial no eixo Y
    espacoEntreStatus: 60, // espaço vertical entre cada status
    escalaIconeRacao: 0.16, // escala dos ícones de racao
    escalaIcone: 0.3, // escala dos ícones
    distanciaBarraDoIcone: 40, // distância horizontal entre ícone e barra
    larguraBarra: 150, // largura padrão da barra
    alturaBarra: 20, // altura padrão da barra
    raioBarra: 10, // arredondamento das barras
    corFundoBarra: 0x9C6A3A, // cor de fundo da barra
    corBordaBarra: 0x222222, // cor da borda da barra
    fixaNaCamera: true // define se a HUD fica fixa na câmera
}


// STATUS BASE DO PET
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


// PRELOAD DA HUD
function preloadHudAll(scene) {
    scene.load.image('hudBackground', 'assets/hudBackground2.png') // fundo de madeira
    scene.load.image('iconStandard', 'assets/icons/iconStandard.png') // carrega racao standard
    scene.load.image('iconPremium', 'assets/icons/iconPremium.png') // carrega racao premium
    scene.load.image('iconSuperPremium', 'assets/icons/iconSuperPremium.png') // carrega racao super premium
    scene.load.image('iconeVida', 'assets/icons/vida.png') // carrega ícone de vida
    scene.load.image('iconeFome', 'assets/icons/fome.png') // carrega ícone de fome
    scene.load.image('iconeEnergia', 'assets/icons/energia.png') // carrega ícone de energia
}

function preloadHudEnergia(scene) {
    scene.load.image('hudBackground', 'assets/hudBackground2.png') // fundo de madeira
    scene.load.image('iconStandard', 'assets/icons/iconStandard') // carrega racao standard
    scene.load.image('iconPremium', 'assets/icons/iconPremium') // carrega racao premium
    scene.load.image('iconSuperPremium', 'assets/icons/iconSuperPremium') // carrega racao super premium
    scene.load.image('iconeEnergia', 'assets/icons/energia.png') // carrega apenas ícone de energia
}


// CRIAÇÃO DA HUD
function criarHud(scene, config = {}, statusVisiveis = ['vida', 'fome', 'energia'], statusBase = statusPetCompleto) {
    // CONFIGURAÇÃO FINAL DA HUD
    const configFinal = { ...statusHudConfig, ...config } // mistura config padrão com config personalizada

    // CONTAINER PRINCIPAL DA HUD
    const container = scene.add.container(0, 0) // container que agrupa toda a HUD

    // CALCULA A ALTURA DINÂMICA DO FUNDO
    // (número de status + 1 linha para ração) * espaço + padding superior/inferior
    const numItens = statusVisiveis.length + 1;
    const alturaFinal = (numItens * configFinal.espacoEntreStatus) + 110;

    // Adiciona o novo fundo de madeira (imagem hudBackground)
    const fundoHud = scene.add.image(
        configFinal.posicaoInicialX - 55,
        configFinal.posicaoInicialY - 60,
        'hudBackground'
    ).setOrigin(0, 0)
        .setDisplaySize(350, alturaFinal);

    container.add(fundoHud) // adiciona fundo ao container

    // OBJETO DE CONTROLE DA HUD
    const hud = {
        container: container,
        config: configFinal,
        icones: {},
        barras: {},
        preenchimentos: {},
        valoresAnimados: {},
        statusBase: statusBase,
        tweensStatus: {}
    }

    // MAPA DE STATUS E ÍCONES
    const mapaStatus = {
        vida: 'iconeVida', // status vida usa ícone vida
        fome: 'iconeFome', // status fome usa ícone fome
        energia: 'iconeEnergia' // status energia usa ícone energia
    }

    // CRIAÇÃO DOS STATUS VISÍVEIS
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
    // DEFINE O TIPO DE RAÇÃO ATUAL SALVO NO GAME STATE
    const tipoRacaoAtual = gameState.tipoRacaoAtual || 'standard'

    // MAPA QUE CONVERTE O VALOR INTERNO EM TEXTO VISÍVEL
    const mapaTextoRacao = {
        standard: 'Standard',
        premium: 'Premium',
        superPremium: 'Super\nPremium'
    }

    // MAPA QUE CONVERTE O TIPO DE RAÇÃO EM TEXTURA
    const mapaIconeRacao = {
        standard: 'iconStandard',
        premium: 'iconPremium',
        superPremium: 'iconSuperPremium'
    }

    // TEXTO FINAL QUE SERÁ MOSTRADO
    const textoTipoRacao = mapaTextoRacao[tipoRacaoAtual];

    // ÍCONE FINAL QUE SERÁ MOSTRADO
    const texturaIconeRacao = mapaIconeRacao[tipoRacaoAtual];

    // POSIÇÃO Y DA NOVA LINHA, FICANDO EMBAIXO DA ÚLTIMA HUD
    const posicaoYTipoRacao = configFinal.posicaoInicialY + statusVisiveis.length * configFinal.espacoEntreStatus

    // CRIA O ÍCONE DO TIPO DE RAÇÃO
    const iconeTipoRacao = scene.add.image(
        configFinal.posicaoInicialX, // mesmo X dos outros ícones
        posicaoYTipoRacao + 10, // fica abaixo da última HUD
        texturaIconeRacao // textura do ícone
    )
        .setOrigin(0.5) // centraliza origem
        .setScale(configFinal.escalaIconeRacao)

    // CRIA O TEXTO DO TIPO DE RAÇÃO
    const labelTipoRacao = scene.add.text(
        configFinal.posicaoInicialX + configFinal.distanciaBarraDoIcone, // alinha com o começo das barras
        posicaoYTipoRacao + 10, // alinhado a caixa de texto com o centro vertical do ícone
        textoTipoRacao, // texto exibido
        {
            fontFamily: 'pixel-font',
            fontSize: tipoRacaoAtual == 'superPremium' ? '22px' : '26px',
            color: '#000000',
            align: 'left' // altera o alinhamento do texto para esquerda
        }
    ).setOrigin(0, 0.5)

    // ADICIONA O ÍCONE E O TEXTO AO CONTAINER
    container.add([iconeTipoRacao, labelTipoRacao])

    // CONFIGURAÇÃO DE FIXAÇÃO NA CÂMERA
    if (configFinal.fixaNaCamera) {
        container.setScrollFactor(0) // fixa HUD na câmera
    }

    container.setDepth(999) // define profundidade da HUD

    return hud // retorna objeto completo da HUD
}

// DESENHA FUNDO DA BARRA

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


// DESENHA PREENCHIMENTO DA BARRA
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
    if (valorSeguro <= 0) return;

    // AJUSTE: Recuamos 2 pixels para não sobrepor a borda
    const offset = 2;
    const larguraDisponivel = largura - (offset * 2);
    const alturaDisponivel = altura - (offset * 2);
    const larguraPreenchimento = (valorSeguro / 100) * larguraDisponivel;

    graphics.fillStyle(cor, 1)

    // impede o raio de ficar maior que a barra suporta
    const raioSeguro = Math.min(raio, larguraPreenchimento / 2, alturaDisponivel / 2)

    // se a barra estiver muito pequena, desenha retângulo normal
    if (larguraPreenchimento < altura) {
        graphics.fillRect(
            posicaoX,
            posicaoY - altura / 2,
            larguraPreenchimento,
            altura
        )
        return
    }

    // desenha barra arredondada normalmente
    graphics.fillRoundedRect(
        posicaoX + offset,               // Move um pouco para a direita
        (posicaoY - altura / 2) + offset, // Move um pouco para baixo
        larguraPreenchimento,
        alturaDisponivel,
        raioSeguro
    );
}


// DEFINE COR CONFORME VALOR
function pegarCorStatus(valor) {
    if (valor >= 70) {
        return 0x16a34a // verde para valor alto
    }

    if (valor >= 35) {
        return 0xf97316 // laranja para valor médio
    }

    return 0xef4444 // vermelho para valor baixo
}


// REDESENHA UM STATUS
function redesenharHudStatus(scene, hud, nomeStatus, valor) {
    const valorVisual = Math.max(0, valor)
    const cor = pegarCorStatus(valorVisual)

    desenharPreenchimentoBarra(
        hud.preenchimentos[nomeStatus],
        hud.config.posicaoInicialX + hud.config.distanciaBarraDoIcone,
        hud.icones[nomeStatus].y,
        hud.config.larguraBarra,
        hud.config.alturaBarra,
        hud.config.raioBarra,
        cor,
        valorVisual
    )
}


// ATUALIZA UM STATUS COM ANIMAÇÃO
function atualizarHudStatus(scene, hud, nomeStatus, novoValor) {
    const valorFinal = Phaser.Math.Clamp(novoValor, 0, 100)
    const valorInicial = hud.valoresAnimados[nomeStatus]

    hud.statusBase[nomeStatus] = valorFinal

    // se já estiver no mesmo valor, não faz nada
    if (Math.abs(valorInicial - valorFinal) < 0.01) {
        return
    }

    // Mata tween anterior desse status
    if (hud.tweensStatus[nomeStatus]) {
        hud.tweensStatus[nomeStatus].stop()
        hud.tweensStatus[nomeStatus] = null
    }

    const controleAnimacao = {
        valor: valorInicial
    }

    hud.tweensStatus[nomeStatus] = scene.tweens.add({
        targets: controleAnimacao,
        valor: valorFinal,
        duration: 180,
        ease: 'Linear',
        onUpdate: () => {
            hud.valoresAnimados[nomeStatus] = controleAnimacao.valor
            redesenharHudStatus(scene, hud, nomeStatus, controleAnimacao.valor)
        },
        onComplete: () => {
            hud.valoresAnimados[nomeStatus] = valorFinal
            redesenharHudStatus(scene, hud, nomeStatus, valorFinal)
            hud.tweensStatus[nomeStatus] = null
        }
    })
}

// FUNÇÃO PARA PARAR TODOS OS TWEENS DE STATUS ATIVOS (ÚTIL PARA CENAS QUE REINICIAM O STATUS DO PET, POR EXEMPLO)
function pararTweensHud(hud) {
    if (!hud || !hud.tweensStatus) return

    for (const nomeStatus in hud.tweensStatus) {
        if (hud.tweensStatus[nomeStatus]) {
            hud.tweensStatus[nomeStatus].stop()
            hud.tweensStatus[nomeStatus] = null
        }
    }
}


// ATUALIZA TODOS OS STATUS
function atualizarHudCompleta(scene, hud) {
    atualizarHudStatus(scene, hud, 'vida', hud.statusBase.vida) // atualiza vida
    atualizarHudStatus(scene, hud, 'fome', hud.statusBase.fome) // atualiza fome
    atualizarHudStatus(scene, hud, 'energia', hud.statusBase.energia) // atualiza energia
}

function atualizarHudEnergia(scene, hud) {
    atualizarHudStatus(scene, hud, 'energia', hud.statusBase.energia) // atualiza apenas energia
}


// MUDANÇAS DE STATUS
// STATUS COMPLETO
function statusVazioCompleto() {
    statusPetCompleto.vida = 25 // define vida baixa
    statusPetCompleto.fome = 25 // define fome baixa
    statusPetCompleto.energia = 25 // define energia baixa
}

// função para definir todos os status como cheio, útil para cenas que reiniciam o status do pet
function statusCheioCompleto() {
    statusPetCompleto.vida = 100 // define vida cheia
    statusPetCompleto.fome = 100 // define fome cheia
    statusPetCompleto.energia = 100 // define energia cheia
}

// STATUS SÓ ENERGIA
function statusVazioEnergia() {
    statusPetEnergia.energia = 25 // define energia baixa
}

// função para definir energia como cheia, útil para cenas que reiniciam o status do pet
function statusCheioEnergia() {
    statusPetEnergia.energia = 100 // define energia cheia
}

// DRENAGEM POR TIPO DE RAÇÃO

// Standard
function statusDuranteGameStandard(scene, hud = null) {
    scene.perdaEnergiaPorSegundo = 100 / 20 // energia total acaba em 20 segundos
}

// Premium
function statusDuranteGamePremium(scene, hud = null) {
    scene.perdaEnergiaPorSegundo = 100 / 40 // energia total acaba em 40 segundos
}

// Super Premium
function statusDuranteGameSuperPremium(scene, hud = null) {
    scene.perdaEnergiaPorSegundo = 100 / 60 // energia total acaba em 60 segundos
}