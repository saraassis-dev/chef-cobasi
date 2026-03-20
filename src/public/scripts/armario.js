class Armario {
    constructor(nome, coordenadas = { x: 0, y: 0 }, estaAberto = false, estaTrancado = false, ingredientes = []) {
        this.nome = nome;
        this.coordenadas = coordenadas
        this.estaAberto = estaAberto;
        this.estaTrancado = estaTrancado;
        this.ingredientes = ingredientes;
    }
}