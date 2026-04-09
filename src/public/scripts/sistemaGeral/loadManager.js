const motrarLoadingEnquantoImagensNaoCarregam = (scene) => { //
    // O isOverlay é usado para que a cena de loading não tente redirecionar para a tela inicial
    scene.scene.launch('loading', { isOverlay: true });

    // Listener para erros no carregamento de arquivos
    scene.load.on('loaderror', (file) => {
        console.error(`❌ Erro ao carregar arquivo: ${file.key} - ${file.url}`);
    });

    // Quando todos os assets da cena atual terminarem de carregar, paramos a cena de loading
    scene.load.on('complete', () => {
        scene.scene.stop('loading');
    });
}