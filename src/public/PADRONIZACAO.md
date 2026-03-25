# 📜 Guia de Padronização Técnica - Projeto G04

Este documento serve como referência para todos os desenvolvedores do projeto. Siga estas diretrizes para manter a consistência do código, a responsividade da tela e a integridade dos dados.

---

## Dev, entenda o contexto do jogo inteiro antes de começar seus trabalhos
#### Pode pedir ajuda se não entender algo!

## 🖥️ 1. Resolução e Enquadramento

O jogo utiliza uma **Resolução Interna Fixa** que o Phaser escala automaticamente para qualquer monitor.

*   **Resolução de Referência:** 1920x1080 pixels (Proporção 16:9).
*   **Modo de Escala:** `Phaser.Scale.FIT` (ajusta à tela mantendo a proporção).
*   **Posicionamento:** **NUNCA** use valores fixos de pixels diretamente nos métodos (ex: `this.add.image(960, 540)`). Sempre use referências relativas. (no create)

**Como fazer:**
```javascript
const width = this.scale.width;   // Sempre será 1920
const height = this.scale.height; // Sempre será 1080

// Centralizar horizontalmente e colocar a 90% da altura:
this.add.sprite(width / 2, height * 0.90, 'chave');
```

---

## 💾 2. Gerenciamento de Estado e Dados

Usamos um sistema híbrido entre `gameState` (rápido/RAM) e `localStorage` (persistente/Disco).

### gameState (Global)
Localizado em `gameConfig.js`. É a fonte da verdade enquanto o jogo está rodando.
*   `gameState.player`: ID do personagem escolhido.
*   `gameState.playerName`: Nome digitado pelo usuário.
*   `gameState.pet`: ID do pet escolhido.
*   `gameState.petName`: Nome do pet.

### localStorage (Persistência)
Deve ser atualizado apenas em momentos de transição, salvamento ou mudança de estado permanente (ex: terminar seleção, ganhar item, desbloquear nova sala). **Evite atualizar o localStorage dentro do loop de update ou em ações repetitivas por questões de performance.**
**Padrão de Sincronização:**
```javascript
// Sempre atualize os dois ao mesmo tempo para evitar inconsistências
gameState.playerName = novoNome;
localStorage.setItem('nomePlayer', novoNome);
```

---

## 📂 3. Estrutura de Arquivos e Assets

### Organização de Pastas
*   `/public/assets/ambient/parados/`: Backgrounds e elementos estáticos de cenário.
*   `/public/assets/ambient/moveis/`: Itens interativos ou animados do cenário.
*   `/public/assets/personagens/`: Sprites dos personagens.
*   `/public/scripts/`: Arquivos `.js` das cenas.

### Especificações de Imagem
*   **Fundos:** Devem ser criados/exportados em **1920x1080px**.
*   **Fundos em Jogo:** Use `.setDisplaySize(width, height)` para garantir que cubram toda a área visível sem bordas pretas.

---

## ✍️ 4. Nomenclatura (Padrões de Escrita)

Para manter o código limpo e legível, seguimos estas convenções:

*   **Classes de Cenas (Phaser):** `camelCase` começando com minúscula (ex: `class telaInicial`, `class selecaoPersonagem`).
*   **Variáveis e Objetos:** `camelCase` (ex: `this.botaoInicio`, `const configNuvens`).
*   **Chaves de Assets:** Curto e descritivo (ex: `'nuvem1'`, `'fundoHall'`).
*   **Variáveis globais/importantes:** Nomes completos e significativos. Ex: `velocidadePlayer`, `hitboxPorta`. **Nunca use nomes ambíguos.**
*   **Variáveis locais e de curto uso:** Podem ter nomes curtos. Ex: `i`, `x`, `dx`, `vy`.
*   **Variáveis ligadas a componentes visuais:** quando uma variável controla uma propriedade específica de um componente, inclua o componente no nome. Ex: `velocidadeButton` (velocidade do botão), `corTexto` (cor do texto). Não adicione sufixos de tipo desnecessários (`botaoInicioSprite` ❌ → `botaoInicio` ✅).

*   **Evitar palavras em inglês** que conflitem com palavras reservadas do JavaScript. Ex: usar `impressaoNome` em vez de `var printName`.
*   **Não abreviar nomes de variáveis** globais ou de uso amplo no código.

---

## 📐 5. Indentação do Código

*   Use **4 espaços** para cada nível de indentação (não use tabs).
*   Blocos de código dentro de classes, funções, `if/else`, `for` devem estar sempre indentados.
*   Linhas de código dentro do mesmo bloco devem ter a **mesma quantidade de espaços** no início.
*   Exemplo correto:
```javascript
function moverPlayer(player) {
    // 4 espaços aqui
    if (player.x > 0) {
        // 8 espaços aqui
        player.setVelocityX(300);
    }
}
```

---

## 💬 6. Mensagens de Commit (Git)

Mensagens de commit devem ser **claras e descritivas**, explicando o que foi alterado e por quê.

**Formato recomendado:**
```
[Tipo]: Breve descrição do que foi feito
```

**Tipos comuns:**
*   `feat`: nova funcionalidade (ex: `feat: adiciona tela de seleção de pet`)
*   `fix`: correção de bug (ex: `fix: corrige hitbox da porta na loja`)
*   `refactor`: melhoria de código sem mudar funcionalidade (ex: `refactor: renomeia variável htibox para hitboxObstaculos`)
*   `docs`: alteração em documentação (ex: `docs: atualiza PADRONIZACAO.md com regras de commit`)
*   `style`: ajustes de formatação/indentação (ex: `style: corrige indentação do jardim.js`)

**Regras:**
*   Mensagens em **português**.
*   Seja específico: `fix: corrige bug de colisão na porta da loja` é melhor que `atualiza código`.
*   Evite commits genéricos como `changes`, `update`, `fix` sem contexto.

---

## 🚀 7. Checklist para Criar uma Nova Cena

1.  [ ] Crie o arquivo em `/scripts/nomeDaCena.js`.
2.  [ ] Adicione a tag `<script src="scripts/nomeDaCena.js"></script>` no `index.html` **antes** do `gameConfig.js`.
3.  [ ] Adicione o nome da classe no array `scene` dentro do `gameConfig.js`.
4.  [ ] No `create()`, capture `width` e `height` de `this.scale`.
5.  [ ] Use o `gameState` para acessar dados do jogador (não use `localStorage` dentro do loop principal por performance).
6.  [ ] Remova métodos `update()` se eles estiverem vazios.
7.  [ ] Verifique a nomenclatura de todas as variáveis (camelCase, nomes significativos).
8.  [ ] Revise a indentação antes de fazer o commit.
