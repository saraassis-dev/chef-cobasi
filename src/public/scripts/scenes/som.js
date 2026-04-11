const Som = {
  atual: null, // guarda a música de fundo (Phaser Sound object) que está tocando no momento
  pathAtual: null, // guarda o path para verificação

  // Função para atualizar a cena atual automaticamente
  registrar(cena) {
    window.gameScene = cena;
  },

  tocar(arquivo, volume = 0.5) {
    try {
      // Usa a referência global que o registrar() atualizou
      const scene = window.gameScene;

      // Garante que o jogo já foi inicializado
      if (!scene || !scene.sound) return;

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
      this.atual = scene.sound.add(arquivo);
      this.atual.play({
        loop: true,
        volume: volume
      });
      this.pathAtual = arquivo;
    } catch (error) {
    }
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
  tocarFundo(vol = 0.5) { this.tocar('fundoCenas', vol); },
  tocarLoja(vol = 0.5) { this.tocar('fundoLoja', vol); },
  tocarGame(vol = 0.5) { this.tocar('fundoMinigame', vol); },
  tocarDesfecho(vol = 0.5) { this.tocar('fundoDesfecho', vol); },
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