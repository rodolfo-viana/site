+++
title = "A regra da cadeia com matrizes"
description = "A tabela de todas as derivadas de uma camada, o gradiente de uma matriz de pesos e o backpropagation em quatro linhas."
date = "2026-12-24"
weight = 18
slug = "a-regra-da-cadeia-com-matrizes"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-matrix-chain"
math = true
toc = true
+++

# O chuveiro, de novo

O chuveiro da aula 11 misturava água quente, a 60 graus, com água fria, a 20, e a aula só olhava para a temperatura. Quem toma banho repara também em quanta água cai. Com \\(q\\) litros por minuto de quente e \\(f\\) de fria, são duas saídas:

\\[
T = \\frac{60q + 20f}{q + f} \\qquad\\qquad V = q + f
\\]

Com 2 litros por minuto em cada torneira, saem \\(T = 40\\) graus e uma vazão de \\(V = 4\\) litros por minuto. A pergunta "quanto a saída muda se eu mexer na entrada?" agora tem quatro respostas. Duas vieram da aula 11: a temperatura sobe 5 graus para cada litro por minuto a mais de quente e desce 5 para cada litro a mais de fria. As da vazão são fáceis, porque um litro a mais em qualquer torneira é um litro a mais no chuveiro:

| | Quente \\(q\\) | Fria \\(f\\) |
|---|---|---|
| Temperatura \\(T\\) | 5 | −5 |
| Vazão \\(V\\) | 1 | 1 |

Cada linha é uma saída, e cada coluna, uma torneira. Uma camada de rede é um chuveiro com mais torneiras e mais saídas, e o backpropagation da aula 12 atravessa tabelas assim de trás para a frente. Esta aula faz essa conta com matrizes, e no fim ela cabe em quatro linhas.

# A tabela dos empurrões

Essa tabela das derivadas parciais, com uma linha por saída e uma coluna por entrada, se chama **matriz jacobiana**, ou só **jacobiano**. O nome vem do matemático Carl Jacobi. Escreve-se \\(J\\) ou \\(\\frac{\\partial \\mathbf{y}}{\\partial \\mathbf{x}}\\), e lê-se "o jacobiano de y em relação a x". No chuveiro, as entradas são \\(\\mathbf{x} = (q; \\; f)\\) e as saídas, \\(\\mathbf{y} = (T; \\; V)\\):

\\[
J = \\begin{bmatrix} \\frac{\\partial T}{\\partial q} & \\frac{\\partial T}{\\partial f} \\\\[6pt] \\frac{\\partial V}{\\partial q} & \\frac{\\partial V}{\\partial f} \\end{bmatrix} = \\begin{bmatrix} 5 & -5 \\\\ 1 & 1 \\end{bmatrix}
\\]

A entrada \\(J\_{ij}\\) diz quanto a saída \\(i\\) muda para cada unidade a mais da entrada \\(j\\). É a convenção do \\(W\_{ij}\\) da aula 16: o primeiro índice diz aonde o efeito chega, e o segundo, de onde ele vem. Com \\(m\\) saídas e \\(n\\) entradas, o jacobiano é \\(m \\times n\\).

A tabela prevê o efeito de qualquer empurrão. Abra as duas torneiras em mais 0,1 litro por minuto. Na aula 11, os efeitos de dois empurrões se somavam, cada um multiplicado pela sua derivada, e isso vale em cada saída:

\\[
\\begin{aligned}
\\Delta T &\\approx 5 \\cdot 0{,}1 + (-5) \\cdot 0{,}1 = 0 \\\\
\\Delta V &\\approx 1 \\cdot 0{,}1 + 1 \\cdot 0{,}1 = 0{,}2
\\end{aligned}
\\]

Cada linha da tabela fez um produto interno com o vetor dos empurrões. É o produto de matriz por vetor da aula 16:

\\[
\\Delta \\mathbf{y} \\approx J \\, \\Delta \\mathbf{x}
\\]

O \\(\\Delta \\mathbf{x}\\) é o vetor dos empurrões nas entradas, e o \\(\\Delta \\mathbf{y}\\), o das mudanças nas saídas. O resultado \\((0; \\; 0{,}2)\\) é o esperado, mais água na mesma temperatura. Abrindo a quente em 0,1 e fechando a fria em 0,1, a conta dá \\((1; \\; 0)\\), um grau a mais com a mesma vazão.

O \\(\\approx\\) está ali porque a tabela foi medida em um ponto e só vale perto dele. Abrindo só a quente em 0,1, ela prevê 0,5 grau a mais, e a fórmula dá \\(166 / 4{,}1 \\approx 40{,}49\\). Com um litro inteiro, a previsão é de 5 graus e o aumento real é de 4. Mude o ponto e o empurrão:

{{ result_chart(id="empurrao", title="O jacobiano do chuveiro e um empurrão nas torneiras", description="Figura interativa: vazões de água quente e fria ajustáveis e quatro empurrões para escolher. Com 2 litros por minuto em cada torneira, o jacobiano tem 5 e −5 na linha da temperatura e 1 e 1 na linha da vazão. Abrir só a quente em 0,1 muda a temperatura em cerca de 0,5 grau e a vazão em 0,1 litro por minuto.") }}

Com as duas torneiras no máximo, a primeira linha encolhe para 2,5 e −2,5: no meio de tanta água, o mesmo empurrão esquenta menos. O jacobiano depende do ponto, como a derivada da aula 7.

# Uma conta atrás da outra

Muito chuveiro tem uma alavanca só, o monocomando. Levantar abre a água, e girar escolhe a mistura. Em um monocomando idealizado, chame de \\(a\\) a abertura, em litros por minuto, e de \\(g\\) o giro, a fração da água que vem do lado quente:

\\[
q = a \\cdot g \\qquad\\qquad f = a \\cdot (1 - g)
\\]

Com \\(a = 4\\) e \\(g = 0{,}5\\), saem os mesmos 2 litros de cada lado. A alavanca tem a sua tabela de empurrões. Derive como na aula 11, com a outra letra parada:

