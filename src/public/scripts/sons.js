
const AudioManager = {
  atual: null, // guarda o som de fundo tocando no momento

  // Toca música de fundo (troca automaticamente de tela pra tela)
  tocarFundo(fundoCenas) {
    if (this.atual) {
      this.atual.pause();
      this.atual.currentTime = 0;
    }
    this.atual = new Audio(fundoCenas);
    this.atual.loop = true;
    this.atual.volume = 0.1;
    this.atual.play().catch(() => {});
  },

  // Para o som de fundo
  pararFundo() {
    if (this.atual) {
      this.atual.pause();
      this.atual.currentTime = 0;
      this.atual = null;
    }
  },

  // Toca efeito sonoro (clique, pulo, dano, etc)
  tocarEfeito(clickBotao) {
    const audio = new Audio(clickBotao);
    audio.play().catch(() => {});
  },

  tocarAu(latido){
    const audio = new Audio(latido);
    audio.play().catch(() => {});
  },

  tocarMiau(somGato){
    const audio = new Audio(somGato);
    audio.play().catch(() => {});
  }

};