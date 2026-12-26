+++
title = "Vetores"
description = "Uma lista de números também é uma seta. Como somar, esticar e medir vetores, de onde vem o teorema de Pitágoras e o que as normas L1 e L2 fazem no treino de uma rede."
date = "2026-12-24"
weight = 13
slug = "vetores"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-vectors"
math = true
toc = true
+++

# O entregador

Um entregador sai da pizzaria, pedala 3 quadras para o leste, vira à esquerda e pedala 4 para o norte. O aplicativo registra 7 quadras rodadas. Um drone faria a mesma entrega em linha reta e voaria 5.

O 7 é uma soma. O 5 sai do teorema de Pitágoras, que a aula 11 usou sem explicar e que hoje vem com demonstração.

Repare antes na instrução "3 para o leste, 4 para o norte". É uma lista de dois números em uma ordem combinada. Listas assim já passaram por aqui: a área e os quartos de um apartamento, os parâmetros de um modelo, o gradiente. Elas se chamam vetores, e esta aula mostra como somar, esticar e medir um vetor.

# Uma lista com ordem

Um **vetor** é uma lista de números em que a ordem importa. O trajeto do entregador é

\\[
\\mathbf{v} = (3; \\; 4)
\\]

A letra de um vetor vem em negrito e minúscula, para não ser confundida com a de um número só. Cada número da lista é uma **componente**, e o índice da aula 5 diz qual é qual: \\(v\_1 = 3\\) e \\(v\_2 = 4\\). Em português, o ponto e vírgula separa as componentes, porque a vírgula já marca os decimais. Textos em inglês escrevem \\((3, 4)\\).

A quantidade de componentes é a **dimensão** do vetor. O trajeto tem dimensão 2. O apartamento da aula 2, com 60 m² e 2 quartos, também: \\(\\mathbf{x} = (60; \\; 2)\\). Trocar a ordem muda o apartamento, porque \\((2; \\; 60)\\) teria 2 m² e 60 quartos.

Acrescente o andar e a distância até o metrô, e o apartamento vira \\((60; \\; 2; \\; 7; \\; 400)\\), de dimensão 4. Os papers dizem isso com dois símbolos:

\\[
\\mathbf{x} \\in \\mathbb{R}^{4}
\\]

O \\(\\mathbb{R}\\) é o conjunto dos números reais, que são todos os números da reta. O \\(\\mathbb{R}^4\\) é o conjunto das listas de 4 deles, e o \\(\\in\\) é o "pertence a" da aula 5. Lê-se "x pertence a R quatro", e o significado é modesto: \\(\\mathbf{x}\\) é uma lista de 4 números. Quando um paper escreve \\(\\mathbf{h} \\in \\mathbb{R}^{768}\\), está avisando o tamanho da lista.

O mesmo vetor também pode ser escrito em pé:

\\[
\\mathbf{v} = \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}
\\]

É a forma em coluna, que vai importar na aula 16, quando os vetores encontrarem as matrizes.

# Seta ou ponto

Com duas componentes, dá para desenhar. A instrução "3 para a direita, 4 para cima" vira uma seta:

{{ result_chart(id="seta", title="Um vetor desenhado como seta", description="Figura interativa: uma seta de (0; 0) até (3; 4), com o começo e a ponta arrastáveis. Mudar o começo de lugar não muda o vetor, que continua (3; 4).") }}

Arraste o começo da seta. Os dois números não mudam, porque a instrução não diz de onde você sai. O vetor é o deslocamento, e a seta pode ser desenhada em qualquer lugar. Agora arraste a ponta. Aí o vetor muda.

Há uma segunda leitura. Se todas as setas saírem do mesmo lugar, a **origem** \\((0; \\; 0)\\), cada vetor fica marcado pela ponta, e você pode pensar nele como um ponto. Com a pizzaria na origem, \\((3; \\; 4)\\) é o endereço do cliente. Em ML, um dado costuma ser lido como ponto, e uma mudança, como seta: o gradiente da aula 11 era uma flecha desenhada a partir do ponto em que você estava.

Com 768 componentes, ninguém desenha, e não faz falta: as contas desta aula são feitas componente por componente e funcionam do mesmo jeito com 2 ou com 768. O desenho em duas dimensões serve para entender o que a conta faz.

# Somar

Depois da primeira entrega, o entregador segue para um segundo cliente: mais 2 quadras para o leste e 1 para o sul. Sul é norte com sinal de menos, então o segundo trecho é \\((2; \\; -1)\\). Contando a partir da pizzaria, ele está agora \\(3 + 2 = 5\\) quadras a leste e \\(4 + (-1) = 3\\) a norte.