\\[
K = \\begin{bmatrix} \\frac{\\partial q}{\\partial a} & \\frac{\\partial q}{\\partial g} \\\\[6pt] \\frac{\\partial f}{\\partial a} & \\frac{\\partial f}{\\partial g} \\end{bmatrix} = \\begin{bmatrix} g & a \\\\ 1 - g & -a \\end{bmatrix} = \\begin{bmatrix} 0{,}5 & 4 \\\\ 0{,}5 & -4 \\end{bmatrix}
\\]

São duas funções em fila, a alavanca e depois o chuveiro. Quero saber quanto a temperatura muda quando giro a alavanca. O giro chega à temperatura por dois caminhos, a água quente e a fria, e a aula 12 mandava multiplicar ao longo de cada caminho e somar os caminhos:

\\[
\\frac{\\partial T}{\\partial g} = \\underbrace{\\frac{\\partial T}{\\partial q} \\cdot \\frac{\\partial q}{\\partial g}}\_{\\text{pela quente}} + \\underbrace{\\frac{\\partial T}{\\partial f} \\cdot \\frac{\\partial f}{\\partial g}}\_{\\text{pela fria}} = 5 \\cdot 4 + (-5) \\cdot (-4) = 40
\\]

O 5 e o −5 são a linha da temperatura em \\(J\\). O 4 e o −4 são a coluna do giro em \\(K\\). Uma linha vezes uma coluna, com uma parcela para cada valor do meio, é a regra do produto de matrizes da aula 17. As quatro combinações formam o produto inteiro:

\\[
JK = \\begin{bmatrix} 5 & -5 \\\\ 1 & 1 \\end{bmatrix} \\begin{bmatrix} 0{,}5 & 4 \\\\ 0{,}5 & -4 \\end{bmatrix} = \\begin{bmatrix} 5 \\cdot 0{,}5 + (-5) \\cdot 0{,}5 & 5 \\cdot 4 + (-5) \\cdot (-4) \\\\ 1 \\cdot 0{,}5 + 1 \\cdot 0{,}5 & 1 \\cdot 4 + 1 \\cdot (-4) \\end{bmatrix} = \\begin{bmatrix} 0 & 40 \\\\ 1 & 0 \\end{bmatrix}
\\]

Confira sem matriz nenhuma. Substituindo \\(q\\) e \\(f\\) nas fórmulas do chuveiro, a vazão é \\(ag + a(1 - g) = a\\), e a temperatura é \\(\\frac{60ag + 20a(1 - g)}{a} = 20 + 40g\\). A temperatura só depende do giro, com derivada 40, e a vazão só depende da abertura, com derivada 1. Os dois zeros são o motivo de o monocomando existir: cada movimento da mão mexe em uma coisa só.

**O jacobiano de duas funções em fila é o produto dos jacobianos**, com a função que age primeiro à direita. A regra da cadeia da aula 9 multiplicava derivadas, e a da aula 12 somava caminhos. O produto de matrizes faz as duas coisas.

# O jacobiano de uma camada

Volte à rede que a aula 16 pediu para guardar, com entrada \\(\\mathbf{x} = (1; \\; 2)\\) e resposta certa \\(y = 3\\):

\\[
\\begin{aligned}
\\mathbf{z} &= W\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix} \\\\[4pt]
\\mathbf{h} &= \\text{ReLU}(\\mathbf{z}) = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix} \\\\[4pt]
\\hat{y} &= \\mathbf{v}^{\\top}\\mathbf{h} = 1 \\cdot 4 + (-2) \\cdot 1 = 2 \\\\[4pt]
L &= (\\hat{y} - y)^2 = (2 - 3)^2 = 1
\\end{aligned}
\\]

A novidade é o nome \\(\\mathbf{z}\\) para o vetor que sai da camada antes da ativação. Cada passo é uma função com o seu jacobiano.

**A camada.** Por extenso, \\(\\mathbf{z} = W\\mathbf{x} + \\mathbf{b}\\) é

\\[
\\begin{aligned}
z\_1 &= 1 \\cdot x\_1 + 2 \\cdot x\_2 - 1 \\\\
z\_2 &= 3 \\cdot x\_1 - 1 \\cdot x\_2 + 0
\\end{aligned}
\\]

A derivada de \\(z\_1\\) em relação a \\(x\_1\\) é o número que multiplica \\(x\_1\\), que é 1. Em relação a \\(x\_2\\), é 2. Na segunda linha, 3 e −1. A tabela dos empurrões é a própria matriz de pesos:

\\[
\\frac{\\partial \\mathbf{z}}{\\partial \\mathbf{x}} = W
\\]

O viés some, porque não multiplica ninguém. E não há \\(\\approx\\): a camada é feita de retas, e a tabela vale em qualquer ponto.

**A ativação.** A ReLU age elemento a elemento. O \\(h\_1\\) só depende de \\(z\_1\\), e o \\(h\_2\\), de \\(z\_2\\), então fora da diagonal o jacobiano só tem zeros. Na diagonal fica a derivada da ReLU da aula 9: 1 quando a entrada é positiva, 0 quando é negativa. Com \\(\\mathbf{z} = (4; \\; 1)\\), dá a identidade. Com \\(\\mathbf{z} = (4; \\; -1)\\), seria

\\[
\\frac{\\partial \\mathbf{h}}{\\partial \\mathbf{z}} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}
\\]

A aula 16 mostrou que uma matriz diagonal multiplica cada item do vetor pelo seu número, sem misturar. Por isso ninguém guarda essa matriz. Guarda-se o vetor das derivadas, \\(\\text{ReLU}^{\\prime}(\\mathbf{z})\\), e usa-se o produto posição por posição da aula 17, o \\(\\odot\\). Vale para qualquer ativação que age elemento a elemento, como a sigmoid. A softmax da aula 6 fica de fora: cada saída dela depende de todas as notas, e o jacobiano dela tem números fora da diagonal.

