+++
title = "Autovalores e autovetores"
description = "Quase toda seta gira quando uma matriz age sobre ela. As que não giram contam o que acontece depois de cem aplicações."
date = "2026-12-24"
weight = 21
slug = "autovalores-e-autovetores"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-eigenvalues"
math = true
toc = true
+++

# Duas estações de bicicleta

Uma cidade tem 300 bicicletas de aluguel e duas estações, Centro e Parque. A cada dia, 10% das que amanheceram no Centro terminam no Parque, e 20% das que amanheceram no Parque terminam no Centro. Os números são inventados. No dia 0, as 300 estão no Centro.

No dia 1, o Centro fica com 90% de 300, que dá 270, e o Parque recebe 30. No dia 2, o Centro guarda \\(0{,}9 \\cdot 270 = 243\\), ganha \\(0{,}2 \\cdot 30 = 6\\) e fica com 249. Seguindo adiante, sem ligar para as frações de bicicleta:

| Dia | Centro | Parque | Centro − 200 |
|---|---|---|---|
| 0 | 300 | 0 | 100 |
| 1 | 270 | 30 | 70 |
| 2 | 249 | 51 | 49 |
| 3 | 234,3 | 65,7 | 34,3 |
| 10 | 202,8 | 97,2 | 2,8 |
| 30 | 200,002 | 99,998 | 0,002 |

A divisão se acomoda em 200 e 100, dois terços e um terço. E a distância até lá encolhe sempre na mesma proporção: 100, 70, 49, 34,3, cada número 0,7 vezes o anterior. Nem o 200 nem o 0,7 aparecem na regra. Os dois estão guardados na matriz dela.

A matriz funciona como as da aula 16: cada linha calcula uma saída, aqui o total de uma estação no dia seguinte. Com as bicicletas no vetor \\(\\mathbf{x} = (x\_1; \\; x\_2)\\), Centro e Parque, o dia seguinte é \\(B\\mathbf{x}\\):

\\[
B = \\begin{bmatrix} 0{,}9 & 0{,}2 \\\\ 0{,}1 & 0{,}8 \\end{bmatrix}
\\]

A primeira linha diz que o Centro de amanhã é 0,9 do Centro de hoje mais 0,2 do Parque de hoje.

# Quase toda seta gira

Para as contas ficarem limpas, troco por um instante de matriz:

\\[
A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

Na aula 20, uma matriz levava cada seta do plano para outro lugar. Esta leva \\((1; \\; 0)\\) em \\((2; \\; 1)\\): a seta era horizontal e saiu inclinada. Com duas outras setas acontece algo diferente:

\\[
A \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 + 1 \\\\ 1 + 2 \\end{bmatrix} = 3 \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}
\\qquad
A \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} 2 - 1 \\\\ 1 - 2 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}
\\]

A primeira ficou três vezes mais comprida sem girar. A segunda nem se mexeu.

Uma seta que a matriz estica ou encolhe sem tirar da reta dela é um **autovetor** da matriz, e o número que a multiplica é o **autovalor**:

\\[
A\\mathbf{v} = \\lambda \\mathbf{v}
\\]

Lê-se "A vezes v é igual a lambda vezes v". À esquerda há uma matriz vezes um vetor, e à direita um número vezes o mesmo vetor. Para esse vetor, a matriz inteira faz o serviço de um número só. A letra \\(\\lambda\\) é a da regularização da aula 5, em outro uso. Em inglês, *eigenvector* e *eigenvalue*.

A matriz \\(A\\) tem, então, o autovetor \\((1; \\; 1)\\), com autovalor 3, e o autovetor \\((1; \\; -1)\\), com autovalor 1. Qualquer múltiplo de um autovetor também é autovetor, porque a matriz preserva a reta inteira: \\(A\\) leva \\((2; \\; 2)\\) em \\((6; \\; 6)\\). O vetor zero não conta, já que \\(A\\mathbf{0} = \\lambda\\mathbf{0}\\) vale para qualquer \\(\\lambda\\). Com autovalor negativo, a seta passa para o lado oposto da mesma reta.

{{ result_chart(id="direcoes", title="Uma seta e o que a matriz faz com ela", description="Figura interativa: uma seta v, que se arrasta, e a seta Av, para a matriz de linhas (2; 1) e (1; 2). Com v = (1; 0), Av = (2; 1), girada 26,6 graus. Com v = (1; 1), Av = (3; 3), na mesma reta.") }}