Somar vetores é isso, somar componente com componente:

\\[
\\begin{aligned}
\\mathbf{a} + \\mathbf{b} &= (a\_1 + b\_1; \\; a\_2 + b\_2) \\\\
(3; \\; 4) + (2; \\; -1) &= (3 + 2; \\; 4 - 1) = (5; \\; 3)
\\end{aligned}
\\]

No desenho, ponha o começo da segunda seta na ponta da primeira. A soma é a seta que vai do começo da primeira até a ponta da segunda. A ordem não faz diferença: quem pedala primeiro o trecho \\(\\mathbf{b}\\) e depois o \\(\\mathbf{a}\\) passa por outras ruas e chega à mesma esquina, porque \\(2 + 3\\) e \\(3 + 2\\) dão o mesmo.

{{ lesson_video(name="vetores", title="Animação: duas setas somadas nas duas ordens chegam ao mesmo ponto e formam um paralelogramo", caption="Primeiro a e depois b, ou primeiro b e depois a: os dois caminhos terminam em (5; 3). A soma é a diagonal do paralelogramo.") }}

Só se somam vetores da mesma dimensão. Em \\((3; \\; 4) + (1; \\; 2; \\; 3)\\), a terceira componente ficaria sem par, e o NumPy e o PyTorch respondem com um erro que reclama do tamanho (`shapes`, no NumPy, e `size`, no PyTorch).

# Esticar

Dobrar o trajeto é andar \\((6; \\; 8)\\): a mesma direção, com o dobro do tamanho. Multiplicar um vetor por um número é multiplicar cada componente por ele, \\(c\\,\\mathbf{v} = (c\\,v\_1; \\; c\\,v\_2)\\).

Com \\(0{,}5\\), a seta fica com metade do comprimento, \\((1{,}5; \\; 2)\\). Com \\(-1\\), ela vira ao contrário: \\((-3; \\; -4)\\) é o caminho de volta. Com 0, sobra o **vetor nulo** \\((0; \\; 0)\\), que não sai do lugar.

O número que multiplica muda a escala da seta, e por isso um número sozinho é chamado de **escalar**. Papers usam a palavra para avisar que aquilo é um número, e não um vetor: a loss é um escalar, a learning rate também. Multiplicar um vetor por outro vetor é outra história, e fica para a aula 15.

## Subtrair

A subtração também é feita componente por componente. Mais útil do que a conta é a leitura do resultado: **\\(\\mathbf{b} - \\mathbf{a}\\) é o caminho de \\(\\mathbf{a}\\) até \\(\\mathbf{b}\\)**.

Contando a partir da pizzaria, o primeiro cliente mora em \\(\\mathbf{p} = (3; \\; 4)\\) e o segundo em \\(\\mathbf{q} = (5; \\; 3)\\). Para ir da casa de um à casa do outro:

\\[
\\mathbf{q} - \\mathbf{p} = (5 - 3; \\; 3 - 4) = (2; \\; -1)
\\]

É o segundo trecho do entregador, como tinha de ser. Confira somando de volta: \\(\\mathbf{p} + (\\mathbf{q} - \\mathbf{p}) = \\mathbf{q}\\). A regra de bolso é "chegada menos partida", a mesma ordem do \\(\\Delta\\) da aula 2. Com a ordem trocada, sai a seta do caminho de volta.

## Misturar

Uma soma de vetores, cada um multiplicado por um escalar, é uma **combinação linear**: \\(2\\,\\mathbf{a} + 3\\,\\mathbf{b}\\), por exemplo. O caso mais usado é aquele em que os escalares não são negativos e somam 1. É a média ponderada da aula 5, com vetores no lugar das notas:

\\[
(1 - t)\\,\\mathbf{a} + t\\,\\mathbf{b}
\\]

Com \\(t = 0\\), sobra \\(\\mathbf{a}\\). Com \\(t = 1\\), sobra \\(\\mathbf{b}\\). Com \\(t = 0{,}5\\), \\(\\mathbf{a} = (3; \\; 4)\\) e \\(\\mathbf{b} = (2; \\; -1)\\), é a média simples dos dois:

\\[
0{,}5 \\cdot (3; \\; 4) + 0{,}5 \\cdot (2; \\; -1) = (1{,}5; \\; 2) + (1; \\; -0{,}5) = (2{,}5; \\; 1{,}5)
\\]

Com os parênteses abertos, a mesma conta ganha outra leitura:

\\[
(1 - t)\\,\\mathbf{a} + t\\,\\mathbf{b} = \\mathbf{a} - t\\,\\mathbf{a} + t\\,\\mathbf{b} = \\mathbf{a} + t\\,(\\mathbf{b} - \\mathbf{a})
\\]