**A saída e a loss.** O \\(\\hat{y} = \\mathbf{v}^{\\top}\\mathbf{h}\\) tem uma saída e duas entradas. O jacobiano é uma linha com os números que multiplicam \\(h\_1\\) e \\(h\_2\\), que é \\(\\mathbf{v}^{\\top} = \\begin{bmatrix} 1 & -2 \\end{bmatrix}\\). O da loss é um número só, a derivada \\(2(\\hat{y} - y) = -2\\).

O efeito de \\(\\mathbf{x}\\) na loss é o produto dos quatro jacobianos, com o primeiro passo à direita:

\\[
\\underbrace{\\begin{bmatrix} -2 \\end{bmatrix}}\_{\\text{loss}} \\; \\underbrace{\\begin{bmatrix} 1 & -2 \\end{bmatrix}}\_{\\text{saída}} \\; \\underbrace{\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}}\_{\\text{ReLU}} \\; \\underbrace{\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix}}\_{\\text{camada}}
\\]

# De trás para a frente

A aula 17 avisou que os parênteses não mudam o resultado de um produto, mas mudam o trabalho. Comece pela esquerda, pelo lado da loss:

\\[
\\begin{aligned}
\\begin{bmatrix} -2 \\end{bmatrix} \\begin{bmatrix} 1 & -2 \\end{bmatrix} &= \\begin{bmatrix} -2 & 4 \\end{bmatrix} \\\\[4pt]
\\begin{bmatrix} -2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} &= \\begin{bmatrix} -2 & 4 \\end{bmatrix} \\\\[4pt]
\\begin{bmatrix} -2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} &= \\begin{bmatrix} -2 \\cdot 1 + 4 \\cdot 3 & \\; -2 \\cdot 2 + 4 \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} 10 & -8 \\end{bmatrix}
\\end{aligned}
\\]

A loss é um número só, então o jacobiano da esquerda tem uma linha. Uma linha vezes uma matriz dá outra linha, e a conta inteira só carrega vetores. Pela direita, a conta começaria por um produto de duas matrizes e carregaria uma matriz inteira até encontrar a linha da loss, no último passo. Com camadas de 1.000 neurônios, cada passo custa 1 milhão de multiplicações de um jeito e 1 bilhão do outro, a diferença da aula 17. Começar pela loss e andar para trás é o backpropagation.

Cada linha do caminho é o gradiente da loss em relação a um vetor da rede. A última é em relação a \\(\\mathbf{x}\\). A do meio, com −2 e 4, é em relação a \\(\\mathbf{z}\\), e ganha letra própria:

\\[
\\boldsymbol{\\delta} = \\frac{\\partial L}{\\partial \\mathbf{z}} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix}
\\]

Lê-se "delta". É o gradiente da loss na saída da camada, antes da ativação. São os números que a aula 12 guardava em cada nó do grafo, agora em um vetor.

Escrevi o \\(\\boldsymbol{\\delta}\\) em pé porque o costume é guardar o gradiente no formato da variável, e \\(\\mathbf{z}\\) é um vetor em pé. A conta acima usou a linha \\(\\boldsymbol{\\delta}^{\\top}\\), à esquerda de \\(W\\). Para pôr o resultado em pé, transponha, e a regra \\((AB)^{\\top} = B^{\\top}A^{\\top}\\) da aula 17 inverte a ordem:

\\[
\\frac{\\partial L}{\\partial \\mathbf{x}} = (\\boldsymbol{\\delta}^{\\top} W)^{\\top} = W^{\\top} \\boldsymbol{\\delta} = \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot (-2) + 3 \\cdot 4 \\\\ 2 \\cdot (-2) + (-1) \\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 10 \\\\ -8 \\end{bmatrix}
\\]

Desconfie da transposta e confira uma entrada. O \\(x\_1\\) alimenta os dois neurônios pelos pesos 1 e 3, a coluna 1 de \\(W\\). São dois caminhos:

\\[
\\frac{\\partial L}{\\partial x\_1} = \\underbrace{\\delta\_1 \\cdot W\_{11}}\_{\\text{pelo neurônio 1}} + \\underbrace{\\delta\_2 \\cdot W\_{21}}\_{\\text{pelo neurônio 2}} = -2 \\cdot 1 + 4 \\cdot 3 = 10
\\]

Na ida, cada linha de \\(W\\) junta as entradas que chegam a um neurônio. Na volta, cada coluna junta os neurônios que uma entrada alimenta. Trocar linhas por colunas é o que a transposta faz.

# O gradiente de uma matriz de pesos

O treino não mexe em \\(\\mathbf{x}\\). Mexe nos pesos, e \\(W\\) tem quatro. Antes de procurar uma fórmula, olhe para um peso só.

Pegue \\(W\_{12}\\), que liga a entrada 2 ao neurônio 1 e vale 2. Ele aparece em um único lugar da rede:

\\[
z\_1 = W\_{11} \\, x\_1 + W\_{12} \\, x\_2 + b\_1
\\]

A derivada de \\(z\_1\\) em relação a \\(W\_{12}\\) é o que o multiplica, \\(x\_2 = 2\\). Há um caminho só de \\(W\_{12}\\) até a loss, por \\(z\_1\\), e o resto desse caminho já está guardado em \\(\\delta\_1\\):

\\[
\\frac{\\partial L}{\\partial W\_{12}} = \\delta\_1 \\cdot x\_2 = -2 \\cdot 2 = -4
\\]

Confira como na aula 12. Com \\(W\_{12} = 2{,}001\\), o \\(z\_1\\) passa a 4,002, o \\(\\hat{y}\\) a 2,002 e a loss a \\((-0{,}998)^2 = 0{,}996004\\). Caiu 0,003996 para um passo de 0,001, uma taxa de −3,996.

Os outros três pesos seguem o mesmo raciocínio. O peso \\(W\_{ij}\\) só aparece em \\(z\_i\\), multiplicando \\(x\_j\\), então o gradiente dele é \\(\\delta\_i \\cdot x\_j\\). Arrume os quatro no formato de \\(W\\), cada um na posição do seu peso:

\\[
\\frac{\\partial L}{\\partial W} = \\begin{bmatrix} \\delta\_1 x\_1 & \\delta\_1 x\_2 \\\\ \\delta\_2 x\_1 & \\delta\_2 x\_2 \\end{bmatrix} = \\begin{bmatrix} -2 \\cdot 1 & -2 \\cdot 2 \\\\ 4 \\cdot 1 & 4 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} -2 & -4 \\\\ 4 & 8 \\end{bmatrix}
\\]

Uma tabela em que cada entrada é um número de um vetor vezes um número de outro apareceu na aula 17. É o produto de uma coluna por uma linha:

\\[
\\frac{\\partial L}{\\partial W} = \\boldsymbol{\\delta} \\, \\mathbf{x}^{\\top} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\end{bmatrix}
\\]

{{ lesson_video(name="gradiente-externo", title="Animação: o vetor delta, em pé, e a entrada, deitada, preenchem as quatro posições do gradiente da matriz de pesos", caption="Cada posição do gradiente é o delta da linha vezes a entrada da coluna, sem soma nenhuma.") }}

O gradiente de um peso é o \\(\\delta\\) do neurônio aonde ele chega vezes o valor da entrada de onde ele sai. Os formatos conferem, \\((2 \\times 1)(1 \\times 2) \\rightarrow (2 \\times 2)\\), o formato de \\(W\\). Mexa nos dois vetores:

{{ result_chart(id="externo", title="O gradiente dos pesos, de uma coluna e uma linha", description="Figura interativa: o vetor delta, com −2 e 4, em pé, a entrada, com 1 e 2, deitada, e a tabela dos quatro produtos. O gradiente do peso da linha 1, coluna 2, é −2 vezes 2, que dá −4. A tabela inteira tem −2 e −4 na primeira linha e 4 e 8 na segunda.") }}

Zere uma entrada, e a coluna dela no gradiente zera junto. Um peso que multiplicou zero não teve parte no erro deste exemplo. Zere um \\(\\delta\\), e some a linha inteira. É o que acontece com um neurônio cuja ReLU recebeu um número negativo.

O viés é mais simples. O \\(b\_i\\) só aparece em \\(z\_i\\), somado, com derivada 1:

\\[
\\frac{\\partial L}{\\partial \\mathbf{b}} = \\boldsymbol{\\delta}
\\]

# O backpropagation em quatro linhas

Junte as peças em uma rede de duas camadas, \\(\\mathbf{z}\_1 = W\_1\\mathbf{x} + \\mathbf{b}\_1\\), \\(\\mathbf{h} = f(\\mathbf{z}\_1)\\) e \\(\\mathbf{z}\_2 = W\_2\\mathbf{h} + \\mathbf{b}\_2\\), com uma ativação \\(f\\) que age elemento a elemento e a loss calculada a partir de \\(\\mathbf{z}\_2\\):

\\[
\\begin{aligned}
\\boldsymbol{\\delta}\_2 &= \\frac{\\partial L}{\\partial \\mathbf{z}\_2} && \\text{vem da loss} \\\\[4pt]
\\frac{\\partial L}{\\partial W\_2} &= \\boldsymbol{\\delta}\_2 \\, \\mathbf{h}^{\\top} \\qquad \\frac{\\partial L}{\\partial \\mathbf{b}\_2} = \\boldsymbol{\\delta}\_2 && \\text{gradientes da camada 2} \\\\[4pt]
\\boldsymbol{\\delta}\_1 &= (W\_2^{\\top} \\boldsymbol{\\delta}\_2) \\odot f^{\\prime}(\\mathbf{z}\_1) && \\text{um passo para trás} \\\\[4pt]
\\frac{\\partial L}{\\partial W\_1} &= \\boldsymbol{\\delta}\_1 \\, \\mathbf{x}^{\\top} \\qquad \\frac{\\partial L}{\\partial \\mathbf{b}\_1} = \\boldsymbol{\\delta}\_1 && \\text{gradientes da camada 1}
\\end{aligned}
\\]

A primeira linha depende da loss. Com o erro ao quadrado, é \\(2(\\hat{y} - y)\\). Com softmax e cross-entropy, é o \\(\\mathbf{p} - \\mathbf{y}\\) da aula 12, probabilidade menos resposta. A terceira linha é a única que anda: leva o \\(\\boldsymbol{\\delta}\\) de uma camada para a anterior, pela transposta dos pesos e pela derivada da ativação. Em uma rede com mais camadas, as duas últimas linhas se repetem até a entrada.

Na rede desta aula, a segunda camada é o neurônio de saída, com \\(W\_2 = \\mathbf{v}^{\\top}\\) e sem viés. Nas quatro linhas, o número embaixo de \\(\\boldsymbol{\\delta}\\), \\(W\\), \\(\\mathbf{z}\\) e \\(\\mathbf{b}\\) diz a camada. Antes, \\(\\delta\_1\\) e \\(\\delta\_2\\), sem negrito, eram os dois números de um mesmo \\(\\boldsymbol{\\delta}\\). As quatro linhas dão \\(\\boldsymbol{\\delta}\_2 = \\frac{\\partial L}{\\partial \\hat{y}} = -2\\), um número só porque a camada 2 tem um neurônio, depois \\(\\frac{\\partial L}{\\partial \\mathbf{v}} = -2 \\cdot (4; \\; 1) = (-8; \\; -2)\\), depois \\(\\boldsymbol{\\delta}\_1 = (-2; \\; 4) \\odot (1; \\; 1) = (-2; \\; 4)\\), e por fim a matriz da seção anterior. Avance um passo de cada vez. Depois troque para o exemplo 2, que tem entrada \\((2; \\; -1)\\) e resposta −13:

{{ result_chart(id="rede", title="Ida e volta na rede, um passo de cada vez", description="Figura interativa: a rede da aula com a entrada (1; 2), passo a passo. Na ida, z e h valem (4; 1), a previsão é 2 e a loss é 1. Na volta, a derivada na saída é −2, o delta é (−2; 4), o gradiente de W tem −2 e −4 na primeira linha e 4 e 8 na segunda, e o gradiente da entrada é (10; −8).") }}