Arraste a ponta de \\(\\mathbf{v}\\) e acompanhe o ângulo entre as duas setas. Ele só fecha em duas retas. Depois troque de matriz: a das bicicletas também tem duas retas, fora do ângulo reto, e o giro de 90° não tem nenhuma.

{{ lesson_video(name="direcoes-que-ficam", title="Animação: as direções que ficam", caption="Dezesseis setas em círculo passam pela matriz A. Só as que estão sobre as retas de (1; 1) e de (1; −1) não giram.") }}

# Como achar essas direções

Testar setas no olho só funciona em matrizes pequenas. O caminho geral sai da definição. A identidade \\(I\\) da aula 16 devolve o vetor intacto, então \\(\\lambda\\mathbf{v} = \\lambda I\\mathbf{v}\\):

\\[
\\begin{aligned}
A\\mathbf{v} &= \\lambda I\\mathbf{v} \\\\
A\\mathbf{v} - \\lambda I\\mathbf{v} &= \\mathbf{0} && \\text{passa tudo para a esquerda} \\\\
(A - \\lambda I)\\mathbf{v} &= \\mathbf{0} && \\text{põe } \\mathbf{v} \\text{ em evidência}
\\end{aligned}
\\]

\\(A - \\lambda I\\) é a matriz \\(A\\) com \\(\\lambda\\) subtraído só na diagonal. Procuramos um vetor diferente de zero que ela mande para o zero. Na aula 20, só faziam isso as matrizes que achatam o plano, de determinante zero. Os autovalores são os valores de \\(\\lambda\\) que zeram o determinante de \\(A - \\lambda I\\):

\\[
\\det \\begin{bmatrix} 2 - \\lambda & 1 \\\\ 1 & 2 - \\lambda \\end{bmatrix} = (2 - \\lambda)^2 - 1 \\cdot 1 = 0
\\]

Então \\((2 - \\lambda)^2 = 1\\), e um número cujo quadrado é 1 só pode ser 1 ou −1. Se \\(2 - \\lambda = 1\\), \\(\\lambda = 1\\). Se \\(2 - \\lambda = -1\\), \\(\\lambda = 3\\).

O autovetor sai de \\((A - \\lambda I)\\mathbf{v} = \\mathbf{0}\\) com o número no lugar de \\(\\lambda\\). Com \\(\\lambda = 3\\), a matriz \\(A - 3I\\) tem linhas \\((-1; \\; 1)\\) e \\((1; \\; -1)\\). A primeira diz \\(-v\_1 + v\_2 = 0\\), ou \\(v\_2 = v\_1\\), e a segunda repete isso com os sinais trocados. O representante mais simples é \\((1; \\; 1)\\). Com \\(\\lambda = 1\\), as duas linhas de \\(A - I\\) são \\((1; \\; 1)\\), a equação é \\(v\_1 + v\_2 = 0\\), e sai \\((1; \\; -1)\\).

## De volta às bicicletas

A mesma receita na matriz \\(B\\):

\\[
\\begin{aligned}
\\det(B - \\lambda I) &= (0{,}9 - \\lambda)(0{,}8 - \\lambda) - 0{,}2 \\cdot 0{,}1 \\\\
&= 0{,}72 - 0{,}9\\lambda - 0{,}8\\lambda + \\lambda^2 - 0{,}02 \\\\
&= \\lambda^2 - 1{,}7\\lambda + 0{,}7
\\end{aligned}
\\]

Agora o quadrado não vem pronto, e o jeito é fabricar um, o que se chama **completar o quadrado**. Abra \\((\\lambda - 0{,}85)^2\\) como na aula 3: dá \\(\\lambda^2 - 1{,}7\\lambda + 0{,}7225\\). Escolhi 0,85 por ser a metade de 1,7, para o termo do meio sair igual ao nosso, e \\(0{,}85^2 = 0{,}7225\\). Os dois primeiros termos batem, então \\(\\lambda^2 - 1{,}7\\lambda\\) é o mesmo que \\((\\lambda - 0{,}85)^2 - 0{,}7225\\). Faça essa troca na equação:

\\[
\\begin{aligned}
\\lambda^2 - 1{,}7\\lambda + 0{,}7 &= 0 \\\\
(\\lambda - 0{,}85)^2 - 0{,}7225 + 0{,}7 &= 0 \\\\
(\\lambda - 0{,}85)^2 &= 0{,}0225 && \\text{pois } 0{,}7225 - 0{,}7 = 0{,}0225 \\\\
\\lambda - 0{,}85 &= 0{,}15 \\text{ ou } -0{,}15 && \\text{porque } 0{,}15^2 = 0{,}0225 \\\\
\\lambda &= 1 \\text{ ou } 0{,}7
\\end{aligned}
\\]

Aí está o 0,7 da tabela. Com \\(\\lambda = 1\\), a primeira linha de \\(B - I\\) dá \\(-0{,}1 v\_1 + 0{,}2 v\_2 = 0\\), ou \\(v\_1 = 2 v\_2\\): o vetor \\((2; \\; 1)\\). Com \\(\\lambda = 0{,}7\\), a de \\(B - 0{,}7 I\\) dá \\(0{,}2 v\_1 + 0{,}2 v\_2 = 0\\): o vetor \\((1; \\; -1)\\). Conferindo, \\(B\\) leva \\((2; \\; 1)\\) em \\((1{,}8 + 0{,}2; \\; 0{,}2 + 0{,}8) = (2; \\; 1)\\), e \\((1; \\; -1)\\) em \\((0{,}9 - 0{,}2; \\; 0{,}1 - 0{,}8) = (0{,}7; \\; -0{,}7)\\).

O autovetor de autovalor 1 é a divisão que não muda de um dia para o outro: 200 e 100. Saem 20 do Centro (10% de 200) e chegam 20 do Parque (20% de 100).

# Cem dias em uma conta

Com os autovetores, multiplicações de matriz viram potências de números. Escreva o ponto de partida como uma mistura deles, a combinação linear da aula 13:

\\[
\\begin{bmatrix} 300 \\\\ 0 \\end{bmatrix} = 100 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 100 \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}
\\]

Uma matriz respeita somas e múltiplos (aula 16), então \\(B\\) age em cada parcela separadamente, e em cada uma só multiplica pelo autovalor: a primeira por 1 e a segunda por 0,7, todo dia. Depois de \\(n\\) dias,

\\[
B^n \\mathbf{x} = 100 \\cdot 1^n \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 100 \\cdot 0{,}7^n \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} 200 + 100 \\cdot 0{,}7^n \\\\ 100 - 100 \\cdot 0{,}7^n \\end{bmatrix}
\\]

em que \\(B^n\\) é \\(B\\) aplicada \\(n\\) vezes. Com \\(n = 3\\), \\(0{,}7^3 = 0{,}343\\) e sai \\((234{,}3; \\; 65{,}7)\\), a linha do dia 3. Com \\(n = 100\\), \\(0{,}7^{100}\\) é da ordem de \\(10^{-16}\\).

A parcela de autovalor 1 é o equilíbrio. A de autovalor 0,7 é a distância até ele, que perde 30% por dia. Outro começo muda só o tamanho da segunda parcela.

{{ result_chart(id="estacoes", title="As duas estações, dia após dia", description="Figura interativa: o ponto (bicicletas no Centro; bicicletas no Parque) anda sobre a reta das 300 bicicletas. Partindo de (300; 0), passa por (270; 30), (249; 51) e (234,3; 65,7) e se aproxima de (200; 100), sobre a reta do autovetor (2; 1). A distância até lá é multiplicada por 0,7 a cada dia.") }}

Avance alguns dias e mude o ponto de partida. Cada pulo mede 0,7 do anterior, e todo começo termina no cruzamento com a reta do autovetor \\((2; \\; 1)\\).

## O maior autovalor, sem equação

Em \\(A\\), cada aplicação triplica a parcela na direção \\((1; \\; 1)\\) e deixa a outra como está. Depois de dez, a primeira pesa \\(3^{10} = 59.049\\) vezes mais, e a seta está deitada sobre a reta de \\((1; \\; 1)\\). Para os números não crescerem, divide-se o vetor pela norma (aula 13) a cada passo. Multiplicar, normalizar e repetir é a **power iteration**:

```python
import numpy as np

A = np.array([[2.0, 1.0], [1.0, 2.0]])
v = np.array([1.0, 0.0])
for step in range(6):
    v = A @ v                   # apply the matrix
    v = v / np.linalg.norm(v)   # back to length 1
    print(step + 1, v.round(3))

print((v @ A @ v).round(4))     # estimate of the largest eigenvalue
```

