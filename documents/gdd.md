<img src="../assets/logointeli.png">


# GDD - Game Design Document - Módulo 1 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo

#### Nomes dos integrantes do grupo



## Sumário

[1. Introdução](#c1)

[2. Visão Geral do Jogo](#c2)

[3. Game Design](#c3)

[4. Desenvolvimento do jogo](#c4)

[5. Casos de Teste](#c5)

[6. Conclusões e trabalhos futuros](#c6)

[7. Referências](#c7)

[Anexos](#c8)

<br>


# <a name="c1"></a>1. Introdução (sprints 1 a 4)

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria (sprint 2)



#### 1.1.1.1. Modelo de 5 Forças de Porter (sprint 2)



### 1.1.2. Análise SWOT (sprint 2)



### 1.1.3. Missão / Visão / Valores (sprint 2)



### 1.1.4. Proposta de Valor (sprint 4)



### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)



### 1.1.6. Matriz de Riscos (sprint 4)



### 1.1.7. Objetivos, Metas e Indicadores (sprint 4)



## 1.2. Requisitos do Projeto (sprints 1 e 2)






\# | Requisito  
---|---
1 | O jogo deve informar o tutor médio de cão e gato sobre os tipos de ração (de entrada, premium e super premium) 
2 | O jogo deve ter uma narrativa coerente com motivação inicial, meio e conclusão da jornada
3 | O jogo deve gerar conexão emocional com o jogador de forma acolhedora e sábia, transmitindo a personalidade da Cobasi 
4 | É essencial o jogo trabalhar com a emoção do jogador/tutor
5 | O jogo tem como objetivo instruir de forma didática e divertida sobre os efeitos de uma alimentação super premium
6 | As mecânicas principais serão, movimentação (teclas WASD e mouse) e serão bem claras
7 | O sistema deve exibir uma interface fixa (HUD) de vitalidade, energia (disposição) e fome
8 | O jogo deve apresentar caixas de diálogo e narração que explica, de forma resumida e acolhedora, os prós e contras da ração
9 | O jogo vai ter três "fases" 
10| A primeira fase o tutor irá "cozinhar" a ração de entrada, podendo visualizar quais ingredientes e suas qualidades que a compõe
11| A segunda fase o tutor irá "cozinhar" a ração premium, podendo visualizar quais ingredientes e suas qualidades 
12| A terceira fase o tutor irá "cozinhar" a ração super premium, podendo visualizar quais ingredientes e suas qualidades 


## 1.3. Público-alvo do Projeto (sprint 2)


# <a name="c2"></a>2. Visão Geral do Jogo (sprint 2)

## 2.1. Objetivos do Jogo (sprint 2)


## 2.2. Características do Jogo (sprint 2)

### 2.2.1. Gênero do Jogo (sprint 2)

 

### 2.2.2. Plataforma do Jogo (sprint 2)

Em navegadores para computadores

### 2.2.3. Número de jogadores (sprint 2)

Single Player

### 2.2.4. Títulos semelhantes e inspirações (sprint 2)



### 2.2.5. Tempo estimado de jogo (sprint 5)





# <a name="c3"></a>3. Game Design (sprints 2 e 3)

## 3.1. Enredo do Jogo (sprints 2 e 3)

 



## 3.2. Personagens (sprints 2 e 3)

### 3.2.1. Controláveis

 



### 3.2.2. Non-Playable Characters (NPC)




### 3.2.3. Diversidade e Representatividade dos Personagens



## 3.3. Mundo do jogo (sprints 2 e 3)



### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)



### 3.3.2. Navegação pelo mundo (sprints 2 e 3)



### 3.3.3. Condições climáticas e temporais (sprint 2)



### 3.3.4. Concept Art (sprint 2)



<img src="../assets/concept1.jpg">

Figura 1: detalhe da cena da partida do herói para a missão, usando sua nave

### 3.3.5. Trilha sonora (sprint 4)



*Exemplo de tabela*
\# | titulo | ocorrência | autoria
--- | --- | --- | ---
1 | tema de abertura | tela de início | própria
2 | tema de combate | cena de combate com inimigos comuns | Hans Zimmer
3 | ... 

## 3.4. Inventário e Bestiário (sprint 3)

### 3.4.1. Inventário


*Exemplo de tabela*
\# | item |  | como obter | função | efeito sonoro
--- | --- | --- | --- | --- | ---
1 | moeda | <img src="../assets/coin.png"> | há muitas espalhadas em todas as fases | acumula dinheiro para comprar outros itens | som de moeda
2 | madeira | <img src="../assets/wood.png"> | há muitas espalhadas em todas as fases | acumula madeira para construir casas | som de madeiras
3 | ... 

### 3.4.2. Bestiário


*Exemplo de tabela*
\# | inimigo |  | ocorrências | função | impacto | efeito sonoro
--- | --- | --- | --- | --- | --- | ---
1 | robô terrestre | <img src="../assets/inimigo2.PNG"> |  a partir da fase 1 | ataca o personagem vindo pelo chão em sua direção, com velocidade constante, atirando parafusos | se encostar no inimigo ou no parafuso arremessado, o personagem perde 1 ponto de vida | sons de tiros e engrenagens girando
2 | robô voador | <img src="../assets/inimigo1.PNG"> | a partir da fase 2 | ataca o personagem vindo pelo ar, fazendo movimento em 'V' quando se aproxima | se encostar, o personagem perde 3 pontos de vida | som de hélice
3 | ... 

## 3.5. Gameflow (Diagrama de cenas) (sprint 2)



## 3.6. Regras do jogo (sprint 3)







## 3.7. Mecânicas do jogo (sprint 3)







## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)



# <a name="c4"></a>4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo (sprint 1)
Título do jogo: Cobasi chef: A receita do Afeto. Nesta etapa inicial do desenvolvimento foi implementada 
a tela de abertura do jogo, representando a fachada da Cobasi, juntamente com o botão interativo “Iniciar Jogo”.
Essa interface funciona como ponto de entrada da experiência e estabelece o primeiro contato do jogador com a proposta narrativa.
A fachada da loja representa o início da jornada do tutor, marcando a motivação inicial da história: entrar na Cobasi para cuidar do seu pet.
A ambientação acolhedora e a representação visual da loja reforçam a identidade da Cobasi como mediadora do cuidado e do afeto.
Do ponto de vista técnico, a cena foi estruturada utilizando a engine Phaser 3, com organização em funções preload() e create(), garantindo o carregamento correto dos assets visuais e a implementação do botão interativo.

## 4.2. Desenvolvimento básico do jogo (sprint 2)



## 4.3. Desenvolvimento intermediário do jogo (sprint 3)



## 4.4. Desenvolvimento final do MVP (sprint 4)



## 4.5. Revisão do MVP (sprint 5)



# <a name="c5"></a>5. Testes

## 5.1. Casos de Teste (sprints 2 a 4)



*Exemplo de tabela*
\# | pré-condição | descrição do teste | pós-condição 
--- | --- | --- | --- 
1 | posicionar o jogo na tela de abertura | iniciar o jogo desde seu início | o jogo deve iniciar da fase 1
2 | posicionar o personagem em local seguro de inimigos | aguardar o tempo passar até o final da contagem | o personagem deve perder uma vida e reiniciar a fase
3 | ...

## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes


Nome | João Jonas (use nomes fictícios)
--- | ---
Já possuía experiência prévia com games? | sim, é um jogador casual
Conseguiu iniciar o jogo? | sim
Entendeu as regras e mecânicas do jogo? | entendeu as regras, mas sobre as mecânicas, apenas as essenciais, não explorou os comandos complexos
Conseguiu progredir no jogo? | sim, sem dificuldades  
Apresentou dificuldades? | Não, conseguiu jogar com facilidade e afirmou ser fácil
Que nota deu ao jogo? | 9.0
O que gostou no jogo? | Gostou  de como o jogo vai ficando mais difícil ao longo do tempo sem deixar de ser divertido
O que poderia melhorar no jogo? | A responsividade do personagem aos controles, disse que havia um pouco de atraso desde o momento do comando até a resposta do personagem

### 5.2.2 Melhorias


# <a name="c6"></a>6. Conclusões e trabalhos futuros (sprint 5)



# <a name="c7"></a>7. Referências (sprint 5)

_Incluir as principais referências de seu projeto, para que seu parceiro possa consultar caso ele se interessar em aprofundar. Um exemplo de referência de livro e de site:_<br>

LUCK, Heloisa. Liderança em gestão escolar. 4. ed. Petrópolis: Vozes, 2010. <br>
SOBRENOME, Nome. Título do livro: subtítulo do livro. Edição. Cidade de publicação: Nome da editora, Ano de publicação. <br>

INTELI. Adalove. Disponível em: https://adalove.inteli.edu.br/feed. Acesso em: 1 out. 2023 <br>
SOBRENOME, Nome. Título do site. Disponível em: link do site. Acesso em: Dia Mês Ano

# <a name="c8"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
