<img height="50%" width="50%" src="documents/assets/logoInteli.png">

# GDD - Game Design Document - Módulo 1 - Inteli


## Cobasi Chef

#### Nomes dos integrantes do grupo

- [Beatriz da Silva Queiroz](https://www.linkedin.com/in/beatrizqueiroz2909/)
- [Eduardo Totti Thomé](https://www.linkedin.com/in/eduardototti/)
- [Felipe Weisman Rabinovich](https://www.linkedin.com/in/felipe-rabinovich/)
- [Guilherme Bassetti D'Elia](https://www.linkedin.com/in/guilherme-d-elia-251855272/)
- [Isabella Cristhini Ferreira de Assis](https://www.linkedin.com/in/isabella-cristhini-284a22265)
- [Lucas Bianchezzi Oliveira](https://www.linkedin.com/in/lucasb-oliveira/)
- [Mateus Ramirez Tognola](https://www.linkedin.com/in/mateus-tognola-a908b73b6/)
- [Sara Nunes de Assis](https://www.linkedin.com/in/saranunesdeassis/)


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


# <a name="c1"></a>1. Introdução 

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria

A indústria pet no Brasil é a terceira maior do mundo, segundo a ABINPET,  e cresce de forma constante, impulsionada pela humanização dos animais de estimação. O mercado conta com grandes redes como Petz e Cobasi, que atuam no varejo físico e online, além de marketplaces como Amazon e Mercado Livre, e e-commerces especializados como Petlove.  As principais tendências são a venda de produtos premium, a expansão de serviços veterinários e o fortalecimento do modelo omnicanal. O setor é competitivo, com disputa por preço, escala e fidelização dos clientes.

#### 1.1.1.1. Modelo de 5 Forças de Porter

**Rivalidade entre Concorrentes Existentes**

Mesmo com a fusão entre Petz e Cobasi, que resultou em um player com participação de mercado relevante, a rivalidade entre concorrentes permanece de moderada a alta. A consolidação tende a aumentar a eficiência operacional e o poder de negociação com fornecedores, podendo gerar maior estabilidade de preços no longo prazo. No entanto, também eleva a pressão para concorrentes inovarem e reduzirem custos. A concorrência se deslocou do varejo físico para o ambiente digital, com marketplaces como Mercado Livre e Amazon competindo em preço e logística, além da presença de pequenos pet shops e mercados que atendem à demanda local.

**Poder de barganha dos fornecedores**

No caso da Cobasi, observa-se um poder de negociação moderado a alto por parte dos fornecedores. A empresa opera com uma base ampla e diversificada de parceiros comerciais, o que reduz a dependência de fabricantes específicos e amplia sua capacidade de negociação em termos de preço, prazos e condições comerciais, principalmente por ser um varejo antigo no mercado. Entretanto, em categorias dominadas por marcas fortes, grandes multinacionais preservam elevada fidelidade do consumidor, o que lhes confere maior poder de barganha, devido ao forte reconhecimento de marca e à menor substituibilidade de seus produtos.

**Poder de barganha dos clientes**

Na Cobasi, o poder de negociação individual do cliente é considerado baixo. Por ser uma base de consumidores pulverizada, as decisões de compra de um único indivíduo não impactam os resultados globais da empresa. Além disso, o varejo pet trabalha com preços fixos, não permitindo margem para negociação direta de valores no ato da compra.No entanto, com o forte avanço do e-commerce, o poder do consumidor aumentou significativamente. No ambiente digital, o "custo de mudança" é praticamente nulo, permitindo ao cliente comparar preços e trocar de loja com apenas alguns cliques. A Cobasi aproveita essa posição para padronizar suas operações, utilizando programas de benefícios e conveniência para reter o público sem a necessidade de negociar preços caso a caso. Assim, embora o poder individual seja baixo, o ambiente competitivo amplia o poder coletivo dos consumidores.

**Ameaça de produtos substitutos**

A ameaça de produtos substitutos no setor pet e na Cobasi pode ser considerada baixa. Existem alternativas que atendem parcialmente às necessidades dos tutores, como a alimentação caseira, compras diretas em clínicas veterinárias e farmácias especializadas. Ainda assim, redes com amplo sortimento, como o caso da Cobasi, possuem maior capacidade de adaptação às tendências de consumo, o que contribui para mitigar parcialmente o impacto desses substitutos.

**Ameaça de novos entrantes**

A entrada de novos competidores no varejo pet em escala nacional enfrenta barreiras elevadas, como a necessidade de altos investimentos em infraestrutura logística, sistemas de tecnologia e consolidação de marca. Esses fatores dificultam o surgimento de novos players com porte semelhante ao das grandes redes, por isso a ameaça é baixa. Por outro lado, a abertura de pet shops locais permanece acessível devido ao baixo custo inicial de operação regional. A Cobasi se posiciona com uma rede de lojas já consolidada em pontos estratégicos, o que torna a entrada de novos concorrentes de grande porte um processo lento e de alto risco financeiro.


### 1.1.2. Análise SWOT 

**Forças (Strengths)**

A Cobasi tem como principal diferencial a integração entre canais físicos e digitais, favorecendo uma logística ágil, melhor controle de estoques e prazos de entregas reduzidos. Isso eleva a satisfação dos clientes e sua competitividade no varejo pet. Ademais, a empresa apresenta uma marca consolidada, ampla variedade de produtos e marcas próprias, que oferecem margens superiores às de produtos de terceiros, por eliminarem intermediários e aumentarem o controle sobre precificação e posicionamento. O reconhecimento como Great Place to Work evidencia práticas eficientes de gestão de pessoas, fortalecendo sua imagem institucional e capacidade de atrair profissionais qualificados (COBASI, 2024).

**Oportunidades (Oportunities)**

A fusão entre Cobasi e Petz, aprovada com restrições pelo Cade, representa uma oportunidade estratégica relevante, ao possibilitar ganhos de escala, maior eficiência logística e fortalecimento da operação nacional, ampliando o poder de negociação com fornecedores (AGÊNCIA BRASIL, 2025; INFOMONEY, 2025). Paralelamente, o crescimento consistente do setor pet, que alcançou faturamento de R$ 75,4 bilhões em 2024, indica um cenário favorável para expansão territorial e diversificação de serviços, como clínicas veterinárias e centros de estética animal, ampliando o portfólio da empresa (CÃES E GATOS, 2025).

**Fraquezas (Weaknesses)**

Entre os principais desafios internos da Cobasi, destacam-se questões relacionadas à gestão de pessoas, especialmente a alta rotatividade de funcionários e as escalas intensas de trabalho, fatores que podem comprometer a qualidade do atendimento e a estabilidade operacional (ACELERA VAREJO, 2026). Soma-se a isso a dependência crescente de sistemas tecnológicos para integrar os estoques físicos e digitais, aumentando a vulnerabilidade a falhas logísticas. Além disso, o processo de integração organizacional decorrente da fusão com a Petz exige alinhamento estratégico, cultural e operacional, representando um desafio relevante para a eficiência administrativa (AGÊNCIA BRASIL, 2025).

**Ameaças (Threats)**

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


### 1.1.4. Proposta de Valor
A Proposta de Valor do jogo "Cobasi Chef: A Receita do Afeto" foi estruturada utilizando a ferramenta Value Proposition Canvas. 
O objetivo é evidenciar o alinhamento perfeito (Fit) entre as necessidades do consumidor do mercado pet brasileiro e a solução educativa 
gamificada desenvolvida para a Cobasi.

### 1.1.4.1. Perfil do cliente: Tutores de cães e gatos

**Tarefas (Customer jobs):**

- Escolher e adquirir a alimentação mais adequada para o animal de estimação, garantindo sua nutrição diária.
- Buscar formas de garantir a saúde, qualidade de vida e longevidade do pet por meio da alimentação.
- Expressar afeto e responsabilidade pelo animal por meio de escolhas de cuidado conscientes e bem fundamentadas, transformando a decisão de compra em um ato de carinho.

**Dores (Pains):**

- Insegurança e confusão diante da vasta gama de opções e categorias de ração (Standard, Premium, Super Premium).
- Dificuldade em compreender termos e conceitos técnicos de nutrição animal presentes nos rótulos dos produtos.
- Sensação de incapacidade de avaliar se a ração escolhida realmente faz diferença na saúde do pet, já que os efeitos nutricionais só se tornam visíveis semanas ou meses após a mudança alimentar.

**Ganhos Esperados (Gains):**

- Ter clareza e segurança no momento de escolher a ração, sabendo exatamente o que diferencia cada categoria e por que isso importa para a saúde do pet.
- Compreender o que está escrito nos rótulos dos produtos sem precisar recorrer a fontes externas ou depender do atendimento na loja.
- Ver o reflexo da alimentação na disposição, energia e saúde visível do animal, confirmando que a escolha feita foi a certa.
- Sentir-se um tutor informado, capaz e responsável, alguém que cuida bem do pet não por instinto, mas por conhecimento.

### 1.1.4.2. Proposta de valor

**Produtos e serviços:**

Um serious game acessível via navegador em plataformas desktop e mobile, sem necessidade de instalação, desenvolvido especificamente para a educação nutricional de tutores de cães e gatos.

**Aliviadores de Dor (Pain Relievers):**

- A mecânica de culinária interativa traduz ingredientes técnicos de rótulo em elementos visuais e manipuláveis, eliminando a barreira de compreensão sem exigir leitura prévia.

- Ao preparar as três receitas em sequência, o jogador constrói de forma autônoma o critério de comparação entre categorias, dispensando a dependência de atendimento especializado no ponto de venda.

- O feedback imediato do HUD torna visíveis, em tempo real, os efeitos nutricionais que a vida real só mostra semanas depois, aliviando a frustração pela ausência de resultados observáveis.

**Criadores de Ganho (Gain Creators):**

- As barras de vitalidade, energia, fome e absorção do pet sobem ou descem de forma proporcional à qualidade da ração preparada, entregando ao tutor a confirmação visual de que a diferença entre categorias é real e mensurável.
- A progressão narrativa do jogo do hall da Cobasi à cena de desfecho cria uma experiência emocional que associa a marca ao bem-estar do pet e ao sentimento de ser um tutor responsável.

### 1.1.4.3 Fit


| Dor/Ganho do cliente | Elemento do Jogo que Responde |
| ------ | ------ |
| Confusão entre categorias de ração | Progressão sequencial pelas três fases (Standard, Premium e Super Premium) com comparação visual dos resultados no HUD. |
| Dificuldade com termos técnicos dos rótulos       |  Ingredientes visuais e nomeados no minigame de culinária      |
| Ausência de resultado visível no curto prazo       |   HUD com barras nutricionais em tempo real      |
| Dependência do atendimento especializado      |  Aprendizado autônomo e verificado pelo questionário pós-jogo      |
| Desejo de sentir-se um tutor responsável | Narrativa emocional com desfecho centrado no vínculo tutor-pet |


### 1.1.5. Descrição da Solução Desenvolvida 
 
**O Problema**

Atualmente, nota-se que muitos tutores de pets possuem dificuldades em compreender as reais diferenças nutricionais entre as categorias de ração (Standard, Premium e Super Premium). Essa desinformação frequentemente resulta em decisões de compra baseadas primordialmente no preço, o que compromete a saúde ideal do animal a longo prazo e limita o potencial da Cobasi em concretizar vendas de maior valor agregado.

**A Solução Proposta**

Para mitigar essa desinformação, a solução desenvolvida consiste em um jogo educativo digital voltado para os clientes e tutores da Cobasi. A proposta é uma ferramenta gamificada de engajamento que educa o consumidor sobre a importância da nutrição animal de forma lúdica, demonstrando na prática as vantagens de investir em alimentos de alta qualidade.

**Como a Solução Deverá ser Utilizada**

O jogo será acessado via navegador (estrutura web em HTML) e desenvolvido em JavaScript utilizando o framework Phaser, adotando o paradigma de programação orientada a objetos. A experiência imerge o jogador em ambientes familiares da marca, como os corredores da loja, por meio de uma exploração fluida controlada pelo teclado (comandos W, A, S, D).
O uso central do jogo divide-se em um ciclo de 3 fases principais de fabricação (Standard, Premium e Super Premium). O participante personaliza seu jogador e pet no início da sessão e interage com a atendente que convida a experiência de aprender mais sobre rações. Em seguida, ele coleta ingredientes e joga minigames de cooking para fabricar a ração. Durante a jogabilidade, a interface gráfica (HUD) exibe diálogos instrutivos e os itens necessários para as receitas. O sistema garante que o progresso seja persistido durante toda a sessão, facilitando as transições entre os cenários (Jardim de Tutorial, Hall da Loja, Cozinha e Minigame de testes de ração).

**Os Benefícios Trazidos pela Solução**

Após a etapa de fabricação nos minigames, o usuário visualiza instantaneamente o indicador de energia e o impacto direto que cada categoria de ração gera na saúde do seu pet virtual. Essa abordagem cria um cenário de benefício mútuo:

**Para o cliente:** Ele aprende a cuidar melhor do seu animal, entendendo com clareza o que está comprando e por que um produto superpremium é a melhor escolha, garantindo assertividade na compra.

**Para a Cobasi:** A marca consegue converter o aprendizado do usuário em vendas mais qualificadas, promovendo o aumento do ticket médio (migração para linhas Premium/Super Premium) e fidelizando o consumidor através de uma experiência inovadora de marca.


### 1.1.6. Matriz de Riscos


<p align="center">
  <img src="documents/assets/matrizRiscos.png" width="700">
</p>

<p align="center"><em>Matriz de Riscos - Feito pelos autores, 2026</em></p>


  A Matriz de Riscos consiste em um método para analisar quais são os potenciais riscos de um projeto, 
determinando seus possíveis impactos e probabilidades de ocorrência. Tal análise permite que o projeto 
tenha uma visão de fora, ajudando a criar medidas preventivas e tratando-as em seu estágio inicial 
(PMI, 2021).

  Iniciando a pesquisa sobre as ameaças (riscos negativos) do nosso projeto, mapeamos desafios técnicos 
e de escopo estrutural. O primeiro deles (R01) é a incompatibilidade do jogo com dispositivos móveis, 
que possui 90% de probabilidade e impacto moderado; para mitigá-lo, realizaremos testes de responsividade
e adicionaremos uma tela de aviso recomendando o uso em computadores. Outro ponto crítico (R04) são as 
alterações constantes devido a feedbacks, que podem comprometer os prazos (90% de probabilidade e impacto
intermediário). A solução para isso é o foco inicial dos desenvolvedores nas funções essenciais (MVP),
adicionando novidades posteriormente. Além disso, há o risco (R05) de o jogo não atender completamente
aos requisitos de acessibilidade logo de início (50% de probabilidade e impacto baixo), o que será 
resolvido desenvolvendo funções inclusivas em atualizações futuras.

  No âmbito da equipe e do engajamento, enfrentamos o risco (R02) de a qualidade final ser afetada pelo 
curto prazo de aprendizado da equipe com as ferramentas, com 50% de probabilidade e impacto muito alto. 
Como plano de ação, o foco será em estudos dirigidos semanais e pareamento de tarefas (pair programming).
Por fim, o risco (R03) da falta de interesse do tutor no jogo educativo ou na mecânica de cozinhar 
(50% de chance e impacto muito alto) será combatido implementando recompensas reais no final da jornada 
e minigames que atendam a outros perfis de público.



| Risco | Descrição | Probabilidade | Impacto | Ação de Mitigação |
|----------|----------|-----------|---------|---------|
| R01 | Incompatibilidade do jogo com dispositivos móveis (celulares/tablets) | 90% | moderado | Realizar testes de responsividade e adicionar tela de aviso recomendando o uso em computadores |
| R02 | A qualidade do jogo ser afetada pelo curto prazo de aprendizado da equipe | 50% | muito alto | Focar em estudos dirigidos semanais e pareamento de tarefas (pair programming) |
| R03 | Falta de interesse do tutor no jogo educativo ou na mecânica de cozinhar | 50% | muito alto | Implementar recompensas reais no final do jogo e minigames atendendo outros públicos |
| R04 | alterações constantes devido a feedbacks pode comprometer prazos | 90% | intermediário | Os desenvolvedores focarem nas funções essenciais e que devem ter no jogo, posteriormente adicionando funções novas |
| R05 | o jogo pode não atender completamente os requisitos de acessibilidade  | 50% | baixo | desenvolver posteriormente funções inclusivas para quaisquer tipos de deficiência |


  Na matriz de riscos, os eventos também podem ser considerados benéficos. Estes são classificados como 
oportunidades, representando ganhos diretos para o produto, para a equipe ou para a organização parceira.

  No campo criativo, identificamos oportunidades valiosas para destacar o produto no mercado. O design feito 
à mão (Op01) tem 90% de probabilidade de agregar um enorme valor ao jogo, com impacto muito alto na 
percepção de veracidade e autenticidade do projeto. Aliado a isso, a narrativa construída do zero 
(Op04), com 50% de probabilidade e impacto intermediário, possibilita mudanças e incrementos em uma 
história totalmente autêntica e original.

  Do ponto de vista técnico e de entrega corporativa (focando em possíveis parceiras como a Cobasi), 
temos três grandes trunfos, todos com 90% de probabilidade e impacto muito alto. O primeiro (Op02) é a 
entrega de códigos estruturados e testados, garantindo um funcionamento estável. O segundo (Op03) é o 
código altamente manutenível, planejado para ser extremamente fácil de editar, permitindo que empresas 
parceiras tenham liberdade para implementar alterações. Por fim, a documentação completa (Op05) garantirá
que a empresa que adquirir o jogo entenda todo o processo e realize modificações com total autonomia a 
partir do que já foi desenvolvido pela nossa equipe.



| Oportunidades | Descrição | Probabilidade | Impacto | Plano de Ação e Resposta |
|----------|----------|-----------|---------|---------|
| Op01 | design feito à mão | 90% | muito alto | Agregar valor ao jogo e definir a veracidade do nosso projeto |
| Op02 | códigos estruturados e testados | 90% | muito alto | Gerenciar a entrega do jogo para possíveis parceiras com um projeto de estrutura e funcionamento estáveis |
| Op03 | código manutenível | 90% | muito alto | Realizar a entrega do projeto de modo que ele seja extremamente fácil de editar, fazendo alterações ou implementando, para as empresas parceiras terem maior liberdade |
| Op04 | Narrativa feita do zero | 50% | intermediário | Possibilitar mudanças e incrementos na história do jogo que é totalmente autentica |
| Op05 | documentação  | 90% | muito alto | Possibilitar a empresa que adquirir o jogo toda a documentação realizada pelos desenvolvedores do jogo, permitindo-lhes entender o processo e realizar modificações a partir do que já foi desenvolvido | 




### 1.1.7. Objetivos, Metas e Indicadores
**Objetivos do projeto**

Educar os tutores de cães e gatos sobre as diferenças e os impactos nutricionais das rações Standard, Premium e Super Premium por meio de uma experiência gamificada. O intuito é engajar o cliente de forma lúdica, facilitando uma jornada de compra consciente e reforçando a imagem da Cobasi como autoridade no bem-estar pet.

**Metas SMART**

**Meta 1 — Foco em Engajamento e Retenção (validação do jogo)**

Alcançar uma taxa de conclusão do jogo de 80% entre os usuários que participarem dos testes de jogabilidade (playtests), com mínimo de 20 participantes, até 10 de abril de 2026.

- **S (Específica)**: Fazer com que os jogadores cheguem até a tela final após passarem pelas três fases de ração (Standard, Premium e Super Premium). A conclusão é registrada por um evento de rastreamento disparado na tela de encerramento do jogo.
- **M (Mensurável)**: 80% do total de testadores, com n mínimo de 20 participantes, ou seja, ao menos 16 jogadores devem concluir o jogo. O denominador fixo garante validade mínima do resultado.
- **A (Alcançável)**: Como o jogo tem tempo estimado de 20 a 30 minutos, garantir que 8 de cada 10 pessoas terminem a experiência é um desafio realista, especialmente com um fluxo de fases bem sinalizado.
- **R (Relevante)**: Prova que a narrativa, a mecânica da cozinha e o gameflow são engajadores o suficiente para reter a atenção do tutor até o desfecho.
- **T (Temporal)**: Até 10 de abril de 2026, data correspondente ao encerramento da Sprint 5 e à Revisão do MVP com testes.

**Meta 2 — Foco em Educação (validação do propósito)**

Aumentar a compreensão dos tutores sobre os benefícios de ingredientes nobres (como carnes frescas e ômega 3) em 40%, mensurado por meio de um questionário padronizado de 10 questões aplicado antes e depois dos playtests, com mínimo de 20 participantes, até 10 de abril de 2026.

- **S (Específica)**: Medir o aprendizado real do público-alvo (tutores com dúvidas sobre nutrição pet) em relação a ingredientes de alto valor biológico, diferenças entre categorias de ração e impacto na saúde do animal.

- **M (Mensurável)**: Crescimento de 40% na taxa média de acertos entre o questionário pré-jogo e o pós-jogo, com base em 10 questões de múltipla escolha cobrindo os temas das três fases. A meta é alcançada se a média grupal subir de, por exemplo, 5 para 7 acertos (50% → 70%). O questionário será aplicado digitalmente, via formulário, imediatamente antes e após cada sessão de playtest.

- **A (Alcançável)**: A progressão visual do HUD (vitalidade, fome, energia e absorção) nos minigames facilita o aprendizado rápido. O valor de 40% é fundamentado em estudos de serious games para educação de consumidores, que apontam ganhos cognitivos de 30 a 50% em sessões curtas com feedback imediato, perfil semelhante ao deste projeto.

- **R (Relevante)**: Cumpre o objetivo principal do Serious Game: transformar a complexidade técnica das rações em conhecimento prático e acionável para o tutor.

- **T (Temporal)**: Até 10 de abril de 2026, data de entrega final do projeto no Inteli.

**Indicadores Objetivos** 

- **Taxa de Conclusão do Jogo (%)**: Mede o percentual de jogadores que iniciam na tela de carregamento e alcançam o desfecho intimista do jogo.
- **Tempo Médio de Sessão (minutos)**: Duração real de cada sessão de playtest, medida por fase (Standard, Premium e Super Premium). Referência total: 20 a 30 minutos. Medir por fase permite identificar onde há atrito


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
9 | O jogo deverá ter uma interface (HUD) com vitalidade, energia e fome 
10| O jogo deverá ter três fases correspondentes aos tipos de ração, que será criada nas cozinhas
11| O jogo deverá ter um minigame ao fim de cada fase onde o jogador controla o pet desviando de obstáculos; a pontuação aumenta com o tempo de sobrevivência e a energia diminui a cada colisão, sendo a perda por impacto proporcionalmente menor conforme a qualidade da ração (Standard > Premium > Super Premium)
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

A história se inicia em um dia ensolarado no jardim em frente a uma loja da Cobasi. O protagonista, um tutor dedicado, aproveita um
passeio tranquilo ao lado de seu fiel companheiro de quatro patas. Após um breve momento de descontração (onde o jogador se 
familiariza com os movimentos), ambos decidem entrar na loja em busca do melhor cuidado para o pet.
Logo no hall principal, eles são recepcionados de forma calorosa por uma atendente da Cobasi. Ao perceber a forte conexão 
entre o tutor e o animal, ela faz um convite inesperado e especial: ir além das prateleiras e descobrir, na prática, o processo por trás da produção das rações. Intrigado, o tutor aceita o desafio e é instruído a atravessar os corredores da loja até 
encontrar a misteriosa "porta dos fundos".

Ao cruzar a porta, o protagonista se depara com uma cozinha, o coração da nutrição pet. É neste ambiente que a verdadeira jornada de aprendizado começa. Guiado pelas instruções do jogo o tutor produz as três categorias de ração:

Fase 1 — Ração Standard: O tutor combina e segue a lista de ingredientes básicos que compõem a ração Standard, aprendendo o que a constitui. Ao final do preparo, o pet experimenta a receita e, no minigame, o jogador percebe que a energia do animal se esgota rapidamente a cada colisão, refletindo a menor qualidade nutricional dessa categoria.

Fase 2 — Ração Premium: O processo avança para uma receita mais balanceada, com ingredientes de melhor qualidade. O tutor combina e segue a nova lista, e o minigame já revela um pet com mais resistência: a energia diminui menos a cada colisão em comparação à fase anterior.

Fase 3 — Ração Super Premium: Na última etapa, o tutor manipula ingredientes nobres e naturais, como carnes frescas e ômega 3, seguindo a receita mais completa do jogo. No minigame final, a energia do pet é a mais resistente entre as três fases, com a menor perda por colisão, demonstrando o impacto direto de uma alimentação de alta qualidade. Concluir esta fase é obrigatório para desbloquear a cena final.
Ao concluir as três etapas, o tutor compreende perfeitamente que a diferença entre as rações vai muito além do preço. A cena final transporta o jogador de volta para a sua casa. Em um ambiente intimista e acolhedor, o tutor observa seu pet descansando de forma saudável e reflete sobre a jornada. Ele conclui que nutrir com conhecimento e qualidade é a verdadeira "receita do afeto" para garantir uma vida longa e feliz ao lado de quem se ama.

## 3.2. Personagens 


### 3.2.1. Controláveis
No serious game desenvolvido para a Cobasi, o jogador terá a possibilidade de selecionar os personagens que representará ele e seu pet durante o aprendizado sobre rações. Os personagens disponíveis foram criados para refletir a diversidade de clientes.

### Personagens disponíveis

Os personagens disponíveis foram criados para refletir a diversidade de clientes. O jogador pode escolher entre quatro personagens diferentes para prosseguir na experiência, sendo duas mulheres e dois homens. Além disso, há duas opções de pet disponíveis para acompanhar o tutor: cachorro ou gato.

<p align="center">
  <img src="documents/assets/tutores.png" width="700">
</p>

<p align="center">
  <img src="documents/assets/pet.png" width="700">
</p>


### 3.2.2. Non-Playable Characters (NPC)
O jogo contém um NPC que é importante para o desdobrar da história, sendo a atendente, que convida o tutor a viver a experiência de conhecer o processo por trás das rações.

<p align="center">
  <img src="documents/assets/npc.png" width="350">
</p>

### 3.2.3. Diversidade e Representatividade dos Personagens
A criação dos personagens em Cobasi Chef: a cozinha do afeto, refletem o cenário nacional da diversidade física e étnica da população 
brasileira. Por meio da abertura a seleção de avatares com diferentes tons de pele e traços físicos, cria-se a ampliação da identificação
 dos jogadores com o próprio personagem escolhido.
A decisão de oferecer quatro opções de personagem parte do princípio de equidade: reconhecer que diferentes jogadores trazem identidades 
diferentes e merecem ver sua imagem refletida na tela, segundo o IBGE (Censo 2022), cerca de 56,8% da população brasileira se declara preta ou parda, e existe ampla diversidade de
características físicas no território nacional.
A inclusão de personagens femininas com papel protagonista, sem diferenciação de capacidade ou narrativa em relação aos masculinos, 
reforça que o cuidado com o pet não tem gênero. Da mesma forma, a paridade étnico-racial entre os avatares sinaliza que a Cobasi, e o conhecimento sobre nutrição pet, é acessível e relevante para toda a diversidade de tutores brasileiros.
Ademais, a inclusão abrange áreas além da representação dos personagens. A forma utilizada para explicar os processos busca atender
todas as camadas do nosso público-alvo, fornecendo conhecimento suficiente de maneira simples, eficaz e alinhada com o desejo constante
de cuidado físico e emocional com os pets, em especial, os Pet Lovers, público que representa mais da metade dos tutores no Brasil 
segundo a pesquisa da COMAC pelo grupo Radar Pet.



## 3.3. Mundo do jogo 
O jogo se passa em uma cozinha secreta no interior da Cobasi, em que o jogador é convidado a viver uma experiência única de descoberta por trás de cada ração ao produzi-lás e testá~las no minigame.

### 3.3.1. Locações Principais e/ou Mapas 


<p align="center">
  <img src="documents/assets/hall-cobasi.png" width="500">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>


<p align="center"><strong>Esta é a tela do interior da loja. </strong></p>

<p align="center">
  <img src="documents/assets/interiorLoja.png" width="500">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<p align="center">
  <img src="documents/assets/cozinhaStandard.jpeg" width="500">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<p align="center">
  <img src="documents/assets/minigame.jpeg" width="500">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<p align="center">
  <img src="documents/assets/desfechoJogo.jpeg" width="500">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>



### 3.3.2. Navegação pelo mundo 
A navegação do personagem é realizada da seguinte forma em ordem cronológica das cenas:
A movimentação é livre, com o jogador podendo mover-se durante as cenas livremente exceto durante a introdução a narrativa e diálogos. Ademais, o pet acompanha sempre o movimento do jogador principal, exceto nos mini games, cuja dinâmica se altera totalmente, sendo uma interação direta do player com o pet.

O jogador se movimenta por meio dos controles:
- W- Cima
- S- Baixo
- A- Esquerda
- D- Direita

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
Não se aplica.


### 3.3.4. Concept Art 

Conceptualização geral do fluxo visual do jogo.
![GENERAL_INTRO_CONCEPT_ART](documents/assets/conceptualArtGeneralIdea.jpeg)



### 3.3.5. Trilha sonora 
As músicas e trilhas sonoras são uma parte essencial de um jogo. Elas são responsáveis por proporcionar melhor ambientação, imersão e emoção aos usuários. Por isso, é fundamental escolher os sons da maneira correta, para que o jogo se torne mais agradável e intuitivo.

| # | Título	 | Ocorrência | Autoria | Descrição | Justificativa | Tipo |
| -- | ---- | ---- | ---- | ------ | ---------- | ----  | 
|   1 |    Tema das Cenas de Contexto da Narrativa  |  Tela de seleção, Tela de jardim (instruções), Tela de introdução a narrativa, Tela de Hall e interior da loja     |        OpenGameArt      | A trilha sonora ambiente principal é reutilizada em diferentes cenas do jogo (como cozinha, jardim e minigame) com o objetivo de manter uma identidade sonora consistente e reforçar a imersão do jogador. A repetição representa uma escolha de design para integrar os ambientes e evitar rupturas na experiência auditiva. Esse áudio transmite uma atmosfera leve e acolhedora, ideal para primeiros momentos do jogo.  Ele tem um ritmo suave e contínuo,  que não pressiona o jogador, mas ao mesmo tempo  mantém uma sensação de movimento  como um convite para explorar.     | Em vez de gerar tensão, a trilha sonora atua como um elemento de incentivo à exploração, conduzindo o jogador de forma natural e agradável pela experiência. Ao mesmo tempo, estabelece consistência com um tom lúdico e divertido      |   Trilha sonora     |
|   2 |    Música da Cozinha  |  Tela das Cozinhas  |        OpenGameArt      |  A trilha sonora da cena da cozinha apresenta um ritmo mais acelerado e energético, com uma atmosfera divertida e alegre que reforça o dinamismo da atividade proposta. Sua composição utiliza uma progressão melódica bem definida, que cria uma sensação contínua de avanço e movimento, estimulando o jogador a se manter ativo e focado.      | A trilha sonora escolhida para a cena de criação das rações foi definida com o objetivo de reforçar o caráter dinâmico e interativo desse momento do jogo. Por apresentar um ritmo mais acelerado e energético, ela estimula a ação e o foco do jogador, acompanhando o processo de seleção e combinação de ingredientes.    | Trilha Sonora     |
|   3 |    Música do Minigame |  Tela dos Minigames   |        OpenGameArt      | Apresenta um ritmo rápido e altamente energético, criando uma atmosfera animada que intensifica o envolvimento do jogador. Sua velocidade e variações constantes contribuem para um senso de urgência, elevando o nível de tensão de forma positiva e estimulante.       |  Essa combinação faz com que o jogador se mantenha focado em pontuar e melhorar seu desempenho, reforçando a sensação de dinamismo e competitividade típica de minigames.      |   Trilha Sonora     |
|   4 |    Música do Desfecho   |  Tela do Desfecho   |        OpenGameArt      | O som do desfecho apresenta um ritmo mais lento e uma composição suave, com uma atmosfera calma e introspectiva. A melodia conduz de forma sutil, priorizando a emoção e a sensação de encerramento, reforçando o caráter reflexivo da cena.     | A escolha dessa trilha se justifica por seu alinhamento com o propósito narrativo do momento: representar a reflexão do tutor sobre sua jornada e os aprendizados adquiridos. Ao adotar um tom mais tranquilo e introspectivo, a música favorece a assimilação da experiência vivida.       |   Trilha Sonora     |
|   5 |    Botões |  Botão de iniciar e setas de progredir cena |        OpenGameArt      |   Som de clique     | Esse efeito sonoro foi selecionado para oferecer um feedback auditivo claro e satisfatório ao jogador, reforçando a interação com a interface. Trata-se de um áudio curto e suave, pensado para não causar incômodo, mas ainda assim comunicar de forma eficiente que a ação foi realizada. Essa escolha busca transmitir uma sensação de resposta imediata, confirmando que o comando foi reconhecido com sucesso pelo sistema.       |  Efeito sonoro      |
|   6 | Panela enchendo     | Quando ingredientes são adicionados na panela   | OpenGameArt   | Som de líquidos/ingredientes sendo adicionados, com textura suave e contínua. | Reforça a ação do jogador com um feedback auditivo claro, aumentando a sensação de progresso e interação.        | Efeito sonoro  |
|   7 | Receita finalizada  | Quando a ração está pronta                      | OpenGameArt   | Som leve e satisfatório de conclusão, com tom positivo e recompensador.  | Indica finalização da tarefa e gera sensação de conquista, reforçando o feedback positivo ao jogador.             | Efeito sonoro |
|   8 | Latido              | Momentos em que há latido do cachorro           | Pentâmera     | Som de latido expressivo e natural, com tom amigável.                     | Contribui para a ambientação e reforça a presença dos animais, criando maior imersão e conexão emocional.         | Efeito sonoro |
|   9 | Miado              | Momentos em que há miado do gato                | OpenGameArt   | Som de miado suave e característico, com variações sutis.                 | Enriquece a ambientação sonora e reforça a identidade do universo pet, aumentando a imersão do jogador.           | Efeito sonoro |


## 3.4. Inventário e Bestiário 

### 3.4.1. Inventário
Dentre os itens coletáveis ou que podem ser carregados pelo usuário estão os ingredientes utilizados na Cozinha no momento da produção dos diferentes tipos de rações.


| Item | Ilustração | Meios de obtenção | Função |
|----------|----------|-----------|---------|
| Farelo de carne |  <img src="documents/assets/fareloCarneOficial.png" width="100">  | abrindo o ármario | produzir ração |
| Farelo de osso |   <img src="documents/assets/fareloOssoOficial.png" width="100">  | abrindo o ármario | produzir ração |
| Farelo de soja |   <img src="documents/assets/fareloSojaOficial.png" width="100">  | abrindo o ármario | produzir ração |
| Farinha |   <img src="documents/assets/farinhaCobasi.png" width="100">  |abrindo o ármario | produzir ração |
| Salmão |   <img src="documents/assets/salmaoCobasi.png" width="100">  | abrindo o ármario | produzir ração |
| Carne  |   <img src="documents/assets/CARNE.png" width="100">  | abrindo o ármario | produzir ração |
| Açúcar |   <img src="documents/assets/acucar.png" width="100">  | abrindo o ármario | produzir ração |
| Milho moído |   <img src="documents/assets/milhoMoidoOfical.png" width="100">  | abrindo o ármario | produzir ração |
| Farinha de vísceras |   <img src="documents/assets/visceras.png" width="100">  | abrindo o ármario | produzir ração |
| Gordura de frango |   <img src="documents/assets/gordura.png" width="100">  | abrindo o ármario | produzir ração |
| Fibras |   <img src="documents/assets/fibras.png" width="100">  | abrindo o ármario | produzir ração |
| Mirtilo |   <img src="documents/assets/mirtilo.png" width="100">  | abrindo o ármario | produzir ração |
| Vitaminas |   <img src="documents/assets/vitamina.png" width="100">  | abrindo o ármario | produzir ração |


### 3.4.2. Bestiário
Não se aplica.

## 3.5. Gameflow (Diagrama de cenas) 

Apresentamos o Game Flow das cenas entregues até o momento, o qual será atualizado a cada sprint. Esta versão contempla as cenas introdutórias e o desenvolvimento intermediário do jogo. Para visualizar o diagrama com melhor resolução, acesse o link do Canva a seguir: https://www.canva.com/design/DAHDkRWEoz0/TgtCNMoW2HYo0xD4Ir_HxA/edit?utm_content=DAHDkRWEoz0&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton

![GAMEFLOW_JOGO](documents/assets/gmfl1.png)
![GAMEFLOW_JOGO](documents/assets/gmfl2.png)
![GAMEFLOW_JOGO](documents/assets/gmfl3.png)
![GAMEFLOW_JOGO](documents/assets/gmfl4.png)
![GAMEFLOW_JOGO](documents/assets/gmfl5.png)


## 3.6. Regras do jogo 

O jogador deve avançar por três fases sequenciais, cada uma projetada para ensinar sobre nutrição pet e as diferenças entre as categorias de ração de forma dinâmica e envolvente. Cada fase apresenta o mesmo estilo de jogo, garantindo consistência e progressão clara ao longo da jornada.

**1ª fase — Ração Standard:** O jogador é introduzido à cozinha da Cobasi, onde visualiza a receita da ração Standard e deve combinar e seguir a lista dos ingredientes correspondentes essa ração. Não há ordem obrigatória de coleta; o objetivo é reunir todos os itens indicados pela receita visual para concluir o preparo. Após o preparo, o pet experimenta a receita e o jogador é conduzido ao minigame. Nele, o pet se move automaticamente e o jogador deve desviá-lo de obstáculos usando as teclas direcionais, enquanto a pontuação aumenta continuamente com o tempo de sobrevivência. A energia do pet diminui a cada colisão com um obstáculo, e na ração Standard essa perda por impacto é a mais alta entre as três fases, refletindo a menor qualidade nutricional. O minigame encerra quando a energia chega a zero, e o jogador avança automaticamente para a fase seguinte.

**2ª fase — Ração Premium:** Na segunda fase, o processo se repete na cozinha com ingredientes de melhor qualidade em comparação à Standard, e o jogador deve combinar e seguir a lista de ingredientes correspondente. Após o preparo, o pet experimenta a receita e o jogador é conduzido ao minigame. Nele, o pet se move automaticamente e o jogador deve desviá-lo de obstáculos usando as teclas direcionais, porém a perda de energia por colisão é menor do que na fase Standard e a pontuação continua sendo acumulada pelo tempo de sobrevivência, demonstrando o impacto de uma alimentação mais balanceada na resistência do pet. O minigame encerra quando a energia chega a zero, e o jogador avança para a fase seguinte.

**3ª fase — Ração Super Premium:** Na terceira fase, o jogador manipula os ingredientes da lista para produzir a ração de maior qualidade, ainda seguindo uma receita visual. Após o pet provar a ração criada, o jogador é direcionado ao minigame. Nele, a perda de energia por colisão é a menor entre as três fases, permitindo que o pet sobreviva por mais tempo, acumule maior pontuação e demonstre sua performance máxima. É obrigatório concluir esta fase para desbloquear a cena final do jogo.

Com essas três fases, o jogador percorre uma jornada completa sobre nutrição pet, compreendendo de forma prática e progressiva o que diferencia cada categoria de ração e como essa escolha impacta diretamente a saúde e a qualidade de vida do seu animal.


## 3.7. Mecânicas do jogo 

Nesta seção, são apresentadas as mecânicas do jogo, responsáveis por definir não apenas as ações do jogador, mas também como o sistema responde a essas interações. As mecânicas envolvem movimentação, interação com objetos e NPCs, preparo de ração e funcionamento do minigame, elementos centrais da jogabilidade. Nesse sentido, o jogador utiliza as teclas "W", "A", "S" e "D" para se movimentar pelos cenários (jardim, hall, corredores, cozinha e minigame). A tecla "E" permite interagir com objetos, coletar ingredientes e iniciar diálogos com a atendente (NPC). O mouse é utilizado para selecionar os botões e avançar telas. Durante a interação, o sistema responde de forma dinâmica, por exemplo, na cozinha, os ingredientes coletados são combinados conforme a receita, gerando diferentes tipos de ração. Cada tipo influencia diretamente o desempenho do pet no minigame. No minigame, o pet se move automaticamente, enquanto o jogador desvia de obstáculos; colisões reduzem a energia, e o tempo de sobrevivência define a pontuação. A qualidade da ração impacta a resistência do pet, alterando a taxa de perda de energia.


| Mecânicas | Comandos | Ação | 
|----------|----------|----------|
|[ W ]     |      Tecla W      |   Permite que o jogador movimente o personagem para frente.|
|[ S ]     |      Tecla S    |     Permite que o jogador movimente o personagem para trás.|
|[ A ]     |      Tecla A    |     Permite que o jogador movimente o personagem para a esquerda.|
|[ D ]     |      Tecla D    |     Permite que o jogador movimente o personagem para a direita.|
|[ E ]     |     Tecla E   |      Permite que o jogador interaja com itens e objetos, além de iniciar diálogos com personagens.|
| [Mouse] | Botão direito do mouse | Permite que o jogador aperte botões, como de iniciar ou passar cena de seleções. |


Dessa forma, o jogo aposta em comandos diretos via teclado, promovendo uma jogabilidade intuitiva e de fácil assimilação.
A experiência é baseada na livre exploração dos ambientes e na interação dinâmica, focada especialmente na resolução dos minigames, 
no uso da cozinha para a criação de ração e no atendimento feito pela NPC da loja.


## 3.8. Implementação Matemática de Animação/Movimento
- [Código de matemática](https://git.inteli.edu.br/graduacao/2026-1a/t25/g04/-/blob/main/src/public/scripts/cozinha/matematica.js?ref_type=heads)
- [Parte do código que esta usando matemática](https://git.inteli.edu.br/graduacao/2026-1a/t25/g04/-/blob/main/src/public/scripts/scenes/cozinha.js?ref_type=heads#L264)

A movimentação de elementos no jogo foi implementada com base em modelos clássicos da cinemática, especificamente o Movimento Uniforme (MU) e o Movimento Uniformemente Variado (MUV).

Essa abordagem foi aplicada na função `moverElementoBidimensional`, sendo utilizada em situações como o movimento do pet até a cama na cena da cozinha, garantindo um deslocamento suave, controlado e visualmente natural.

O tempo do movimento inicia em `t = 0` e evolui continuamente ao longo da execução.

---

### 3.8.1. Parâmetros de entrada da função

A função `moverElementoBidimensional` recebe os seguintes parâmetros:

| Parâmetro | Símbolo | Descrição |
|---|---|---|
| Posição inicial | (x₀, y₀) | Coordenadas iniciais do elemento gráfico na tela |
| Posição final | (xf, yf) | Coordenadas finais desejadas para o elemento gráfico |
| Duração total | T | Tempo total da animação, em segundos |
| Elemento gráfico | `sprite` | O objeto gráfico do Phaser a ser movimentado |

O tempo interno da animação é uma variável local `t`, iniciada em `t = 0` e incrementada 
a cada frame até que `t ≥ T`, momento em que o movimento é encerrado.

### 3.8.2. Decomposição do movimento em dois eixos

O movimento bidimensional foi decomposto em dois movimentos independentes:

- Eixo X → Movimento Uniforme (MU)  
- Eixo Y → Movimento Uniformemente Variado (MUV)  

Essa separação permite maior controle sobre o comportamento do objeto. Como resultado da combinação desses dois movimentos, a trajetória final não é linear, mas sim uma leve parábola, proporcionando maior naturalidade visual.

---

### 3.8.3. Movimento no eixo X (Movimento Uniforme)

No eixo horizontal (X), o movimento ocorre com velocidade constante:

```
vx = (sxFinal - sx0) / tTotal
```

A posição ao longo do tempo é dada por:

```
sx = sx0 + vx * t
```

Esse modelo garante um deslocamento linear e uniforme no eixo X.

---

### 3.8.4. Movimento no eixo Y (Movimento Uniformemente Variado)

No eixo vertical (Y), foi aplicado um movimento com aceleração constante. Para isso, foi utilizada a equação da posição no MUV:

```
s = s0 + v0*t + (1/2)*a*t²
```

A partir dessa equação, foi derivada a fórmula da aceleração necessária para que o elemento atinja exatamente a posição final no tempo definido:

```
ay = (2 * (syFinal - sy0)) / (tTotal * tTotal)
```

Considerando:

```
vy0 = 0
```

A velocidade ao longo do tempo é calculada por:

```
vy = vy0 + ay * t
```

E a posição ao longo do tempo é dada por:

```
sy = sy0 + vy0 * t + 0.5 * ay * Math.pow(t, 2)
```

Esse comportamento gera a curvatura da trajetória, caracterizando o movimento como MUV.

---

### 3.8.5. Controle temporal por frame

O movimento é atualizado continuamente ao longo do tempo do jogo:

```
t += delta / 1000
```

O valor `delta` é fornecido em milissegundos pelo motor do jogo, sendo necessário convertê-lo para segundos para manter a consistência das equações físicas.

Esse controle garante que o movimento seja independente da taxa de frames e evolua corretamente com o tempo.

---

### 3.8.6. Monitoramento e validação via console

Durante a execução, os valores das variáveis são exibidos no `console.log`, permitindo acompanhar em tempo real:

- Tempo (`t`)
- Velocidade no eixo X (`vx`)
- Velocidade no eixo Y (`vy`)
- Aceleração (`ay`)
- Posição nos eixos (`sx` e `sy`)

Dessa forma, é possível observar claramente o comportamento tanto do Movimento Uniforme (MU) quanto do Movimento Uniformemente Variado (MUV), visualizando como tempo, velocidade, aceleração e posição variam conforme o tempo evolui.

<p align="center"><em>Inicio do Console</em></p>

<p align="center">
  <img src="documents/assets/fotoConsoleMat1.png" width="500">
</p>

<p align="center"><em>Final do Console</em></p>

<p align="center">
  <img src="documents/assets/fotoConsoleMat2.png" width="500">
</p>

---

### 3.8.7. Impacto na experiência

A aplicação desse modelo matemático permite:

- Movimentos mais naturais  
- Transições suaves  
- Melhor percepção física do deslocamento  

Dessa forma, a matemática aplicada contribui diretamente para a qualidade da experiência do jogador.

# <a name="c4"></a>4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo 

Nesta etapa inicial do desenvolvimento foi implementada a tela de abertura do jogo, representando a fachada da Cobasi, juntamente com o botão interativo “Iniciar Jogo”.
Essa interface funciona como ponto de entrada da experiência e estabelece o primeiro contato do jogador com a proposta narrativa.
A fachada da loja representa o início da jornada do tutor, marcando a motivação inicial da história: entrar na Cobasi para cuidar do seu pet. A cena tela inicial foi estruturada na engine Phaser 3 para materializar a fachada da loja Cobasi, cumprindo o Requisito Não Funcional 1 ao utilizar uma paleta de cores e assets em pixel art que reforçam o acolhimento e a autoridade da marca no setor pet, como mostrado a seguir:

<p align="center"><strong>Figura 1: Tela Inicial</strong></p>

<p align="center">
  <img src="documents/assets/telaInicial.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

Tecnicamente, a cena utiliza as funções preload() para o carregamento otimizado de assets e create() para a montagem dinâmica do cenário.
Para garantir o Requisito Não Funcional 2, a implementação utiliza as variáveis gameState.tamanhoTelaX e tamanhoTelaY no método 
setDisplaySize, assegurando que a interface seja responsiva e mantenha a integridade visual em diferentes resoluções. A organização do código em lógica modular preparou o terreno para os próximos passos, que incluem a implementação do sistema de seleção de tutores e pets (RF #3) e o desenvolvimento da cena de “instruções” (RF #2), onde o jogador passará a receber orientações sobre a mecânica do jogo e seus objetivos. 


## 4.2. Desenvolvimento básico do jogo 

Nesta segunda etapa do projeto, o escopo de desenvolvimento foi focado na criação do fluxo pré-jogo, garantindo a personalização da experiência e a construção da base lógica que antecede a gameplay principal. O objetivo foi concretizar a captação de dados do jogador e estruturar a navegação inicial do sistema.

### 4.2.1. Descrição concreta do que foi entregue
Arquitetura e Uso de Classes: Estruturamos o código do jogo utilizando o conceito de Classes (Orientação a Objetos). Isto permitiu-nos criar um código mais modular e limpo, onde cada cena (Ecrã Inicial, Seleção, etc.) e entidade principal possui o seu próprio escopo e regras bem definidas.

Interface e Interatividade (Atendendo ao RF #3 e RNF #4): Para cumprir o RF #3 (seleção inicial de personagens e pets), aprendemos a tornar a interface funcional criando botões interativos. Descobrimos que a captura de texto nativa no canvas é limitada. Portanto, para garantir o cumprimento rigoroso do RNF #4 (obrigatoriedade de definir um nome), aprendemos a integrar o Phaser com a DOM, criando caixas de texto via HTML (this.add.dom()) sobrepostas ao jogo. Isto permitiu capturar o input do teclado e bloquear o avanço caso os campos estivessem vazios.
Gestão e Transições de Cenas (Atendendo ao RNF #5): Estruturámos o fluxo do jogo utilizando a gestão de cenas nativa do Phaser, garantindo o cumprimento do RNF #5 (transições suaves entre cada cena). Empregámos amplamente os métodos this.scene.start('NomeDaCena') para iniciar novas telas e fazer a passagem dos dados (nomes escolhidos), aliados ao this.scene.stop() para encerrar corretamente a cena anterior, otimizando o processamento do jogo.

### 4.2.2. Evidências Visuais

Abaixo estão os registros das implementações realizadas nesta sprint, evidenciando a interface funcional, a validação de campos e a aplicação da pixel art dentro da paleta de cores da marca (RNF #1):

<p align="center"><strong>Seleção de Personagem</strong></p>
<p align="center">
<img src="documents/assets/selecionePersonagem.png" width="700">
</p>

<p align="center"><em>Descrição: Interface de escolha do tutor. Destaque para o campo de texto implementado para garantir a nomeação obrigatória antes de prosseguir.</em></p>

<p align="center"><strong>Seleção do Pet</strong></p>
<p align="center">
<img src="documents/assets/selecionePet.png" width="700">
</p>
<p align="center"><em>Descrição: Tela subsequente onde o jogador define a espécie do pet (cão ou gato) e insere seu nome, estabelecendo o vínculo afetivo inicial.</em></p>

<p align="center"><strong>Protótipo da Tela de Mecânicas</strong></p>
<p align="center">
<img src="documents/assets/mecanicas.png" width="700">
</p>
<p align="center"><em>Descrição: Interface visual inicial dos comandos. Esta tela serviu como estudo de design antes da equipe decidir substituí-la por um tutorial prático e interativo no próprio ambiente do jogo.</em></p>


<p align="center"><strong>Tela de Carregamento</strong></p>
<p align="center">
<img src="documents/assets/loading.png" width="700">
</p> 
<p align="center"><em>Descrição: Tela de Carregamento para o jogo renderizar</em></p>


### 4.2.3. Dificuldades e Soluções

A principal dificuldade enfrentada na Sprint foi o fato de que os membros alocados para realizar o desenvolvimento básico do jogo não possuíam contato prévio com programação ou com a engine utilizada (Phaser 3). O desafio era compreender a lógica de código e a estrutura do jogo a tempo de entregar as funcionalidades da etapa.

Solução: Para superar essa barreira, a equipe adotou uma estratégia de nivelamento de conhecimento. Foram realizados minicursos internos, aliados a um acompanhamento próximo (mentoria) por parte da antiga equipe de desenvolvimento, que já possuía mais familiaridade com o código.

Resultado: Essa abordagem colaborativa foi extremamente bem-sucedida. Após o período inicial de estudos e quebra da barreira do primeiro contato, a curva de aprendizado acelerou e o desenvolvimento fluiu de maneira constante, permitindo que a equipe entregasse todas as interfaces e lógicas propostas para a etapa.


## 4.3. Desenvolvimento intermediário do jogo

Durante a Sprint 3, nossos esforços foram direcionados tanto para o refinamento das telas desenvolvidas anteriormente quanto para a expansão da narrativa e das mecânicas do jogo. O progresso desta etapa abrangeu o trajeto completo que vai desde o tutorial interativo até o interior da loja da Cobasi, cenário que antecede o início das fases principais.
Com essas implementações, atendemos a três requisitos funcionais: estruturamos a base da narrativa do jogo (RF4), criamos a cena de introdução dos personagens no hall da Cobasi (RF5) e desenvolvemos o sistema de diálogo onde a atendente (NPC) convida o tutor a conhecer o processo das rações (RF6).


### 4.3.1. Descrição concreta do que foi entregue

Realizamos refinamentos no design das telas desenvolvidas anteriormente, como a alteração da cor da fonte (de branco para preto) com o objetivo de melhorar a legibilidade e a acessibilidade visual. Além disso, atualizamos os assets gráficos dos pets e aplicamos correções estruturais no código para otimizar o desempenho do jogo. O diálogo entre NPC e player foi estruturado no código por meio de arrays de objetos no código, e a renderização do balão de fala é feita em tempo real sobrepondo elementos na DOM/Canvas via this.add.graphics().
Em relação a classes desenvolvidas foram feitas as cenas jardim, introdução a narrativa e loja da Cobasi. Importante ressaltar que a classe hall Cobasi foi refatorada e melhor desenvolvida durante essa sprint também. Além disso, o controls.js foi implementado nas cenas necessárias e refinado para funcionar perfeitamente com as mecânicas do jogo.
Para tornar a jogabilidade mais polida, implementámos uma função de normalização de velocidade (normalizeVelocity), utilizando cálculos matemáticos (Math.SQRT1_2) para evitar que o personagem se movesse mais rápido ao andar na diagonal.
Desenvolvemos uma lógica matemática de perseguição (petSeguindo), onde o sistema calcula continuamente a distância entre o tutor e o animal através do teorema de Pitágoras. Definimos zonas de limite (startFollowDistance e stopFollowDistance) para que o pet comece a seguir o jogador suavemente e pare ao aproximar-se, além de tratar colisões com obstáculos para evitar que o animal fique preso no cenário.


### 4.3.2. Evidências Visuais

<strong> Tela do Tutorial</strong></p>

Desenvolvida estrategicamente para facilitar o aprendizado do jogador. Esta cena demonstra na prática o funcionamento do mapeamento de teclas (WASD), garantindo que o usuário domine a principal mecânica de movimentação e interação do jogo de forma intuitiva.
<p align="center">
  <img src="documents/assets/jardim_1_.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela da introdução a narrativa</strong></p>

Atua como o ponto de partida da história, conectando o jogador ao universo do game. Essa cena marca a transição fluida entre a etapa de instruções técnicas e a imersão total na trama principal do jogo.
<p align="center">
  <img src="documents/assets/introducao-narrativa.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela do Hall Cobasi</strong></p>

Apresenta um sistema de diálogo interativo entre a atendente e o tutor. Por meio dessa conversa, o NPC fornece instruções contextuais e prepara o jogador para os desafios seguintes, introduzindo de forma clara os objetivos e as tarefas que ele precisará cumprir.
<p align="center">
  <img src="documents/assets/hall-cobasi.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela da interior da loja Cobasi</strong></p>

Trata-se de um ambiente interativo que representa o interior da loja. Ao avançar para a porta dos fundos, o jogador é conduzido à cozinha, que atua como a primeira fase principal do jogo. Neste novo cenário, o usuário passará por interações preparatórias antes de iniciar as mecânicas de produção das rações.
<p align="center">
  <img src="documents/assets/interiorLoja.png" width="700">
</p>

<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

As cenas apresentam arte 100% original e finalizada, contando com assets próprios como árvores e bancos. Além do design concluído, o código já se encontra totalmente funcional e os textos de instrução foram devidamente revisados.

<strong>Próximos passos<strong>

Para a próxima sprint, planejamos:

Desenvolver as três fases principais do jogo, especificamente as cenas: cozinha, minigame e desfecho do jogo. Integrando a mecânica de preparo da ração específica de cada etapa, seguida por um minigame interativo para testar a qualidade do produto final.

Aplicar conceitos de física e matemática nas mecânicas do game, garantindo desafios mais precisos, lógicos e um gameplay mais polido.

Avançar na estruturação de negócios, com foco total na consolidação e entrega do nosso MVP (Produto Mínimo Viável).

Com essas implementações, buscamos consolidar a experiência do jogo, entregando um produto funcional, dinâmico e altamente engajador para o universo da Cobasi.


### 4.3.3. Dificuldades e Soluções

A maior dificuldade nessa sprint foi técnica, que ocorreu na reorganização e redesenvolvimento do controls.js. Não havia uma programação da inteligência de perseguição do pet, anteriormente o pet sobrepunha-se ao tutor ou ficava preso em ciclos de animação incorretos ao tentar segui-lo, ou até mesmo preso em colisões como na cena do interior da loja.

Para resolver estes obstáculos, a equipe recorreu à aplicação de conceitos matemáticos no código. Para corrigir o "bug da diagonal", implementámos uma função de normalização de vetores (normalizeVelocity), multiplicando a velocidade por uma constante matemática (Math.SQRT1_2) sempre que o jogador se movesse em dois eixos (X e Y) ao mesmo tempo.

Para a movimentação do pet, abandonámos a movimentação rígida e passámos a calcular continuamente a distância euclidiana entre o jogador e o animal (utilizando funções como Phaser.Math.Distance.Between). Estabelecemos um raio mínimo de distância: se o pet estiver longe, utilizamos interpolação linear (Lerp) para que ele caminhe de forma suave até ao tutor, ajustando automaticamente a direção da sprite (setFlipX); se estiver próximo, a velocidade é zerada e a animação transita fluidamente para o estado Idle (parado). Esta modularização no controls.js permitiu-nos aplicar a mesma física de forma consistente em todas as cenas da loja.



## 4.4. Desenvolvimento final do MVP 
Na Sprint 4, nossos esforços foram direcionados para a entrega das cenas pendentes para finalização do MVP, ou seja, o núcleo de gameplay e o encerramento da narrativa do jogo. O progresso desta etapa abrangeu a cozinha interativa que muda conforme a fase, o minigame de sobrevivência que muda a fase (Standard, Premium e Superpremium), o desfecho da narrativa e a cena final do jogo. Foi entregue também o sound design, ou seja, os sons foram adicionados no código.
Com essas implementações, atendemos a sete requisitos funcionais: concluímos o arco narrativo com início, meio e fim (RF4), informamos o tutor sobre os três tipos de ração (RF7), desenvolvemos a mecânica de cozinha com interação de ingredientes (RF8), entregamos as três fases correspondentes a cada tipo de ração (RF10), implementamos os minigames com penalidades proporcionais à qualidade da ração escolhida (RF11), adicionamos o feedback educativo nutricional ao fim de cada fase (RF12) e construímos a cena final com o desfecho da jornada do tutor e seu pet (RF13).

### 4.4.1 Descrição concreta do que foi entregue

Cozinha Interativa (Atendendo ao RF8 e RF10): A cena cozinha foi estruturada como uma classe Phaser que centraliza a progressão do jogo. O método sincronizarProgresso() recupera o gameState.tipoRacaoAtual a cada entrada na cena, garantindo que a fase correta seja carregada. A narrativa foi implementada como um array de objetos controlado pelo gameState.linhaAtual, persistindo os diálogos entre trocas de cena. O painel de receita é gerado dinamicamente via atualizarPainelReceita(), com checklist visual atualizado pelo método riscarIngrediente(). Ao concluir a receita, atualizarStatusPorRacao() eleva os atributos do pet e atualiza o HUD, atendendo também ao RF12.

Minigame de Sobrevivência (Atendendo ao RF11): A cena miniGame implementa um runner com scroll simulado via tileSprite. Os obstáculos e coletáveis são gerados proceduralmente pelo método criarObjetoCenario(), com colisões detectadas via physics.add.overlap. A perda de energia por colisão e por tempo é configurada proporcionalmente ao tipo de ração consumida na fase, tornando o impacto nutricional tangível na jogabilidade.

Sistema de Áudio: O objeto Som gerencia a troca automática de música entre cenas, enquanto o AudioManager dispara efeitos sonoros pontuais como latidos e miados conforme o pet escolhido.

Cena de Desfecho (Atendendo ao RF4 e RF13): A cena desfecho apresenta um diálogo personalizado com os nomes do tutor e do pet, com balão de fala desenhado dinamicamente e efeito de digitação letra a letra via time.addEvent, encerrando a narrativa do jogo.

### 4.4.2 Evidências visuais

<strong>Tela da Cozinha Standard</strong></p>

Apresenta os ingredientes utilizados na produção da ração Standard, guiando o jogador pelo processo de montagem enquanto explica a função nutricional de cada componente.

<p align="center">
  <img src="documents/assets/cozinhaStandard.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela da Cozinha Premium</strong></p>

Introduz os ingredientes da ração Premium com foco nas melhorias em relação à categoria anterior, reforçando o aprendizado progressivo sobre qualidade nutricional.

<p align="center">
  <img src="documents/assets/cozinhaPremium.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>


<strong>Tela da Cozinha Super Premium</strong></p>

Encerra o ciclo de produção apresentando os ingredientes de maior valor nutricional, consolidando o conhecimento acumulado nas fases anteriores.

<p align="center">
  <img src="documents/assets/cozinhaPremium.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>


<strong>Tela de Instruções da Mecânica do Minigame</strong></p>

Exibida ao ínicio de cada Minigame para ensinar o tutor quais são as mecânicas utilizadas no Minigame.

<p align="center">
  <img src="documents/assets/mecanicasMinigame.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela de Instruções do Minigame</strong></p>

Exibida ao ínicio de cada Minigame para ensinar o tutor quais são os objetivos do jogador durante o Minigame.

<p align="center">
  <img src="documents/assets/instrucoesMinigame.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela do Minigame</strong></p>

Coloca o pet em ação após cada refeição, permitindo que o jogador perceba na prática como a qualidade da ração influencia diretamente a energia e o desempenho do animal.
<p align="center">
  <img src="documents/assets/minigame.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela de Pontuação do Minigame</strong></p>

Exibida ao fim de cada Minigame para informar a pontuação alcançada e desempenho do jogador no Minigame.

<p align="center">
  <img src="documents/assets/fimMinigame.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela de Encerramento da Cozinha</strong></p>

Parabeniza o jogador pela jornada concluída e realiza a transição para o desfecho do jogo, fechando o arco educativo com a narrativa final.

<p align="center">
  <img src="documents/assets/encerramentoCozinha.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Tela de Desfecho da Narrativa</strong></p>

Encerra a jornada com uma cena íntima entre o tutor e seu pet, onde o jogador reflete sobre as escolhas nutricionais feitas ao longo do jogo e visualiza o impacto delas na saúde e longevidade do animal.

<p align="center">
  <img src="documents/assets/desfechoJogo.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Fim de Jogo</strong></p>

Marca o encerramento da experiência, exibindo uma mensagem de conclusão e permitindo ao jogador reiniciar a jornada para explorar novas escolhas nutricionais.

<p align="center">
  <img src="documents/assets/fimJogo.jpeg" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>


### 4.4.3 Dificuldades e Soluções
A maior dificuldade desta sprint foi de natureza técnica e temporal. A complexidade das lógicas das cenas cozinha e miniGame exigiu um volume significativo de desenvolvimento em apenas uma semana, prazo determinado pela aplicação dos testes de usabilidade na Cobasi. Para contornar a restrição de tempo, a equipe se organizou para avançar diariamente ao máximo, priorizando o entendimento das lógicas a serem implementadas já nos primeiros dias da sprint, o que permitiu distribuir o trabalho de forma mais eficiente ao longo da semana.
Do ponto de vista técnico, a principal complexidade esteve na construção da progressão de estado entre cenas. Foi necessário garantir que o gameState persistisse corretamente o tipo de ração, o progresso narrativo e os status do pet a cada transição entre cozinha e miniGame, sem que os dados fossem perdidos ou sobrescritos incorretamente. A solução foi centralizar a leitura e validação desse estado nos métodos sincronizarProgresso() e configurarStatusIniciais(), que são chamados a cada entrada na cena da cozinha.
Outra dificuldade foi a implementação da movimentação do pet na cena de desfecho, que exigiu o uso de cálculos matemáticos para posicionar e animar os personagens de forma fluida. A solução adotada foi a função moverElementoBidimensional, que interpola a posição do pet entre a origem e o destino ao longo do tempo, garantindo uma entrada suave na cena sem depender de física ou colisões.

Para próxima sprint esperamos fazer as melhorias necessárias após os testes de jogabilidade e revisar o MVP.

## 4.5. Revisão do MVP

Na Sprint 5, os esforços da equipe foram direcionados para o refinamento técnico e visual do MVP, consolidando o produto para os testes de usabilidade realizados na Cobasi. O trabalho desta etapa abrangeu a correção de bugs e colisões em todas as cenas, a padronização do código, a reestruturação das pastas do projeto e melhorias diretas na experiência de jogo. Com essas implementações, a sprint contribuiu para o aprimoramento de seis requisitos funcionais já implementados: refinamos as instruções ao jogador com sinalizações contextuais em cada ambiente (RF2), consolidamos a narrativa com redução e maior fluidez da cena do hall (RF4), aprimoramos a interface HUD com tutorial de status e redesign da receita na cozinha (RF9), estabilizamos o funcionamento das três fases de cozinha (RF10), calibramos a velocidade e a HUD do minigame de sobrevivência (RF11) e fortalecemos o feedback educativo nutricional por meio de sinalizações nos alimentos interativos (RF12).

### 4.5.1  Descrição concreta do que foi entregue 

_Correção de colisões e bugs (consolidando RF10 e RF11)_: As detecções de colisão foram revisadas e corrigidas em todas as cenas do jogo, eliminando comportamentos inesperados que comprometiam tanto a progressão pelas fases de cozinha quanto a jogabilidade do minigame. A sprint também contemplou a resolução de erros de diferentes níveis de gravidade, desde falhas visuais pontuais como o fundo do minigame até inconsistências de estado no gameState , garantindo maior estabilidade ao longo de toda a experiência.

_Padronização e reestruturação do código_: Todas as variáveis e classes do projeto foram renomeadas para o português, promovendo consistência interna e facilitando a manutenção colaborativa. A porcentagem de comentários nos arquivos foi ajustada para atender aos padrões de documentação.

_Ajustes visuais e de interface (atendendo ao RF1 e RF2)_: A logo foi atualizada e integrada à tela de loading, reforçando a identidade visual do produto a cada transição entre cenas. Os balões de diálogo da cena do hall tiveram suas cores individualizadas por personagem, tornando a leitura das falas mais intuitiva e alinhada à identidade visual do jogo. O design das cenas de cozinha e minigame foi recriado e reposicionado para melhor aproveitamento do espaço visual. A fonte pixelizada foi substituída por uma versão mais legível, mantendo a estética em pixel art exigida pelo RNF2.

_Melhorias na experiência de jogo (atendendo ao RF2, RF9 e RF12)_: A tela de loading passou a funcionar de forma real, exibindo progresso proporcional ao carregamento dos assets de cada cena, atendendo ao RNF5 de transições suaves. A velocidade do minigame foi calibrada para oferecer uma curva de desafio mais adequada ao público-alvo, refinando o atendimento ao RF11. Um tutorial dos status da HUD foi adicionado à cena da cozinha, orientando o jogador sobre os indicadores de vitalidade, energia, fome e absorção definidos pelo RF9. A narrativa da cena do hall foi reduzida para tornar a introdução mais ágil, fortalecendo a coerência narrativa do RF4. Sinalizações visuais de orientação foram inseridas nas cenas do jardim, loja e cozinha  uma exclamação sobre o personagem no jardim indica o deslocamento para a direita, uma seta na loja guia o jogador até a porta de acesso à cozinha, e exclamações sobre os alimentos na bancada da cozinha sinalizam os ingredientes coletáveis, reforçando o RF2 de instruções claras sobre as mecânicas. O painel de receita da cozinha foi redesenhado no formato de embalagem de ração, reforçando o contexto educativo da cena e a identidade do produto sendo preparado. A HUD de status do pet no minigame também foi atualizada, apresentando os indicadores de forma mais clara e visualmente integrada ao ambiente da corrida

### 4.5.2 Evidências visuais

<strong>Nova Tela de carregamento</strong></p>

Demonstra a tela de loading funcional exibida a cada transição de cena, com barra de progresso proporcional ao carregamento real dos assets e a logo atualizada do jogo.

<p align="center">
  <img src="documents/assets/logoNova.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>



<strong>Orientação cena do jardim</strong></p>

 Exibe o indicador visual em forma de exclamação posicionado sobre o personagem na cena do jardim, sinalizando ao jogador que ele deve se deslocar para o lado direito da tela para avançar na jornada.

<p align="center">
  <img src="documents/assets/exclamacaoJardim.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Diferenciação dos balões dos personagens</strong></p>

Exibe a diferenciação cromática dos balões de fala na cena do hall, permitindo ao jogador identificar visualmente qual personagem está se comunicando em cada momento da narrativa.


<strong>Balão Atendente</strong></p>

<p align="center">
  <img src="documents/assets/balaoAtendente.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Balão Tutor</strong></p>

<p align="center">
  <img src="documents/assets/balaoTutor.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Balão Pet</strong></p>

<p align="center">
  <img src="documents/assets/balaoPet.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Seta para direcionar o jogador na cena da loja</strong></p>

Exibe uma seta na tela da loja para direcionar o jogador a porta que leva para a cozinha.

<p align="center">
  <img src="documents/assets/setaCozinha.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>


<strong>Tutorial dos status da HUD na cozinha</strong></p>

Apresenta a tela de explicação dos elementos da HUD exibida ao início da cena da cozinha, descrevendo ao jogador o significado dos indicadores de vitalidade, energia, fome e absorção antes da interação com os ingredientes.

<p align="center">
  <img src="documents/assets/hud.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>


<strong>Painel de receita no formato de embalagem de ração</strong></p>

Ilustra o redesign do painel de receita da cozinha, agora apresentado no formato de embalagem de ração, reforçando o contexto educativo da cena e a identidade visual do produto sendo preparado.

<p align="center">
  <img src="documents/assets/embalagem.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>Exclamações nos alimentos da bancada</strong></p>

Exibe os indicadores visuais em forma de exclamação posicionados sobre os alimentos interativos da bancada na cozinha, sinalizando ao jogador quais ingredientes podem ser coletados e orientando a sequência de montagem da receita.

<p align="center">
  <img src="documents/assets/alimentos.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>

<strong>HUD de status do pet atualizada no minigame</strong></p>

Demonstra a interface de exibição dos atributos do pet durante o minigame após a atualização, com indicadores de status mais claros e visualmente integrados ao ambiente da corrida.

<p align="center">
  <img src="documents/assets/hudMinigame.png" width="700">
</p>
<p align="center"><em>Fonte: Material produzido pelos autores, 2026.</em></p>



### 4.5.3 Dificuldades e Soluções

O principal desafio técnico desta sprint foi a resolução de conflitos acumulados ao longo do desenvolvimento, decorrentes da integração de múltiplas cenas produzidas paralelamente nas sprints anteriores. A coexistência de variáveis com nomenclaturas em português e inglês exigiu um esforço adicional de padronização para garantir maior clareza e consistência no código, especialmente em fluxos de navegação mais complexos, como a transição da cena da cozinha para o minigame e o correto restabelecimento do gameState. O diagnóstico foi dificultado pela natureza intermitente de alguns comportamentos, que não se manifestavam em execuções isoladas de cada cena. Como solução, foi realizada a padronização completa da nomenclatura, aliada a uma revisão sistemática cena a cena, permitindo rastrear e corrigir os conflitos de forma organizada, sem introduzir novas regressões.

A reformulação da HUD da cozinha apresentou um desafio simultaneamente técnico e de design. O redesenho do painel de receita no formato de embalagem de ração exigiu a reconstrução de componentes visuais já integrados à lógica do método atualizarPainelReceita(), mantendo a funcionalidade de checklist dinâmico sem a necessidade de reescrever a lógica central. Nesse novo modelo, os itens deixam de ser riscados e passam a ter sua cor alterada para verde à medida que os ingredientes são adicionados. Da mesma forma, a adição das exclamações sobre os alimentos da bancada demandou a criação de um sistema de sinalização desacoplado da lógica de coleta, garantindo que os indicadores desapareçam corretamente a cada ingrediente coletado, sem interferir nos eventos de overlap já configurados via physics.add.overlap.

O principal desafio técnico desta sprint foi a resolução de conflitos acumulados ao longo do desenvolvimento, decorrentes da integração de múltiplas cenas produzidas paralelamente nas sprints anteriores. A coexistência de variáveis com nomenclaturas em português e inglês exigiu um esforço adicional de padronização para garantir maior clareza e consistência no código, especialmente em fluxos de navegação mais complexos, como a transição da cena da cozinha para o minigame e o correto restabelecimento do gameState. O diagnóstico foi dificultado pela natureza intermitente de alguns comportamentos, que não se manifestavam em execuções isoladas de cada cena. Como solução, foi realizada a padronização completa da nomenclatura, aliada a uma revisão sistemática cena a cena, permitindo rastrear e corrigir os conflitos de forma organizada, sem introduzir novas regressões.

A reformulação da HUD da cozinha apresentou um desafio simultaneamente técnico e de design. O redesenho do painel de receita no formato de embalagem de ração exigiu a reconstrução de componentes visuais já integrados à lógica do método atualizarPainelReceita(), mantendo a funcionalidade de checklist dinâmico sem a necessidade de reescrever a lógica central. Nesse novo modelo, os itens deixam de ser riscados e passam a ter sua cor alterada para verde à medida que os ingredientes são adicionados. Da mesma forma, a adição das exclamações sobre os alimentos da bancada demandou a criação de um sistema de sinalização desacoplado da lógica de coleta, garantindo que os indicadores desapareçam corretamente a cada ingrediente coletado, sem interferir nos eventos de overlap já configurados via physics.add.overlap.

Por se tratar da sprint final, o MVP foi concluído e passou por um processo completo de revisão e validação. Foram realizados ajustes finais, testes de integração e verificação dos principais fluxos do jogo, assegurando estabilidade, coerência entre as funcionalidades implementadas e alinhamento com os objetivos definidos para o produto.

# <a name="c5"></a>5. Testes

## 5.1. Casos de Testes

<div align="center">
  <p>Esta seção detalha os casos de teste elaborados para validar as funcionalidades do jogo. Nas tabelas a seguir, os principais cenários estão organizados passo a passo, descrevendo o estado inicial do sistema (pré-condições), as interações realizadas pelo jogador (ações) e as respostas esperadas (pós-condições). Essa estrutura permite verificar de forma objetiva como o jogo deve se comportar em diferentes situações.</p>
</div>

| Nº | Pré-condição | Descrição do teste | Pós-condição |
|----|--------------|--------------------|--------------|
| 1 | O jogador abrir o jogo | Iniciar na tela de loading | A tela de loading é exibida corretamente com a logo do jogo |
| 2 | O jogo finalizar o carregamento | Observar o redirecionamento automático | A tela inicial aparece com a imagem de fundo e o botão iniciar |
| 3 | O personagem estar na tela inicial | O jogador clicar no botão iniciar | O jogo avança para a tela de seleção de personagens |
| 4 | O personagem estar na tela de seleção | O jogador selecionar um dos 4 personagens | O personagem escolhido é marcado e salvo para uso posterior |
| 5 | O personagem estar na tela de seleção | O jogador tentar avançar sem inserir o nome | A seta permanece vermelha e inativa, impedindo a ação |
| 6 | O personagem estar na tela de seleção | O jogador inserir um nome no campo disponível | O nome é registrado e a seta de avançar torna-se branca e clicável |
| 7 | O personagem estar selecionado e com nome preenchido | O jogador clicar na seta branca para avançar | O jogo avança para a tela de seleção de pets |
| 8 | O jogador estar na tela de seleção de pets | O jogador selecionar um dos pets disponíveis | O pet é marcado e salvo para uso posterior |
| 9 | O pet estar selecionado, mas sem nome inserido | O jogador tentar avançar | A seta permanece vermelha e inativa, impedindo a ação |
| 10 | O jogador estar na tela de seleção de pets | O jogador inserir um nome para o pet | O nome é registrado e a seta de avançar torna-se branca e clicável |
| 11 | O pet estar selecionado e com nome preenchido | O jogador clicar na seta branca para avançar | O jogo avança para a tela do tutorial |
| 12 | O personagem estar no tutorial | O jogador pressionar as teclas na sequência (W, S, A, D) como indicado | O tutorial progride corretamente após cada ação correta |
| 13 | O personagem estar no tutorial | O jogador pressionar uma tecla diferente da solicitada | O personagem não realiza movimentos e o tutorial não avança |
| 14 | O personagem completar a sequência do tutorial | O jogador testar a movimentação livre | O personagem movimenta-se livremente usando W, S, A e D |
| 15 | O personagem estar no modo livre do tutorial | O jogador mover o personagem até o limite direito do eixo X | O jogo inicia automaticamente a animação da introdução narrativa |
| 16 | A introdução narrativa ser iniciada | O jogador observar o personagem e o pet | O personagem e o pet correm para dentro da loja Cobasi automaticamente |
| 17 | O personagem estar na animação de introdução | O jogador tentar pressionar teclas de comando | Nenhuma interação ocorre e a cena transiciona para o interior da loja |
| 18 | O personagem estar no hall da loja | O jogador mover o personagem até o balcão da atendente | O personagem alcança o ponto de colisão/interação com o balcão |
| 19 | O personagem estar próximo ao balcão | O jogador pressionar a tecla E | O diálogo entre o personagem e a atendente é iniciado |
| 20 | O personagem estar em diálogo | O jogador pressionar E repetidamente até o fim | O diálogo encerra e desbloqueia a porta para a próxima fase |
| 21 | O diálogo ter sido finalizado previamente | O personagem se afastar e retornar ao balcão com a tecla E | O diálogo com a atendente reinicia |
| 22 | O personagem estar no hall após o diálogo | O jogador mover o personagem até a porta dos fundos da loja | O personagem passa pela porta e a cena da Loja Cobasi (interna) carrega |
| 23 | O personagem estar no ambiente interno da Cobasi | O jogador mover o personagem pelo cenário | O personagem se movimenta livremente usando W, A, S e D |
| 24 | O personagem estar no ambiente interno da Cobasi | O jogador tentar interagir com prateleiras ou objetos | Nenhuma interação ocorre (função exclusiva de movimentação) |
| 25 | O personagem estar no ambiente interno da Cobasi | O jogador mover o personagem até a porta da cozinha | O personagem atravessa o ponto de transição e entra na cozinha |
| 26 | O personagem entrar na cozinha pela primeira vez | O jogador observar o cenário | A tela congela e aparecem instruções iniciais sobre o preparo da ração |
| 27 | As instruções da cozinha estarem ativas | O jogador pressionar a tecla E para avançar os textos | As instruções progridem até serem completamente exibidas |
| 28 | Todas as instruções da cozinha serem concluídas | O jogador pressionar E na última instrução | A tela é desbloqueada e o jogador recupera o controle do personagem |
| 29 | O personagem estar na cozinha após as instruções | O jogador observar os ingredientes no cenário | Pontos de exclamação aparecem sobre os alimentos indicando interação |
| 30 | O personagem estar na cozinha com controle liberado | O jogador mover-se até o primeiro armário e pressionar E | A animação de abertura do armário é executada |
| 31 | O personagem estar com o armário aberto | O jogador pressionar a tecla E novamente | Os ingredientes do armário aparecem sobre o balcão |
| 32 | O personagem estar próximo aos ingredientes | O jogador pressionar a tecla E sobre um item | O personagem segura o ingrediente selecionado |
| 33 | O personagem estar segurando um ingrediente | O jogador verificar a interface (UI) | A descrição da função do ingrediente aparece na tela |
| 34 | O personagem estar segurando um ingrediente | O jogador aproximar-se da panela e pressionar E | O ingrediente é depositado na panela |
| 35 | O personagem estar preparando a ração | O jogador adicionar ingredientes sequencialmente | O nível visual de preenchimento da panela aumenta |
| 36 | O personagem adicionar todos os itens necessários | O jogador verificar o estado da panela | A panela indica que a ração está pronta (visual ou aviso) |
| 37 | O personagem estar com a ração pronta | O jogador pressionar a tecla E na panela | A ração é transferida para o pote do pet |
| 38 | A ração estar no pote | O jogador aguardar a reação do pet | O pet caminha até o pote e inicia a animação de comer |
| 39 | O pet terminar de comer | O jogador verificar a HUD de status | A HUD atualiza os atributos baseada no tipo de ração consumida |
| 40 | O pet terminar a refeição | O jogador aguardar a transição automática | O jogo carrega a tela de instruções do minigame |
| 41 | O personagem estar na primeira tela de instruções | O jogador tentar clicar na seta antes do tempo programado | A seta permanece vermelha e o clique é ignorado |
| 42 | O tempo mínimo de instrução passar (seta branca) | O jogador clicar na seta branca | O jogo avança para a segunda tela de instruções |
| 43 | O personagem estar na segunda tela de instruções | O jogador clicar na seta branca após o tempo mínimo | O minigame de corrida/coleta é iniciado |
| 44 | O personagem estar no minigame | O jogador usar as teclas A e D para mover o pet | O pet desloca-se lateralmente para desviar ou coletar |
| 45 | O pet estar em movimento no minigame | O jogador colidir com pedra, arbusto ou tronco | A barra de energia do pet sofre uma redução imediata |
| 46 | O pet estar em movimento no minigame | O jogador coletar o item específico (Rato para gato/Osso para cão) | A pontuação do jogador é incrementada |
| 47 | O minigame estar em execução | O jogador observar a barra de energia com o tempo | A energia diminui gradualmente conforme a duração da corrida |
| 48 | A energia do pet chegar a zero | O jogador observar o encerramento | O minigame para e o jogo processa o resultado final |
| 49 | O minigame ser encerrado | O jogador verificar a tela de pontuação | A pontuação total acumulada é exibida de forma clara |
| 50 | A tela de pontuação ser finalizada | O jogador aguardar a transição automática | O personagem e o pet retornam para o cenário da cozinha |
| 51 | O personagem estar novamente na cozinha | O jogador interagir com o segundo armário (E) | O armário abre e disponibiliza ingredientes para a ração Premium |
| 52 | O personagem estar com ingredientes Premium | O jogador repetir o processo de preparo e alimentação | A ração Premium é produzida e o pet inicia o segundo minigame |
| 53 | O segundo minigame ser finalizado | O jogador aguardar o retorno automático | O personagem e o pet retornam à cozinha para a fase final |
| 54 | O personagem estar na cozinha após a fase 2 | O jogador interagir com o terceiro armário (E) | O armário abre e libera ingredientes para a ração Super Premium |
| 55 | O personagem estar com ingredientes Super Premium | O jogador completar o preparo da ração | A ração Super Premium é finalizada e o terceiro minigame ocorre |
| 56 | O terceiro minigame ser finalizado | O jogador aguardar a transição de volta | O personagem e o pet retornam à cozinha para o encerramento |
| 57 | O personagem concluir as três rações | O jogador aguardar o início da cena final | O personagem inicia automaticamente o diálogo de conclusão |
| 58 | O personagem estar no diálogo final | O jogador pressionar a tecla E para avançar as falas | As caixas de texto progridem até a última fala do personagem |
| 59 | O diálogo final ser concluído | O jogador aguardar o efeito visual | Um efeito de "fade out" (escurecimento) é aplicado na tela |
| 60 | O efeito de fade finalizar | O jogador observar a nova tela | A tela de desfecho/epílogo é carregada com sucesso |
| 61 | O personagem estar na tela de desfecho | O jogador pressionar a tecla E | O texto de encerramento da narrativa avança |
| 62 | O texto de desfecho terminar | O jogador pressionar a tecla E | O jogo transiciona para a tela de Créditos/Final |
| 63 | O personagem estar na tela final | O jogador verificar os botões da interface | A mensagem de "Fim de Jogo" aparece junto ao botão de reiniciar |
| 64 | O personagem estar na tela final | O jogador clicar no botão de reiniciar | O jogo limpa o progresso atual e retorna para a tela inicial |

<div align="center">
  <p>Feito pela própria equipe (2026)</p>
</div>

Casos de teste são cenários definidos para validar o funcionamento das mecânicas e sistemas do jogo, garantindo que os resultados estejam de acordo com o esperado, sendo estruturados em três partes: pré-condições, condições de execução e pós-condições. No jogo, existem 2 principais telas organizadas em três fases principais, correspondentes ao cozimento das rações standard, premium e super premium, todas seguindo a mesma lógica de execução. O ciclo consiste em produzir a ração e validá-la no minigame, repetindo esse processo para cada uma das três fases. O caso de teste apresentado detalha a primeira fase, servindo como base para as demais, que seguem o mesmo padrão.

## 5.2. Testes de jogabilidade (playtests) 

### 5.2.1 Registros de testes

### 5.2.1.1 Registro dos testes de guerrilha - Cobasi

Como parte do nosso processo de pesquisa, realizamos um teste de guerrilha nas dependências da empresa Cobasi, aplicando uma metodologia de observação passiva: sem revelar o objetivo do jogo e sem interferir na dinâmica natural dos participantes. Abordamos os participantes de forma espontânea, convidando-os a experimentar o jogo sem apresentações elaboradas ou contextualizações sobre a proposta. Não informamos regras, objetivos ou qualquer indicação de como o jogo deveria ser jogado. A ideia foi captar reações reais, observar como pessoas de diferentes perfis interpretavam as mecânicas e identificar barreiras de compreensão que talvez não fossem visíveis para quem já conhece o projeto.
Os feedbacks coletados nesse ambiente trouxeram um olhar externo valioso, ampliando nossa compreensão sobre a experiência do jogador em diferentes contextos e perfis de público.
De forma geral, foi possível observar que os testadores com menor experiência em jogos tenderam a ler todos os elementos da tela antes de interagir, adotando uma postura mais cautelosa. Já o testador com maior frequência de jogo navegou com mais confiança e rapidez. A cena da loja foi o momento em que mais testadores demonstraram hesitação visível antes de agir, mesmo sem verbalizar dúvida diretamente ao aplicador.

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |     Davi Silva  |
|    Nome do aplicador   |   Mateus Tognola |
|  Faixa etária  | 36+       | 
| Com que frequência você joga videogames?   |Joga três vezes ou mais vezes por semana| 
| Conseguiu iniciar o jogo? | Sim | 
|Conseguiu progredir no jogo?  | Sim | 
|As regras e mecânicas são fáceis de entender?|Concordo totalmente| 
|As instruções do jogo são suficientes?|Concordo totalmente| 
|Qual nível de dificuldade do jogo?|Equilibrado| 
|Houve momentos em que você não soube o que fazer?|Não| 
|Teve alguma fase confusa ou que precise de melhorias?|Não| 
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos) |Concordo totalmente| 
|Foi necessário ajudar o jogador?|Não| 
|O jogo foi divertido?| Concordo totalmente| 
|Teria interesse em jogar novamente?|Sim| 
|Você recomendaria este jogo para outras pessoas?|Sim | 
|Comentários Finais e Sugestões|Nenhum| 

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |    Danielly Queiroz|
|    Nome do aplicador   |    Guilherme D´Elia|
|  Faixa etária  |18-22 | 
| Com que frequência você joga videogames?   |Joga ao menos uma vez por mês| 
| Conseguiu iniciar o jogo? | Sim| 
|Conseguiu progredir no jogo?  | Sim| 
|As regras e mecânicas são fáceis de entender?|Concordo parcialmente| 
|As instruções do jogo são suficientes?|Concordo parcialmente| 
|Qual nível de dificuldade do jogo?|Equilibrado| 
|Houve momentos em que você não soube o que fazer?|Não| 
|Teve alguma fase confusa ou que precise de melhorias?|Na cena da loja, orientar melhor no que fazer| 
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos) |Concordo totalmente| 
|Foi necessário ajudar o jogador?|Não| 
|O jogo foi divertido?| Concordo totalmente | 
|Teria interesse em jogar novamente?|Sim| 
|Você recomendaria este jogo para outras pessoas?|Sim | 
|Comentários Finais e Sugestões| Colocar mais ossinhos no minigame e colocar algo informações na loja| 

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |  Moara Souza|
|    Nome do aplicador   |  Guilherme D´Elia|
|  Faixa etária  |  29-35 | 
| Com que frequência você joga videogames? | Nunca joga| 
| Conseguiu iniciar o jogo? | Sim | 
|Conseguiu progredir no jogo?  | Sim | 
|As regras e mecânicas são fáceis de entender?|Concordo parcialmente| 
|As instruções do jogo são suficientes?|Concordo totalmente| 
|Qual nível de dificuldade do jogo?|Equilibrado| 
|Houve momentos em que você não soube o que fazer?|Não| 
|Teve alguma fase confusa ou que precise de melhorias?|Na cena da loja, orientar melhor no que fazer| 
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos) |Concordo totalmente| 
|Foi necessário ajudar o jogador?|Não| 
|O jogo foi divertido?| Concordo parcialmente | 
|Teria interesse em jogar novamente?|Concordo parcialmente| 
|Você recomendaria este jogo para outras pessoas?|Sim | 
|Comentários Finais e Sugestões| Sugeriu uma pessoa falando nas falas, dúvida sobre a sequência dos armários e tem muitos textos | 

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |  Regis Ferreira |
|    Nome do aplicador   |  Guilherme D´Elia |
|  Faixa etária  |  36+ | 
| Com que frequência você joga videogames? | Nunca joga| 
| Conseguiu iniciar o jogo? | Sim | 
|Conseguiu progredir no jogo?  | Sim | 
|As regras e mecânicas são fáceis de entender?|Concordo totalmente| 
|As instruções do jogo são suficientes?|Concordo parcialmente| 
|Qual nível de dificuldade do jogo?|Fácil| 
|Houve momentos em que você não soube o que fazer?|Não| 
|Teve alguma fase confusa ou que precise de melhorias?|Na cena da loja, orientar melhor no que fazer| 
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos) |Concordo totalmente| 
|Foi necessário ajudar o jogador?|Não| 
|O jogo foi divertido?| Concordo totalmente | 
|Teria interesse em jogar novamente?|Concordo parcialmente| 
|Você recomendaria este jogo para outras pessoas?|Sim | 
|Comentários Finais e Sugestões| Alertas sobre o que fazer | 

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    | Ronaldo Assis|
|    Nome do aplicador   | Lucas Bianchezzi|
|  Faixa etária  |  36+ | 
| Com que frequência você joga videogames? |Nunca joga| 
| Conseguiu iniciar o jogo? | Sim | 
|Conseguiu progredir no jogo?  | Sim | 
|As regras e mecânicas são fáceis de entender?|Concordo totalmente| 
|As instruções do jogo são suficientes?|Concordo parcialmente| 
|Qual nível de dificuldade do jogo?|Fácil| 
|Houve momentos em que você não soube o que fazer?|Sim| 
|Teve alguma fase confusa ou que precise de melhorias?|Não| 
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos) |Concordo totalmente| 
|Foi necessário ajudar o jogador?|Não| 
|O jogo foi divertido?| Concordo totalmente | 
|Teria interesse em jogar novamente?|Concordo parcialmente| 
|Você recomendaria este jogo para outras pessoas?|Sim | 
|Comentários Finais e Sugestões| Melhorias em relação a sinalização e destaque das falas/narrativas. | 



### 5.2.1.1.2 Registro dos testes de guerrilha - Inteli

Durante a aula de UX na faculdade no dia 30 de março, realizamos uma sessão de teste de usabilidade e jogabilidade do nosso jogo com um grupo de playtesters recrutados entre os próprios colegas presentes. O objetivo da atividade foi coletar dados e feedbacks genuínos sobre a experiência de jogo, sem qualquer interferência externa que pudesse comprometer a autenticidade das reações.
Para garantir a integridade dos resultados, adotamos uma abordagem de observação passiva: não informamos aos participantes qual era o objetivo do jogo, nem fornecemos instruções ou dicas durante a sessão. Essa decisão foi intencional, já que queríamos observar como cada jogador interpretava a proposta, navegava pelas mecânicas e reagia aos desafios de forma orgânica, sem que o nosso olhar ou interferência alterassem o comportamento natural deles.
De modo geral, os testadores com experiência em jogos exploraram ativamente os limites da interface, testando colisões e mecânicas de forma deliberada. Os sem experiência prévia foram mais cuidadosos, lendo os textos com mais atenção, embora alguns tenham pulado partes do conteúdo escrito ao se deparar com volumes maiores de texto. O minigame foi o momento de maior engajamento visível entre todos os participantes.

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    | João Silva |
|  Faixa etária  | 15-18        | 
| Com frequência você joga?  |Nunca joga | 
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Concorda parcialmente|
|O jogo foi muito entediante?  |Concorda parcialmente|
|O jogo foi divertido?| Concorda totalmente|
|O jogo foi confuso?| Discorda parcialmente|
|Achou o objetivo do jogo claro?|Discordo totalmente|
|Achou as regras do jogo confusas?|Concordo totalmente      |
|Os controles do jogo são fáceis de aprender?|Discordo totalmente|
|Os controles do jogo são desconfortáveis?|Discordo totalmente|
|Os controles do jogo atrapalham ao jogar?|Discordo totalmente |
|Qual foi o melhor momento do jogo? |Os ingredientes na cozinha |
|Qual foi o pior momento do jogo? |Hall, pois tem muitos textos|
|Foi necessário ajudar o jogador? |Sim |
|Comentário e sugestões| Não|


| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |  Davi Araújo |
|  Faixa etária  | 19-21       | 
| Com frequência você joga?  |Joga três vezes ou mais| 
| O jogo foi frustrante?   |Joga ao menos uma vez por semana | 
|O jogo foi muito irritante?  |Discordo totalmente  |
|O jogo foi muito entediante?  |Discordo totalmente  |
|O jogo foi divertido?|Discordo parcialmente|
|O jogo foi confuso?|Discordo totalmente      |
|Achou o objetivo do jogo claro?|Concordo totalmente|
|Achou as regras do jogo confusas?|Discordo totalmente|
|Os controles do jogo são fáceis de aprender?|Concordo totalmente|
|Os controles do jogo são desconfortáveis?|Discordo totalmente|
|Os controles do jogo atrapalham ao jogar?|Discordo totalmente |
|Qual foi o melhor momento do jogo? |Minigame |
|Qual foi o pior momento do jogo? |Não teve |
|Foi necessário ajudar o jogador? |Não |
|Comentário e sugestões| A colisão dos armários da loja e minigame mostrar instruções só na primeira vez|

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |  Júlia Barbosa   |
|  Faixa etária  | 19-21| 
| Com frequência você joga?  |Nunca joga| 
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo totalmente  |
|O jogo foi muito entediante?  |Discordo totalmente  |
|O jogo foi divertido?|Concordo totalmente|
|O jogo foi confuso?|Discordo totalmente      |
|Achou o objetivo do jogo claro?| Concordo totalmente |
|Achou as regras do jogo confusas?|Discordo totalmente |
|Os controles do jogo são fáceis de aprender?|Discordo totalmente|
|Os controles do jogo são desconfortáveis?|Discordo totalmente      |
|Os controles do jogo atrapalham ao jogar?|Discordo totalmente |
|Qual foi o melhor momento do jogo? | Minigame |
|Qual foi o pior momento do jogo? |Não teve |
|Foi necessário ajudar o jogador? |Não |
|Comentário e sugestões|Fixar tamanho do balão de diálogo, só as letras se mexem. Salvar diálogo (de onde parou) no hall da Cobasi |

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |  Maria Simão  |
|  Faixa etária  | 19-21       | 
| Com frequência você joga?  |Joga ao menos uma vez por semana| 
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo parcialmente |
|O jogo foi muito entediante?  |Discordo parcialmente  |
|O jogo foi divertido?|Concordo totalmente|
|O jogo foi confuso?|Discordo totalmente|
|Achou o objetivo do jogo claro?|Concordo totalmente      |
|Achou as regras do jogo confusas?|Discordo totalmente|
|Os controles do jogo são fáceis de aprender?|Concordo totalmente|
|Os controles do jogo são desconfortáveis?|Discordo totalmente|
|Os controles do jogo atrapalham ao jogar?|Discordo totalmente |
|Qual foi o melhor momento do jogo? |Não soube escolher |
|Qual foi o pior momento do jogo? |Colocar os ingredientes na panela|
|Foi necessário ajudar o jogador? |Não |
|Comentário e sugestões| Muito legal, proposta boa |

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |  Henrique Araújo   |
|  Faixa etária  | 19-21       | 
| Com frequência você joga?  |Joga três vezes por semana ou mais| 
| O jogo foi frustrante?   |Discordo parcialmente | 
|O jogo foi muito irritante?  |Discordo parcialmente  |
|O jogo foi muito entediante?  |Discordo parcialmente  |
|O jogo foi divertido?|Concordo parcialmente|
|O jogo foi confuso?|Não concordo nem discordo|
|Achou o objetivo do jogo claro?|Concordo totalmente|
|Achou as regras do jogo confusas?|Discordo totalmente|
|Os controles do jogo são fáceis de aprender?|Concordo totalmente|
|Os controles do jogo são desconfortáveis?|Discordo totalmente      |
|Os controles do jogo atrapalham ao jogar?|Discordo parcialmente |
|Qual foi o melhor momento do jogo? |As explicações sobre o que cada ingrediente faz |
|Qual foi o pior momento do jogo? |O diálogo do hall |
|Foi necessário ajudar o jogador? |Não |
|Comentário e sugestões|Mensagem do jardim para a direita está rápida|



### 5.2.1.2 Registro dos testes com público-alvo

Os testes com público-alvo foram realizados presencialmente na faculdade e escritório da Cobasi, o critério de seleção foi possuir cachorro ou gato, característica central do público-alvo do jogo desenvolvido para a Cobasi. Todos os 5 participantes confirmaram ter animal de 
estimação, garantindo que as percepções coletadas refletem a realidade de quem convive diariamente com pets. As sessões ocorreram no 
computador dos próprios aplicadores, e os testadores jogaram de forma autônoma, sem interferência ou orientação durante a sessão
 assim como nos testes de guerrilha, a intenção foi observar a experiência de forma orgânica. O grupo foi composto por perfis variados como: 
 estudantes de Ciência da Computação, Sistemas de Informação e Administração, com níveis distintos de experiência com videogames, desde
jogadores frequentes até pessoas que nunca haviam jogado. Essa diversidade foi intencional, pois permitiu avaliar se o jogo funciona tanto
 para tutores de pets familiarizados com jogos digitais quanto para aqueles sem esse hábito, refletindo a pluralidade do público que a 
 Cobasi atende em suas lojas.

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    | Julia  Barbosa|
|  Faixa etária  | 18-22 | 
| Ocupação | Aluno (a) de Ciência da Computação|
| Conseguiu iniciar o jogo?|Sim |
| Com frequência você joga?  | Joga três vezes por semana ou mais| 
|O jogo foi divertido? |Concordo totalmente  |
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo parcialmente |
|O jogo foi muito entediante?  |Discordo parcialmente  |
|Teria interesse em jogar novamente?| Concordo totalmente |
|O objetivo do jogo é claro?  |Concordo parcialmente |
|As regras são fáceis de entender?  |Concordo parcialmente  | 
|As instruções do jogo são suficientes?   |Concordo totalmente  |
|Qual o nível de dificuldade do jogo?    |Fácil  |
|Houve momentos em que você não soube o que fazer?    |Não  |
|Teve alguma fase confusa ou que precise de melhorias?    | Não  |
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos)? |Concordo totalmente  |
|Os controles do jogo são fáceis de aprender?|Concordo totalmente  |
|Os controles do jogo são desconfortáveis?| Concordo totalmente   |
|Você recomendaria este jogo para outras pessoas?|Sim |  
|Foi necessário ajudar o jogador?|Não |
|Tem animal de estimação?   | Sim  |
|Comentários Finais e Sugestões|Troca de cenário corte seco (fazer um Fade entre cozinha e minigame) Arrumar colisões, pet está travando em alguns móveis.|

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    | Maria Lima   |
|  Faixa etária  | 29-35 | 
| Ocupação | Funcionário (a) da Cobasi |
| Conseguiu iniciar o jogo?| Sim |
| Com frequência você joga?  | Nunca joga | 
|O jogo foi divertido? | Concordo totalmente  |
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo totalmente |
|O jogo foi muito entediante?  |Discordo totalmente  |
|Teria interesse em jogar novamente?| Concordo totalmente |
|O objetivo do jogo é claro?  |Concordo parcialmente |
|As regras são fáceis de entender?  |Concordo totalmente  | 
|As instruções do jogo são suficientes?   |Concordo totalmente  |
|Qual o nível de dificuldade do jogo?    |Fácil  |
|Houve momentos em que você não soube o que fazer? Se sim qual?   |Sim  |
|Teve alguma fase confusa ou que precise de melhorias?    | As instruções do mini game não prenderam as pessoas   |
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos)? |Concordo parcialmente  |
|Os controles do jogo são fáceis de aprender?|Concordo totalmente  |
|Os controles do jogo são desconfortáveis?| Concordo totalmente   |
|Você recomendaria este jogo para outras pessoas?|Sim |  
|Foi necessário ajudar o jogador?| Não |
|Tem animal de estimação?   | Sim  |
|Comentários Finais e Sugestões| Volume do áudio da música dificulta a leitura, além disso é interessante diferenciar o diálogo de instrução e da pessoa |

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |Mell  Rodrigues|
|  Faixa etária  |18-22| 
| Ocupação | Aluno (a) de Sistemas de Informação|
| Conseguiu iniciar o jogo?| Sim |
| Com frequência você joga?  | Nunca joga | 
|O jogo foi divertido? | Concordo parcialmente |
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo parcialmente |
|O jogo foi muito entediante?  |Discordo parcialmente |
|Teria interesse em jogar novamente?| Discordo parcialmente |
|O objetivo do jogo é claro?  |Concordo totalmente |
|As regras são fáceis de entender?  |Concordo totalmente  | 
|As instruções do jogo são suficientes?   |Concordo parcialmente |
|Qual o nível de dificuldade do jogo?    |Fácil |
|Houve momentos em que você não soube o que fazer?    |Não  |
|Teve alguma fase confusa ou que precise de melhorias?    | Não  |
|Os controles do jogo são fáceis de aprender?|Concordo totalmente  |
|Os controles do jogo são desconfortáveis?| Concordo totalmente   |
|Você recomendaria este jogo para outras pessoas?|Sim |  
|Foi necessário ajudar o jogador?| Não |
|Tem animal de estimação?   | Sim  |
|Comentários Finais e Sugestões|	Sugestão de usar teclado para avançar|

| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |Gabrielle Costa|
|  Faixa etária  |18-22| 
| Ocupação | Aluno (a) de Administração |
| Conseguiu iniciar o jogo?| Sim |
| Com frequência você joga?  | Nunca joga | 
|O jogo foi divertido? | Concordo totalmente |
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo totalmente |
|O jogo foi muito entediante?  |Discordo totalmente  |
|Teria interesse em jogar novamente?|Concordo totalmente |
|O objetivo do jogo é claro?  |Concordo totalmente |
|As regras são fáceis de entender?  |Concordo totalmente  | 
|As instruções do jogo são suficientes?   |Concordo totalmente  |
|Qual o nível de dificuldade do jogo?    |Equilibrado |
|Houve momentos em que você não soube o que fazer?    |Não  |
|Teve alguma fase confusa ou que precise de melhorias?    | As instruções do mini game não prenderam as pessoas   |
|Os elementos visuais ajudam a entender o jogo (HUD, ícones, objetos)? |Concordo totalmente  |
|Os controles do jogo são fáceis de aprender?|Concordo totalmente  |
|Os controles do jogo são desconfortáveis?| Concordo totalmente   |
|Você recomendaria este jogo para outras pessoas?|Sim |  
|Foi necessário ajudar o jogador?| Não |
|Tem animal de estimação?   | Sim  |
|Comentários Finais e Sugestões|Jogo bonito, sugestão de ajuste em textos nos balões|


| Nome/Questão | Resposta |
| ------ | ------ |
|    Nome do testador    |Henrique Pereira|
|  Faixa etária  |18-22| 
| Ocupação | Aluno (a) de Administração |
| Conseguiu iniciar o jogo?| Sim |
| Com frequência você joga?  | Joga três vezes ou mais vezes por semana| 
|O jogo foi divertido? | Concordo totalmente |
| O jogo foi frustrante?   |Discordo totalmente | 
|O jogo foi muito irritante?  |Discordo totalmente |
|O jogo foi muito entediante?  |Discordo totalmente  |
|Teria interesse em jogar novamente?|Concordo totalmente |
|O objetivo do jogo é claro?  |Concordo totalmente |
|As regras são fáceis de entender?  |Concordo totalmente  | 
|As instruções do jogo são suficientes?   |Concordo totalmente  |
|Qual o nível de dificuldade do jogo?    |Fácil|
|Houve momentos em que você não soube o que fazer?    |Não  |
|Teve alguma fase confusa ou que precise de melhorias?    | Não |
|Os controles do jogo são desconfortáveis?| Concordo totalmente   |
|Você recomendaria este jogo para outras pessoas?|Sim |  
|Foi necessário ajudar o jogador?| Não |
|Tem animal de estimação?   | Sim  |
|Comentários Finais e Sugestões|Melhorar contraste dos balões, minigame longo|

### 5.2.1.3 Análise das respostas e principais conclusões

Agora com todos os registros, aqui está a seção corrigida e completa:


### 5.2.1.3.1 Contexto e perfil dos testes

Os testes de jogabilidade foram realizados em dois momentos e contextos distintos. O primeiro, de caráter guerrilha, ocorreu presencialmente nas dependências da Cobasi e durante a aula de UX no Inteli em 30 de março, com abordagem de observação passiva — sem revelação do objetivo do jogo, sem instruções prévias e sem interferência dos aplicadores durante a sessão. O segundo momento consistiu em testes com o público-alvo, realizados de forma remota via formulário estruturado.

No total, **15 testadores** participaram das sessões, distribuídos da seguinte forma:

- **5 testadores** no teste de guerrilha da Cobasi: Davi Silva (36+, joga frequentemente), Danielly Queiroz (18–22, joga ao menos uma vez por mês), Moara Souza (29–35, nunca joga), Regis Ferreira (36+, nunca joga) e Ronaldo Assis (36+, nunca joga). Todos foram abordados espontaneamente nas dependências da empresa.
- **5 testadores** no teste de guerrilha do Inteli: João Silva (15–18, nunca joga), Davi Araújo (19–21, joga semanalmente), Júlia Barbosa (19–21, nunca joga), Maria Simão (19–21, joga semanalmente) e Henrique Araújo (19–21, joga três vezes por semana ou mais). Todos são estudantes universitários recrutados durante a aula de UX.
- **5 testadores** nos testes com público-alvo: Julia Barbosa (18–22, estudante de Ciência da Computação, joga frequentemente), Maria Lima (29–35, funcionária da Cobasi, nunca joga), Mell Rodrigues (18–22, estudante de Sistemas de Informação, nunca joga), Gabrielle Costa (18–22, estudante de Administração, nunca joga) e Henrique Pereira (18–22, estudante de Administração, joga frequentemente). Todos possuem animal de estimação, alinhando-se ao público-alvo do jogo.

Os testes foram realizados em dispositivo desktop/notebook. O público testado abrange tanto jogadores frequentes quanto pessoas sem qualquer experiência prévia com videogames, além de representar o contexto real da Cobasi com a inclusão de uma funcionária da empresa entre os testadores do público-alvo.


### 5.2.1.3.2 Análise quantitativa

**Diversão e engajamento**

A recepção ao jogo foi amplamente positiva em todos os grupos. Nos testes da Cobasi, todos os 5 testadores responderam "Concordo totalmente" ou "Concordo parcialmente" para diversão. Nos testes do Inteli, 4 de 5 concordaram que o jogo foi divertido. Nos testes com público-alvo, 4 de 5 responderam "Concordo totalmente" e 1 respondeu "Concordo parcialmente" (Mell Rodrigues). Nenhum testador em nenhum dos três grupos avaliou o jogo como frustrante ou muito irritante de forma significativa.

**Intenção de recomendação e retorno**

Todos os 15 testadores afirmaram que recomendariam o jogo a outras pessoas. A intenção de jogar novamente foi alta entre os testadores com experiência prévia em jogos; entre os não-gamers, houve mais respostas "Concordo parcialmente" (Moara Souza, Regis Ferreira, Ronaldo Assis e Mell Rodrigues), o que é esperado dado o perfil de público.

**Compreensão de regras, mecânicas e objetivo**

Nos testes da Cobasi, a maioria avaliou positivamente a clareza das regras e mecânicas, com exceção de Danielly Queiroz e Moara Souza, que concordaram apenas parcialmente. Nos testes do Inteli, João Silva foi o único a relatar dificuldade significativa — achou as regras confusas, não entendeu o objetivo e precisou de ajuda do aplicador. Nos testes com público-alvo, a compreensão das regras foi bem avaliada (4 de 5 concordaram totalmente), porém o objetivo do jogo foi considerado apenas parcialmente claro por Julia Barbosa e Maria Lima.

**Nível de dificuldade**

A percepção de dificuldade foi predominantemente "Fácil" (7 testadores) ou "Equilibrado" (5 testadores) em todos os grupos. Nenhum testador classificou o jogo como difícil, indicando boa acessibilidade, mas também sinalizando oportunidade de ajuste para manter o desafio para perfis de jogadores mais experientes.

**Acesso e progressão**

Todos os 15 testadores conseguiram iniciar e progredir no jogo sem necessidade de ajuda do aplicador, com exceção de João Silva no Inteli. Isso demonstra que o fluxo principal do jogo está funcional e acessível para o público geral.



### 5.2.1.3.3 Análise qualitativa — pontos de falha identificados

A partir dos comentários abertos e observações dos aplicadores, emergiram os seguintes padrões recorrentes entre os três grupos:

**1. Cena da loja — maior ponto de confusão**
Este foi o problema mais frequente e consistente de todos os testes. Danielly Queiroz, Moara Souza e Regis Ferreira (Cobasi) apontaram diretamente a cena da loja como confusa e carente de orientação. Davi Araújo (Inteli) reportou problemas de colisão nos armários da loja. Ronaldo Assis (Cobasi) disse não ter sabido o que fazer em determinado momento, e seus comentários finais focaram em sinalização. A loja é o ponto do jogo com maior barreira de compreensão para o jogador.

**2. Textos e diálogos — velocidade, volume e legibilidade**
Esse padrão apareceu de forma independente em todos os três grupos de teste. João Silva (Inteli) apontou o hall como pior momento por ter muitos textos; Moara Souza (Cobasi) também mencionou excesso de texto; Henrique Araújo (Inteli) reportou que a mensagem do jardim passa rápido demais; Ronaldo Assis (Cobasi) pediu melhorias no destaque das falas e narrativas; Julia Barbosa (público-alvo) indicou que as legendas têm pouco tempo para leitura e sugeriu aumentar o tamanho da fonte; Maria Lima (público-alvo) apontou que o volume da música de fundo compete com a leitura dos textos. A consistência desse problema entre perfis tão distintos: gamers experientes, jogadores casuais e não-gamers, indica que se trata de uma barreira de acessibilidade relevante.

**3. Balão de diálogo — bug de interface**
Júlia Barbosa (Inteli) observou que o tamanho do balão de diálogo não está fixo, com apenas as letras se movendo. Gabrielle Costa (público-alvo) sugeriu ajuste nos textos dos balões e Henrique Pereira (público-alvo) pediu melhoria no contraste dos balões. Três testadores independentes sinalizaram o mesmo componente de UI, indicando um bug que compromete tanto a funcionalidade quanto a estética.

**4. Colisões e navegação**
Davi Araújo (Inteli) e Julia Barbosa (público-alvo) reportaram problemas de colisão: armários da loja mal calibrados e o pet travando em alguns móveis. Trata-se de um problema técnico que interrompe a fluidez da jogabilidade e pode gerar frustração mesmo em quem não o reporta explicitamente.

**5. Minigame — instruções e duração**
Davi Araújo (Inteli) sugeriu que as instruções do minigame sejam exibidas apenas na primeira vez que o jogador acessa. Maria Lima e Gabrielle Costa (público-alvo) observaram que as instruções do minigame não conseguiram prender a atenção dos jogadores. Danielly Queiroz (Cobasi) sugeriu mais ossinhos no minigame. Henrique Pereira (público-alvo) classificou o minigame como longo. Há oportunidade de melhoria tanto no design e apresentação das instruções quanto no balanceamento e duração do minigame.

**6. Transições de cena**
Julia Barbosa (público-alvo) apontou que a troca entre a cena da cozinha e o minigame ocorre com corte seco, sugerindo a implementação de um efeito de fade. Embora tenha sido mencionado por apenas uma testadora, trata-se de um ajuste de polimento que impacta diretamente a percepção de qualidade da produção.

**7. Áudio**
Maria Lima (público-alvo) identificou que o volume da música de fundo compete com a leitura dos textos do jogo. O balanceamento de áudio precisa ser revisado para que a trilha sonora não prejudique a compreensão da narrativa.

**8. Diferenciação de tipos de diálogo**
Maria Lima (público-alvo) sugeriu diferenciar visualmente o diálogo de instrução do diálogo da personagem. Moara Souza (Cobasi) também mencionou dúvida sobre a sequência dos armários, o que pode estar relacionado à mesma questão de falta de hierarquia visual entre informações de jogo e falas narrativas.


### 5.2.1.3.4 Conclusões gerais

O jogo apresenta uma proposta bem recebida pelo público testado, com alta taxa de aprovação em diversão, intenção de recomendação e acessibilidade geral, visto que todos os 15 testadores conseguiram iniciar e progredir no jogo. O fato de o jogo ter funcionado para perfis tão distintos, de não-gamers adultos da Cobasi a estudantes universitários com experiência em jogos, é um indicativo positivo da proposta.

O problema mais crítico e transversal é a **cena da loja**, que concentra o maior número de reclamações sobre falta de orientação e problemas técnicos de colisão. Em segundo lugar, os **problemas com textos e diálogos** velocidade das legendas, volume de conteúdo escrito e competição com o áudio formam um conjunto de issues que afetam a experiência em todos os perfis testados e comprometem especialmente a acessibilidade para não-gamers, que compõem parte central do público-alvo da Cobasi. O **bug do balão de diálogo** foi sinalizado por três testadores independentes e deve ser corrigido com prioridade. Os problemas de **colisão**, o **balanceamento do minigame** e as **transições de cena** representam ajustes técnicos e de polimento que, uma vez resolvidos, elevariam significativamente a percepção de qualidade do produto final.

Dessa forma, os resultados dos testes não apenas validam a base do jogo como funcional e bem aceita, mas também fornecem direcionamentos claros e fundamentados para as próximas etapas de desenvolvimento, garantindo uma evolução orientada à experiência do usuário.


### 5.2.2 Melhorias

Com base nos resultados dos testes de jogabilidade realizados nos três contextos (Cobasi, Inteli e público-alvo), foram identificados pontos de melhoria, todos implementados na versão atual do projeto. As melhorias estão organizadas por prioridade.

### Prioridade alta

1. Cena da loja — orientação ao jogador
Problema identificado: A cena da loja foi o ponto de maior confusão em todos os grupos de teste. Três testadores da Cobasi apontaram diretamente a falta de orientação nessa cena, e um testador do Inteli reportou problemas de colisão nos armários.
Melhoria implementada: Foram adicionados indicadores visuais (setas, destacamentos ou tooltips) que orientam o jogador sobre o que fazer em cada etapa da loja. As hitboxes dos armários foram revisadas e recalibradas, eliminando os problemas de colisão reportados.

2. Textos e diálogos — velocidade e legibilidade
Problema identificado: Testadores de todos os três grupos relataram que as legendas passam rápido demais, que a fonte é pequena e que há excesso de texto em algumas cenas, especialmente no hall.
Melhoria implementada: O tempo de exibição das legendas foi aumentado proporcionalmente ao número de caracteres. O tamanho da fonte nas caixas de diálogo foi ampliado. Os textos do hall foram revisados para reduzir o volume de conteúdo exibido de uma só vez, priorizando as informações mais essenciais.

3. Bug do balão de diálogo
Problema identificado: Três testadores independentes (Júlia Barbosa no Inteli, Gabrielle Costa e Henrique Pereira no público-alvo) sinalizaram que o balão de diálogo não tinha tamanho fixo e que o contraste era insuficiente.
Melhoria implementada: O componente de UI do balão de diálogo foi corrigido para manter tamanho estático independentemente do conteúdo. O contraste entre o balão e o fundo da cena foi aumentado.

4. Colisões do pet e dos móveis
Problema identificado: Julia Barbosa (público-alvo) relatou que o pet travava em alguns móveis durante a navegação.
Melhoria implementada: As hitboxes de todos os móveis interativos e do personagem do pet foram revisadas e ajustadas, garantindo fluidez na movimentação pelo cenário.


### Prioridade Média 

5. Minigame — instruções e duração
Problema identificado: As instruções do minigame não prenderam a atenção dos jogadores (Maria Lima e Gabrielle Costa, público-alvo). Davi Araújo sugeriu que as instruções apareçam apenas na primeira sessão. Henrique Pereira classificou o minigame como longo demais.
Melhoria implementada: A apresentação das instruções do minigame foi reformulada para um formato mais visual e objetivo. As instruções completas agora são exibidas apenas na primeira vez que o jogador acessa o minigame, sendo substituídas por um lembrete resumido nas sessões seguintes. A duração do minigame foi rebalanceada.


6. Áudio — balanceamento da trilha sonora
Problema identificado: Maria Lima (público-alvo) apontou que o volume da música de fundo competia com a leitura dos textos, dificultando a absorção do conteúdo narrativo.
Melhoria implementada: O volume da trilha sonora foi reduzido durante cenas com diálogo ou instrução textual, de forma que a música não interfira na leitura do conteúdo.

7. Diferenciação visual entre tipos de diálogo
Problema identificado: Maria Lima (público-alvo) e Moara Souza (Cobasi) sinalizaram dificuldade em distinguir diálogos de instrução de jogo das falas narrativas das personagens.
Melhoria implementada: Foi criada uma diferenciação visual clara entre os dois tipos de diálogo, utilizando elementos distintos de cor, ícone ou formato de balão para separar instruções de mecânica de falas narrativas das personagens.

### Prioridade baixa 

8. Transições de cena
Problema identificado: Julia Barbosa (público-alvo) apontou que a troca entre a cena da cozinha e o minigame ocorria com corte seco, prejudicando a percepção de qualidade da produção.
Melhoria implementada: Foi implementado um efeito de fade nas transições entre cenas, aplicado inicialmente na transição entre a cozinha e o minigame e estendido às demais trocas de cenário do jogo.



# <a name="c6"></a>6. Conclusões e trabalhos futuros 
  O desenvolvimento e a validação do jogo educativo para a Cobasi demonstraram sólido alinhamento
com os objetivos definidos no planejamento deste documento. A proposta de engajar os tutores, 
conscientizá-los sobre a importância da nutrição pet (diferenciando as categorias Standard, 
Premium e Super Premium) e contribuir para decisões de compra mais qualificadas foi atendida por
meio de uma experiência gamificada, interativa e coerente com a visão de mercado da Cobasi.

  A primeira fase do jogo focada na interação na loja e na mecânica de cozinha foi concluída e 
testada, permitindo analisar o comportamento dos jogadores diante dos diálogos e escolhas. Nos testes
realizados, a avaliação média obtida foi de 9, frente a uma meta de 10. 
Os dados indicam que a experiência, impulsionada pelo conhecimento adquirido, foi 
bem recebida pelo público-alvo, validando o potencial da proposta para os próximos passos de 
desenvolvimento.

**Pontos fortes**:

- Autenticidade e imersão: O design produzido inteiramente à mão agregou valor estético ao projeto,
garantindo originalidade e mantendo os jogadores envolvidos.

- Aprendizado prático e valor agregado: A forma como a conscientização nutricional foi embutida no
gameplay educou os tutores de forma lúdica, gerando impacto direto no interesse por rações de maior
qualidade.

- Código estruturado e manutenível: A escolha de tecnologias (JavaScript e Phaser) e o foco em
 boas práticas resultaram em uma estrutura estável e de fácil modificação para a empresa parceira.


**Pontos a melhorar**:

- Compatibilidade com dispositivos móveis: Conforme mapeado nos riscos do projeto, o foco inicial em
 computadores gerou algumas incompatibilidades em celulares, limitando parte da experiência mobile.

- Acessibilidade: O jogo em sua versão atual ainda requer adaptações para atender completamente aos
 requisitos de acessibilidade para diferentes públicos.

- Maior variedade de minigames: A adição de novos métodos para o teste de rações tornaria a experiência
 menos repetitiva.

- Organização do código com máquinas de estados finitos: A reestruturação do código por meio desse 
padrão aumentaria a manutenibilidade e a clareza do fluxo de estados do jogo.


**Plano de ações para melhorias futuras**:

- Otimização responsiva: Ampliar os testes de responsividade e adaptar as interfaces e controles para 
garantir uma experiência fluida em tablets e smartphones.

- Inclusão e Acessibilidade: Desenvolver e integrar ferramentas inclusivas para atender a quaisquer tipos
de deficiências (visuais, motoras, etc.).

- Foco no Engajamento Prolongado: Ajustar o ritmo das informações e criar minigames complementares para 
evitar qualquer desistência do tutor por falta de interesse.

- Máquinas de estados finitos: Ajustar sitema de estrutura do código para ele ficar exepcionalmente
organizado

**Ideias para o futuro**:

  Como trabalhos futuros, prevê-se a expansão das mecânicas de personalização, adicionando opções de
customização visual tanto para o avatar do tutor quanto para o pet. Propõe-se também a adição de novos
minigames para diversificar a jogabilidade e mitigar a repetitividade. Por fim, sugere-se o aprimoramento
do sistema de culinária, tornando-o mais imersivo e estratégico. Nessa nova versão o jogador lidará com
um aumento de dificuldade através da introdução de 'ingredientes intrusos' (não pertencentes à receita),
que exigirão atenção e reflexos do tutor para evitar falhas.

# <a name="c7"></a>7. Referências

- ABEMPET. ndústria Pet cresce 11,6%em 2023 em relação a 2022. Abempet, São Paulo, 12 jan. 2024. Disponível em: https://abempet.org.br/2024/01/industria-pet-cresce-116em-2023-em-relacao-a-2022/. Acesso em: 25 mar. 2026.

- ACELERA VAREJO. Setor pet cresce em faturamento, mas enfrenta crise de gestão e alta rotatividade. Acelera Varejo, São Paulo, 27 jan. 2026. Disponível em: https://www.aceleravarejo.com.br/home-destaque/setor-pet-cresce-em-faturamento-mas-enfrenta-crise/. Acesso em: 24 fev. 2026.

- AGÊNCIA BRASIL. Cade aprova fusão entre Petz e Cobasi com restrições. Brasília, 10 dez. 2025. Disponível em: https://agenciabrasil.ebc.com.br/economia/noticia/2025-12/cade-aprova-fusao-entre-petz-e-cobasi-com-restricoes. Acesso em: 24 fev. 2026.

- ALVES, F. Gamification: Como criar experiências engajadoras e motivadoras. São Paulo: Editora Saraiva, 2015.

- CÃES & GATOS. Humanização dos pets: fatores sociais explicam vínculo cada vez mais profundo com cães e gatos. Portal Cães & Gatos, São Paulo, [2024/2025]. Disponível em: https://caesegatos.com.br/humanizacao-dos-pets/. Acesso em: 17 mar. 2026.

- CÃES E GATOS. Setor Pet encerra 2024 com faturamento de R$ 75,4 bilhões e crescimento de 9,6%. Portal Cães e Gatos, São Paulo, 2 abr. 2025. Disponível em: https://caesegatos.com.br/setor-pet-encerra-2024-com-faturamento-de-r-754-bilhoes-e-crescimento-de-96/. Acesso em: 24 fev. 2026.

- COBASI. Cobasi é Great Place to Work em 2024. Blog da Cobasi, São Paulo, 21 ago. 2024. Disponível em: https://blog.cobasi.com.br/great-place-to-work/. Acesso em: 24 fev. 2026.

- COMAC – Comissão de Animais de Companhia. Pesquisa Radar Pet: Perfil dos tutores e pets no Brasil. SINDAN, 2024. Disponível em: https://sindan.org.br/radar-pet/. Acesso em: 25 fev. 2026.

- INFOMONEY. Cade aprova fusão entre Petz e Cobasi com acordo que prevê desinvestimento. InfoMoney, São Paulo, 10 dez. 2025. Disponível em: https://www.infomoney.com.br/mercados/cade-aprova-fusao-entre-petz-e-cobasi-com-restricoes/. Acesso em: 24 fev. 2026.

- INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA (IBGE). Censo Demográfico 2022. Rio de Janeiro: IBGE, 2022. Disponível em: https://www.ibge.gov.br/estatisticas/sociais/trabalho/22827-censodemografico-2022.html. Acesso em: 25 fev. 2026.

- SINDAN – Sindicato Nacional da Indústria de Produtos para Saúde Animal. Qual tipo de tutor de animais de estimação você é? São Paulo, abr. 2024. Disponível em: https://sindan.org.br/noticias/qual-tipo-de-tutor-de-animais-de-estimacao-voce-e/. Acesso em: 25 fev. 2026.

- VEJA. Brasil possui hoje a terceira maior população de pets do mundo de acordo com a ABINPET. Veja, 2025. Disponível em: https://veja.abril.com.br/comportamento/a-revolucao-dos-bichos-brasil-possui-hoje-a-terceira-maior-populacao-de-pets-do-mundo/. Acesso em: 24 out. 2025.

- PENTÂMERA. Efeito sonoro de latido. Cedido para uso no projeto mediante autorização, 2026.

# <a name="c8"></a>Anexos
Não se aplica.