No exemplo 2, o primeiro neurônio recebe −1 e a ReLU o zera. Na volta, a derivada 0 zera o \\(\\delta\\) dele, e a primeira linha do gradiente de \\(W\\) fica toda em zero. Os pesos desse neurônio não aprendem nada com esse exemplo.

Aplicadas à rede da aula 12, as mesmas quatro linhas devolvem os −4, −8, −24 e 8 calculados lá nó por nó.

O \\(\\odot\\) só serve para ativações que agem elemento a elemento. Com uma que mistura as posições, como a softmax, entra o jacobiano \\(J\\) inteiro, transposto: \\(\\boldsymbol{\\delta}\_1 = J^{\\top}(W\_2^{\\top}\\boldsymbol{\\delta}\_2)\\). Um caso pequeno mostra a diferença. Com notas \\((0; \\; 0)\\), a softmax dá \\((0{,}5; \\; 0{,}5)\\), e pelas derivadas da aula 12 o jacobiano tem \\(0{,}5 \\cdot 0{,}5 = 0{,}25\\) na diagonal e \\(-0{,}5 \\cdot 0{,}5 = -0{,}25\\) fora dela. Se \\(W\_2^{\\top}\\boldsymbol{\\delta}\_2\\) for \\((-2; \\; 0)\\), a conta certa dá \\((-0{,}5; \\; 0{,}5)\\). O \\(\\odot\\) usaria só a diagonal e daria \\((-0{,}5; \\; 0)\\), como se a segunda nota não mexesse na loss.

Na saída com cross-entropy, essa conta já vem pronta. Se a primeira classe é a certa, a derivada da loss nas probabilidades é \\((-1/0{,}5; \\; 0) = (-2; \\; 0)\\), e o \\((-0{,}5; \\; 0{,}5)\\) que sai do jacobiano é o \\(\\mathbf{p} - \\mathbf{y}\\) da aula 12. Quem começa a volta pelo \\(\\mathbf{p} - \\mathbf{y}\\) não multiplica pelo jacobiano outra vez.

# Com um batch

No treino, a camada recebe um batch, com um exemplo por linha de \\(X\\), como na aula 17. Cada exemplo tem o seu \\(\\boldsymbol{\\delta}\\). Empilhe todos, deitados, em uma matriz \\(\\Delta\\), o delta maiúsculo. Aqui o \\(\\Delta\\) sozinho é o nome de uma matriz. Colado em outra letra, como em \\(\\Delta \\mathbf{x}\\), ele continua querendo dizer "mudança em". Para os dois exemplos da figura:

\\[
X = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix} \\qquad\\qquad \\Delta = \\begin{bmatrix} -2 & 4 \\\\ 0 & 4 \\end{bmatrix}
\\]

A loss do batch é a soma das losses dos exemplos. O mesmo \\(W\\) serviu aos dois, e a aula 12 já disse o que fazer com um peso usado duas vezes: somar as contribuições. No peso \\(W\_{21}\\), o exemplo 1 dá o \\(\\delta\\) do neurônio 2 vezes \\(x\_1\\), que é \\(4 \\cdot 1\\), o exemplo 2 dá \\(4 \\cdot 2\\), e o total é 12. Os dois 4 estão na coluna 2 de \\(\\Delta\\), e o 1 e o 2, na coluna 1 de \\(X\\). Essa soma de produtos é uma entrada de um produto de matrizes. O produto é linha por coluna, então a coluna 2 de \\(\\Delta\\) entra deitada, como a linha 2 de \\(\\Delta^{\\top}\\), e o resultado cai na linha 2, coluna 1, o lugar de \\(W\_{21}\\):

\\[
\\frac{\\partial L}{\\partial W} = \\Delta^{\\top} X = \\begin{bmatrix} -2 & 0 \\\\ 4 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix} = \\begin{bmatrix} -2 & -4 \\\\ 12 & 4 \\end{bmatrix}
\\]

O viés também foi usado uma vez por exemplo, e o gradiente dele é a soma dos \\(\\boldsymbol{\\delta}\\) dos exemplos, as linhas de \\(\\Delta\\) somadas uma com a outra: \\((-2 + 0; \\; 4 + 4) = (-2; \\; 8)\\). Quando a loss do batch é a média, como no MSE da aula 2, tudo é dividido pelo número de exemplos.

# O que o PyTorch faz

No treino, nenhuma biblioteca monta os jacobianos desta aula, por causa do tamanho. Em uma camada com 1.000 entradas e 1.000 neurônios, \\(W\\) tem 1 milhão de pesos, e o jacobiano de \\(\\mathbf{z}\\) em relação a eles teria 1.000 linhas e 1 milhão de colunas. É 1 bilhão de números, quase todos zero, porque cada peso só mexe em um neurônio. O produto \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) chega ao mesmo gradiente com 1 milhão de multiplicações.

Por isso, cada operação do PyTorch vem com duas funções. Uma faz a ida. A outra recebe o gradiente da loss em relação à saída da operação e devolve o gradiente em relação às entradas: \\(W^{\\top}\\boldsymbol{\\delta}\\) e \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) na camada, um \\(\\odot\\) na ativação. O jacobiano nunca é escrito. O `.backward()` percorre o grafo de trás para a frente chamando essas funções. A técnica se chama diferenciação automática em modo reverso, e ficou conhecida nas redes neurais com o artigo de Rumelhart, Hinton e Williams, "Learning representations by back-propagating errors" (Nature, 1986).

A volta tem um preço. O gradiente de \\(W\\) usa o \\(\\mathbf{x}\\) que entrou na camada, e a derivada da ativação usa o \\(\\mathbf{z}\\). A ida precisa guardar os valores de todas as camadas até a volta passar, e por isso treinar gasta bem mais memória do que usar o modelo.

