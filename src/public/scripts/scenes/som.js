const Som = {
  atual: null, // guarda a música de fundo (Phaser Sound object) que está tocando no momento
  pathAtual: null, // guarda o path para verificação

  tocar(arquivo, volume = 0.5) {
    // Garante que o jogo já foi inicializado
    if (!window.gameScene || !window.gameScene.sound) return;

    // Se a chave já está no cache? (Evita erro de missing from cache)
    if (!window.gameScene.sound.cache.audio.exists(key)) return;

    // Se o som solicitado já estiver tocando, não faz nada
    if (this.pathAtual === arquivo && this.atual && this.atual.isPlaying) {
      // Opcionalmente atualiza o volume se já estiver tocando
      this.atual.setVolume(volume);
      return;
    }

    // Se já existir trilha tocando uma música diferente, interrompe antes de iniciar a nova
    if (this.atual) {
      this.atual.stop();
      this.atual.destroy();
    }

    // Adiciona o som precarregado e toca em loop
    // Usamos o próprio path como chave, conforme carregado no carregarAudios
    this.atual = window.gameScene.sound.add(arquivo);
    this.atual.play({
      loop: true,
      volume: volume
    });
    this.pathAtual = arquivo;
  },

  setVolume(vol) {
    if (this.atual) {
      this.atual.setVolume(vol);
    }
  },

  parar() {
    // Limpa completamente a referência para evitar sobreposição entre cenas
    if (this.atual) {
      this.atual.stop();
      this.atual.destroy();
      this.atual = null;
      this.pathAtual = null;
    }
  },

  // Atalhos para as trilhas já usadas ao longo do jogo
  tocarFundo(vol = 0.5) { this.tocar('assets/sons/fundoCenas.ogg', vol); },
  tocarLoja(vol = 0.5) { this.tocar('assets/sons/fundoLoja.ogg', vol); },
  tocarGame(vol = 0.5) { this.tocar('assets/sons/fundoMinigame.mp3', vol); },
  tocarDesfecho(vol = 0.5) { this.tocar('assets/sons/fundoDesfecho.ogg', vol); },
};

const AudioManager = {
  tocarEfeito(arquivo) {
    if (!window.gameScene || !window.gameScene.sound) return;

    // Toca o efeito sonoro precarregado
    // Se o arquivo não estiver carregado, o Phaser apenas ignorará ou logará um aviso
    window.gameScene.sound.play(arquivo);
  },

  // Atalhos para efeitos sonoros usados no jogo
  tocarAu(arquivo = 'assets/sons/latido.mp3') {
    this.tocarEfeito(arquivo);
  },

  // Toca miado de gato
  tocarMiau(arquivo = 'assets/sons/somGato.mp3') {
    this.tocarEfeito(arquivo);
  },

  // Toca som de "plim" para ações como entrar em tela cheia
  tocarPlim(arquivo = 'assets/sons/panelaCheia.mp3') {
    this.tocarEfeito(arquivo);
  }
};