Saia de \\(\\mathbf{a}\\) e ande uma fração \\(t\\) do caminho até \\(\\mathbf{b}\\). Por isso o resultado cai sempre no segmento que liga as duas pontas. Essa mistura se chama **interpolação**. A figura reúne as três contas:

{{ result_chart(id="soma", title="Somar, subtrair e misturar duas setas", description="Figura interativa: duas setas arrastáveis, a = (3; 4) e b = (2; −1). Um botão mostra a soma (5; 3) como diagonal do paralelogramo, outro a diferença b − a = (−1; −5), e o terceiro a mistura, que com t = 0,5 dá (2,5; 1,5).") }}

No primeiro botão, as setas tracejadas são cópias de \\(\\mathbf{a}\\) e de \\(\\mathbf{b}\\) postas uma na ponta da outra. No segundo, a diferença aparece ligando as duas pontas e aponta para \\(\\mathbf{b}\\). No terceiro, mexa em \\(t\\) e veja a ponta da mistura andar de uma seta até a outra. A saída do mecanismo de attention, na aula 19, é uma mistura dessas: uma média ponderada de vetores, com pesos que somam 1.

# Medir

Falta o 5 do drone. O trecho para o leste e o trecho para o norte se encontram em **ângulo reto**, o canto de uma folha de papel. Junto com a linha reta do drone, eles formam um triângulo com um canto reto, um **triângulo retângulo**. Os dois lados que formam o canto reto são os **catetos**, e o lado de frente para ele, o maior dos três, é a **hipotenusa**. Os catetos medem 3 e 4. Quero a hipotenusa.

A ideia é desenhar um quadrado de lado \\(3 + 4 = 7\\) e encaixar quatro cópias do triângulo nos cantos:

{{ result_chart(id="pitagoras", title="O teorema de Pitágoras com áreas", description="Figura interativa: um quadrado de lado 7 com quatro triângulos de catetos 3 e 4 nos cantos. No meio sobra um quadrado inclinado de área 49 − 24 = 25, de lado 5. Em outro arranjo, os mesmos triângulos deixam livres dois quadrados, de áreas 9 e 16.") }}

Leia a figura em quatro passos.

1. O quadrado grande tem lado 7 e área \\(7 \\cdot 7 = 49\\).
2. Cada triângulo é metade de um retângulo de 3 por 4, e tem área \\(12 / 2 = 6\\). Os quatro juntos ocupam 24.
3. No meio sobra uma figura inclinada de quatro lados. Cada lado dela é a hipotenusa de um dos triângulos, então os quatro medem o mesmo, um comprimento que vou chamar de \\(c\\). Os quatro cantos também são iguais: gire a página um quarto de volta, e o desenho cai em cima de si mesmo. Quatro lados iguais e quatro cantos iguais fazem um quadrado, de área \\(c^2\\).
4. Essa área é o que sobra do quadrado grande: \\(c^2 = 49 - 24 = 25\\), e \\(c = \\sqrt{25} = 5\\).

Agora aperte o segundo botão. Os mesmos triângulos deslizam dentro do mesmo quadrado e se juntam em dois retângulos. O que sobra passa a ser um par de quadrados, de lados 3 e 4, com áreas 9 e 16. Os triângulos não mudaram de tamanho, então a sobra é a mesma: \\(9 + 16 = 25\\).

Nada dependeu do 3 e do 4. Com catetos \\(a\\) e \\(b\\) quaisquer:

\\[
\\begin{aligned}
c^2 &= (a + b)^2 - 4 \\cdot \\frac{a \\, b}{2} && \\text{quadrado grande menos quatro triângulos} \\\\
&= a^2 + 2ab + b^2 - 2ab && \\text{o quadrado da soma, da aula 3} \\\\
&= a^2 + b^2
\\end{aligned}
\\]

Esse é o **teorema de Pitágoras**: em um triângulo retângulo, o quadrado da hipotenusa é a soma dos quadrados dos catetos. Ele só vale quando há um canto reto.

## A norma

O comprimento de um vetor se chama **norma** e é escrito com barras duplas:

\\[
\\lVert \\mathbf{v} \\rVert = \\sqrt{v\_1^2 + v\_2^2}
\\]

Lê-se "norma de v". Para o trajeto, \\(\\sqrt{3^2 + 4^2} = 5\\). As barras lembram as do valor absoluto da aula 3 de propósito: as duas contas medem tamanho e ignoram o sinal. O vetor \\((-3; \\; 4)\\) também tem norma 5.

Com mais componentes, a receita é a mesma. Eleve cada uma ao quadrado, some tudo e tire a raiz:

