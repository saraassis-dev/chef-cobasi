// Classe Armário
class Armario {
    constructor(nome, coordenadas = { x: 0, y: 0 }, estaAberto = false, estaTrancado = false, ingredientes = []) {
        this.nome = nome;
        this.coordenadas = coordenadas; 
        this.estaAberto = estaAberto;  // Indica se o armário está aberto ou fechado
        this.estaTrancado = estaTrancado; // Indica se o armário está trancado ou destrancado
        this.ingredientes = ingredientes; // Lista de ingredientes armazenados no armário
    }
}