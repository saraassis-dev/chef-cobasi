# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="documents/other/logoInteli__1_.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0" width=30% height=30%></a>
</p>
<br>

# Cobasi Chef: A Receita do Afeto
[Clique aqui para jogar o Cobasi Chef!](https://graduacao.pages.git.inteli.edu.br/2026-1a/t25/g04/)



## Grupo 04 Patas

## 👨‍🎓 Integrantes: 
- [Beatriz da Silva Queiroz](https://www.linkedin.com/in/beatrizqueiroz2909/)
- [Eduardo Totti Thomé](https://www.linkedin.com/in/eduardototti/)
- [Felipe Weisman Rabinovich](https://www.linkedin.com/in/felipe-rabinovich-6899b8214/)
- [Guilherme Bassetti D'Elia](https://www.linkedin.com/in/guilherme-d-elia-251855272/)
- [Isabella Cristhini Ferreira de Assis](https://www.linkedin.com/in/isabella-assis-75170a2b9/)
- [Lucas Bianchezzi Oliveira](https://www.linkedin.com/in/lucasb-oliveira/)
- [Mateus Ramirez Tognola](https://www.linkedin.com/in/mateus-tognola-a908b73b6/)
- [Sara Nunes de Assis](https://www.linkedin.com/in/saranunesdeassis/)

## 👩‍🏫 Professores:
### Orientador(a) 
- [Fabiana Martins de Oliveira](https://www.linkedin.com/in/fabiana-martins-de-oliveira-8993b0b2/)

### Instrutores
- [Fabio Cassio de Souza (Negócios)](https://www.linkedin.com/in/fabiocassiosouza/)
- [Geraldo Magela Severino Vasconcelos (Matemática/Física)](https://www.linkedin.com/in/geraldo-magela-severino-vasconcelos-22b1b220/)
- [Julia Stateri (Design)](https://www.linkedin.com/in/juliastateri/)
- [Vanessa Nunes (Liderança)](https://www.linkedin.com/in/vanunes/)
- [Wesley Santos (Computação)](https://www.linkedin.com/in/silva-wesley/)

## 📜 Descrição

Cobasi Chef: A Receita do Afeto é um serious game desenvolvido com o objetivo de educar tutores de cães e gatos sobre as diferenças nutricionais entre os tipos de ração (Standard, Premium e Super Premium), utilizando uma abordagem gamificada e interativa.

O jogo propõe uma experiência imersiva em que o jogador assume o papel de um tutor que, ao visitar uma loja da Cobasi, é convidado a aprender na prática como são produzidas as rações. Ao longo da jornada, o jogador coleta ingredientes, prepara receitas e observa, em tempo real, os impactos nutricionais no seu pet por meio de indicadores como energia, vitalidade e absorção.

A proposta central é transformar a complexidade técnica da nutrição animal em um aprendizado acessível, visual e prático. Ao final da experiência, o jogador compreende como suas escolhas alimentares influenciam diretamente a saúde e o bem-estar do animal.

Além de educar, o jogo fortalece a conexão emocional entre tutor e pet, associando o conhecimento ao cuidado e posicionando a marca como referência em bem-estar animal.

[Clique aqui para jogar o Cobasi Chef!](https://graduacao.pages.git.inteli.edu.br/2026-1a/t25/g04/)

## 🎯 Objetivo do Projeto
- Educar tutores sobre nutrição pet
- Demonstrar, de forma prática, as diferenças entre categorias de ração
- Aumentar a consciência na tomada de decisão de compra
- Criar uma experiência interativa e emocional com a marca

## 🎬 Cenas
1. Loading
2. Menu(tela inicial)
3. Configuração de personagem
4. Configuração de pet
5. Instruções de controle
6. Introdução narrativa
7. Hall Cobasi
8. Loja
9. Cozinha
10. Mini-game
11. Cutscene

## 📁 Estrutura de pastas

Dentre os arquivos e pastas presentes na raiz do projeto, definem-se:

```text
.
├── documents/                # Materiais de planejamento e pesquisa (GDD)
│   ├── assets/               # Imagens e referências para documentação
│   └── gdd.md                # Game Development Document principal
├── src/                      # Código fonte do projeto
│   └── public/               # Pasta principal de execução
│       ├── assets/           # Arquivos de mídia do jogo
│       │   ├── ambient/      # Cenários e objetos estáticos
│       │   ├── fonts/        # Fontes personalizadas (pixel-font)
│       │   ├── icons/        # Ícones de UI (tecla E, exclamação)
│       │   ├── personagens/  # Spritesheets de heróis e pets
│       │   └── sons/         # Músicas e efeitos sonoros (.mp3)
│       ├── scripts/          # Lógica de programação (Phaser 3)
│       │   ├── cozinha/      # Componentes e lógica da cena principal (cozinha)
│       │   ├── miniGame/     # Mecânicas da cena do miniGame
│       │   ├── scenes/       # Definições de todas as cenas do jogo
│       │   └── sistemaGeral/ # Funções compartilhadas e carregadores
│       ├── gameConfig.js     # Configuração principal do motor Phaser
│       └── index.html        # Ponto de entrada do jogo (arquivo HTML)
├── .gitlab-ci.yml            # Pipeline de deploy automatizado (GitLab Pages)
└── README.md                 # Documentação principal da solução
```

## 🔧 Como executar o código

### Preparação do ambiente
Antes de começar, certifique-se de que possui um navegador moderno (Chrome, Firefox ou Edge) e siga os passos abaixo:


**1. Instale o VS Code**

Baixe e instale o editor de texto Visual Studio Code:
🔗 [https://code.visualstudio.com/download](https://code.visualstudio.com/download)

> ⚠️ **Importante:** Durante a instalação, certifique-se de selecionar a opção "aparecer opção de abrir com git bash"

---

**2. Instale o Git**

O Git é o controlador do sistema de versionamento (GitHub/GitLab). Baixe e instale:
🔗 [https://git-scm.com/downloads](https://git-scm.com/downloads)

> ⚠️ **Importante:** Durante a instalação, certifique-se de marcar a opção **"Git Bash Here"** para que ela apareça no menu de contexto do Windows.

---


**3. Instale um compilador**

Recomenda-se utilizar o Live Server como compilador para rodar o jogo localmente:

<img src="documents/other/liveServer.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0" width=40% height=40%>


<br>

### Execução do código
**1. Copie o URL do repositório**
1. No GitLab, clique no botão **"Clone"** e copie o link em **"Clone with HTTPS"** clicando no ícone de cópia ao lado da URL.


**2. Clone o repositório no seu computador**
   1. Navegue até a pasta onde deseja salvar o projeto no **Explorador de Arquivos**
   2. Clique com o **botão direito do mouse** → **"Mostrar mais opções"** → **"Open Git Bash here"**
   3. No terminal do Git Bash, digite o comando abaixo (substituindo a URL):

```bash
git clone <URL_DO_REPOSITÓRIO_COPIADA>
```

   4. Certifique-se de estar na branch **main**:

```bash
git checkout main
```

   5. Feche o terminal do Git Bash.

---

**3. Abra o projeto no ambiente de desenvolvimento (VS Code)**
   1. Abra o **VS Code**
   2. Vá em **Arquivo → Abrir Pasta** e navegue até o diretório `src/public/` dentro do repositório clonado

---

**4. Rode o jogo**

   1. No painel de arquivos do VS Code, clique com o **botão direito** sobre `index.html`
   2. Selecione **"Open with Live Server"**
      > O navegador abrirá automaticamente com o jogo rodando em `http://localhost:5500`.


## 🛠️ Construído com
Foi utilizado diversas ferramentas e stacks na produção do jogo como:

- **phaser js -** framework de produção de game
- **javascript -** linguagem de programação
- **html -** linguagem de marcação
- **css -** linguagem de estilização
- **git -** versionamento


## 🗃 Histórico de lançamentos

* 1.0.0 - 10/04/2026
    * Reajustes técnicos, visuais e funcionais do sistema geral
    * Ajustes de erros e bugs
    * Refinamentos finais
* 0.4.0 - 26/03/2026
    * Implementação da lógica de cozinha, reconhecimento de armários e HUD de status.
* 0.3.0 - 15/03/2026
    * Desenvolvimento das telas de seleção de personagens e integração dos nomes globais.
* 0.2.0 - 01/03/2026
    * Protótipo inicial de movimentação e colisão no Hall Cobasi.
* 0.1.0 - 20/02/2026
    * Esqueleto inicial do projeto e estruturação de pastas.


## 📋 Licença/License

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/Intelihub/Template_M1">MODELO GIT INTELI</a> by <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://github.com/Intelihub/Template_M1">Inteli, Beatriz Queiroz, Eduardo Totti, Felipe Rabinovich, Guilherme D'Elia, Isabella Assis, Lucas Bianchezzi, Mateus Tognola, Sara Nunes</a> is licensed under <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>