\\[
\\lVert \\mathbf{v} \\rVert = \\sqrt{\\sum\_{i=1}^{n} v\_i^2}
\\]

Com três, dá para ver por quê. Em uma caixa de 2 por 3 no chão e 6 de altura, a diagonal do chão mede \\(\\sqrt{2^2 + 3^2} = \\sqrt{13}\\). Ela está deitada e a altura está em pé, então as duas formam outro canto reto, e a diagonal da caixa é \\(\\sqrt{13 + 6^2} = \\sqrt{49} = 7\\). O vetor \\((2; \\; 3; \\; 6)\\) tem norma 7. Com mais de três componentes não há caixa para olhar, e a fórmula vale como definição de comprimento.

Esticar o vetor estica a norma junto: \\((6; \\; 8)\\) mede \\(\\sqrt{36 + 64} = 10\\). Em geral, \\(\\lVert c\\,\\mathbf{v} \\rVert = \\lvert c \\rvert \\cdot \\lVert \\mathbf{v} \\rVert\\), com o valor absoluto porque comprimento não fica negativo.

## Distância

A distância entre dois pontos é o comprimento do caminho de um até o outro, \\(\\lVert \\mathbf{q} - \\mathbf{p} \\rVert\\). Entre as casas dos dois clientes, \\(\\lVert (2; \\; -1) \\rVert = \\sqrt{4 + 1} = \\sqrt{5} \\approx 2{,}24\\) quadras.

O erro quadrático médio é uma distância disfarçada: o quadrado dela, dividido por \\(n\\). Com as previsões em um vetor \\(\\hat{\\mathbf{y}}\\) e as respostas em um vetor \\(\\mathbf{y}\\), uma componente para cada exemplo, ele é \\(\\frac{1}{n} \\lVert \\hat{\\mathbf{y}} - \\mathbf{y} \\rVert^2\\). Treinar com MSE é aproximar o ponto das previsões do ponto das respostas.

## Outras réguas

E as 7 quadras do aplicativo? Elas também medem o tamanho de \\((3; \\; 4)\\), com outra régua. Três réguas aparecem em papers:

| Nome | Conta | Para \\((3; \\; 4)\\) | Na cidade |
|---|---|---|---|
| L1, \\(\\lVert \\mathbf{v} \\rVert\_1\\) | soma dos valores absolutos | \\(3 + 4 = 7\\) | o caminho pelas ruas |
| L2, \\(\\lVert \\mathbf{v} \\rVert\_2\\) | raiz da soma dos quadrados | \\(\\sqrt{9 + 16} = 5\\) | a linha reta |
| L∞, \\(\\lVert \\mathbf{v} \\rVert\_\\infty\\) | o maior valor absoluto | 4 | o trecho mais comprido |

O \\(\\infty\\) é o símbolo de infinito, e aqui funciona só como nome da régua. Barras sem número embaixo quase sempre querem dizer L2. Na figura, a linha colorida passa por todos os pontos que têm a mesma norma que o seu vetor:

{{ result_chart(id="normas", title="Três maneiras de medir o mesmo vetor", description="Figura interativa: um vetor arrastável, inicialmente (3; 4), e a linha dos pontos com a mesma norma: um círculo de raio 5 para a L2, um losango até 7 para a L1 e um quadrado até 4 para a L∞.") }}

Para a L2, a linha é um círculo, porque o comprimento em linha reta não depende da direção. Para a L1, é um losango, e para a L∞, um quadrado. Arraste a seta para cima de um eixo, e as três réguas concordam. Fora dos eixos, a L1 dá o maior número e a L∞, o menor: \\(4 \\le 5 \\le 7\\).

Você já usou duas delas. O MAE da aula 3 é a norma L1 do vetor dos erros, dividida por \\(n\\), e o MSE é a L2 ao quadrado, dividida por \\(n\\).

## Só a direção

Divida o vetor pela própria norma, isto é, multiplique-o pelo escalar \\(1/5\\):

\\[
\\frac{\\mathbf{v}}{\\lVert \\mathbf{v} \\rVert} = \\frac{(3; \\; 4)}{5} = (0{,}6; \\; 0{,}8)
\\]

O resultado tem norma 1, porque \\(0{,}36 + 0{,}64 = 1\\). Um vetor de norma 1 é um **vetor unitário**. Ele guarda a direção e joga fora o tamanho. Você já o viu na tabela da aula 11, em que o passo \\((0{,}6; \\; 0{,}8)\\) era o gradiente \\((3; \\; 4)\\) dividido por 5. Todo vetor, fora o nulo, se separa assim em um tamanho e uma direção: \\((3; \\; 4) = 5 \\cdot (0{,}6; \\; 0{,}8)\\).

