+++
title = "Cadenza: slides para pesquisadores"
description = "Um aplicativo de apresentações para Linux e Windows, escrito em Rust sobre o reveal.js, com equações em LaTeX, gráficos gerados a partir de CSV, blocos de código e exportação para HTML, PDF e PowerPoint"
date = "2026-12-11"
weight = 0

[taxonomies]
tags=["software", "rust", "latex", "apresentações"]

[extra]
math = true
mermaid = true
toc = true

+++

# Três jeitos de sofrer com um slide

Quem apresenta trabalho com matemática conhece o dilema. No Beamer, a equação sai perfeita, mas mover uma caixa dois centímetros para a esquerda vira uma negociação com o TikZ, e no fim sobra um PDF, sem vídeo e sem animação de verdade. No [reveal.js](https://revealjs.com), a apresentação roda no navegador e fica bonita, só que é escrita à mão, em HTML ou Markdown, e tudo o que foge do fluxo do texto pede CSS. Nos editores visuais, arrastar é fácil; por outro lado, Keynote e PowerPoint não têm versão para Linux, que é onde eu trabalho.

O Cadenza é a minha tentativa de sair desse dilema. É um aplicativo desktop de apresentações, no espírito do Keynote e do PowerPoint, construído sobre o motor do reveal.js e escrito em Rust com [Tauri](https://tauri.app). Roda em Linux e Windows, funciona offline e é software livre, sob licença MIT. O primeiro commit é de 13 de outubro de 2026. Dois meses e doze versões depois, ele está na 0.3.7.

Este texto percorre o que o programa faz, com atenção ao que interessa a quem vive entre artigos, seminários e bancas: equações em LaTeX, gráficos que nascem de um CSV, blocos de código, diagramas e uma exportação que não depende do computador da sala. No fim, abro o capô e mostro como ele é feito.

Antes, um exemplo. A apresentação abaixo é uma leitura visual do artigo *Attention Is All You Need*[^1], montada com o Cadenza e exportada como um único arquivo HTML. Clique nela e avance com a barra de espaço.

<figure style="width:100%; margin: 1.5em auto;">
  <iframe src="https://rodolfo-viana.github.io/cadenza/attention-is-all-you-need.html" title="Attention Is All You Need: apresentação feita no Cadenza" loading="lazy" allowfullscreen style="width:100%; aspect-ratio:16/9; border:1px solid rgba(128,128,128,0.35); border-radius:6px;"></iframe>
  <figcaption style="margin-top: 1px; font-size: 0.8em; opacity: 0.75; line-height:1.5;">Espaço avança, Esc abre a visão geral e F entra em tela cheia. Se preferir, <a href="https://rodolfo-viana.github.io/cadenza/attention-is-all-you-need.html" target="_blank">abra a demonstração em outra aba</a>.
  </figcaption>
</figure>

# Equações

## O objeto de equação

O botão **Equation** da barra de ferramentas cria um objeto de equação, que se move e se redimensiona como qualquer outro. O inspetor oferece duas abas para editá-lo. Na aba **Visual**, um editor MathLive deixa montar a fórmula clicando, com um teclado matemático na tela. Na aba **LaTeX**, você escreve o código-fonte, e é aqui que o copiar-e-colar do artigo resolve a vida:

```latex
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
```

Quem compõe a fórmula no slide é o [KaTeX](https://katex.org), a mesma biblioteca que desenha a matemática deste site. O resultado, portanto, é este:

\\[
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d\_k}}\right)V
\\]

Trocar de aba não altera o LaTeX salvo, e o que o editor visual não souber representar continua editável na aba de código. A caixa se ajusta ao tamanho da fórmula, e arrastar um canto muda a escala da equação. As duas bibliotecas e suas fontes vão embutidas no aplicativo, então nada disso precisa de internet.

## Matemática no meio do texto

A outra forma é escrever a matemática dentro do próprio texto, entre cifrões, como em qualquer arquivo `.tex` ou Markdown:

```text
A atenção divide os produtos internos por $\sqrt{d_k}$ antes do softmax.
```

Vale `$...$` para matemática na linha e `$$...$$` para uma equação centralizada em linha própria. Funciona em caixas de texto, células de tabela e formas. Enquanto você edita, aparece o código; ao clicar fora, a fórmula é composta de novo.

Há um detalhe de implementação que resolve um problema chato. Um slide que diz "de $5 a $10" não pode virar fórmula. Para evitar o falso positivo, a detecção segue as regras do [Pandoc](https://pandoc.org): o cifrão de abertura precisa ser seguido de um caractere que não seja espaço, e o de fechamento precisa vir logo depois de um caractere que não seja espaço e não pode ser seguido de um dígito. Para um cifrão literal, basta `\$`.

# Gráficos a partir de um CSV

Resultado de experimento costuma morar num CSV, e é dele que o Cadenza parte. Em **Chart > From Data…**, você abre um arquivo (CSV, TSV ou texto) ou cola células copiadas de uma planilha. O programa lê a tabela, deduz o papel de cada coluna e mostra, já desenhados com os seus números, todos os gráficos que aqueles dados conseguem formar. Um clique insere o escolhido no slide.

O exemplo da wiki usa notas de degustação de café, com valores inventados:

```csv
Roast,Score,Low,High
Light,7.8,7.1,8.4
Medium,8.4,7.9,8.9
Dark,7.2,6.5,7.8
```

<figure style="width:90%; height:auto; max-width:90%; display:block; margin: 1.5em auto;">
  <img src="./chart-from-data.png" alt="Diálogo Chart from Data com o CSV à esquerda, os papéis das colunas abaixo e a galeria de gráficos à direita" loading="lazy">
  <figcaption style="margin-top: 1px; font-size: 0.8em; opacity: 0.75; line-height:1.5;">O diálogo <i>Chart from Data</i>. Em (1), as colunas <code>Low</code> e <code>High</code> foram reconhecidas como os extremos da barra de erro. Em (2), a galeria com os gráficos que esses dados conseguem formar.
  </figcaption>
</figure>

<figure style="width:90%; height:auto; max-width:90%; display:block; margin: 1.5em auto;">
  <img src="./error-bars.png" alt="Slide com gráfico de colunas das três torras, cada coluna com sua barra de erro" loading="lazy">
  <figcaption style="margin-top: 1px; font-size: 0.8em; opacity: 0.75; line-height:1.5;">O gráfico de colunas inserido no slide, com as barras de erro.
  </figcaption>
</figure>

## Barras de erro

Como no exemplo, colunas podem carregar a incerteza de cada valor. Há três formas de informá-la: um erro simétrico (**± error**), erros diferentes para baixo e para cima (**− error** e **+ error**) ou os dois extremos do intervalo (**Lower end** e **Upper end**). Gráficos de colunas, barras, linhas e dot plots desenham essas barras.

O leitor de dados reconhece os nomes que a gente costuma dar a essas colunas. Uma coluna chamada `sd`, `std`, `sem`, `dp` ou `desvio padrão`, logo depois de uma coluna de valores, vira erro simétrico. Pares como `low` e `high`, `inferior` e `superior` ou `lcl` e `ucl` viram extremos. Também funciona com o nome da coluna de valores como prefixo, do tipo `dice_dp`. Se a dedução errar, cada coluna tem um menu para trocar o papel.

Um aviso: o Cadenza desenha os limites que você fornece. Ele não calcula intervalo de confiança nem desvio-padrão. A estatística continua por conta de quem apresenta, e a legenda do slide precisa dizer o que a barra representa.

## O que o leitor de dados aceita

Planilha brasileira exporta CSV com ponto e vírgula e vírgula decimal, e isso funciona sem configuração:

```csv
modelo;dice;dice_dp
Baseline;0,842;0,021
Com augmentation;0,867;0,016
Com ensemble;0,881;0,012
```

Para essa tabela (os números são inventados), o leitor detecta o separador `;`, trata a primeira linha como cabeçalho, lê `0,842` como número e marca `dice_dp` como erro simétrico de `dice`. Outras coisas que ele entende:

- vírgula, ponto e vírgula ou tabulação como separador, o que cobre o texto colado de uma planilha;
- células vazias ou marcadas como `NA`, `NaN` ou `null`, que ficam vazias no gráfico em vez de virar zero;
- dados em formato longo, com uma linha por observação e uma coluna que diz a que série ela pertence: basta dar a essa coluna o papel **Groups**;
- tabelas escritas para o pgfplots, com chaves agrupando o conteúdo das células e comandos LaTeX no meio, quando a opção **Interpret LaTeX braces (pgfplots)** está ligada.

## Eixos, linhas de referência e a origem dos dados

Depois de inserido, o gráfico continua editável numa grade de dados no inspetor. Dá para fixar os extremos do eixo de valores, dar título aos eixos, trocar a forma dos pontos de cada série (o que ajuda quem não distingue as cores) e acrescentar linhas de referência tracejadas com rótulo, como um baseline ou um limiar.

O CSV original fica guardado dentro da apresentação, junto com a interpretação escolhida: separador, cabeçalho e papel de cada coluna. Selecionar o gráfico mostra essa fonte no inspetor, e editar os dados exibidos não a sobrescreve. Meses depois, ainda dá para saber de qual tabela aquele gráfico saiu.

## Dezenove tipos

São 19 tipos de gráfico: colunas, barras e áreas (empilhadas ou não), linhas, dot plot, streamgraph, pizza, rosca, treemap, parlamento, dispersão, heatmap, candlestick, diagrama de Sankey, grafo de rede e mapas. Alguns casam bem com a rotina de pesquisa:

- o **dot plot** tem um eixo que acompanha os dados em vez de partir do zero, bom para comparar métricas que diferem na segunda casa decimal;
- uma matriz de confusão em CSV vira **heatmap**, e os valores podem ir impressos nas células;
- uma lista de arestas, com origem, destino e valor, vira **diagrama de Sankey** ou **grafo de rede**;
- uma coluna com nomes ou códigos ISO de países vira **mapa**, e escolher um país troca o desenho pelos seus estados ou províncias. O Brasil está lá.

Durante a apresentação, o gráfico pode entrar por partes: primeiro os eixos, depois uma série a cada clique. Isso ajuda a contar o resultado na ordem em que você quer que a plateia o leia. E, como tudo é desenhado em SVG, nada serrilha no projetor.

# Código, diagramas e Markdown

Blocos de código têm destaque de sintaxe, numeração de linhas e um campo de título para o nome do arquivo. O recurso que muda a explicação é o **Step highlights**. Escrevendo `1|2-3|4`, o primeiro clique destaca a linha 1, o seguinte as linhas 2 e 3, e o último a linha 4, sem duplicar o slide. O código é exibido, não executado.

Diagramas são escritos em [Mermaid](https://mermaid.js.org): fluxogramas, diagramas de sequência, de classes e de estados, entidade-relacionamento, Gantt, mapas mentais, linhas do tempo. Há galerias de modelos para começar e um editor visual de blocos e conexões. O que o editor visual não cobre se edita na aba de código, que preserva o texto como você o escreveu.

Para quem já rascunha a fala em Markdown, **Import Markdown…** transforma um arquivo no formato do reveal.js em slides editáveis:

```markdown
# Atenção é tudo

Uma leitura do Transformer

---

## Atenção por produto interno

Cada consulta se compara com todas as chaves: $QK^\top / \sqrt{d_k}$.

Note: Explicar por que dividir pela raiz de d_k.

--

## Detalhe opcional

Este é um sub-slide vertical do slide anterior.
```

Uma linha com `---` separa slides, `--` cria um sub-slide vertical e tudo o que vem depois de `Note:` vira nota do apresentador. O primeiro bloco de código de cada slide vira um objeto de código com a linguagem indicada, um bloco `mermaid` vira diagrama editável e a matemática entre cifrões é preservada. A importação é um ponto de partida, sem vínculo com o arquivo: editar o `.md` depois não atualiza os slides.

# Na hora de apresentar

Com **Use Presenter Display** ligado, a apresentação abre duas janelas: os slides para a plateia e, para você, a tela do apresentador, com as notas, o próximo slide, um cronômetro e o relógio. Com projetor, cada janela vai para um monitor. Com uma tela só, a tecla **X** alterna entre as duas, e numa defesa por videochamada basta compartilhar apenas a janela dos slides.

A tela do apresentador tem ainda um teleprompter, que rola as notas do slide atual em letras grandes e com velocidade ajustável. Dá para arrastá-lo para perto da câmera. A plateia nunca o vê.

Três recursos do reveal.js ganham interface aqui e ajudam em seminário:

- **builds**: os objetos de um slide aparecem um por clique, na ordem que você definir;
- **Magic Move**, o *auto-animate* do reveal.js: objetos presentes em dois slides seguidos deslizam para a nova posição e o novo tamanho, o que serve para reorganizar um diagrama sem cortar o raciocínio;
- **sub-slides verticais**: um slide de detalhe fica "embaixo" do principal. Na demonstração lá de cima, as setas para os lados passam direto por ele; se a banca perguntar, a seta para baixo leva ao detalhe.

# Entregar o arquivo

O arquivo de trabalho é o `.cadenza`, que carrega os slides, as notas, a mídia local e as fontes. As famílias do Google Fonts que você escolhe são embutidas na apresentação, e por isso ela fica igual no notebook da sala, que nunca tem a fonte que você usou. Para entregar, há quatro saídas:

| Formato | Para quê | Observação |
| --- | --- | --- |
| HTML único | mandar a apresentação num arquivo só, que abre em qualquer navegador | mantém builds e transições; as notas do apresentador vão junto |
| Site (pasta) | publicar num servidor estático, como o GitHub Pages | é preciso enviar a pasta inteira |
| PDF | leitura e impressão, com uma página por slide | os builds de cada slide saem combinados |
| PowerPoint (`.pptx`) | quando o evento exige | slides estáticos; equações e diagramas viram imagem |

A conversão de PowerPoint, nos dois sentidos, vem com um relatório que lista o que foi aproximado, rasterizado ou omitido. Não há promessa de ida e volta perfeita. O `.cadenza` é a cópia fiel, e é nele que ficam as fontes editáveis de LaTeX, Mermaid e CSV.

Sobre privacidade: o programa funciona inteiro offline e não pede conta. Só há rede quando você usa um recurso que depende dela, como baixar uma fonte, buscar uma foto ou tocar um vídeo do YouTube. A exceção é a checagem de atualização ao iniciar, que baixa do GitHub um arquivo pequeno com o número da última versão. Ela não envia nada sobre você nem sobre as apresentações e pode ser desligada nas configurações.

# Por baixo do capô

O Cadenza é um aplicativo Tauri 2. A janela é uma webview do sistema (WebKitGTK no Linux, WebView2 no Windows), e a lógica fica em Rust. São cerca de 23 mil linhas de Rust e quase 15 mil de JavaScript na interface. Três decisões organizam o código.

**O Rust é dono do documento.** A interface nunca altera a apresentação diretamente. Ela envia uma operação, e o Rust valida, sanitiza, aplica e registra a mudança no histórico de desfazer. Mudar o tamanho de uma equação, por exemplo, é uma mensagem como esta:

```json
{
  "op": "updateElements",
  "slide": "<id do slide>",
  "updates": [
    { "id": "<id do objeto>", "patch": { "content": { "fontSize": 48 } } }
  ]
}
```

Edições consecutivas do mesmo tipo, como digitar, fundem-se num único passo de desfazer. Como toda mudança passa pelo mesmo funil, desfazer e refazer valem para qualquer edição.

**Um renderizador só.** O mesmo módulo gera o HTML dos slides para a área de edição, para as janelas de apresentação e para as páginas exportadas. O que você edita é o que você apresenta.

{% mermaid() %}
flowchart LR
    UI["Interface (Preact + htm)"] -- "Op em JSON" --> OPS["Rust: valida, aplica e registra o undo"]
    OPS --> REN["render.rs: HTML dos slides"]
    REN --> ED["Editor"]
    REN --> SHOW["Apresentação"]
    REN --> EXP["HTML exportado"]
{% end %}

**Nada de biblioteca de gráficos.** Os gráficos são desenhados em Rust, direto em SVG estático, justamente para ficarem idênticos no editor, na apresentação e nos arquivos exportados. As cores vêm do tema por variáveis CSS. Os diagramas chegam ao mesmo lugar por outro caminho: o editor converte o Mermaid em SVG, numa versão clara e noutra escura, e guarda o resultado na apresentação. Assim, nem o modo de apresentação nem o HTML exportado precisam carregar o Mermaid.

O arquivo `.cadenza` é um ZIP comum:

```text
deck.json        o documento inteiro, em JSON legível
meta.json        versão do aplicativo e do formato
assets/<nome>    imagens, vídeos e outras mídias, nomeadas pelo hash do conteúdo
```

O salvamento é atômico: o arquivo novo é escrito ao lado do antigo e só o substitui quando está completo. E, por ser JSON dentro de um ZIP, qualquer script consegue abrir uma apresentação e ler o que há nela.

A interface é feita de HTML, CSS e módulos JavaScript sem etapa de build, com Preact e htm, e é embutida no binário na compilação. As bibliotecas de terceiros (reveal.js, KaTeX, MathLive, Mermaid, highlight.js, PptxGenJS) ficam versionadas no repositório, e é isso que permite trabalhar sem rede. Os mapas usam fronteiras do [Natural Earth](https://www.naturalearthdata.com), em domínio público, e o mapa-múndi sai por padrão na projeção Equal Earth, que preserva as áreas.

Os testes rodam em três camadas: testes unitários em Rust, testes dos módulos da interface em Node e páginas de teste abertas num navegador de verdade. O CI executa tudo isso em Linux e em Windows.

# O que ainda falta

O projeto tem dois meses, e convém saber onde ele ainda aperta.

- Não há versão para macOS. Ela existiu da 0.2.0 à 0.3.2 e saiu de cena porque eu não tinha como testá-la com regularidade num Mac.
- Os instaladores ainda não são assinados. No Windows, o SmartScreen pede confirmação na primeira execução.
- A conversão de PowerPoint cobre um subconjunto dos recursos: animações e transições não atravessam, e o conteúdo sem equivalente vira imagem ou marcador, sempre listado no relatório.
- Não há gerenciamento de citações nem de bibliografia. Referência em slide, por enquanto, é texto digitado.
- Faltam layouts mestres editáveis, comentários de revisão e histórico de versões. Os três estão na lista de próximos passos do repositório.

# Para experimentar

Os instaladores estão na página de [releases](https://github.com/rodolfo-viana/cadenza/releases): `.deb`, `.rpm` e AppImage para Linux, `.exe` e `.msi` para Windows 10 e 11. Depois de instalado, o Cadenza se atualiza sozinho: ao iniciar, ele procura uma versão nova e oferece a instalação.

A interface está traduzida para 16 idiomas (em **Settings > Language**). A [wiki](https://github.com/rodolfo-viana/cadenza/wiki) tem guias passo a passo para tudo o que apareceu aqui, com arquivos de exemplo, e o código está no [GitHub](https://github.com/rodolfo-viana/cadenza). Relatos de bug, traduções e código são bem-vindos.

# Referências

[^1]: A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, and I. Polosukhin, "Attention Is All You Need", in *Advances in Neural Information Processing Systems*, vol. 30. Curran Associates, 2017.
