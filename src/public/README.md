# Protótipo do Jogo (Grupo 04)

Este diretório contém a base estrutural e os scripts iniciais de um protótipo de jogo desenvolvido para a web utilizando o framework **Phaser 3**. O jogo aborda um fluxo contínuo desde a tela de menu, passando pela escolha de personagem e pet, instruções, tela de carregamento, até chegar ao primeiro cenário interativo (Hall).

## 📁 Estrutura do Projeto

* `index.html`: Ponto de entrada da aplicação. Importa a biblioteca do Phaser via CDN e os scripts correspondentes a cada cena do jogo. Contém a div principal de id `#game-container` onde o jogo é renderizado.
* `style.css`: Arquivo de estilo base da página, responsável por definir a visualização (como a configuração para a centralização e visual do DOM do jogo).
* `scripts/`: Pasta contendo a lógica em JavaScript separada por funcionalidades/cenas.
* `assets/`: Pasta local onde as imagens de personagens, cenários, objetos móveis e botões estão sendo armazenadas.

## 🚀 Fluxo de Cenas e Arquivos Principais

### `gameConfig.js`
É o coração das configurações do jogo. Ele inicializa o objeto `Phaser.Game` com as configurações de proporção dinâmica de tela (`window.innerWidth/innerHeight`), gravidade e física (Arcade) e ativação de elementos do DOM (essencial para as caixas de texto de inserção de nome). Também define a sequência e inclusão das cenas: `[telaInicial, selecaoPersonagem, selecaoPet, instrucoes, loading]`.

### Cenas (Scenes) do Phaser
O jogo está dividido nas seguintes cenas sequenciais:

1. **Tela Inicial (`telaInicial` no arquivo `telaInicial.js`)**
   A primeira tela visualizada pelo usuário. Contém um fundo temático, nuvens com movimentação de fundo (Tween da esquerda para direita e vice-versa) simulando o vento, e um botão animado que pulsa para iniciar a jornada.
   
2. **Seleção de Personagem (`selecaoPersonagem` no arquivo `selecao.js`)**
   Apresenta um carrossel onde o jogador pode escolher entre quatro opções de personagens. A navegação do carrossel pode ser feita clicando nas setas na tela ou pelos direcionais do teclado. O jogador também digita um nome para o personagem usando uma input no DOM nativo do HTML. Os dados são salvos no `localStorage` do navegador.

3. **Seleção de Pet (`selecaoPet` no arquivo `selecao.js`)**
   Nesta tela o jogador deve escolher um pet como acompanhante (cachorro ou gato) e também inserir o nome do pet (via elemento DOM). Os dados também ficam armazenados via `localStorage`.
   
4. **Instruções (`instrucoes` no arquivo `selecao.js`)**
   Um quadro com imagens e setas para ensinar as mecânicas ao jogador, com botão de continuação para prosseguir.
   
5. **Loading (`loading` no arquivo `selecao.js`)**
   Uma clássica tela de carregamento que exibe uma mensagem por 3 segundos ("Carregando...") usando o método `time.delayedCall()` e depois transfere o jogador para o cenário real.
   
6. **Hall Cobasi (`hallCobasi` no arquivo `hallCobasi.js` - *Em Desenvolvimento*)**
   O início do jogo que atuará como cenário inicial ("Hall"). Tem configurações base para iniciar os sistemas de diálogo interativo onde um NPC fala com o jogador usando uma caixa de texto customizada.

## ⚙️ Tecnologias Utilizadas
- **HTML5 e CSS3**
- **JavaScript Moderno (ES6+)**
- **Phaser 3.55.2**: O motor central responsável pelo "Canvas", renderização de Assets, Tweens (animação de botões/nuvens) e Física Arcade.
- **LocalStorage**: Utilizado para salvar estados básicos da partida, como os IDs dos avatares/pets selecionados e os respectivos nomes.

## 🛠️ Como rodar?
Para rodar esse protótipo localmente com todas as funcionalidades e carregamento de arquivos na web (via Phaser), você vai precisar abrir através de um servidor local (Live Server via VSCode, ou Python http.server, etc). Basta rodar o servidor apontando para a pasta onde o `index.html` deste repositório está localizado.
