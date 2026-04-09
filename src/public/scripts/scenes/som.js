const Som = {
  atual: null, // guarda a música de fundo que está tocando no momento

  tocar(arquivo) {
    // Se o som solicitado já estiver tocando, não faz nada (evita reiniciar e flood de rede)
    if (this.atual && this.atual.src.endsWith(arquivo)) {
      return;
    }

    // Se já existir trilha tocando uma música diferente, interrompe antes de iniciar a nova
    if (this.atual) {
      this.atual.pause();
      this.atual.currentTime = 0;
    }

    // Cria um novo áudio em loop para a cena atual
    this.atual = new Audio(arquivo);
    this.atual.loop = true;
    this.atual.volume = 0.5;

    // Tenta tocar e captura erros (como o de interação do usuário)
    this.atual.play().catch(() => { });
  },

  parar() {
    // Limpa completamente a referência para evitar sobreposição entre cenas
    if (this.atual) {
      this.atual.pause();
      this.atual.currentTime = 0;
      this.atual = null;
    }
  },


  // Atalhos para as trilhas já usadas ao longo do jogo
  tocarFundo() { this.tocar('assets/sons/fundoCenas.mp3'); },
  tocarLoja() { this.tocar('assets/sons/fundoLoja.mp3'); },
  tocarGame() { this.tocar('assets/sons/fundoMinigame.mp3'); },
  tocarDesfecho() { this.tocar('assets/sons/fundoDesfecho.mp3'); },
};

const AudioManager = {
  tocarEfeito(clickBotao) {
    // Sons curtos são criados sob demanda para não interromper a música principal
    const audio = new Audio(clickBotao);
    audio.play().catch(() => { });
  },

  // Atalhos para efeitos sonoros usados no jogo
  tocarAu(latido) {
    const audio = new Audio(latido);
    audio.play().catch(() => { });
  },

  // Toca miado de gato
  tocarMiau(somGato) {
    const audio = new Audio(somGato);
    audio.play().catch(() => { });
  },

  // Toca som de "plim" para ações como entrar em tela cheia
  tocarPlim(panelaCheia) {
    const audio = new Audio(panelaCheia);
    audio.play().catch(() => { });
  }

};