E tem um risco. Cada passo para trás multiplica o gradiente por \\(W^{\\top}\\) e pela derivada da ativação. Com muitas camadas, isso é um produto de muitas matrizes, que pode encolher até sumir ou crescer até estourar. São o vanishing gradient e o exploding gradient da aula 9, que lá tinham um número por camada. A aula 21 mostra o que, em uma matriz, decide para que lado o produto vai.

# No código

As linhas da volta em NumPy, com a conferência da aula 7. Lá, a função `slope` empurrava um número. Aqui o laço empurra um peso de cada vez:

```python
import numpy as np

W = np.array([[1.0, 2.0], [3.0, -1.0]])
b = np.array([-1.0, 0.0])
v = np.array([1.0, -2.0])
x = np.array([1.0, 2.0])
y = 3.0

def loss(W):
    h = np.maximum(0, W @ x + b)
    return (v @ h - y) ** 2

# backward pass, with the formulas
z = W @ x + b
h = np.maximum(0, z)
delta_out = 2 * (v @ h - y)        # -2.0
delta = (v * delta_out) * (z > 0)  # [-2.  4.]
grad_W = np.outer(delta, x)        # delta times x lying down

# gradient check: nudge one weight at a time
check = np.zeros_like(W)
eps = 1e-5
for i in range(2):
    for j in range(2):
        up, down = W.copy(), W.copy()
        up[i, j] += eps
        down[i, j] -= eps
        check[i, j] = (loss(up) - loss(down)) / (2 * eps)

print(grad_W)
print(check.round(6))
```

As duas tabelas impressas são iguais:

```
[[-2. -4.]
 [ 4.  8.]]
```

Essa conferência se chama **gradient checking**, e é o teste de quem escreve um backpropagation à mão. Ela refaz a ida duas vezes para cada peso, o que é lento demais para treinar.

No PyTorch, ninguém escreve a volta:

```python
import torch

W = torch.tensor([[1.0, 2.0], [3.0, -1.0]], requires_grad=True)
b = torch.tensor([-1.0, 0.0], requires_grad=True)
v = torch.tensor([1.0, -2.0], requires_grad=True)
x = torch.tensor([1.0, 2.0], requires_grad=True)

h = torch.relu(W @ x + b)
loss = (v @ h - 3.0) ** 2
loss.backward()

print(W.grad)  # tensor([[-2., -4.], [ 4.,  8.]])
print(b.grad)  # tensor([-2.,  4.])
print(v.grad)  # tensor([-8., -2.])
print(x.grad)  # tensor([10., -8.])
```

O `requires_grad=True` pede ao PyTorch que guarde o caminho da ida. Cada `.grad` tem o formato da sua variável.

# Onde as pessoas tropeçam

O erro mais comum é montar o produto na ordem errada, com \\(\\mathbf{x}\\boldsymbol{\\delta}^{\\top}\\) no lugar de \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\), ou \\(W\\boldsymbol{\\delta}\\) no lugar de \\(W^{\\top}\\boldsymbol{\\delta}\\). A defesa é lembrar que o gradiente tem o formato da variável e aplicar a regra dos formatos da aula 17. Em matrizes quadradas o formato não acusa nada, e resta o gradient checking.

O segundo é achar que a transposta desfaz a camada. O \\(W^{\\top}\\) leva o gradiente da saída para a entrada. Ele não recupera \\(\\mathbf{x}\\) a partir de \\(\\mathbf{z}\\). A matriz que faz isso, quando existe, é assunto da aula 20.

O terceiro é calcular a derivada da ativação no lugar errado. O \\(f^{\\prime}\\) é aplicado em \\(\\mathbf{z}\\), o vetor de antes da ativação, com os valores da ida, e entra na conta com \\(\\odot\\).

O último é perder a soma do batch. Um gradiente de viés com formato `(32, 128)` em vez de `(128,)` é sinal de que faltou somar sobre os exemplos.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| jacobiano \\(J = \\frac{\\partial \\mathbf{y}}{\\partial \\mathbf{x}}\\) | tabela das derivadas parciais, com uma linha por saída e uma coluna por entrada |
| \\(\\Delta \\mathbf{y} \\approx J \\, \\Delta \\mathbf{x}\\) | o efeito de um empurrão pequeno nas entradas |
| funções em fila | o jacobiano é o produto dos jacobianos, com a que age primeiro à direita |
| \\(\\frac{\\partial \\mathbf{z}}{\\partial \\mathbf{x}} = W\\) | jacobiano da camada \\(\\mathbf{z} = W\\mathbf{x} + \\mathbf{b}\\) |
| \\(\\odot \\, f^{\\prime}(\\mathbf{z})\\) | o jacobiano de uma ativação elemento a elemento é diagonal, e basta multiplicar posição por posição |
| \\(\\boldsymbol{\\delta} = \\frac{\\partial L}{\\partial \\mathbf{z}}\\) | gradiente da loss na saída da camada, antes da ativação |
| \\(\\frac{\\partial L}{\\partial W} = \\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) | gradiente dos pesos: o \\(\\delta\\) de onde o peso chega vezes o valor de onde ele sai |
| \\(\\frac{\\partial L}{\\partial \\mathbf{b}} = \\boldsymbol{\\delta}\\) | gradiente dos vieses |
| \\(\\frac{\\partial L}{\\partial \\mathbf{x}} = W^{\\top}\\boldsymbol{\\delta}\\) | gradiente da entrada, o que a camada anterior recebe na volta |
| \\(\\frac{\\partial L}{\\partial W} = \\Delta^{\\top}X\\) | gradiente dos pesos em um batch, somado sobre os exemplos |
| gradient checking | conferir um gradiente empurrando um parâmetro de cada vez |

# Exercícios

**1.** Uma função recebe \\((x\_1; \\; x\_2)\\) e devolve \\(y\_1 = x\_1 x\_2\\) e \\(y\_2 = x\_1 + 3x\_2\\). Monte o jacobiano no ponto \\((2; \\; 1)\\) e use-o para prever o efeito do empurrão \\((0{,}1; \\; -0{,}1)\\).