Papers chamam essa divisão de **normalizar** o vetor. Na aula 11, normalizar era subtrair a média e dividir pelo espalhamento: são operações diferentes com o mesmo nome, e só o contexto diz qual é. O vetor nulo não tem direção e não pode ser normalizado, porque a conta seria uma divisão por zero.

# No computador

O NumPy faz essas contas com a mesma cara das fórmulas:

```python
import numpy as np

a = np.array([3.0, 4.0])
b = np.array([2.0, -1.0])

a + b                           # [5. 3.]
b - a                           # [-1. -5.]
0.5 * a + 0.5 * b               # [2.5 1.5]
np.linalg.norm(a)               # 5.0
np.linalg.norm(a, ord=1)        # 7.0
np.linalg.norm(a, ord=np.inf)   # 4.0
a / np.linalg.norm(a)           # [0.6 0.8]
```

Uma lista comum do Python não é um vetor. Com listas, `[3, 4] + [2, -1]` dá `[3, 4, 2, -1]`, porque o `+` emenda uma na outra, e `2 * [3, 4]` dá `[3, 4, 3, 4]`. O programa não reclama.

# Vetores em ML

## Embeddings

Uma rede não lê palavras. Cada palavra é trocada por um vetor, o **embedding** dela, e as componentes desses vetores são parâmetros que o treino ajusta. Depois do treino, palavras usadas em contextos parecidos costumam ficar com vetores próximos. Um exemplo com números inventados e só duas componentes:

| Palavra | Embedding |
|---|---|
| gato | \\((2; \\; 6)\\) |
| cachorro | \\((2{,}6; \\; 6{,}8)\\) |
| caminhão | \\((8; \\; -2)\\) |

De gato a cachorro, a diferença é \\((0{,}6; \\; 0{,}8)\\), e a distância é 1. De gato a caminhão, a diferença é \\((6; \\; -8)\\), e a distância é \\(\\sqrt{36 + 64} = 10\\).

Não leve o exemplo ao pé da letra. Embeddings de verdade têm centenas ou milhares de componentes, e os eixos não têm significado que alguém saiba nomear. O que o exemplo mostra é o uso: a pergunta "essas duas palavras se parecem?" vira uma conta com vetores.

## O passo do treino

Na aula 11, a regra do gradient descent coube em uma linha, com todos os parâmetros dentro de \\(\\theta\\). Agora dá para ler essa linha como uma conta com vetores:

\\[
\\boldsymbol{\\theta} \\leftarrow \\boldsymbol{\\theta} - \\eta \\, \\nabla L
\\]

A seta para a esquerda quer dizer "passa a valer", como o `=` de um programa, e faz o papel do "novo" que aparecia na aula 11. O \\(\\boldsymbol{\\theta}\\) é o vetor com todos os parâmetros, e o \\(\\nabla L\\) é outro vetor da mesma dimensão, com uma derivada parcial para cada parâmetro. O escalar \\(\\eta\\) encolhe o gradiente, o sinal de menos vira a seta ao contrário, e a soma desloca o ponto \\(\\boldsymbol{\\theta}\\).

No mapa da aula 11, o gradiente no ponto \\((2; \\; 1)\\) era \\((4; \\; 6)\\). Com \\(\\eta = 0{,}1\\):

\\[
(2; \\; 1) - 0{,}1 \\cdot (4; \\; 6) = (2; \\; 1) - (0{,}4; \\; 0{,}6) = (1{,}6; \\; 0{,}4)
\\]

O deslocamento foi \\((-0{,}4; \\; -0{,}6)\\), de comprimento \\(0{,}1 \\cdot \\lVert (4; \\; 6) \\rVert = 0{,}1 \\cdot \\sqrt{52} \\approx 0{,}72\\). O tamanho do passo é a learning rate **vezes a norma do gradiente**. A learning rate sozinha não diz quanto os parâmetros andam.

## O tamanho dos pesos

No último exercício da aula 5, a loss ganhou um termo de regularização, \\(\\lambda \\sum\_j w\_j^2\\). Essa soma de quadrados é a norma do vetor de pesos, ao quadrado:

\\[
L = \\text{MSE} + \\lambda \\, \\lVert \\mathbf{w} \\rVert^2
\\]

Para \\(\\mathbf{w} = (3; \\; -1; \\; 2)\\), \\(\\lVert \\mathbf{w} \\rVert^2 = 9 + 1 + 4 = 14\\), o mesmo 14 daquele exercício. O nome "regularização L2" vem daí. A derivada parcial desse termo em relação a \\(w\_j\\) é \\(2 \\lambda w\_j\\), então o gradient descent puxa cada peso de volta para o zero, com força proporcional ao tamanho do peso.

