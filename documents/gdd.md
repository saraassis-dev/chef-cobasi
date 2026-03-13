<img src="../assets/logointeli.png">


# GDD - Game Design Document - Módulo 1 - Inteli



## Cobasi Chef

#### Nomes dos integrantes do grupo
- Beatriz Queiroz
- Eduardo Tott
- Felipe Rabinovich
- Guilherme D`Elia
- Isabella Assis.
- Lucas Bianchezzi
- Mateus Tognola
- Sara Nunes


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
A indústria pet no Brasil é a terceira maior do mundo e cresce de forma constante, impulsionada pela humanização dos animais de estimação. O mercado conta com grandes redes como Petz e Cobasi, que atuam no varejo físico e online, além de muitos pet shops independentes e indústrias de ração e medicamentos. As principais tendências são a venda de produtos premium, a expansão de serviços veterinários e o fortalecimento do modelo omnicanal. O setor é competitivo, com disputa por preço, escala e fidelização dos clientes.



#### 1.1.1.1. Modelo de 5 Forças de Porter

**Rivalidade entre Concorrentes Existentes**

Mesmo com a fusão entre Petz e Cobasi que resultou em um player com participação de mercado relevante a rivalidade entre concorrentes é moderada a alta. A concorrência se deslocou do varejo físico tradicional para o ecossistema digital, por meio de marketplaces generalistas como Mercado Livre e Amazon que utilizam sua malha logística para competir em preço e prazo de entrega. Além disso, há a fragmentação do mercado em pequenos pet shops de bairro e mercados que retém uma parcela significativa do consumo de conveniência e proximidade.


**Poder de barganha dos fornecedores**

No caso da Cobasi, observa-se um poder de negociação moderado a alto por parte dos fornecedores. A empresa opera com uma base ampla e diversificada de parceiros comerciais, o que reduz a dependência de fabricantes específicos e amplia sua capacidade de negociação em termos de preço, prazos e condições comerciais, principalmente por ser um varejo antigo no mercado. Entretanto, em categorias dominadas por marcas fortes, grandes multinacionais preservam elevada fidelidade do consumidor, o que lhes confere maior poder de barganha, devido ao forte reconhecimento de marca e à menor substituibilidade de seus produtos.

**Poder de barganha dos clientes**

Na Cobasi, o poder de negociação individual do cliente é considerado baixo. Por ser uma base de consumidores pulverizada, as decisões de compra de um único indivíduo não impactam os resultados globais da empresa. Além disso, o varejo pet trabalha com preços fixos, não permitindo margem para negociação direta de valores no ato da compra.No entanto, com o forte avanço do e-commerce, o poder do consumidor aumentou significativamente. No ambiente digital, o "custo de mudança" é praticamente nulo, permitindo ao cliente comparar preços e trocar de loja com apenas alguns cliques. A Cobasi aproveita essa posição para padronizar suas operações, utilizando programas de benefícios e conveniência para reter o público sem a necessidade de negociar preços caso a caso. Entretanto, no setor de varejo pet o poder de barganha do cliente é relativamente alto, pois há uma diversidade de varejos, petshop e marketplace que oferecem produtos.

**Ameaça de produtos substitutos**

A ameaça de produtos substitutos no setor pet e na Cobasi pode ser considerada baixa. Existem alternativas que atendem parcialmente às necessidades dos tutores, como a alimentação caseira, compras diretas em clínicas veterinárias e farmácias especializadas. Ainda assim, redes com amplo sortimento, como o caso da Cobasi, possuem maior capacidade de adaptação às tendências de consumo, o que contribui para mitigar parcialmente o impacto desses substitutos.

**Ameaça de novos entrantes**

A entrada de novos competidores no varejo pet em escala nacional enfrenta barreiras elevadas, como a necessidade de altos investimentos em infraestrutura logística, sistemas de tecnologia e consolidação de marca. Esses fatores dificultam o surgimento de novos players com porte semelhante ao das grandes redes, por isso a ameaça é baixa. Por outro lado, a abertura de pet shops locais permanece acessível devido ao baixo custo inicial de operação regional. A Cobasi se posiciona com uma rede de lojas já consolidada em pontos estratégicos, o que torna a entrada de novos concorrentes de grande porte um processo lento e de alto risco financeiro.


### 1.1.2. Análise SWOT 

**Forças (Strenghts)**

A Cobasi possui como principal diferencial a forte integração entre seus canais físicos e digitais, o que favorece uma logística mais ágil, melhor controle de estoques e prazos de entrega reduzidos. Esse modelo contribui para elevar a satisfação dos clientes e reforçar sua competitividade no varejo pet. Além disso, a empresa apresenta uma marca consolidada, ampla diversidade de produtos e marcas próprias, que ampliam sua rentabilidade. O reconhecimento como Great Place to Work evidencia práticas eficientes de gestão de pessoas, fortalecendo sua imagem institucional e capacidade de atrair profissionais qualificados (COBASI, 2024).

**Oportunidades (Oportunities)**

A fusão entre Cobasi e Petz, aprovada com restrições pelo Cade, representa uma oportunidade estratégica relevante, ao possibilitar ganhos de escala, maior eficiência logística e fortalecimento da operação nacional, ampliando o poder de negociação com fornecedores (AGÊNCIA BRASIL, 2025; INFOMONEY, 2025). Paralelamente, o crescimento consistente do setor pet, que alcançou faturamento de R$ 75,4 bilhões em 2024, indica um cenário favorável para expansão territorial e diversificação de serviços, como clínicas veterinárias e centros de estética animal, ampliando o portfólio da empresa (CÃES E GATOS, 2025).

**Fraquezas (Weakness)**

Entre os principais desafios internos da Cobasi, destacam-se questões relacionadas à gestão de pessoas, especialmente a alta rotatividade de funcionários e as escalas intensas de trabalho, fatores que podem comprometer a qualidade do atendimento e a estabilidade operacional (ACELERA VAREJO, 2026). Soma-se a isso a dependência crescente de sistemas tecnológicos para integrar os estoques físicos e digitais, aumentando a vulnerabilidade a falhas logísticas. Além disso, o processo de integração organizacional decorrente da fusão com a Petz exige alinhamento estratégico, cultural e operacional, representando um desafio relevante para a eficiência administrativa (AGÊNCIA BRASIL, 2025).

**Ameaças (Threads)**

O ambiente competitivo do varejo pet é fortemente influenciado pela atuação de grandes plataformas digitais, como Amazon e Mercado Livre, que se destacam por políticas agressivas de preços e prazos reduzidos de entrega, intensificando a pressão sobre as margens das redes especializadas. Ademais, as exigências regulatórias impostas pelo Cade após a fusão com a Petz, incluindo medidas de desinvestimento, podem limitar o ritmo de expansão da empresa (AGÊNCIA BRASIL, 2025; INFOMONEY, 2025). Por fim, a elevação da inflação tende a reduzir o poder de compra do consumidor, impactando diretamente o ticket médio do setor.

**Situação em frente a concorrencia**

Frente à concorrência agressiva de gigantes digitais, a Cobasi destaca-se internamente pela forte integração físico-digital, logística ágil e marca consolidada. Contudo, para sustentar essa vantagem, a empresa precisa solucionar fragilidades internas urgentes: a alta rotatividade de funcionários e o complexo desafio de unificar operações e culturas após a fusão com a Petz, evitando que falhas no atendimento afastem os clientes para os rivais.

### 1.1.3. Missão / Visão / Valores 

**Missão**

Oferecer aos tutores de animais uma experiência de compra diferenciada, por meio de um portfólio diversificado de produtos de qualidade, atendimento especializado, ambiente acolhedor e política de preços competitiva, garantindo conveniência, conforto e satisfação ao cliente.

**Visão**

Tornar-se o principal ecossistema integrado para pets, casa e jardim no Brasil, sendo referência em inovação, experiência de compra e eficiência logística.

**Valores**

- Compromisso com o cliente
- Ética
- Transparência
- Excelência
- Responsabilidade
- Trabalho em equipe


### 1.1.4. Proposta de Valor (sprint 4)



### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)



### 1.1.6. Matriz de Riscos (sprint 4)



### 1.1.7. Objetivos, Metas e Indicadores (sprint 4)



## 1.2. Requisitos do Projeto 

\# | Requisito funcionais
---|---
1 | O sistema de movimentação do jogador deverá ser controlada pela movimentação da câmera, exigindo o uso das teclas WASD para deslocamento
2 | Antes de iniciar o jogo, o jogador deverá receber instruções detalhadas sobre as mecânicas essenciais
3 | O sistema deve permitir a seleção inicial de personagens (tutores) e pets antes do início da jornada principal, com espaço para nomes
4 | O jogo deverá ter uma narrativa coerente com ínicio, meio e conclusão
5 | O jogo deverá ter uma cena de introdução a narrativa que introduzirá os personagens no hall da Cobasi
6 | O jogo deverá ter uma atendente (NPC) que vai convidar o tutor a descobrir o processo de rações
7 | O jogo deverá informar e conscientizar o tutor sobre os tipos de rações: de entrada, premium e super premium
8 | O jogo deverá disponibilizar uma mecânica de "Cozinha" onde o usuário interage com ingredientes (farelos, carnes, vitaminas) para produzir três tipos de ração.
9 | O jogo deverá ter uma interface (HUD) com vitalidade, energia, fome e absorção (fezes)
10| O jogo deverá ter três fases correspondentes aos tipos de ração, que será criada nas cozinhas
11| O jogo deverá ter um mini game ao fim de cada fase para testar cada ração e visualizar o HUD
12| O jogo deverá dar um feedback educativo a cada fase, permitindo a visualização das qualidades nutricionais de cada ração
13| O encerramento do jogo deve apresentar uma cena íntima onde o tutor  projeta um futuro longo e saudável para seu pet, baseando-se nas escolhas nutricionais feitas durante o jogo.

\# | Requisito não funcionais
---|---
1 | As cores do jogo devem estar alinhadas à identidade visual da Cobasi, transmitindo acolhimento e autoridade no setor pet.
2 | A estética do jogo deve ser em pixel art, garantindo um visual acessível e acolhedor
3 | O jogo deve ser otimizado para rodar em diferentes tamanhos de tela sem comprometer a jogabilidade ou a qualidade visual.
4 | O sistema deve apresentar uma interface de seleção de personagens. O usuário deverá obrigatoriamente definir um nome
5 | O jogo deve ter transições suaves entre cada cena
6 | Não haverá um sistema de dificuldade progressiva

## 1.3. Público-alvo do Projeto 

No cenário atual do varejo pet, o tutores de cães e gatos buscam muito mais do que apenas produtos, eles procura bem-estar e longevidade para seus companheiros. No entanto, a complexidade nutricional e a vasta gama de opções de dietas, que variam de rações standard a super premium, muitas vezes geram dúvidas e inseguranças no momento da compra. O jogo foi desenvolvido para o tutor médio da Cobasi, que possui um vínculo afetivo forte com seu pet, mas que ainda não sabe os critérios técnicos que diferenciam as categorias de ração.

Destinado a clientes que frequentam tanto as lojas físicas quanto o ecossistema digital da marca, o jogo digital oferece uma experiência de aprendizado ativo. O público é convidado a entender, de forma lúdica e interativa, como cada componente nutricional impacta a saúde do animal a longo prazo. O jogo atua como um facilitador na jornada de compra, transformando a dúvida em uma escolha consciente e embasada pelo conhecimento transmitido atráves da gamificação.

Dessa forma, a solução se estabelece como uma ponte educativa entre a Cobasi e seus clientes. Ao gamificar o conhecimento sobre nutrição de cães e gatos, a ferramenta não apenas informa, mas engaja o tutor emocionalmente, reforçando a imagem da Cobasi como uma autoridade que cuida e educa. Para o público-alvo, o jogo representa a oportunidade de oferecer o melhor cuidado possível, garantindo que a escolha da ração seja um ato de carinho e responsabilidade, elevando o padrão de saúde dos pets e a satisfação dos seus donos.


# <a name="c2"></a>2. Visão Geral do Jogo 

## 2.1. Objetivos do Jogo

No mercado pet atual, a decisão de compra trata-se de um compromisso com a saúde e a longevidade dos animais de estimação. Em um cenário onde a variedade de opções nutricionais pode confundir o consumidor, a utilização de ferramentas gamificadas surge como uma estratégia essencial, eficaz e divertida para educar o tutor de cães e gatos, transformando a complexidade técnica em conhecimento prático e acessível.

O projeto "Cobasi Chef: A Receita do Afeto" surge com o objetivo de educar o tutor através de uma experiência de simulação, onde as escolhas alimentares refletem diretamente e instantaneamente na saúde, na disposição e até na fisiologia do animal de estimação. Dessa forma, o jogo será um simulador de cuidado dividido em áreas temáticas (halls e cozinhas), onde o jogador deve preparar as rações para seu pet. O objetivo central é compreender cada alimento e seu impacto nas barras de status do animal: vitalidade, fome, energia e absorção (representada pelo indicador de fezes), utilizando diferentes categorias de ração: Standard, Premium e Super Premium. Através de mecânicas de exploração e interação (WASD e teclas de ação), o jogador aprenderá que certos ingredientes considerados nobres, como carnes frescas e ômega 3, não são apenas componentes de luxo, mas as chaves para uma maior longevidade e menor desperdício nutricional.

O fluxo de gameplay foi projetado para que o jogador experimente o contraste entre as dietas. Nas salas iniciais, o desafio demonstra que rações de menor complexidade nutricional exigem maior volume de consumo e resultam em menor energia. Ao progredir para a cozinha Super Premium, o objetivo é atingir o nível máximo de performance do pet, observando visualmente que uma nutrição mais complexa e completa gera alta saciedade e longevidade. O jogo é concluído quando o tutor consegue equilibrar todas as necessidades do animal, recebendo um feedback que associa a marca Cobasi a cuidado e conhecimento para os tutores.

Ao unir a ludicidade do "fazer a ração" com a ciência da nutrição, o jogo cumpre o propósito de transformar o tutor médio em um conhecedor dos diferentes tipos de ração e bem-estar do seu próprio pet. A experiência finaliza reforçando que, na Cobasi, o aprendizado sobre nutrição é o primeiro passo para garantir que o afeto se transforme em vida longa e saudável para cães e gatos.


## 2.2. Características do Jogo 

### 2.2.1. Gênero do Jogo
O jogo propõe uma experiência única e acolhedora ao combinar os gêneros Educativo (Serious Game), Simulação Interativa e Aventura. Essa integração busca ensinar, de maneira prática, visual e significativa, as diferenças entre os tipos de ração e seus impactos no bem-estar do pet, utilizando mecânicas lúdicas e mini-games para aumentar o engajamento do jogador.

 
### 2.2.2. Plataforma do Jogo 

O jogo foi desenvolvido para ser acessível tanto em computadores desktop quanto em dispositivos móveis, como smartphones e tablets. Essa decisão busca ampliar o alcance do público, oferecendo maior flexibilidade para que o jogador acesse a experiência em diferentes contextos.

Trata-se de um jogo de navegador, que necessita apenas do acesso à internet e a um navegador, facilitando a acessibilidade. 


### 2.2.3. Número de jogadores 
O jogo foi projetado para experiência single-player, permitindo que um único jogador vivencie toda a jornada de forma individual e imersiva. Dessa forma, além da imersão há uma conexão mais direta com o usuário.


### 2.2.4. Títulos semelhantes e inspirações 

O desenvolvimento do jogo foi guiado por referências consolidadas nos gêneros de simulação culinária e experiências interativas. Como principal inspiração, destaca-se Cooking Mama, que influenciou diretamente a mecânica de preparo passo a passo por meio de interações simples e lúdicas, servindo como base para a dinâmica de produção das rações.

Além disso, Overcooked foi analisado como referência para a criação de atividades dinâmicas e envolventes relacionadas ao preparo de alimentos, contribuindo para tornar a experiência mais divertida e ritmada.

O jogo Papa's Pizzeria também serviu como inspiração para a estrutura de montagem de receitas e feedback visual ao jogador, especialmente na clareza das etapas de produção e na resposta imediata às ações realizadas.

Em conjunto, essas referências orientaram a criação de uma experiência que combina aprendizado e entretenimento por meio de mecânicas culinárias acessíveis, visuais e engajadoras.



### 2.2.5. Tempo estimado de jogo 
O tempo médio de jogo foi estimado entre 20 e 30 minutos. Essa duração foi definida para proporcionar uma experiência dinâmica e envolvente, permitindo que o jogador percorra todas as etapas propostas, absorva os conteúdos educativos e mantenha o engajamento do início ao fim, sem tornar a experiência excessivamente longa.



# <a name="c3"></a>3. Game Design 

## 3.1. Enredo do Jogo 
A história começa quando o protagonista, dedicado e curioso, recebe um convite especial da Cobasi para participar de uma visitação exclusiva. A proposta é vivenciar, na prática, como são produzidos os diferentes tipos de ração e compreender suas diferenças nutricionais e seus impactos reais na saúde dos pets.

Animado com a oportunidade, ele vai até a loja acompanhado de seu fiel companheiro de quatro patas. Logo na entrada, os dois são recepcionados por um funcionário carismático da Cobasi, que se apresenta como guia da experiência. Ele explica que a visita não será apenas demonstrativa, pois o tutor participará ativamente da produção das rações, acompanhando cada etapa do processo e compreendendo que nutrir é mais do que alimentar: é cuidado e amor.

Durante o próprio processo de produção, o guia apresenta e explica, de forma gradual, os três principais tipos de ração — standard, premium e super premium/natural — contextualizando suas diferenças nutricionais conforme cada fase da experiência. Em seguida, o grupo segue para uma cozinha experimental localizada dentro do estabelecimento. O ambiente é organizado, com bancadas, ingredientes separados e uma caldeira.

A experiência começa pela ração standard. Sob orientação do guia, o tutor seleciona os ingredientes indicados, combina-os corretamente e os adiciona à caldeira, acompanhando o preparo até a finalização. Assim que a ração fica pronta, seu pet a experimenta.

Em seguida, inicia-se um mini-game. A dinâmica simula os efeitos da alimentação no organismo do animal, como variação de energia, fome e longevidade. Ao final da atividade, o pet realiza suas necessidades, permitindo que o tutor observe, de forma leve e didática, os resultados da ração consumida.

De volta à cozinha, o processo se repete com a ração premium, agora utilizando ingredientes de maior qualidade e uma formulação mais balanceada. O mini-game é o mesmo, porém apresenta vantagens claras nos resultados do pet, evidenciando melhorias perceptíveis em seus indicadores gerais, como maior disposição e melhor digestão.

Por fim, chega o momento da ração super premium/natural. Os ingredientes são ainda mais selecionados, com alto teor nutricional e natural. A preparação exige mais atenção aos detalhes, reforçando a ideia de cuidado e qualidade. No teste final, utilizando novamente o mesmo mini-game, os resultados são ainda mais evidentes: maior vitalidade, melhor aproveitamento dos nutrientes e indicadores altamente positivos no bem-estar geral do pet.

Ao concluir a experiência, o tutor não apenas compreende as diferenças entre os tipos de ração, mas vivencia, de forma prática e emocional, como cada escolha impacta diretamente a saúde de seu companheiro. A cena final acontece já na casa do tutor, apenas ao lado de seu pet, em um momento de tranquilidade, enquanto ele relembra a visita e reflete sobre a importância de cada ração que foi criada e de como suas escolhas influenciam a vida de quem ele ama.



## 3.2. Personagens 


### 3.2.1. Controláveis
No serious game desenvolvido para a Cobasi, o jogador terá a possibilidade de selecionar os personagens que representará ele e seu pet durante o aprendizado sobre rações. Os personagens disponíveis foram criados para refletir a diversidade de clientes.

### Personagens disponíveis

Os personagens disponíveis foram criados para refletir a diversidade de clientes. O jogador pode escolher entre quatro personagens diferentes para prosseguir na experiência, sendo duas mulheres e dois homens. Além disso, há duas opções de pet disponíveis para acompanhar o tutor: cachorro ou gato.

<p align="center">
  <img src="documents/other/tutores.png" width="700">
</p>

<p align="center">
  <img src="documents/other/pet.png" width="700">
</p>


### 3.2.2. Non-Playable Characters (NPC)
O jogo contém um NPC que é importante para o desdobrar da história, sendo a atendente, que convida o tutor a viver a experiência de conhecer o processo por trás das rações.

<p align="center">
  <img src="documents/other/npc.png" width="350">
</p>

### 3.2.3. Diversidade e Representatividade dos Personagens
A criação dos personagens em Cobasi Chef: a cozinha do afeto, refletem o cenário nacional da diversidade física e étnica da população brasileira. Por meio da abertura a seleção de avatares com diferentes tons de pele e traços físicos, cria-se a ampliação da identificação dos jogadores com o próprio personagem escolhido.

Segundo o IBGE (Censo 2022), cerca de 56,8% da população brasileira se declara preta ou parda, e existe ampla diversidade de características físicas no território nacional. Incorporar essas variações nos avatares contribui para que uma maior gama de pessoas se reconheçam no jogo e sintam-se mais bem representadas e contentes com a proposta do jogo.

Ademais, a inclusão abrange áreas além da representação dos personagens. A forma utilizada para explicar os processos busca atender todas as camadas do nosso público-alvo, fornecendo conhecimento suficiente de maneira simples, eficaz e alinhada com o desejo constante de cuidado físico e emocional com os pets, em especial, os Pet Lovers, público que representa mais da metade dos tutores no Brasil segundo a pesquisa da COMAC pelo grupo Radar Pet.



## 3.3. Mundo do jogo 

<img src="documents/other/telaInicialCobasi.png" width="700">

O mundo do jogo é ambientado principalmente no universo de uma loja da rede Cobasi, revelando um espaço lúdico e focado nos bastidores da alimentação pet. A progressão espacial guia o jogador desde um ambiente externo e familiar até o coração da produção artesanal das rações.

Com isso, o mundo do jogo consiste em uma progressão de cinco macroambientes interligados, cada um com um propósito específico de gameplay e narrativa:

O Jardim (Área de Tutorial): Uma área externa, vibrante e segura. Funciona como um espaço de calibração e teste, onde o jogador aprende os controles e as mecânicas básicas de movimentação antes do início oficial da narrativa.

A Introdução a Narrativa: Cena em que o jogador não controla, o jogo apenas transita para o hall da Cobasi.

O Hall da Cobasi : É um ambiente receptivo, espelhando a fachada e o caixa de uma loja real. É aqui que o jogador interage com a atendente, que atua como guia, dando o pontapé inicial na história do jogo.

Os Corredores da Loja (Transição e Aprendizado): O interior comercial da loja. O jogador navega pelas prateleiras e produtos familiares em busca da misteriosa porta dos fundos. Este cenário serve para entregar os primeiros ensinamentos e ambientar o player na temática pet.

A Cozinha dos Fundos (Core do Jogo): Acessada pela porta dos fundos, é o cenário principal onde a magia acontece. É um ambiente detalhado e interativo, focado no microgerenciamento, onde o jogador pode inspecionar de perto, processar e combinar cada ingrediente que compõe os diferentes tipos de ração.

Espaços de Teste (Área de Minigames): Cenários que intercalam as sessões de criação na cozinha. São espaços lúdicos onde ocorrem os minigames práticos para avaliar os status e efeitos (como energia, brilho do pelo, agilidade, etc.) que a ração recém-criada causou no pet ao ser consumida.

A Casa do Tutor (Desfecho e Reflexão): O ambiente final do jogo. Um cenário intimista, familiar e acolhedor, que contrasta com a agitação da loja. É o local de calmaria onde ocorre o desfecho da narrativa, servindo para o tutor relembrar e consolidar tudo o que aprendeu sobre a nutrição e os cuidados com seu pet durante a jornada.

### 3.3.1. Locações Principais e/ou Mapas 
##### Visão Geral
1. O jogo utiliza um visual estilo indie em 2d, com um clima aconchegante e estética familiar do cotidiano.

2. Locações Principais

| Local | Descrição Narrativa | Função no jogo |
|----------|----------|----------|
| Fachada da Loja Cobasi | Local que contextualiza a história, onde o personagem e pet entra na loja | Contextualiza a história |
| Hall da Loja Cobasi | Onde o atendente e o tutor têm o primeiro contato | Diálogo inicial |
| Cozinha | É realizado a produção de cada tipo de ração | Fase interativa |
| Mini games(3) | Os efeitos das rações são testados por meio de mini games | Mini game  |
| Final | É realizado a finalização da história de forma reflexiva e emocional | Conclusão da história |

O jogo se passa em sua maior parte, dentro da loja da Cobasi. Em ordem cronológica do jogo, tem-se:

#### 1. Entrada da cobasi:
Onde é realizado a introdução da narrativa do jogo, havendo a exibição do personagem principal entrando na loja junto ao seu pet.
| Item | Ilustração | Cena |
|----------|----------|----------|
| Loja Cobasi    |  <img src="documents/other/introducao-narrativa.png" width="200">  | Entrada Cobasi     |


#### 2. Hall Cobasi 
Onde o tutor (personagem principal) e seu pet serão recepcionados pelo antendente da loja e serão informados sobre como será a visitação aos processos produtivos de rações e uma breve introdução ás diferenças e importâncias.
| Item | Ilustração |
|----------|----------|
| Balcão | (imagem) |
| Porta entrada | (imagem) |

### 3. Interior da loja
| Porta cozinha | (imagem) |
| Armários | (imagem) |

#### 4. Cozinha Cobasi (ainda não desenvolvido)
Onde o tutor produzirá cada tipo de ração de forma guiada, unindo os ingrediente na Caldeira, produzindo e fornecendo ao pet para a ingestão da ração produzida.
| Item | Ilustração |
|----------|----------|
| Farelo de carne |  <img src="documents/other/fareloCarne.png" width="200"> |
| Farelo de osso |   <img src="documents/other/fareloOsso.png" width="200"> |
| Farelo de soja |   <img src="documents/other/fareloSoja.png" width="200"> |
| Farinha |   <img src="documents/other/farinhaCobasi.png" width="200"> |
| Frutas |   <img src="documents/other/frutasCobasi.png" width="200"> |
| Glúten  |   <img src="documents/other/glutenMilho.png" width="200"> |
| Osso |   <img src="documents/other/osso.png" width="200"> |
| Salmão |   <img src="documents/other/salmaoCobasi.png" width="200"> |
| Carne fresca |   <img src="documents/other/carneCobasi.png" width="200"> |

#### 4. Mini-games (ainda não desenvolvido)
| Item | Ilustração |
|----------|----------|
|  |  |


#### 5. Desfecho na casa do tutor (ainda não desenvolvido)
| Item | Ilustração |
|----------|----------|
|  |  |



### 3.3.2. Navegação pelo mundo 
A navegação do personagem é realizada da seguinte forma em ordem cronológica das cenas:
A movimentação é livre, com o jogador podendo mover-se durante as cenas livremente exceto durante a introdução a narrativa e diálogos. Ademais, o pet acompanha sempre o movimento do jogador principal, exceto nos mini games, cuja dinâmica se altera totalmente, sendo uma interação direta do player com o pet.

O jogador se movimenta por meio dos controles:
- ↑ Cima
- ↓ Baixo
- ← Esquerda
- → Direita

O personagem:
- Não pode atravessar paredes ou objetos sólidos.
- Interage com NPCs pressionando tecla de ação.
- Pode entrar em construções por meio da porta.

| Cena | Tipo | Requisitos de acesso |
|----------|----------|----------|
| Hall da Loja Cobasi | Área de história | Nenhum |
| Cozinha | Área de interação | Passar pela porta dos fundos |
| Mini-games(3) | Área de interação | Produzir a ração na Cozinha e dar ao pet para comer |
| Final | Área de história | Ter passado pela cozinha e consequentemente mini-games |



### 3.3.3. Condições climáticas e temporais 
O ambiente do jogo discorre em um clima limpo, parcialmente nublado no período da tarde, por volta das 14 horas.


### 3.3.4. Concept Art 

Conceptualização geral do fluxo visual do jogo.
![GENERAL_INTRO_CONCEPT_ART](documents/other/conceptualArtGeneralIdea.jpeg)



### 3.3.5. Trilha sonora (sprint 4)




## 3.4. Inventário e Bestiário (sprint 3)

### 3.4.1. Inventário  (imagens serão inseridas assim que o design estiver pronto)
Dentre os itens coletáveis ou que podem ser carregados pelo usuário estão os ingredientes utilizados na Cozinha no momento da produção dos diferentes tipos de rações.

| Item | Ilustração | Meios de obtenção | Função |
|----------|----------|----------|----------|
| Farelos | (imagem) | adentrando a cozinha | produzir ração |
| Gordura | (imagem) | adentrando a cozinha | produzir ração |
| Corantes | (imagem) | adentrando a cozinha | produzir ração |
| Carboidratos | (imagem) | adentrando a cozinha | produzir ração |
| Proteínas de alto valor biológico | (imagem) | adentrando a cozinha | produzir ração |
| Gorduras | (imagem) | adentrando a cozinha | produzir ração |
| Vitaminas | (imagem) | adentrando a cozinha | produzir ração |
| Carne fresca | (imagem) | adentrando a cozinha | produzir ração |
| Frutas | (imagem) | adentrando a cozinha | produzir ração |
| Ômega 3 | (imagem) | adentrando a cozinha | produzir ração |



### 3.4.2. Bestiário
Não se aplica

## 3.5. Gameflow (Diagrama de cenas) 

Apresentamos o Game Flow das cenas entregues até o momento, o qual será atualizado a cada sprint. Esta versão contempla as cenas introdutórias e o desenvolvimento intermediário do jogo. Para visualizar o diagrama com melhor resolução, acesse o link do Canva a seguir: https://www.canva.com/design/DAHDkRWEoz0/TgtCNMoW2HYo0xD4Ir_HxA/edit?utm_content=DAHDkRWEoz0&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton

![GAMEFLOW_JOGO](documents/other/print1.jpg)
![GAMEFLOW_JOGO](documents/other/sprint2.jpg)
![GAMEFLOW_JOGO](documents/other/sprint3.jpg)
![GAMEFLOW_JOGO](documents/other/print4.jpg)


## 3.6. Regras do jogo (sprint 3)
Nesta seção, serão apresentadas as regras de funcionamento do jogo, que definem a lógica de interação, os 
critérios de progressão entre as fases e os desafios que compõem a experiência do jogador. Essas regras 
asseguram a consistência interna da mecânica do jogo, orientam as ações esperadas do participante e 
promovem a assimilação dos valores institucionais da Cobasi (focados no cuidado e na nutrição animal) 
por meio da gamificação.

No projeto, as regras foram estruturadas com base na fabricação correta de receitas em um mini-game de 
cozinha (cooking) e no teste prático de desempenho, sendo necessário concluir a criação e o teste de um 
alimento para avançar à próxima etapa.
Cada ciclo do jogo será construído com base em uma categoria de nutrição oferecida pela Cobasi: Ração 
Standard, Ração Premium e Ração Super Premium. A ambientação, os ingredientes interativos e as mecânicas 
de desempenho do pet refletem esses conceitos de qualidade, promovendo a imersão e a compreensão prática 
de como a alimentação afeta a energia e a saúde do animal.

Ao iniciar o jogo, o participante acessará as telas de personalização, onde definirá seu nome e escolherá 
seu pet (gato ou cachorro). Inicialmente, apenas a área de tutorial (jardim) estará disponível, onde as regras básicas de controle serão ensinadas. Após uma introdução com a atendente da loja, o jogador será direcionado à cozinha, o ambiente principal onde a progressão lógica do jogo acontece.
Diversos elementos da cozinha e do mini-game de ação contêm interações e regras de uso. Por exemplo:
Ingredientes na bancada que devem ser selecionados na ordem exata da receita;
Utensílios de preparo que exigem precisão do jogador para criar a ração sem falhar;
Obstáculos e desafios no mini-game de teste que exigem reflexo e movimentação;
O próprio pet, cujos atributos mecânicos (como velocidade ou altura do pulo) são alterados pelo jogo em 
resposta direta à categoria da ração consumida.

A título de exemplo, a primeira etapa obrigatória do projeto corresponde à fabricação da ração Standard. 
Na cozinha, o jogador é orientado a reunir os ingredientes corretos. O desafio consiste em executar o 
mini-game de culinária obedecendo às regras de preparo. Ao final da execução correta, a ração é gerada e o 
pet a consome, validando a primeira parte da regra de progressão.
O segundo desafio da fase exige que o jogador teste essa ração controlando o pet em um mini-game de ação. 
Como a ração consumida foi a Standard, as regras do sistema definem que os atributos do pet estarão em seu 
nível básico. O jogador deverá aplicar suas habilidades para vencer o desafio. Nas rodadas seguintes 
(Premium e Super Premium), o jogador repetirá o processo de cozinhar, mas a regra do jogo o recompensará 
aplicando multiplicadores positivos nos atributos do pet, facilitando os desafios em resposta à melhoria da
 qualidade do alimento.
 
O jogador deve passar por todos os ciclos, resolver os desafios de fabricação sem errar as receitas e 
concluir os mini-games de ação de todas as três categorias de ração. A conclusão da ração Super Premium 
funciona como a chave final do jogo, indispensável para concluir a etapa, levando o jogador à cena de 
encerramento em casa, onde os aprendizados sobre nutrição são consolidados.







## 3.7. Mecânicas do jogo (sprint 3)

Nesta seção, serão apresentadas as mecânicas do jogo, que correspondem ao conjunto de funcionalidades responsáveis por assegurar
seu funcionamento conforme o planejado pelos desenvolvedores. Essas mecânicas englobam a movimentação do personagem e as interações com 
o ambiente e objetos, além do diálogo com a atendente (NPC), elementos que influenciam diretamente a jogabilidade.
Nesse sentido, o jogador poderá utilizar as clássicas teclas "W", "A", "S" e "D" para navegar livremente e explorar 
os cenários: o jardim, o hall, os corredores da Cobasi, a cozinha e o minigame. Dentro desses ambientes, será possível realizar 
ações diretas por meio da tecla "E", que funcionará como o botão principal para interagir com os elementos desejados e iniciar conversas.


| Mecânicas | Comandos | Ação | 
|----------|----------|----------|
|[ W ]     |      Tecla W      |   Permite que o jogador movimente o personagem para frente.|
|[ S ]     |      Tecla S    |     Permite que o jogador movimente o personagem para trás.|
|[ A ]     |      Tecla A    |     Permite que o jogador movimente o personagem para a esquerda.|
|[ D ]     |      Tecla D    |     Permite que o jogador movimente o personagem para a direita.|
|[ E ]     |     Tecla E   |      Permite que o jogador interaja com itens e objetos, além de iniciar diálogos com personagens.|


Dessa forma, o jogo aposta em comandos diretos via teclado, promovendo uma jogabilidade intuitiva e de fácil assimilação.
A experiência é baseada na livre exploração dos ambientes e na interação dinâmica, focada especialmente na resolução dos minigames, 
no uso da cozinha para a criação de ração e no atendimento feito pela NPC da loja.





## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)



# <a name="c4"></a>4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo 

Nesta etapa inicial do desenvolvimento foi implementada a tela de abertura do jogo, representando a fachada da Cobasi, juntamente com o botão interativo “Iniciar Jogo”.
Essa interface funciona como ponto de entrada da experiência e estabelece o primeiro contato do jogador com a proposta narrativa.
A fachada da loja representa o início da jornada do tutor, marcando a motivação inicial da história: entrar na Cobasi para cuidar do seu pet. A cena tela inicial foi estruturada na engine Phaser 3 para materializar a fachada da loja Cobasi, cumprindo o Requisito Não Funcional 1 ao utilizar uma paleta de cores e assets em pixel art que reforçam o acolhimento e a autoridade da marca no setor pet, como mostrado a seguir:

<p align="center"><strong>Tela Inicial</strong></p>

<p align="center">
  <img src="documents/other/telaInicial.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

Tecnicamente, a cena utiliza as funções preload() para o carregamento otimizado de assets e create() para a montagem dinâmica do cenário.
Para garantir o Requisito Não Funcional 2, a implementação utiliza as variáveis gameState.tamanhoTelaX e tamanhoTelaY no método 
setDisplaySize, assegurando que a interface seja responsiva e mantenha a integridade visual em diferentes resoluções. A organização do código em lógica modular preparou o terreno para os próximos passos, que incluem a implementação do sistema de seleção de tutores e pets (RF #3) e o desenvolvimento da mecânica de "Cozinha" (RF #7), onde o jogador passará a interagir com os ingredientes e as qualidades nutricionais das rações.

## 4.2. Desenvolvimento básico do jogo 

Nesta segunda etapa do projeto, o escopo de desenvolvimento foi focado na criação do fluxo pré-jogo, garantindo a personalização da experiência e a construção da base lógica que antecede a gameplay principal. O objetivo foi concretizar a captação de dados do jogador e estruturar a navegação inicial do sistema.

4.2.1. Descrição concreta do que foi entregue
Arquitetura e Uso de Classes: Estruturámos o código do jogo utilizando o conceito de Classes (Orientação a Objetos). Isto permitiu-nos criar um código mais modular e limpo, onde cada cena (Ecrã Inicial, Seleção, etc.) e entidade principal possui o seu próprio escopo e regras bem definidas.

Interface e Interatividade (Atendendo ao RF #3 e RNF #4): Para cumprir o RF #3 (seleção inicial de personagens e pets), aprendemos a tornar a interface funcional criando botões interativos. Descobrimos que a captura de texto nativa no canvas é limitada. Portanto, para garantir o cumprimento rigoroso do RNF #4 (obrigatoriedade de definir um nome), aprendemos a integrar o Phaser com a DOM, criando caixas de texto via HTML (this.add.dom()) sobrepostas ao jogo. Isto permitiu capturar o input do teclado e bloquear o avanço caso os campos estivessem vazios.
Gestão e Transições de Cenas (Atendendo ao RNF #5): Estruturámos o fluxo do jogo utilizando a gestão de cenas nativa do Phaser, garantindo o cumprimento do RNF #5 (transições suaves entre cada cena). Empregámos amplamente os métodos this.scene.start('NomeDaCena') para iniciar novas telas e fazer a passagem dos dados (nomes escolhidos), aliados ao this.scene.stop() para encerrar corretamente a cena anterior, otimizando o processamento do jogo.

4.2.2. Evidências Visuais

Abaixo estão os registros das implementações realizadas nesta sprint, evidenciando a interface funcional, a validação de campos e a aplicação da pixel art dentro da paleta de cores da marca (RNF #1):

<p align="center"><strong>Figura 1: Seleção de Personagem</strong></p>
<p align="center">
<img src="documents/other/selecionePersonagem.png" width="700">
</p>

<p align="center"><em>Descrição: Interface de escolha do tutor. Destaque para o campo de texto implementado para garantir a nomeação obrigatória antes de prosseguir.</em></p>

<p align="center"><strong>Figura 2: Seleção do Pet</strong></p>
<p align="center">
<img src="documents/other/selecionePet.png" width="700">
</p>
<p align="center"><em>Descrição: Tela subsequente onde o jogador define a espécie do pet (cão ou gato) e insere seu nome, estabelecendo o vínculo afetivo inicial.</em></p>

<p align="center"><strong>Figura 3: Protótipo da Tela de Mecânicas</strong></p>
<p align="center">
<img src="documents/other/mecanicas.png" width="700">
</p>
<p align="center"><em>Descrição: Interface visual inicial dos comandos. Esta tela serviu como estudo de design antes da equipe decidir substituí-la por um tutorial prático e interativo no próprio ambiente do jogo.</em></p>


<p align="center"><strong>Figura 4: Tela de Carregamento</strong></p>
<p align="center">
<img src="documents/other/loading.png" width="700">
</p> 
<p align="center"><em>Descrição: Tela de Carregamento para o jogo renderizar</em></p>


4.2.3. Dificuldades e Soluções

A principal dificuldade enfrentada na Sprint foi o fato de que os membros alocados para realizar o desenvolvimento básico do jogo não possuíam contato prévio com programação ou com a engine utilizada (Phaser 3). O desafio era compreender a lógica de código e a estrutura do jogo a tempo de entregar as funcionalidades da etapa.

Solução: Para superar essa barreira, a equipe adotou uma estratégia de nivelamento de conhecimento. Foram realizados minicursos internos, aliados a um acompanhamento próximo (mentoria) por parte da antiga equipe de desenvolvimento, que já possuía mais familiaridade com o código.

Resultado: Essa abordagem colaborativa foi extremamente bem-sucedida. Após o período inicial de estudos e quebra da barreira do primeiro contato, a curva de aprendizado acelerou e o desenvolvimento fluiu de maneira constante, permitindo que a equipe entregasse todas as interfaces e lógicas propostas para a etapa.


## 4.3. Desenvolvimento intermediário do jogo (sprint 3)

Durante a Sprint 3, nossos esforços foram direcionados tanto para o refinamento das telas desenvolvidas anteriormente quanto para a expansão da narrativa e das mecânicas do jogo. O progresso desta etapa abrangeu o trajeto completo que vai desde o tutorial interativo até o interior da loja da Cobasi, cenário que antecede o início das fases principais.
Com essas implementações, atendemos a três requisitos funcionais: estruturamos a base da narrativa do jogo (RF4), criamos a cena de introdução dos personagens no hall da Cobasi (RF5) e desenvolvemos o sistema de diálogo onde a atendente (NPC) convida o tutor a conhecer o processo das rações (RF6).

<strong>Atualizações gerais:<strong>

Realizamos refinamentos no design das telas desenvolvidas anteriormente, como a alteração da cor da fonte (de branco para preto) com o objetivo de melhorar a legibilidade e a acessibilidade visual. Além disso, atualizamos os assets gráficos dos pets e aplicamos correções estruturais no código para otimizar o desempenho do jogo.

<strong>Telas entregues:<strong>

<strong>Figura 5: Tela do Tutorial</strong></p>

Desenvolvida estrategicamente para facilitar o aprendizado do jogador. Esta cena demonstra na prática o funcionamento do mapeamento de teclas (WASD), garantindo que o usuário domine a principal mecânica de movimentação e interação do jogo de forma intuitiva.
<p align="center">
  <img src="documents/other/fundoJardim.jpeg" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Figura 6: Tela da introdução a narrativa</strong></p>

Atua como o ponto de partida da história, conectando o jogador ao universo do game. Essa cena marca a transição fluida entre a etapa de instruções técnicas e a imersão total na trama principal do jogo.
<p align="center">
  <img src="documents/other/introducao-narrativa.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Figura 7: Tela do Hall Cobasi</strong></p>

Apresenta um sistema de diálogo interativo entre a atendente e o tutor. Por meio dessa conversa, o NPC fornece instruções contextuais e prepara o jogador para os desafios seguintes, introduzindo de forma clara os objetivos e as tarefas que ele precisará cumprir.
<p align="center">
  <img src="documents/other/hall-cobasi.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Figura 8: Tela da interior da loja Cobasi</strong></p>

Trata-se de um ambiente interativo que representa o interior da loja. Ao avançar para a porta dos fundos, o jogador é conduzido à cozinha, que atua como a primeira fase principal do jogo. Neste novo cenário, o usuário passará por interações preparatórias antes de iniciar as mecânicas de produção das rações.
<p align="center">
  <img src="documents/other/interiorLoja.jpeg" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

As cenas apresentam arte 100% original e finalizada, contando com assets próprios como árvores e bancos. Além do design concluído, o código já se encontra totalmente funcional e os textos de instrução foram devidamente revisados.

<strong>Próximos passos<strong>

Para a próxima sprint, planejamos:

Desenvolver as três fases principais do jogo, integrando a mecânica de preparo da ração específica de cada etapa, seguida por um minigame interativo para testar a qualidade do produto final.

Aplicar conceitos de física e matemática nas mecânicas do game, garantindo desafios mais precisos, lógicos e um gameplay mais polido.

Avançar na estruturação de negócios, com foco total na consolidação e entrega do nosso MVP (Produto Mínimo Viável).

Com essas implementações, buscamos consolidar a experiência do jogo, entregando um produto funcional, dinâmico e altamente engajador para o universo da Cobasi.



## 4.4. Desenvolvimento final do MVP (sprint 4)



## 4.5. Revisão do MVP (sprint 5)



# <a name="c5"></a>5. Testes

## 5.1. Casos de Testes

<div align="center">
  <p>Esta seção detalha os casos de teste elaborados para validar as funcionalidades do jogo. Nas tabelas a seguir, os principais cenários estão organizados passo a passo, descrevendo o estado inicial do sistema (pré-condições), as interações realizadas pelo jogador (ações) e as respostas esperadas (pós-condições). Essa estrutura permite verificar de forma objetiva como o jogo deve se comportar em diferentes situações.</p>
</div>

| Nº | pré-condição | descrição do teste | Pós condição |
| :--- | :--- | :---: | ---: |
| 1 | Abrir o jogo | Iniciar na tela de loading | A tela de loading é exibida corretamente com a logo do jogo |
| 2 | Tela de carregamento finalizada | Redirecionar automaticamente para a tela inicial | A tela inicial aparece com a imagem de fundo e o botão iniciar |
| 3 | Estar na tela inicial | Clicar no botão iniciar | O jogo avança para a tela de seleção de personagens |
| 4 | Estar na tela de seleção de personagens | Selecionar um dos 4 personagens | O personagem escolhido é marcado como selecionado e fica salvo para uso posterior |
| 5 | Estar na tela de seleção de personagens | Tentar avançar sem inserir o nome | A seta de avançar permanece na cor vermelha e inativa, impedindo a ação |
| 6 | Estar na tela de seleção de personagens | Inserir um nome no campo disponível | O nome é registrado e a seta de avançar muda para a cor branca, tornando-se clicável |
| 7 | Estar na tela de seleção de personagens com personagem escolhido e nome preenchido | Clicar na seta branca para avançar | O jogo avança para a tela de seleção de pets |
| 8 | Estar na tela de seleção de pets | Selecionar um dos pets disponíveis | O pet é marcado como selecionado e fica salvo para uso posterior |
| 9 | Estar na tela de seleção de pets sem inserir nome | Tentar avançar sem inserir o nome | A seta de avançar permanece na cor vermelha e inativa, impedindo a ação |
| 10 | Estar na tela de seleção de pets | Inserir um nome para o pet | O nome é registrado e a seta de avançar muda para a cor branca, tornando-se clicável |
| 11 | Estar na tela de seleção de pets com pet escolhido e nome preenchido | Clicar na seta branca para avançar | O jogo avança para a tela do tutorial |
| 12 | Estar no tutorial | Pressionar corretamente todas as teclas na sequência indicada (W, S, A, D) | O tutorial progride corretamente após cada ação correta |
| 13 | Estar no tutorial | Pressionar uma tecla diferente da solicitada | O personagem não se movimenta |
| 14 | Completar a sequência de teclas do tutorial | Verificar se o jogo entra no modo livre de movimentação | O jogador pode movimentar o personagem livremente usando W, S, A e D |
| 15 | Estar no modo livre do tutorial | Mover o personagem para a direita até o final do eixo X como indicado | O jogo inicia automaticamente a introdução a narrativa |
| 16 | Início da introdução a narrativa | Verificar se o personagem e o pet aparecem correndo para dentro da loja da Cobasi | A animação é exibida corretamente sem interação do jogador |
| 17 | Estar na introdução a narrativa | Tentar pressionar teclas ou realizar ações | Nenhuma interação do jogador é permitida e a tela avança para dentro da Cobasi |
| 18 | Estar no hall | Mover o personagem até o balcão da atendente | O personagem chega ao ponto de interação com o balcão |
| 19 | Estar próximo ao balcão | Pressionar a tecla E | O diálogo entre o personagem e a atendente é iniciado |
| 20 | Estar no diálogo | Pressionar e continuar pressionando E até o final do diálogo | O diálogo termina corretamente e o jogador recupera o controle total de movimentação do personagem|
| 21 | Estar no hall após diálogo | Afastar-se do balcão e retornar | O diálogo reinicia quando o jogador pressiona E novamente |
| 22 | Finalizar o diálogo | Seguir até a porta dos fundos | A próxima cena do jogo é iniciada ao passar pela porta |

<div align="center">
  <p>Feito pela própria equipe (2026)</p>
</div>

## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes

### 5.2.2 Melhorias


# <a name="c6"></a>6. Conclusões e trabalhos futuros (sprint 5)



# <a name="c7"></a>7. Referências (sprint 5)


- AGÊNCIA BRASIL. Cade aprova fusão entre Petz e Cobasi com restrições. Brasília, 10 dez. 2025. Disponível em: https://agenciabrasil.ebc.com.br/economia/noticia/2025-12/cade-aprova-fusao-entre-petz-e-cobasi-com-restricoes. Acesso em: 24 fev. 2026.
- COBASI. Cobasi é Great Place to Work em 2024. Blog da Cobasi, São Paulo, 21 ago. 2024. Disponível em: https://blog.cobasi.com.br/great-place-to-work/. Acesso em: 24 fev. 2026.
- CÃES E GATOS. Setor Pet encerra 2024 com faturamento de R$ 75,4 bilhões e crescimento de 9,6%. Portal Cães e Gatos, São Paulo, 2 abr. 2025. Disponível em: https://caesegatos.com.br/setor-pet-encerra-2024-com-faturamento-de-r-754-bilhoes-e-crescimento-de-96/. Acesso em: 24 fev. 2026.
- ACELERA VAREJO. Setor pet cresce em faturamento, mas enfrenta crise de gestão e alta rotatividade. Acelera Varejo, São Paulo, 27 jan. 2026. Disponível em: https://www.aceleravarejo.com.br/home-destaque/setor-pet-cresce-em-faturamento-mas-enfrenta-crise/. Acesso em: 24 fev. 2026.
- INFOMONEY. Cade aprova fusão entre Petz e Cobasi com acordo que prevê desinvestimento. InfoMoney, São Paulo, 10 dez. 2025. Disponível em: https://www.infomoney.com.br/mercados/cade-aprova-fusao-entre-petz-e-cobasi-com-restricoes/. Acesso em: 24 fev. 2026.
- SINDAN. SINDAN – Sindicato Nacional da Indústria de Produtos para Saúde Animal. Qual tipo de tutor de animais de estimação você é? São Paulo, abr. 2024. Disponível em: https://sindan.org.br/noticias/qual-tipo-de-tutor-de-animais-de-estimacao-voce-e/. Acesso em: 25 fev. 2026.
- INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA – IBGE. Censo Demográfico 2022. Rio de Janeiro: IBGE, 2022. Disponível em: https://www.ibge.gov.br/estatisticas/sociais/trabalho/22827-censodemografico-2022.html
. Acesso em: 25 fev. 2026.
- COMAC - Comissão de Animais de Companhia. Pesquisa Radar Pet: Perfil dos tutores e pets no Brasil. SINDAN, 2024. Disponível em: https://sindan.org.br/radar-pet/. Acesso em: 25 fev. 2026.

# <a name="c8"></a>Anexos