```
1 [0.894 0.447]
2 [0.781 0.625]
3 [0.733 0.68 ]
4 [0.716 0.698]
5 [0.71  0.704]
6 [0.708 0.706]
3.0
```

A seta vai para \\((0{,}707; \\; 0{,}707)\\), que é \\((1; \\; 1)\\) com norma 1. A última linha calcula \\(\\mathbf{v} \\cdot A\\mathbf{v}\\), que devolve \\(\\lambda\\) quando \\(\\mathbf{v}\\) é um autovetor de norma 1. O método só multiplica, e por isso serve para matrizes enormes.

"Maior", aqui, é em tamanho, sem olhar o sinal. Se os autovalores fossem −3 e 2, o método ficaria com o −3, e a seta trocaria de lado a cada passo. Ele também precisa que um autovalor ganhe de todos os outros em tamanho, e que o ponto de partida tenha alguma parcela na direção dele. Um vetor sorteado quase sempre tem.

# Explodir ou sumir

Cem aplicações multiplicam cada parcela por \\(\\lambda^{100}\\). Com \\(\\lambda = 1{,}1\\), dá perto de 13.781. Com \\(\\lambda = 0{,}9\\), perto de 0,0000266. São o exploding gradient e o vanishing gradient da aula 9, agora com um autovalor no papel de cada fator.

As redes recorrentes vivem esse problema. Elas leem uma sequência item por item com a mesma matriz de pesos \\(W\\) em todos os passos, o "peso usado duas vezes" da aula 12. No backpropagation da aula 18, cada passo para trás multiplica o gradiente por \\(W^{\\top}\\) e pela derivada da ativação, que deixo de fora. A transposta tem os mesmos autovalores de \\(W\\), porque transpor não muda a diagonal nem o determinante (em uma matriz 2 por 2, \\(ad - bc\\) vira \\(ad - cb\\)). Se o maior autovalor, em valor absoluto, fica abaixo de 1, o gradiente que vem dos itens distantes some. Acima de 1, ele pode explodir. A análise está em Pascanu, Mikolov e Bengio (2013), "On the difficulty of training recurrent neural networks", ICML, o paper do gradient clipping da aula 13.

A conta vale para a mesma matriz repetida. Em uma rede comum cada camada tem a sua, e os autovalores de um produto de matrizes diferentes não são o produto dos autovalores de cada uma. A ferramenta para esse caso é o valor singular, da próxima aula.

# Matrizes simétricas

A matriz \\(A\\) é igual à sua transposta. Matrizes assim são **simétricas**, e os autovetores delas têm uma propriedade a mais. Os de \\(A\\), \\((1; \\; 1)\\) e \\((1; \\; -1)\\), têm produto interno \\(1 \\cdot 1 + 1 \\cdot (-1) = 0\\): são perpendiculares (aula 15). Em toda matriz simétrica dá para escolher um autovetor para cada dimensão, todos perpendiculares entre si (é o teorema espectral, que fica sem demonstração). A matriz das bicicletas não é simétrica, e nela \\((2; \\; 1) \\cdot (1; \\; -1) = 1\\).

Com autovetores perpendiculares monta-se uma matriz ortogonal (aula 20). Divida cada um pela norma, \\(\\sqrt{2}\\), e ponha os dois como colunas de \\(Q\\). Os autovalores vão, na mesma ordem, para a diagonal de \\(\\Lambda\\), o lambda maiúsculo:

\\[
Q = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}
\\qquad
\\Lambda = \\begin{bmatrix} 3 & 0 \\\\ 0 & 1 \\end{bmatrix}
\\qquad
A = Q \\Lambda Q^{\\top}
\\]

Da direita para a esquerda: \\(Q^{\\top}\\mathbf{x}\\) mede \\(\\mathbf{x}\\) ao longo de cada autovetor, \\(\\Lambda\\) multiplica cada medida pelo autovalor, e \\(Q\\) remonta o vetor. Conferindo, com \\(\\Lambda Q^{\\top}\\) calculada primeiro:

\\[
Q (\\Lambda Q^{\\top}) = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 3 & 3 \\\\ 1 & -1 \\end{bmatrix} = \\frac{1}{2} \\begin{bmatrix} 4 & 2 \\\\ 2 & 4 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

Vista dos eixos certos, uma matriz simétrica só estica. No NumPy, quem calcula os autovalores e a \\(Q\\) de uma matriz simétrica é a `np.linalg.eigh`.

## Nem toda matriz tem

O giro de 90° da aula 20, de linhas \\((0; \\; -1)\\) e \\((1; \\; 0)\\), tira todas as setas das suas retas. A álgebra concorda: o determinante de \\(R - \\lambda I\\) é \\(\\lambda^2 + 1\\), e \\(\\lambda^2 = -1\\) não tem solução entre os números deste curso. Existem números inventados para isso, os complexos, e é com eles que o NumPy responde se você pedir os autovalores de um giro. Já o cisalhamento de linhas \\((1; \\; 1)\\) e \\((0; \\; 1)\\) só mantém a reta horizontal, e nem os complexos lhe dão uma segunda direção. Matrizes assim são chamadas de defectivas.

# A hessiana e a ravina

Na aula 10, \\(f^{\\prime\\prime}\\) media o quanto a tigela era fechada, e a learning rate tinha de ficar abaixo de \\(2 / f^{\\prime\\prime}\\). Com dois parâmetros, cada derivada parcial da aula 11 pode ser derivada de novo em relação a cada variável. Para

\\[
L(x, y) = x^2 + xy + y^2
\\]

as derivadas parciais são \\(2x + y\\) e \\(x + 2y\\). Derivando a primeira em \\(x\\) e em \\(y\\), saem 2 e 1. A segunda dá 1 e 2. A tabela desses quatro números é a **hessiana** (*Hessian*):

\\[
H = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

O número da linha 1, coluna 2 escreve-se \\(\\frac{\\partial^2 L}{\\partial x \\, \\partial y}\\), e lê-se "derivada segunda de L em relação a x e a y". Em funções suaves como esta, a ordem das derivadas não muda o resultado, e a hessiana é simétrica. Esta é a matriz \\(A\\), de propósito.

Os autovalores são curvaturas. Saindo do fundo, em \\((0; \\; 0)\\), na direção \\((1; \\; 1)\\), a loss no ponto \\((s; \\; s)\\) vale \\(s^2 + s \\cdot s + s^2 = 3s^2\\). Na direção \\((1; \\; -1)\\), no ponto \\((s; \\; -s)\\), vale \\(s^2 - s^2 + s^2 = s^2\\). Esses coeficientes ainda não são as curvaturas, porque \\(s\\) não é a distância andada. Por Pitágoras, os dois pontos estão a \\(t = s\\sqrt{2}\\) do fundo, e \\(s^2 = t^2/2\\). Em termos de \\(t\\), a loss vale \\(1{,}5t^2\\) na primeira direção e \\(0{,}5t^2\\) na segunda, e as derivadas segundas são 3 e 1, os autovalores. A mesma distância custa três vezes mais em uma direção do que na outra, e as curvas de nível são elipses com os eixos sobre os autovetores.

O gradiente desta loss é \\(H\\mathbf{w}\\), com \\(\\mathbf{w} = (x; \\; y)\\), e o passo do gradient descent troca \\(\\mathbf{w}\\) por \\(\\mathbf{w} - \\eta H \\mathbf{w}\\). É a mesma matriz em todo passo, como nas bicicletas. Em um autovetor de \\(H\\), o passo dá

\\[
\\mathbf{v} - \\eta H \\mathbf{v} = \\mathbf{v} - \\eta \\lambda \\mathbf{v} = (1 - \\eta\\lambda)\\mathbf{v}
\\]

Cada parcela de \\(\\mathbf{w}\\) é multiplicada por \\(1 - \\eta\\lambda\\) a cada passo, e encolhe se esse fator fica entre −1 e 1. Com \\(\\eta\\) e \\(\\lambda\\) positivos, ele já é menor que 1. Falta \\(1 - \\eta\\lambda > -1\\), isto é, \\(\\eta\\lambda < 2\\). O maior autovalor é o que aperta:

\\[
\\eta < \\frac{2}{\\lambda\_{\\max}}
\\]

É o \\(2 / f^{\\prime\\prime}\\) da aula 10, com a maior curvatura no lugar de \\(f^{\\prime\\prime}\\). Aqui dá \\(2/3\\). Com \\(\\eta = 0{,}5\\), os fatores são \\(1 - 0{,}5 \\cdot 3 = -0{,}5\\) e \\(1 - 0{,}5 \\cdot 1 = 0{,}5\\). Com \\(\\eta = 0{,}7\\), o primeiro vira −1,1 e o treino diverge na direção íngreme, enquanto a outra continua convergindo.

{{ result_chart(id="ravina-eixos", title="Os eixos da ravina", description="Figura interativa: curvas de nível de L = x² + c·xy + y², os autovetores da hessiana como eixos e 30 passos de gradient descent a partir de (−3; 1). Com c = 1 as curvaturas são 3 e 1, e o limite da learning rate é 0,67. Com learning rate 0,5, os fatores por passo são −0,5 e 0,5. Acima do limite, o caminho escapa pelo eixo íngreme.") }}

Suba a learning rate até passar do limite e veja por qual eixo o caminho escapa. Depois volte a learning rate para 0,3 e aumente \\(c\\): a tigela vira ravina, e o avanço pelo fundo fica lento.

## O número de condição

Em uma tigela, todos os autovalores são positivos, e a razão \\(\\kappa = \\lambda\_{\\max} / \\lambda\_{\\min}\\) é o **número de condição** (a letra é o kappa grego). Uma tigela redonda tem \\(\\kappa = 1\\). A ravina da figura da aula 11 era \\(L = \\frac{1}{2}(x^2 + k y^2)\\), com alongamento \\(k\\). A hessiana dela é diagonal, com 1 e \\(k\\), e \\(\\kappa = k\\). Com \\(k = 20\\) e a melhor learning rate fixa, \\(2/21\\), os fatores são \\(19/21\\) e \\(-19/21\\), e \\((19/21)^{30} \\approx 0{,}05\\): os 5% que faltavam depois de 30 passos.

Nos aluguéis da aula 11, a hessiana do MSE tem autovalores perto de 6.635 e 0,18 (calculei com a `eigh`), e \\(\\kappa\\) passa de 37 mil. O maior impõe \\(\\eta < 2 / 6.635 \\approx 0{,}0003\\). Com \\(\\eta = 0{,}0001\\), a direção plana encolhe por 0,999982 a cada passo, e depois de 100 mil passos ainda sobram 17% da distância: era o \\(b\\) parado em 381. Normalizar a área derruba \\(\\kappa\\) para 2,9.

## Em redes de verdade

Ninguém monta a hessiana de uma rede, que teria uma linha por parâmetro. Mas a power iteration só precisa do produto \\(H\\mathbf{v}\\), que os frameworks calculam sem montar \\(H\\). Foi com esses produtos que Cohen, Kaur, Li, Kolter e Talwalkar (2021), em "Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability", ICLR, mediram o \\(\\lambda\_{\\max}\\) de redes treinadas com gradient descent sem mini-batches: ele subia até \\(2/\\eta\\) e ficava oscilando logo acima.

A regra \\(\\eta < 2 / \\lambda\_{\\max}\\) só é exata em tigelas como a do exemplo. Na loss de uma rede a hessiana muda de ponto para ponto, e pode ter autovalores negativos, em direções nas quais o relevo se curva para baixo, como no ponto de sela da aula 11.

# Onde as pessoas tropeçam

O erro mais comum é tratar o autovetor como uma seta específica. Ele é uma direção: \\((1; \\; 1)\\), \\((2; \\; 2)\\) e \\((-0{,}707; \\; -0{,}707)\\) são o mesmo autovetor. As bibliotecas devolvem o de norma 1, com um sinal que pode variar, e o entregam em uma coluna, não em uma linha.

O segundo é subtrair \\(\\lambda\\) de todas as entradas. Em \\(A - \\lambda I\\), só a diagonal muda.

O último é esperar autovetores perpendiculares de qualquer matriz. Essa garantia é das simétricas. A das bicicletas tem dois que não são perpendiculares, o cisalhamento tem um só e o giro não tem nenhum.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\) | a matriz só estica ou encolhe \\(\\mathbf{v}\\), sem tirá-lo da reta |
| autovetor | a direção que a matriz mantém; qualquer múltiplo diferente de zero serve |
| autovalor \\(\\lambda\\) | por quanto essa direção é multiplicada |
| \\(\\det(A - \\lambda I) = 0\\) | a equação que dá os autovalores |
| \\(A^n\\mathbf{v} = \\lambda^n\\mathbf{v}\\) | aplicar \\(n\\) vezes eleva o autovalor a \\(n\\) |
| power iteration | multiplicar e normalizar até sobrar a direção do autovalor de maior tamanho |
| \\(A = Q\\Lambda Q^{\\top}\\) | matriz simétrica: autovetores perpendiculares em \\(Q\\), autovalores em \\(\\Lambda\\) |
| hessiana \\(H\\) | tabela das derivadas segundas; os autovalores são curvaturas |
| \\(\\eta < 2 / \\lambda\_{\\max}\\) | limite da learning rate em uma tigela |
| \\(\\kappa = \\lambda\_{\\max} / \\lambda\_{\\min}\\) | número de condição: quanto o vale é alongado |

# Exercícios

**1.** Para a matriz de linhas \\((4; \\; 1)\\) e \\((2; \\; 3)\\), teste os vetores \\((1; \\; 1)\\), \\((1; \\; -2)\\) e \\((1; \\; 0)\\). Quais são autovetores, e com que autovalor?

{% solution() %}
\\((1; \\; 1)\\) vai em \\((4 + 1; \\; 2 + 3) = (5; \\; 5)\\): autovetor, com autovalor 5.  
\\((1; \\; -2)\\) vai em \\((4 - 2; \\; 2 - 6) = (2; \\; -4) = 2 \\cdot (1; \\; -2)\\): autovetor, com autovalor 2.  
\\((1; \\; 0)\\) vai em \\((4; \\; 2)\\), que não é múltiplo de \\((1; \\; 0)\\): não é autovetor.
{% end %}

**2.** Sem montar equação, diga quais são os autovetores e os autovalores da matriz diagonal de linhas \\((2; \\; 0)\\) e \\((0; \\; 5)\\).

{% solution() %}
Ela leva \\((1; \\; 0)\\) em \\((2; \\; 0)\\) e \\((0; \\; 1)\\) em \\((0; \\; 5)\\). Os autovetores são os dois eixos, com autovalores 2 e 5. Em uma matriz diagonal, os autovalores estão à vista, na diagonal. É por isso que a \\(\\Lambda\\) da aula é diagonal.
{% end %}

**3.** Ache os autovalores da matriz de linhas \\((1; \\; 2)\\) e \\((3; \\; 2)\\), completando o quadrado. O que o autovalor negativo faz com o autovetor \\((1; \\; -1)\\)?

{% solution() %}
\\[
\\begin{aligned}
(1 - \\lambda)(2 - \\lambda) - 2 \\cdot 3 &= 0 \\\\
\\lambda^2 - 3\\lambda - 4 &= 0 \\\\
(\\lambda - 1{,}5)^2 - 2{,}25 - 4 &= 0 \\\\
(\\lambda - 1{,}5)^2 &= 6{,}25 \\\\
\\lambda - 1{,}5 &= 2{,}5 \\text{ ou } -2{,}5 \\\\
\\lambda &= 4 \\text{ ou } -1
\\end{aligned}
\\]

A matriz leva \\((1; \\; -1)\\) em \\((1 - 2; \\; 3 - 2) = (-1; \\; 1)\\). A seta virou para o lado oposto e ficou na mesma reta.
{% end %}

**4.** Em outra cidade, com 400 bicicletas, 30% das que estão na estação 1 vão para a 2 a cada dia, e 10% das que estão na 2 vão para a 1. Ache os autovalores e o equilíbrio.

{% solution() %}
A matriz tem linhas \\((0{,}7; \\; 0{,}1)\\) e \\((0{,}3; \\; 0{,}9)\\).

\\[
\\begin{aligned}
(0{,}7 - \\lambda)(0{,}9 - \\lambda) - 0{,}1 \\cdot 0{,}3 &= 0 \\\\
\\lambda^2 - 1{,}6\\lambda + 0{,}6 &= 0 \\\\
(\\lambda - 0{,}8)^2 - 0{,}64 + 0{,}6 &= 0 \\\\
(\\lambda - 0{,}8)^2 &= 0{,}04 \\\\
\\lambda - 0{,}8 &= 0{,}2 \\text{ ou } -0{,}2 \\\\
\\lambda &= 1 \\text{ ou } 0{,}6
\\end{aligned}
\\]

Para \\(\\lambda = 1\\), a primeira linha da matriz menos \\(I\\) é \\((-0{,}3; \\; 0{,}1)\\): \\(v\_2 = 3v\_1\\), o vetor \\((1; \\; 3)\\). Com 400 bicicletas, o equilíbrio é 100 e 300, e a distância até ele é multiplicada por 0,6 a cada dia.
{% end %}

**5.** Calcule \\(A^{10}\\mathbf{x}\\) para \\(\\mathbf{x} = (3; \\; 1)\\) e a matriz \\(A\\) da aula, sem multiplicar matrizes dez vezes.

{% solution() %}
Como mistura dos autovetores, \\((3; \\; 1) = 2 \\cdot (1; \\; 1) + 1 \\cdot (1; \\; -1)\\). A primeira parcela é multiplicada por \\(3^{10} = 59.049\\) e a segunda por \\(1^{10} = 1\\):

\\[
A^{10}\\mathbf{x} = 2 \\cdot 59.049 \\cdot (1; \\; 1) + (1; \\; -1) = (118.099; \\; 118.097)
\\]

As duas componentes são quase iguais: sobrou praticamente só a direção \\((1; \\; 1)\\).
{% end %}

**6.** A matriz de pesos de uma rede recorrente tem autovalores 1,1 e 0,5. O gradiente atravessa 50 passos, multiplicado por ela em cada um (ignore as ativações). O que acontece com cada parcela? E com autovalores 0,9 e 0,5?

{% solution() %}
A parcela do autovalor 1,1 é multiplicada por \\(1{,}1^{50} \\approx 117\\), e a outra por \\(0{,}5^{50} \\approx 9 \\cdot 10^{-16}\\), na prática zero. O gradiente chega grande e quase todo na direção do primeiro autovetor: é o exploding gradient.

Com 0,9 e 0,5, as duas parcelas encolhem, e a rede quase não aprende com o que está 50 passos atrás: é o vanishing gradient.
{% end %}

**7.** Ache a hessiana de \\(L(x, y) = 2x^2 + 2xy + 2y^2\\), os autovalores dela, o limite da learning rate e o número de condição. O que acontece com \\(\\eta = 0{,}4\\)?

{% solution() %}
As derivadas parciais são \\(4x + 2y\\) e \\(2x + 4y\\), e a hessiana tem linhas \\((4; \\; 2)\\) e \\((2; \\; 4)\\). De \\((4 - \\lambda)^2 - 2 \\cdot 2 = 0\\) sai \\(4 - \\lambda = 2\\) ou \\(-2\\), então \\(\\lambda = 2\\) ou \\(\\lambda = 6\\).

O limite é \\(2/6 \\approx 0{,}33\\), e \\(\\kappa = 6/2 = 3\\).

Com \\(\\eta = 0{,}4\\), o fator da direção íngreme é \\(1 - 0{,}4 \\cdot 6 = -1{,}4\\), e o treino diverge, mesmo com a outra direção convergindo (fator \\(1 - 0{,}4 \\cdot 2 = 0{,}2\\)).
{% end %}

**8.** A matriz \\(M\\) de linhas \\((3; \\; 0)\\) e \\((4; \\; 5)\\) não é simétrica. Calcule \\(M^{\\top}M\\) e ache os autovalores e os autovetores dela.

{% solution() %}
\\(M^{\\top}\\) tem linhas \\((3; \\; 4)\\) e \\((0; \\; 5)\\). Linha por coluna, as entradas de \\(M^{\\top}M\\) são \\(9 + 16 = 25\\), \\(0 + 20 = 20\\), \\(0 + 20 = 20\\) e \\(0 + 25 = 25\\): linhas \\((25; \\; 20)\\) e \\((20; \\; 25)\\). Saiu simétrica.

De \\((25 - \\lambda)^2 - 20 \\cdot 20 = 0\\) vem \\(25 - \\lambda = 20\\) ou \\(-20\\), então \\(\\lambda = 5\\) ou \\(\\lambda = 45\\). Com \\(\\lambda = 45\\), a primeira linha é \\((-20; \\; 20)\\): o vetor \\((1; \\; 1)\\). Com \\(\\lambda = 5\\), é \\((20; \\; 20)\\): o vetor \\((1; \\; -1)\\).

Guarde esses números. A transposta de uma matriz vezes a própria matriz é sempre simétrica, e é por aí que a próxima aula decompõe matrizes que não são simétricas, nem quadradas.
{% end %}