## Gradient clipping

Na aula 9, você conheceu o exploding gradient, o produto de muitos fatores maiores que 1 que cresce sem controle. Quando ele aparece, a norma do gradiente fica enorme, e um único passo estraga o treino. O remédio proposto por Pascanu, Mikolov e Bengio (2013, "On the difficulty of training recurrent neural networks", ICML) é pôr um teto na norma. Se ela passar de um limite, o gradiente \\(\\mathbf{g}\\) é encolhido até ficar com norma igual ao limite:

\\[
\\mathbf{g} \\leftarrow \\frac{\\text{limite}}{\\lVert \\mathbf{g} \\rVert} \\, \\mathbf{g} \\qquad \\text{se } \\lVert \\mathbf{g} \\rVert > \\text{limite}
\\]

Com \\(\\mathbf{g} = (3; \\; 4)\\) e limite 2,5, a norma é 5, o fator é \\(2{,}5 / 5 = 0{,}5\\) e o gradiente vira \\((1{,}5; \\; 2)\\). Isso é o **gradient clipping**. Mexa no limite e na seta:

{{ result_chart(id="clipping", title="Gradient clipping pela norma", description="Figura interativa: um gradiente arrastável, inicialmente (3; 4), e um círculo cujo raio é o limite, 2,5. A norma 5 passa do limite, e o gradiente é multiplicado por 0,5 e vira (1,5; 2), na mesma direção.") }}

O círculo é a linha dos vetores cuja norma é igual ao limite. Um gradiente que termina dentro dele passa intacto. Um que termina fora é puxado até a borda, ao longo da própria seta. A direção nunca muda, só o tamanho.

No PyTorch, é uma linha entre o `loss.backward()` e o `optimizer.step()`:

```python
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
```

A função trata os gradientes de todos os parâmetros como um único vetor comprido e encolhe todos pelo mesmo fator.

# Onde as pessoas tropeçam

O erro mais comum é somar comprimentos. A norma da soma não é a soma das normas: \\((3; \\; 0)\\) mede 3, \\((0; \\; 4)\\) mede 4, e a soma dos dois, \\((3; \\; 4)\\), mede 5, e não 7. A linha reta nunca é mais comprida do que o caminho com escala, então \\(\\lVert \\mathbf{a} + \\mathbf{b} \\rVert \\le \\lVert \\mathbf{a} \\rVert + \\lVert \\mathbf{b} \\rVert\\), e a igualdade só acontece quando as duas setas apontam para o mesmo lado.

O segundo é confundir a norma com o quadrado dela. Para \\(\\mathbf{w} = (3; \\; -1; \\; 2)\\), \\(\\lVert \\mathbf{w} \\rVert^2 = 14\\) e \\(\\lVert \\mathbf{w} \\rVert = \\sqrt{14} \\approx 3{,}74\\). Em \\(\\lVert \\mathbf{w} \\rVert\_2^2\\), o 2 de baixo diz qual é a régua e o de cima é um expoente. O quadrado nem se comporta como distância. Do ponto 0 ao ponto 2, a distância é 2, e o quadrado dela, 4. Com uma escala no 1, os quadrados dos dois trechos somam \\(1 + 1 = 2\\), e nenhum caminho encurta por causa de uma escala. O MSE é feito desses quadrados. Quem quer uma distância tira a raiz, como no RMSE da aula 3.

