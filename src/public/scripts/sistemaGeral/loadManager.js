const mostrarTelaLoadingEnquantoImagensNaoCarregadas = (scene) => {
    // O isOverlay é usado para que a cena de loading não tente redirecionar para a tela inicial
    scene.scene.launch('loading', { isOverlay: true });

    // Quando todos os assets da cena atual terminarem de carregar, paramos a cena de loading
    scene.load.on('complete', () => {
        scene.scene.stop('loading');
    });
}