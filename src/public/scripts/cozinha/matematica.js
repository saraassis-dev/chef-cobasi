/*
Matematica ART 8 e ART 10

esta sendo utilizada na cozinha.js
entre as linha 215 ate 225
*/

// ======== FUNÇÃO PRINCIPAL ========
// Responsável por mover um elemento em 2D utilizando:
// - Movimento Uniforme (MU) no eixo X
// - Movimento Uniformemente Variado (MUV) no eixo Y
function moverElementoBidimensional(scene, elemento, posInicial, posFinal, duracaoSegundos, onComplete = null) {

    // ======== ESTADO DO JOGO ========
    // identifica qual pet está selecionado (para definir sprite final)
    const petEscolhido = gameState.pet;

    // ======== POSIÇÃO INICIAL ========
    // garante que o elemento começa exatamente na posição inicial
    elemento.x = posInicial.x;
    elemento.y = posInicial.y;

    // armazena coordenadas iniciais (posição de partida)
    const sx0 = posInicial.x;
    const sy0 = posInicial.y;

    // armazena coordenadas finais (posição de destino)
    const sxFinal = posFinal.x;
    const syFinal = posFinal.y;

    // tempo total do movimento (em segundos)
    const tTotal = duracaoSegundos;

    // ======== CÁLCULOS DE MOVIMENTO ========

    // ----- EIXO X (MOVIMENTO UNIFORME) -----
    // no eixo X não há aceleração, então a velocidade é constante
    // fórmula: v = Δs / t
    const vx = (sxFinal - sx0) / tTotal;

    // ----- EIXO Y (MOVIMENTO UNIFORMEMENTE VARIADO) -----
    // no eixo Y existe aceleração (efeito de "pulo" ou curva)

    // velocidade inicial no eixo Y (começa parado verticalmente)
    const vy0 = 0;

    // cálculo da aceleração necessária para chegar exatamente no ponto final
    // fórmula derivada de: s = s0 + v0*t + (1/2)*a*t²
    const ay = (2 * (syFinal - sy0)) / (tTotal * tTotal);

    // ======== CONTROLE DE TEMPO E ANIMAÇÃO ========

    // variável que controla o tempo atual da animação
    let t = 0;

    // flag para garantir que a animação de andar começa apenas uma vez
    let animacaoAndandoIniciada = false;

    // ======== FUNÇÃO DE ATUALIZAÇÃO (LOOP FRAME A FRAME) ========
    // essa função é chamada a cada frame do jogo
    function atualizarMovimento(time, delta) {

        // ----- ATUALIZAÇÃO DO TEMPO -----
        // delta vem em milissegundos, então convertemos para segundos
        t += delta / 1000;

        // evita ultrapassar o tempo máximo
        if (t > tTotal) {
            t = tTotal;
        }

        // guarda posição anterior para detectar direção (flip do sprite)
        const xAnterior = elemento.x;

        // ======== CÁLCULO DA POSIÇÃO NO EIXO X ========
        // fórmula do MU: s = s0 + v*t
        const sx = sx0 + vx * t;

        // ======== CÁLCULO DA POSIÇÃO NO EIXO Y ========

        // velocidade instantânea no eixo Y
        // fórmula: v = v0 + a*t
        const vy = vy0 + ay * t;

        // posição no eixo Y usando MUV
        // fórmula: s = s0 + v0*t + (1/2)*a*t²
        const sy = sy0 + vy0 * t + 0.5 * ay * Math.pow(t, 2);  // pow = elevado

        // ======== APLICAÇÃO DA POSIÇÃO NO ELEMENTO ========
        elemento.x = sx;
        elemento.y = sy;

        // garante que o personagem está com escala de "andando"
        elemento.setScale(elemento.escalaAndando);

        // ======== INÍCIO DA ANIMAÇÃO DE ANDAR ========
        // executa apenas uma vez no início do movimento
        if (!animacaoAndandoIniciada) {

            // reseta para o sprite base antes de iniciar animação
            elemento.setTexture('pet');

            // verifica se existe animação cadastrada antes de executar
            if (elemento.anims && scene.anims.exists('petWalk')) {
                elemento.play('petWalk', true);
            }

            animacaoAndandoIniciada = true;
        }

        // ======== CONTROLE DE DIREÇÃO (FLIP DO SPRITE) ========
        // se está indo para esquerda → flip
        if (sx < xAnterior) {
            elemento.setFlipX(true);
        }
        // se está indo para direita → normal
        else if (sx > xAnterior) {
            elemento.setFlipX(false);
        }

        // ======== LOGS PARA DEBUG ========

        // movimento no eixo X
        console.log(
            `[MU - eixo X] t=${t.toFixed(2)}s | vx=${vx.toFixed(2)} | sx=${sx.toFixed(2)}`
        );

        // movimento no eixo Y
        console.log(
            `[MUV - eixo Y] t=${t.toFixed(2)}s | ay=${ay.toFixed(2)} | vy=${vy.toFixed(2)} | sy=${sy.toFixed(2)}`
        );

        // ======== FINALIZAÇÃO DO MOVIMENTO ========
        if (t >= tTotal) {

            // remove o listener para parar de atualizar
            scene.events.off('update', atualizarMovimento);

            // garante posição final exata (evita erro de precisão)
            elemento.x = sxFinal;
            elemento.y = syFinal;

            // para qualquer animação em execução
            if (elemento.anims) {
                elemento.anims.stop();
            }

            // ======== DEFINE SPRITE FINAL (SENTADO) ========
            if (petEscolhido === 'cachorro') {
                elemento.setTexture('cachorroSentado');
            } else {
                elemento.setTexture('gatoSentado');
            }

            // ajusta escala para estado parado
            elemento.setScale(elemento.escalaSentado);

            // reseta orientação
            elemento.setFlipX(false);

            // executa função callback se existir
            if (onComplete) {
                onComplete();
            }
        }
    }

    // ======== INICIA O LOOP DE MOVIMENTO ========
    // conecta a função ao update do Phaser
    scene.events.on('update', atualizarMovimento);
}