O último é esquecer o que a normalização apaga. Depois de divididos pela norma, \\((3; \\; 4)\\) e \\((30; \\; 40)\\) são o mesmo vetor. Às vezes é isso que se quer. Outras vezes o tamanho era a informação.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\mathbf{v} = (v\_1; \\; v\_2)\\) | vetor: lista de números com ordem; \\(v\_i\\) é a componente \\(i\\) |
| \\(\\mathbf{v} \\in \\mathbb{R}^n\\) | \\(\\mathbf{v}\\) é uma lista de \\(n\\) números |
| \\(\\mathbf{a} + \\mathbf{b}\\) e \\(c\\,\\mathbf{v}\\) | soma e produto por um escalar \\(c\\), componente por componente |
| \\(\\mathbf{b} - \\mathbf{a}\\) | o caminho de \\(\\mathbf{a}\\) até \\(\\mathbf{b}\\) |
| \\((1 - t)\\,\\mathbf{a} + t\\,\\mathbf{b}\\) | interpolação entre \\(\\mathbf{a}\\) e \\(\\mathbf{b}\\) |
| \\(a^2 + b^2 = c^2\\) | teorema de Pitágoras, para catetos \\(a\\) e \\(b\\) e hipotenusa \\(c\\) |
| \\(\\lVert \\mathbf{v} \\rVert\\) ou \\(\\lVert \\mathbf{v} \\rVert\_2\\) | norma L2: raiz da soma dos quadrados, o comprimento da seta |
| \\(\\lVert \\mathbf{v} \\rVert\_1\\) e \\(\\lVert \\mathbf{v} \\rVert\_\\infty\\) | soma dos valores absolutos e maior valor absoluto |
| \\(\\lVert \\mathbf{q} - \\mathbf{p} \\rVert\\) | distância entre \\(\\mathbf{p}\\) e \\(\\mathbf{q}\\) |
| vetor unitário | vetor de norma 1; \\(\\mathbf{v} / \\lVert \\mathbf{v} \\rVert\\) guarda só a direção |
| \\(\\boldsymbol{\\theta} \\leftarrow \\boldsymbol{\\theta} - \\eta \\, \\nabla L\\) | gradient descent; o passo mede \\(\\eta \\, \\lVert \\nabla L \\rVert\\) |
| gradient clipping | encolher o gradiente quando a norma dele passa de um limite |

# Exercícios

**1.** Para \\(\\mathbf{a} = (2; \\; -1; \\; 4)\\) e \\(\\mathbf{b} = (0; \\; 3; \\; -2)\\), calcule \\(\\mathbf{a} + \\mathbf{b}\\), \\(\\mathbf{b} - \\mathbf{a}\\) e \\(3\\,\\mathbf{a} - 2\\,\\mathbf{b}\\).

{% solution() %}
\\[
\\begin{aligned}
\\mathbf{a} + \\mathbf{b} &= (2 + 0; \\; -1 + 3; \\; 4 - 2) = (2; \\; 2; \\; 2) \\\\
\\mathbf{b} - \\mathbf{a} &= (0 - 2; \\; 3 + 1; \\; -2 - 4) = (-2; \\; 4; \\; -6) \\\\
3\\,\\mathbf{a} - 2\\,\\mathbf{b} &= (6; \\; -3; \\; 12) - (0; \\; 6; \\; -4) = (6; \\; -9; \\; 16)
\\end{aligned}
\\]
{% end %}

**2.** Calcule as normas L1, L2 e L∞ de \\((-6; \\; 8)\\) e de \\((1; \\; -2; \\; 2)\\).

{% solution() %}
Para \\((-6; \\; 8)\\): L1 \\(= 6 + 8 = 14\\), L2 \\(= \\sqrt{36 + 64} = 10\\) e L∞ \\(= 8\\).

Para \\((1; \\; -2; \\; 2)\\): L1 \\(= 1 + 2 + 2 = 5\\), L2 \\(= \\sqrt{1 + 4 + 4} = 3\\) e L∞ \\(= 2\\).
{% end %}

**3.** Os pontos \\(\\mathbf{p} = (1; \\; 2)\\) e \\(\\mathbf{q} = (4; \\; 6)\\) são duas esquinas. Calcule a distância entre elas e o vetor unitário que aponta de \\(\\mathbf{p}\\) para \\(\\mathbf{q}\\). Em que ponto você está depois de andar 2 quadras em linha reta nessa direção, saindo de \\(\\mathbf{p}\\)?

{% solution() %}
O caminho é \\(\\mathbf{q} - \\mathbf{p} = (3; \\; 4)\\), a distância é \\(\\sqrt{9 + 16} = 5\\), e o vetor unitário é \\((3; \\; 4) / 5 = (0{,}6; \\; 0{,}8)\\). Andar 2 nessa direção é somar duas vezes o vetor unitário:

\\[
(1; \\; 2) + 2 \\cdot (0{,}6; \\; 0{,}8) = (1 + 1{,}2; \\; 2 + 1{,}6) = (2{,}2; \\; 3{,}6)
\\]
{% end %}

**4.** Com os embeddings inventados da aula, gato \\(= (2; \\; 6)\\) e caminhão \\(= (8; \\; -2)\\), calcule a interpolação com \\(t = 0{,}25\\), saindo de gato. A que distância de gato esse ponto fica?

{% solution() %}
\\[
0{,}75 \\cdot (2; \\; 6) + 0{,}25 \\cdot (8; \\; -2) = (1{,}5; \\; 4{,}5) + (2; \\; -0{,}5) = (3{,}5; \\; 4)
\\]

A diferença até gato é \\((3{,}5 - 2; \\; 4 - 6) = (1{,}5; \\; -2)\\), de norma \\(\\sqrt{2{,}25 + 4} = 2{,}5\\). É um quarto da distância total, que era 10, como o \\(t = 0{,}25\\) prometia.
{% end %}

