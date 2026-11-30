# Animais Como Nós — proposta de redesign

**Aluna:** Inês Azevedo
**Turma:** Estilos em CSS ** UX/UI Design
**Website publicado:** https://ines-azevedo.github.io/Animais-como-Nos/
**Repositório:** https://github.com/ines-azevedo/Animais-como-Nos

> Projeto académico — website não oficial.

---

## 1. Descrição do projeto

Proposta de reformulação do website da associação **Animais Como Nós**, uma associação de proteção animal de Vila do Conde que resgata cães e gatos e promove a adoção responsável.

O objetivo foi criar uma solução original, e não uma cópia do site atual. Para isso, reorganizei os conteúdos, criei uma identidade visual própria e desenvolvi uma navegação clara, adaptada a computador, tablet e telemóvel, com modo claro e modo escuro.

O site tem 6 páginas:

| Página | Ficheiro | Conteúdo |
|---|---|---|
| Início | `index.html` | Apresentação, sobre nós, animais em destaque, como ajudar, notícias e contacto |
| Adotar | `pages/adotar.html` | 12 animais com filtro (todos / gatos / cães), janela com mais informação de cada animal, como funciona a adoção |
| Como ajudar | `pages/ajudar.html` | Apadrinhar, voluntariado, família de acolhimento, donativos e o que mais precisamos |
| Notícias | `pages/noticias.html` | Notícia em destaque, notícias com filtro por tipo e subscrição da newsletter |
| Sobre nós | `pages/sobre.html` | História, missão e valores da associação |
| Contactos | `pages/contactos.html` | Contactos, formulário de contacto e outros contactos por área |

Os animais e as notícias são **fictícios** e estão identificados como exemplos no site.

### Estrutura de pastas

```
├── index.html
├── pages/          → restantes páginas
├── css/style.css   → folha de estilos própria
├── js/tema.js      → alternância entre modo claro e escuro
└── img/
    ├── animais/    → fotografias dos animais para adoção
    ├── fotos/      → restantes fotografias
    ├── icones/     → sol, lua e seta das listas de escolha
    ├── logo/       → logótipos (versão clara e escura)
    └── rabiscos/   → ilustrações decorativas
```

## 2. Conceito visual

O conceito parte do **logótipo**, que desenhei com letras arredondadas e caras de animais e de pessoas no lugar das letras «o». A ideia é transmitir que **cães, gatos e pessoas sentem da mesma forma** («Eles sentem, brincam e precisam de casa. Como nós.»).

- **Rabiscos:** as caras do logótipo (gato, cão, pessoa e pata) aparecem à volta das fotografias e dos cartões, como desenhos feitos à mão. Dão um ar próximo e descontraído ao site.
- **Paleta:** cores quentes e suaves, tiradas do logótipo:

| Cor | Código |
|---|---|
| Bege | `#FAF1D8` |
| Laranja | `#CF541B` |
| Castanho | `#673C33` |
| Azul | `#7EA5DC` |
| Verde | `#E0D794` |

- **Tipografia:** uma só família, a **Outfit** (Google Fonts), em vários pesos. Os títulos são em Black (900) e maiúsculas, o texto em Medium (500) e os botões em ExtraBold (800).
- **Formas:** contornos grossos (4px) e cantos arredondados (25px) nos cartões, botões e campos, para combinar com o traço do logótipo.
- **Fotografias:** animais sobre fundos de cor lisa, que se ligam à paleta do site.

O design foi feito primeiro no **Figma**, para computador, nos modos claro e escuro. O código foi depois escrito com uma abordagem **mobile first**.

## 3. Tecnologias utilizadas

