const mostrarTelaLoadingEnquantoImagensNaoCarregadas = (scene) => {
    // O isOverlay é usado para que a cena de loading não tente redirecionar para a tela inicial
    scene.scene.launch('loading', { isOverlay: true });

    // Monitora o progresso do carregamento dos assets da cena que chamou a função
    scene.load.on('progress', (value) => {
        console.log('Carregando assets: ', Math.floor(value * 100) + '%');
    });

    // Quando todos os assets da cena atual terminarem de carregar, paramos a cena de loading
    scene.load.on('complete', () => {
        scene.scene.stop('loading');
    });
}