{% solution() %}
Com a outra letra parada, \\(\\frac{\\partial y\_1}{\\partial x\_1} = x\_2 = 1\\) e \\(\\frac{\\partial y\_1}{\\partial x\_2} = x\_1 = 2\\). Na segunda saída, as derivadas são os números que multiplicam cada entrada, 1 e 3:

\\[
J = \\begin{bmatrix} 1 & 2 \\\\ 1 & 3 \\end{bmatrix} \\qquad\\qquad J \\begin{bmatrix} 0{,}1 \\\\ -0{,}1 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 0{,}1 + 2 \\cdot (-0{,}1) \\\\ 1 \\cdot 0{,}1 + 3 \\cdot (-0{,}1) \\end{bmatrix} = \\begin{bmatrix} -0{,}1 \\\\ -0{,}2 \\end{bmatrix}
\\]

A conta exata dá \\(2{,}1 \\cdot 0{,}9 = 1{,}89\\) e \\(2{,}1 + 2{,}7 = 4{,}8\\), contra 2 e 5 no ponto de partida. As mudanças são −0,11 e −0,2. A segunda saída é feita de retas, e a previsão acerta em cheio.
{% end %}

**2.** Com o chuveiro em \\(q = 3\\) e \\(f = 1\\), saem 50 graus e 4 litros por minuto.  
a) Monte o jacobiano com as fórmulas da aula 11, \\(\\frac{\\partial T}{\\partial q} = \\frac{40f}{(q + f)^2}\\) e \\(\\frac{\\partial T}{\\partial f} = -\\frac{40q}{(q + f)^2}\\).  
b) Que empurrão baixa a temperatura em 1 grau sem mudar a vazão?

{% solution() %}
a) \\(\\frac{\\partial T}{\\partial q} = \\frac{40 \\cdot 1}{16} = 2{,}5\\) e \\(\\frac{\\partial T}{\\partial f} = -\\frac{40 \\cdot 3}{16} = -7{,}5\\). A linha da vazão não muda:

\\[
J = \\begin{bmatrix} 2{,}5 & -7{,}5 \\\\ 1 & 1 \\end{bmatrix}
\\]

b) Para a vazão ficar parada, \\(\\Delta q + \\Delta f = 0\\), ou seja, \\(\\Delta f = -\\Delta q\\). Na linha da temperatura:

\\[
2{,}5 \\, \\Delta q - 7{,}5 \\, \\Delta f = 2{,}5 \\, \\Delta q + 7{,}5 \\, \\Delta q = 10 \\, \\Delta q = -1
\\]

Então \\(\\Delta q = -0{,}1\\) e \\(\\Delta f = 0{,}1\\): feche um pouco a quente e abra o mesmo tanto a fria. Conferindo, \\(T = \\frac{60 \\cdot 2{,}9 + 20 \\cdot 1{,}1}{4} = 49\\).
{% end %}

**3.** Dê um passo de gradient descent em \\(W\\), só nele, na rede da aula, com \\(\\eta = 0{,}01\\). Refaça a ida com o exemplo 1. A loss caiu?

{% solution() %}
O passo é \\(W - \\eta \\frac{\\partial L}{\\partial W}\\):

\\[
\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} - 0{,}01 \\begin{bmatrix} -2 & -4 \\\\ 4 & 8 \\end{bmatrix} = \\begin{bmatrix} 1{,}02 & 2{,}04 \\\\ 2{,}96 & -1{,}08 \\end{bmatrix}
\\]

A ida com \\(\\mathbf{x} = (1; \\; 2)\\):

\\[
\\mathbf{z} = \\begin{bmatrix} 1{,}02 \\cdot 1 + 2{,}04 \\cdot 2 - 1 \\\\ 2{,}96 \\cdot 1 - 1{,}08 \\cdot 2 + 0 \\end{bmatrix} = \\begin{bmatrix} 4{,}1 \\\\ 0{,}8 \\end{bmatrix}
\\]

Os dois são positivos, e \\(\\mathbf{h} = \\mathbf{z}\\). A saída é \\(\\hat{y} = 1 \\cdot 4{,}1 - 2 \\cdot 0{,}8 = 2{,}5\\), e a loss é \\((2{,}5 - 3)^2 = 0{,}25\\). Caiu de 1 para 0,25.
{% end %}

**4.** Uma camada tem 784 entradas e 128 neurônios e recebe um batch de 32 exemplos.  
a) Quais são os formatos de \\(X\\), de \\(\\Delta\\) e de \\(\\Delta^{\\top}X\\)?  
b) Para um exemplo só, quantos números teria o jacobiano de \\(\\mathbf{z}\\) em relação aos pesos? Quantas multiplicações pede \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\)?

{% solution() %}
a) \\(X\\) tem um exemplo por linha e uma entrada por coluna, \\(32 \\times 784\\). \\(\\Delta\\) tem um exemplo por linha e um neurônio por coluna, \\(32 \\times 128\\). No produto, \\((128 \\times 32)(32 \\times 784) \\rightarrow (128 \\times 784)\\). É o formato de \\(W\\), e o 32 some no meio.

b) São \\(128 \\cdot 784 = 100.352\\) pesos. O jacobiano teria 128 linhas e 100.352 colunas, \\(128 \\cdot 100.352 = 12.845.056\\) números. O produto \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) pede uma multiplicação por peso, 100.352.
{% end %}

**5.** Um classificador de três classes calcula as notas \\(\\mathbf{z} = W\\mathbf{x}\\) e termina em softmax e cross-entropy. Para a entrada \\(\\mathbf{x} = (1; \\; 2)\\), as notas saíram 2, 1 e −1, as da aula 12, com probabilidades 0,705, 0,259 e 0,035, e a classe certa é a primeira. Calcule \\(\\boldsymbol{\\delta}\\) e \\(\\frac{\\partial L}{\\partial W}\\). Para que lado o gradient descent leva a primeira linha de \\(W\\)?

{% solution() %}
Com softmax e cross-entropy, \\(\\boldsymbol{\\delta} = \\mathbf{p} - \\mathbf{y} = (-0{,}295; \\; 0{,}259; \\; 0{,}035)\\). O gradiente dos pesos é \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\), com \\((3 \\times 1)(1 \\times 2) \\rightarrow (3 \\times 2)\\):