**5.** Refaça os quatro passos da demonstração de Pitágoras para um triângulo de catetos 5 e 12. Depois responda: um triângulo de lados 4, 5 e 6 tem um canto reto?

{% solution() %}
O quadrado grande tem lado \\(5 + 12 = 17\\) e área \\(17^2 = 289\\). Cada triângulo tem área \\(5 \\cdot 12 / 2 = 30\\), e os quatro ocupam 120. Sobra \\(289 - 120 = 169\\) para o quadrado do meio, e a hipotenusa é \\(\\sqrt{169} = 13\\). Pelo teorema, \\(25 + 144 = 169\\).

Se o triângulo de lados 4, 5 e 6 tivesse um canto reto, a hipotenusa seria o maior lado, 6, e valeria \\(4^2 + 5^2 = 6^2\\). Mas \\(16 + 25 = 41\\), e \\(6^2 = 36\\). Não tem.
{% end %}

**6.** Um modelo tem parâmetros \\(\\boldsymbol{\\theta} = (1; \\; -2; \\; 0{,}5)\\), e o gradiente da loss é \\(\\nabla L = (2; \\; -1; \\; 2)\\). Dê um passo de gradient descent com \\(\\eta = 0{,}1\\). Qual é o comprimento do passo?

{% solution() %}
\\[
\\boldsymbol{\\theta} - \\eta \\, \\nabla L = (1; \\; -2; \\; 0{,}5) - (0{,}2; \\; -0{,}1; \\; 0{,}2) = (0{,}8; \\; -1{,}9; \\; 0{,}3)
\\]

A norma do gradiente é \\(\\sqrt{4 + 1 + 4} = 3\\), e o passo mede \\(0{,}1 \\cdot 3 = 0{,}3\\).
{% end %}

**7.** Aplique gradient clipping com limite 1 aos gradientes \\((-12; \\; 5)\\) e \\((0{,}3; \\; -0{,}4)\\). Com esse limite e \\(\\eta = 0{,}01\\), qual é o maior passo que o gradient descent da aula 10 pode dar?

{% solution() %}
A norma de \\((-12; \\; 5)\\) é \\(\\sqrt{144 + 25} = 13\\), maior que 1. O fator é \\(1/13\\), e o gradiente vira \\((-12/13; \\; 5/13) \\approx (-0{,}923; \\; 0{,}385)\\), de norma 1.

A norma de \\((0{,}3; \\; -0{,}4)\\) é \\(\\sqrt{0{,}09 + 0{,}16} = 0{,}5\\), menor que 1. O gradiente passa intacto.

Depois do clipping, nenhum gradiente tem norma maior que 1, e o passo mede no máximo \\(0{,}01 \\cdot 1 = 0{,}01\\).
{% end %}

**8.** Um buscador compara três embeddings inventados: \\(\\mathbf{a} = (3; \\; 4)\\), \\(\\mathbf{b} = (6; \\; 8)\\) e \\(\\mathbf{c} = (4; \\; 3)\\). Pela distância, qual dos outros dois está mais perto de \\(\\mathbf{a}\\)? Normalize os três e compare de novo. O que mudou?

{% solution() %}
Antes: \\(\\lVert \\mathbf{b} - \\mathbf{a} \\rVert = \\lVert (3; \\; 4) \\rVert = 5\\) e \\(\\lVert \\mathbf{c} - \\mathbf{a} \\rVert = \\lVert (1; \\; -1) \\rVert = \\sqrt{2} \\approx 1{,}41\\). O mais próximo é \\(\\mathbf{c}\\).

As normas são 5, 10 e 5. Depois de normalizar, \\(\\mathbf{a}\\) e \\(\\mathbf{b}\\) viram o mesmo vetor, \\((0{,}6; \\; 0{,}8)\\), e \\(\\mathbf{c}\\) vira \\((0{,}8; \\; 0{,}6)\\). A distância de \\(\\mathbf{a}\\) a \\(\\mathbf{b}\\) cai para 0, e a de \\(\\mathbf{a}\\) a \\(\\mathbf{c}\\) é \\(\\lVert (0{,}2; \\; -0{,}2) \\rVert = \\sqrt{0{,}08} \\approx 0{,}28\\).

Sem o tamanho, só a direção conta, e \\(\\mathbf{b}\\) aponta para o mesmo lado que \\(\\mathbf{a}\\). Para dizer o quanto duas direções diferem, falta medir a abertura entre duas setas. Isso pede ângulos, o assunto da próxima aula.
{% end %}
