const Som = {
  atual: null,

  tocar(arquivo) {
    if (this.atual) {
      this.atual.pause();
      this.atual.currentTime = 0;
    }
      this.atual = new Audio(arquivo);
      this.atual.loop = true;
      this.atual.volume = 0.5;
      this.atual.play();
  },

  parar() {
    if (this.atual) {
      this.atual.pause();
      this.atual.currentTime = 0;
      this.atual = null;
    }
  },

  tocarFundo()    { this.tocar('assets/sons/fundoCenas.mp3'); },
  tocarLoja()     { this.tocar('assets/sons/fundoLoja.mp3'); },
  tocarGame()     { this.tocar('assets/sons/fundoMinigame.mp3'); },
  tocarDesfecho() { this.tocar('assets/sons/fundoDesfecho.mp3'); },
};

const AudioManager = {
  tocarEfeito(clickBotao) {
    const audio = new Audio(clickBotao);
    audio.play();
  },

  tocarAu(latido) {
    const audio = new Audio(latido);
    audio.play();
  },

  tocarMiau(somGato) {
    const audio = new Audio(somGato);
    audio.play();
  },

  tocarPlim(panelaCheia) {
    const audio = new Audio(panelaCheia);
    audio.play();
  }

};