- **HTML** semântico (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS**, numa folha de estilos própria (`css/style.css`), com:
  - variáveis CSS para as cores e medidas partilhadas;
  - Flexbox e CSS Grid;
  - media queries mobile first (768px e 992px);
  - transições;
  - o seletor `:has()`, para os filtros sem JavaScript.
- **Bootstrap** (CDN). Usei:
  - a grelha (`container`, `row`, `col-*`, `row-cols-*`, `g-*`);
  - a barra de navegação com menu que fecha no telemóvel (`navbar`, `collapse`);
  - as janelas com mais informação dos animais (`modal`);
  - os textos «Saber mais» das notícias (`collapse`);
  - classes utilitárias (`d-none`, `d-lg-block`, `order-lg-*`, `visually-hidden`, etc.).

  O Bootstrap foi personalizado com a folha de estilos própria, carregada depois dele, e com as variáveis do próprio Bootstrap (por exemplo `--bs-navbar-color` e `--bs-modal-padding`). Assim os componentes seguem as cores e as formas do site.
- **JavaScript:** só o do Bootstrap (menu, janelas e textos «Saber mais») e um pequeno ficheiro próprio, `js/tema.js`, para alternar entre o modo claro e o escuro -- feito com ajuda da IA.
- **Google Fonts** (Outfit), carregada no CSS com `@import`.
- **Figma**, para o design.
- **Git, GitHub e GitHub Pages**, para o controlo de versões e a publicação.

## 4. Modo claro e modo escuro

O botão em forma de interruptor, no cabeçalho, alterna entre os dois modos:

- **Modo claro (predefinido):** fundo bege, títulos e botões laranja, texto azul.
- **Modo escuro:** fundo castanho, títulos e botões verdes, texto bege.

**Como funciona:**
1. O `tema.js` só acrescenta ou retira o atributo `data-tema="escuro"` no elemento `<html>`. Também guarda a escolha no `localStorage`, para que o modo se mantenha ao mudar de página. Na primeira visita, segue a preferência do sistema operativo.
2. Todas as cores estão definidas no CSS através de variáveis. O modo escuro **só muda o valor das variáveis**, não duplica a folha de estilos:

```css
:root {
  --cor-fundo: var(--bege);
  --cor-texto: var(--azul);
  --cor-destaque: var(--laranja);
}

[data-tema="escuro"] {
  --cor-fundo: var(--castanho);
  --cor-texto: var(--bege);
  --cor-destaque: var(--verde);
}
```

3. As imagens que mudam de cor (logótipos e alguns rabiscos) existem em duas versões. As classes `.so-claro` e `.so-escuro` mostram apenas a do modo ativo.
4. A mudança de cores é suavizada com uma transição (ver o ponto 6).

| Elemento | Modo claro | Modo escuro |
|---|---|---|
| Fundo da página e dos cartões | Bege | Castanho |
| Texto principal | Azul | Bege |
| Títulos, ligações e destaques | Laranja | Verde |
| Botões | Laranja com texto bege | Verde com texto castanho |
| Contornos e separadores | Laranja | Verde |
| Faixa «A nossa missão» | Laranja | Verde |
| Logótipo | Versão clara | Versão escura |

## 5. Principais variáveis CSS

| Variável | Para que serve | Claro | Escuro |
|---|---|---|---|
| `--cor-fundo` | Cor de fundo da página | Bege | Castanho |
| `--cor-texto` | Cor principal do texto | Azul | Bege |
| `--cor-destaque` | Títulos, ligações e destaques | Laranja | Verde |
| `--cor-cartao` | Fundo dos cartões | Bege | Castanho |
| `--cor-texto-cartao` | Descrição dos animais | Laranja | Bege |
| `--cor-botao` | Fundo dos botões | Laranja | Verde |
| `--cor-botao-texto` | Texto dos botões | Bege | Castanho |
| `--cor-contorno` | Contornos e separadores | Laranja | Verde |
| `--cor-etiqueta` | Etiquetas dos animais | Azul | Azul |
| `--cor-pilula` | Pílulas «Forma 1 de 4» e etiquetas das notícias | Azul | Bege |
| `--cor-foco` | Contorno de foco (teclado) | Castanho | Bege |

Também usei variáveis para valores partilhados:

| Variável | Valor |
|---|---|
| `--fonte` | Outfit |
| `--tamanho-titulo` | 40px no telemóvel → 52px no tablet → 64px no computador |
| `--tamanho-texto` | 18px → 20px |
| `--raio` | 25px (cantos arredondados) |
| `--contorno` | 4px sólido, na cor de contorno |
| `--espaco-seccao` | Espaço entre secções |
| `--transicao-modo` | A transição da mudança de modo, reutilizada em vários elementos |

## 6. Transições

| Elemento | Propriedades | Duração | Função de temporização |
|---|---|---|---|
| **Botões** | `background-color`, `color`, `border-color`, `transform` | 0,25s / 0,5s / 0,2s | `ease`, `ease-in-out`, `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| **Cartões** | `transform`, `box-shadow`, `background-color`, `border-color` | 0,3s / 0,5s | `ease-out`, `ease-in-out` |
| **Mudança de modo** | `background-color`, `color`, `border-color` | 0,5s | `ease-in-out` |

1. **Botões:** ao passar o rato ou com o foco do teclado, o botão troca as cores de fundo e de texto e sobe 3px. O `cubic-bezier` dá um pequeno «salto» ao movimento.
   ```css
   transition: background-color 0.25s ease, color 0.25s ease,
     border-color 0.5s ease-in-out,
     transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
   ```
2. **Cartões:** ao passar o rato, o cartão sobe 6px e ganha uma sombra sólida por baixo, na cor do contorno.
   ```css
   transition: transform 0.3s ease-out, box-shadow 0.3s ease-out,
     background-color 0.5s ease-in-out, border-color 0.5s ease-in-out;
   ```
3. **Mudança de modo:** ao trocar entre claro e escuro, as cores de fundo, de texto e de contorno mudam suavemente. Esta transição está guardada numa variável e é reutilizada no `body`, nos títulos, no cabeçalho, no rodapé e noutros elementos.
   ```css
   --transicao-modo: background-color 0.5s ease-in-out, color 0.5s ease-in-out,
     border-color 0.5s ease-in-out;
   ```

Há também transições noutros elementos:
- a bola do interruptor desliza de um lado para o outro (`transform 0.35s ease-in-out`);
- as ligações do menu ganham um sublinhado que cresce da esquerda para a direita (`transform 0.3s ease-out`);
- os botões dos filtros sobem ligeiramente ao passar o rato.

## 7. Responsividade e acessibilidade

- **Mobile first:** os estilos base são para telemóvel e ajustam-se a partir de 768px (tablet) e 992px (computador).
- **Telemóvel:**
  - o menu fecha num botão (hambúrguer);
  - as colunas ficam umas por baixo das outras;
  - os botões e as listas ficam centrados;
  - os rabiscos decorativos que ocupavam muito espaço ficam escondidos.
- **Sem deslocamento horizontal:** os rabiscos que saem das fotografias são cortados com `overflow-x: clip`.
- **Acessibilidade:**
  - todas as imagens têm texto alternativo, e as decorativas têm `alt=""`;
  - os campos do formulário têm `label`;
  - os botões repetidos («Conhecer», «Saber mais») têm texto escondido para leitores de ecrã, a dizer a que se referem;
  - o foco é visível ao navegar com o teclado;
  - o interruptor de modo tem `aria-label` e `aria-pressed`.
- **Filtros sem JavaScript:** nas páginas Adotar e Notícias, os filtros são botões de opção (`radio`). O seletor `:has()` esconde os cartões que não correspondem à opção escolhida.
- **Formulários:** usam validação HTML (`required`, `type="email"`, `minlength`, `pattern`). Não enviam dados, porque o projeto não tem servidor.

## 8. Fontes das imagens e recursos externos

- **Fotografias:** retiradas do [Unsplash](https://unsplash.com).
- **Logótipo, rabiscos e ícones:** criação própria.
- **Fonte:** [Outfit](https://fonts.google.com/specimen/Outfit), do Google Fonts.
- **Bootstrap:** carregado através do CDN.

## 9. Dificuldades encontradas e soluções adotadas

- **Imagens que mudam de cor com o modo:** uma imagem não muda de cor com CSS. Por isso, os logótipos e os rabiscos que mudam de cor existem em duas versões, e as classes `.so-claro` e `.so-escuro` mostram só a do modo ativo. Para não multiplicar ficheiros, os rabiscos foram organizados por forma e cor (por exemplo `gato-azul.svg`), e a posição e a rotação são definidas no CSS.
- **Personalizar o Bootstrap:** algumas regras do Bootstrap sobrepunham-se às minhas, como a cor das ligações do menu. Resolvi carregando o `style.css` depois do Bootstrap e alterando as variáveis do próprio Bootstrap (`--bs-navbar-color`, `--bs-modal-padding`).
- **Filtros sem JavaScript próprio:** os filtros das páginas Adotar e Notícias foram feitos com botões de opção (`radio`) e o seletor `:has()`.
- **Mais informação sobre cada animal sem criar 12 páginas:** usei as janelas (modal) do Bootstrap, que abrem com o botão «Conhecer».
- **Deslocamento horizontal no telemóvel:** os rabiscos posicionados fora das fotografias alargavam a página. Resolvi com `overflow-x: clip` no `<main>` e com posições em percentagem, para acompanharem o tamanho das imagens.
- **Elementos que não cabiam em certos ecrãs:** algumas palavras compridas (como «Apadrinhamento») e o botão do rodapé saíam das caixas em ecrãs intermédios. Resolvi com um hífen opcional (`&shy;`), com 2 cartões por linha até 1200px e com uma largura mínima mais pequena para o botão do rodapé.