\\[
\\frac{\\partial L}{\\partial W} = \\begin{bmatrix} -0{,}295 \\\\ 0{,}259 \\\\ 0{,}035 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\end{bmatrix} = \\begin{bmatrix} -0{,}295 & -0{,}59 \\\\ 0{,}259 & 0{,}518 \\\\ 0{,}035 & 0{,}07 \\end{bmatrix}
\\]

Cada linha do gradiente é um múltiplo de \\(\\mathbf{x}\\). O gradient descent subtrai \\(\\eta\\) vezes essa tabela, e a linha da classe certa ganha \\(0{,}295 \\, \\eta \\, \\mathbf{x}\\). Ela fica mais alinhada com a entrada, e a nota da classe certa sobe. As outras duas linhas perdem um pouco de \\(\\mathbf{x}\\).

Como cada classe tem a própria linha de pesos, as notas obedecem ao empurrão da aula 12. A mudança delas é \\(-\\eta \\, \\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\mathbf{x}\\), e \\(\\mathbf{x}^{\\top}\\mathbf{x} = 1 + 4 = 5\\). Dá \\(-5\\eta \\, \\boldsymbol{\\delta} = \\eta \\, (1{,}475; \\; -1{,}295; \\; -0{,}175)\\): a nota certa sobe, e as outras duas descem.
{% end %}

**6.** Troque a ReLU da rede da aula pela sigmoid, zere o viés e use a entrada \\(\\mathbf{x} = (0; \\; 0)\\), com resposta \\(y = 0{,}5\\). Calcule a ida, o \\(\\boldsymbol{\\delta}\\) da camada e os gradientes de \\(W\\) e de \\(\\mathbf{b}\\). O que a camada aprende com esse exemplo?

{% solution() %}
Ida: \\(\\mathbf{z} = (0; \\; 0)\\), \\(\\mathbf{h} = (\\sigma(0); \\; \\sigma(0)) = (0{,}5; \\; 0{,}5)\\) e \\(\\hat{y} = 1 \\cdot 0{,}5 - 2 \\cdot 0{,}5 = -0{,}5\\).

Volta: \\(\\boldsymbol{\\delta}\_2 = 2 \\cdot (-0{,}5 - 0{,}5) = -2\\), e \\(\\mathbf{v} \\, \\boldsymbol{\\delta}\_2 = (-2; \\; 4)\\). A derivada da sigmoid é \\(\\sigma(z)(1 - \\sigma(z)) = 0{,}5 \\cdot 0{,}5 = 0{,}25\\) nos dois neurônios:

\\[
\\boldsymbol{\\delta} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} \\odot \\begin{bmatrix} 0{,}25 \\\\ 0{,}25 \\end{bmatrix} = \\begin{bmatrix} -0{,}5 \\\\ 1 \\end{bmatrix}
\\]

O gradiente de \\(W\\) é \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\), e com \\(\\mathbf{x}\\) zerado os quatro produtos dão zero. O gradiente de \\(\\mathbf{b}\\) é o próprio \\(\\boldsymbol{\\delta}\\). Com esse exemplo, só o viés aprende.
{% end %}

**7.** Um colega calculou o gradiente de \\(W\\) com `np.outer(x, delta)`. Na rede da aula, que matriz ele obtém? Por que conferir o formato não acusa o erro? O que acusaria?

{% solution() %}
Ele calculou \\(\\mathbf{x}\\boldsymbol{\\delta}^{\\top}\\), a transposta do gradiente certo:

\\[
\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\begin{bmatrix} -2 & 4 \\end{bmatrix} = \\begin{bmatrix} -2 & 4 \\\\ -4 & 8 \\end{bmatrix}
\\]

Como \\(W\\) é quadrada, as duas matrizes têm o mesmo formato, e o código roda sem reclamar. Em uma camada com 784 entradas e 128 neurônios, os formatos seriam \\(784 \\times 128\\) e \\(128 \\times 784\\), e o passo de gradient descent daria erro. O gradient checking acusa: para \\(W\_{12}\\), o empurrão da aula mediu −3,996, e a matriz do colega diz 4.
{% end %}

**8.** Uma conexão residual, a da aula 9, soma a entrada da camada à saída dela: \\(\\mathbf{h} = \\mathbf{x} + W\\mathbf{x}\\).  
a) Qual é o jacobiano de \\(\\mathbf{h}\\) em relação a \\(\\mathbf{x}\\)?  
b) Se o gradiente da loss em relação a \\(\\mathbf{h}\\) é \\(\\boldsymbol{\\delta} = (-2; \\; 4)\\), quanto é em relação a \\(\\mathbf{x}\\), com o \\(W\\) da aula?  
c) O que sobra desse gradiente se todos os pesos forem muito pequenos?

{% solution() %}
a) A identidade devolve o vetor que recebeu, então \\(\\mathbf{h} = I\\mathbf{x} + W\\mathbf{x} = (I + W)\\mathbf{x}\\). É uma camada com a matriz \\(I + W\\), e o jacobiano é ela.

b) A volta usa a transposta: \\((I + W)^{\\top}\\boldsymbol{\\delta} = \\boldsymbol{\\delta} + W^{\\top}\\boldsymbol{\\delta}\\). O segundo termo é o \\((10; \\; -8)\\) da aula:

\\[
\\frac{\\partial L}{\\partial \\mathbf{x}} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} + \\begin{bmatrix} 10 \\\\ -8 \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ -4 \\end{bmatrix}
\\]

c) O termo \\(W^{\\top}\\boldsymbol{\\delta}\\) fica perto de zero, mas o \\(\\boldsymbol{\\delta}\\) chega inteiro pelo caminho direto. É o \\(1 + f^{\\prime}(x)\\) da aula 9 em formato de matriz, com a identidade no papel do 1. Os transformers da próxima aula têm conexões assim em todos os blocos.
{% end %}
