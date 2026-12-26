+++
title = "Matriz vezes vetor"
description = "Uma matriz é uma pilha de somas ponderadas. Como ler Wx + b e contar os parâmetros de uma camada."
date = "2026-12-24"
weight = 16
slug = "matriz-vezes-vetor"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-matrix-vector"
math = true
toc = true
+++

# A lista de compras da padaria

Uma padaria pequena faz pão e bolo. Cada fornada consome uma quantidade fixa de ingredientes. Os números são inventados, para a conta ficar redonda:

| | Uma fornada de pão | Uma fornada de bolo |
|---|---|---|
| Farinha (kg) | 3 | 1 |
| Ovos | 1 | 2 |
| Açúcar (kg) | 0 | 1 |

Amanhã saem 4 fornadas de pão e 2 de bolo. A lista de compras pede uma conta para cada ingrediente:

\\[
\\begin{aligned}
\\text{farinha:}\\quad & 3 \\cdot 4 + 1 \\cdot 2 = 14 \\text{ kg} \\\\
\\text{ovos:}\\quad & 1 \\cdot 4 + 2 \\cdot 2 = 8 \\\\
\\text{açúcar:}\\quad & 0 \\cdot 4 + 1 \\cdot 2 = 2 \\text{ kg}
\\end{aligned}
\\]

As três contas saem do mesmo molde. Cada uma pega uma linha da tabela, multiplica pelos números da encomenda, par a par, e soma. É o produto interno da aula passada. A linha da farinha é o vetor \\((3; \\; 1)\\), a encomenda é o vetor \\((4; \\; 2)\\), e \\((3; \\; 1) \\cdot (4; \\; 2) = 14\\).

Esta aula é sobre fazer vários produtos internos de uma vez, todos com o mesmo vetor. Uma rede neural passa quase o tempo todo nessa conta.

# A tabela vira matriz

Tire os rótulos da tabela e guarde só os números, entre colchetes:

\\[
R = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix}
\\]

Uma grade de números como essa é uma **matriz**. Esta tem 3 linhas e 2 colunas, e o **formato** dela é \\(3 \\times 2\\), "três por dois". As linhas vêm sempre primeiro. Matrizes ganham letra maiúscula, e escolhi \\(R\\) de receitas.

Cada número é localizado com os dois índices da aula 5, primeiro a linha e depois a coluna. O \\(R\_{12} = 1\\) é a farinha (linha 1) de uma fornada de bolo (coluna 2). O \\(R\_{31} = 0\\) diz que esse pão não leva açúcar.

Pela notação da aula 13, \\(\\mathbf{x} \\in \\mathbb{R}^2\\) quer dizer "uma lista de 2 números". Para matrizes, os papers escrevem \\(R \\in \\mathbb{R}^{3 \\times 2}\\): uma grade de números com 3 linhas e 2 colunas.

A encomenda é um vetor. Ao lado de uma matriz, ele se escreve em pé, como coluna:

\\[
\\mathbf{x} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}
\\]

A lista de compras inteira se escreve pondo um ao lado do outro:

\\[
R\\mathbf{x} = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 4 + 1 \\cdot 2 \\\\ 1 \\cdot 4 + 2 \\cdot 2 \\\\ 0 \\cdot 4 + 1 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 14 \\\\ 8 \\\\ 2 \\end{bmatrix}
\\]

Lê-se "R vezes x". Esse é o produto de **matriz por vetor**: o produto interno de cada linha da matriz com o vetor, com um resultado por linha.

Entraram 2 números e saíram 3. A matriz é uma função, como as da aula 1. Ela recebe um vetor e devolve outro, que pode ter outro tamanho.

## A regra dos formatos

Um produto interno só existe entre dois vetores do mesmo tamanho. Cada linha de \\(R\\) tem 2 números, e a encomenda também. A regra geral sai daí: o número de **colunas** da matriz tem de ser igual ao tamanho do vetor, e o resultado tem um item para cada **linha**.

\\[
(m \\times n) \\cdot (n) \\rightarrow (m)
\\]

Na padaria, \\((3 \\times 2) \\cdot (2) \\rightarrow (3)\\). Um vetor de 3 itens não entra em \\(R\\): sobraria um número sem par em cada linha.

Para uma matriz \\(A\\) de formato \\(m \\times n\\) e um vetor \\(\\mathbf{x}\\) de \\(n\\) itens, o item \\(i\\) do resultado é

\\[
(A\\mathbf{x})\_i = \\sum\_{j=1}^{n} A\_{ij} \\, x\_j
\\]

O \\(i\\) fica parado e escolhe a linha. O \\(j\\) anda pelas colunas e, a cada passo, junta um número da linha com o número de mesma posição no vetor. É o "somar uma linha" da aula 5, com um peso em cada parcela.

Mude a encomenda e escolha uma linha:

{{ result_chart(id="receita", title="Um produto interno por linha", description="Figura interativa: a matriz das receitas, o vetor da encomenda e a lista de compras. Com 4 fornadas de pão e 2 de bolo, a linha da farinha dá 3 vezes 4 mais 1 vezes 2, igual a 14 kg. A lista completa é 14 kg de farinha, 8 ovos e 2 kg de açúcar.") }}

Cada resultado usa uma linha da matriz e o vetor inteiro. As linhas não se enxergam: a dos ovos não quer saber quanta farinha foi pedida. Aumente só as fornadas de pão e veja o açúcar ficar parado. É o zero de \\(R\_{31}\\), que apaga o pão naquela conta.

A animação faz o mesmo percurso, uma linha de cada vez:

{{ lesson_video(name="linha-por-linha", title="Animação: cada linha da matriz das receitas encontra o vetor da encomenda e deixa um número na lista de compras", caption="Cada linha da matriz encontra o mesmo vetor. O produto interno dos dois vira um item do resultado: 14, depois 8, depois 2.") }}

# A mesma conta, lida pelas colunas

Agora leia a tabela de pé. A primeira coluna, \\((3; \\; 1; \\; 0)\\), é tudo o que **uma** fornada de pão consome. A segunda, \\((1; \\; 2; \\; 1)\\), é uma fornada de bolo. Quatro fornadas de pão gastam 4 vezes a primeira coluna, e duas de bolo gastam 2 vezes a segunda:

\\[
R\\mathbf{x} = 4 \\begin{bmatrix} 3 \\\\ 1 \\\\ 0 \\end{bmatrix} + 2 \\begin{bmatrix} 1 \\\\ 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 12 \\\\ 4 \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 2 \\\\ 4 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 14 \\\\ 8 \\\\ 2 \\end{bmatrix}
\\]

O resultado é o mesmo, e as seis multiplicações também. Mudou a ordem de somar: antes ao longo de cada linha, agora uma coluna com a outra.

Na aula 13, multiplicar vetores por números e somar os resultados se chamava combinação linear. O produto \\(R\\mathbf{x}\\) é uma combinação linear das colunas de \\(R\\), e os números de \\(\\mathbf{x}\\) dizem quanto entra de cada uma.

No papel só cabem duas dimensões, então fique com a farinha e os ovos. A coluna do pão vira a seta \\((3; \\; 1)\\), e a do bolo, a seta \\((1; \\; 2)\\):

{{ result_chart(id="colunas", title="O resultado como mistura das colunas", description="Figura interativa: a seta do pão, (3; 1), e a seta do bolo, (1; 2), em um plano com farinha na horizontal e ovos na vertical. Com 4 fornadas de pão e 2 de bolo, as setas esticadas são (12; 4) e (2; 4), e postas em fila chegam a (14; 8).") }}

Ponha 1 fornada de pão e 0 de bolo. O resultado é a própria coluna do pão. Com 0 e 1, é a coluna do bolo. Isso vale para qualquer matriz: **a coluna \\(j\\) é o que a matriz devolve quando a entrada \\(j\\) vale 1 e as outras valem 0**. Esse fato volta ainda nesta aula, nos embeddings, e depois na aula 20.

Cada leitura responde a um tipo de pergunta. Pelas linhas, você pergunta por uma saída: quanto de farinha? Pelas colunas, pergunta por uma entrada: o que uma fornada de bolo põe na lista?

# O que essa conta respeita

Na terça a encomenda é outra, 1 fornada de pão e 3 de bolo:

\\[
R \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 1 + 1 \\cdot 3 \\\\ 1 \\cdot 1 + 2 \\cdot 3 \\\\ 0 \\cdot 1 + 1 \\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ 7 \\\\ 3 \\end{bmatrix}
\\]

Para comprar os dois dias de uma vez, há dois jeitos. Um é somar as duas listas: \\((14; \\; 8; \\; 2) + (6; \\; 7; \\; 3) = (20; \\; 15; \\; 5)\\). O outro é somar as encomendas, \\((4; \\; 2) + (1; \\; 3) = (5; \\; 5)\\), e fazer uma conta só:

\\[
R \\begin{bmatrix} 5 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 5 + 1 \\cdot 5 \\\\ 1 \\cdot 5 + 2 \\cdot 5 \\\\ 0 \\cdot 5 + 1 \\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 20 \\\\ 15 \\\\ 5 \\end{bmatrix}
\\]

Deu o mesmo, e nenhum padeiro se espantaria. Do mesmo jeito, dobrar a encomenda dobra a lista. Em símbolos, para quaisquer vetores \\(\\mathbf{a}\\) e \\(\\mathbf{b}\\) e qualquer número \\(c\\):

\\[
R(\\mathbf{a} + \\mathbf{b}) = R\\mathbf{a} + R\\mathbf{b} \\qquad\\qquad R(c \\, \\mathbf{a}) = c \\, (R\\mathbf{a})
\\]

Uma função com essas duas propriedades se chama **linear**, e toda matriz é uma. É a "função linear" da nota de vocabulário da aula 2, aquela sem o \\(b\\).

As duas propriedades também mostram o que uma matriz sozinha não consegue fazer. Encomenda zero dá lista zero, sempre, então não há como cobrar uma taxa fixa. E o dobro da entrada dá sempre o dobro da saída, então não há quina nem teto. Por isso uma camada costuma ter duas peças além da matriz: uma soma, que desloca a saída, e uma função que não é linear.

## Duas matrizes que você vai rever

A matriz **identidade** tem 1 na diagonal, que vai do canto de cima à esquerda até o de baixo à direita, e 0 no resto. Ela devolve o vetor que recebeu:

\\[
I\\mathbf{x} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 4 + 0 \\cdot 2 \\\\ 0 \\cdot 4 + 1 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}
\\]

É o número 1 das matrizes. Uma matriz **diagonal** também tem zeros fora da diagonal, mas na diagonal pode ter qualquer número. Com 2 e 0,5 no lugar dos dois 1, o vetor \\((4; \\; 2)\\) vira \\((8; \\; 1)\\): cada item é multiplicado pelo seu número e não se mistura com os outros. Dividir cada entrada pelo seu espalhamento, como na normalização da aula 11, é multiplicar por uma matriz diagonal.

# Uma camada de rede

Na aula passada, um neurônio calculava \\(\\mathbf{w} \\cdot \\mathbf{x} + b\\), o produto interno dos pesos com a entrada, mais um viés. Uma camada tem vários neurônios olhando para a mesma entrada, cada um com os seus pesos. São vários produtos internos com o mesmo vetor, a conta da padaria. Empilhe os pesos, um neurônio por linha, e a camada inteira fica

\\[
\\mathbf{h} = W\\mathbf{x} + \\mathbf{b}
\\]

- \\(W\\) é a matriz de pesos, com uma linha por neurônio e uma coluna por entrada
- \\(\\mathbf{b}\\) é o vetor dos vieses, um por neurônio, somado item a item como na aula 13
- \\(\\mathbf{h}\\) tem um número por neurônio

O \\(W\_{ij}\\) é o peso que o neurônio \\(i\\) dá à entrada \\(j\\). O primeiro índice diz aonde o número chega, e o segundo, de onde ele vem.

Faça uma camada à mão. A entrada é \\(\\mathbf{x} = (1; \\; 2)\\), e há dois neurônios:

\\[
W = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} \\qquad\\qquad \\mathbf{b} = \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix}
\\]

\\[
W\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} 1 \\cdot 1 + 2 \\cdot 2 \\\\ 3 \\cdot 1 + (-1) \\cdot 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 1 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}
\\]

Falta a segunda metade do neurônio, a **função de ativação**. É o nome da função que vem depois da soma com pesos e que não é uma reta, como a ReLU das aulas 3 e 12. Ela é aplicada a cada item do vetor separadamente, o que se chama **elemento a elemento**:

\\[
\\mathbf{h} = \\text{ReLU}(W\\mathbf{x} + \\mathbf{b}) = \\begin{bmatrix} \\text{ReLU}(4) \\\\ \\text{ReLU}(1) \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}
\\]

Os dois números eram positivos, e a ReLU não mexeu neles. Se o vetor fosse \\((4; \\; -1)\\), sairia \\((4; \\; 0)\\).

Escolha um peso e veja qual ligação da rede ele é:

{{ result_chart(id="camada", title="A matriz de pesos e o desenho da rede", description="Figura interativa: uma camada com duas entradas e dois neurônios, desenhada como rede e escrita como matriz. O peso da linha 2, coluna 1, que vale 3, é a ligação da entrada 1 ao neurônio 2. Com a entrada (1; 2), a camada devolve (4; 1).") }}

A linha 2 da matriz são as duas ligações que chegam ao neurônio 2. A coluna 1 são as duas ligações que saem da entrada 1. Mexa nas entradas até um dos neurônios receber um número negativo, e a ReLU o zera.

Para fechar a rede, um último neurônio junta os dois com pesos \\(\\mathbf{v} = (1; \\; -2)\\), sem viés:

\\[
\\hat{y} = \\mathbf{v} \\cdot \\mathbf{h} = 1 \\cdot 4 + (-2) \\cdot 1 = 2
\\]

Se a resposta certa for \\(y = 3\\), a loss é \\((2 - 3)^2 = 1\\). Guarde esta rede. Ela volta na aula 18, quando chegar a hora de calcular o gradiente de \\(W\\) inteiro.

## A rede da aula 12, em duas linhas

Aquela rede tinha uma entrada só, \\(x = 2\\), e dois neurônios escondidos. Com uma entrada, a matriz tem uma coluna:

\\[
W = \\begin{bmatrix} 1 \\\\ 0{,}5 \\end{bmatrix} \\qquad\\qquad \\mathbf{b} = \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} \\qquad\\qquad \\mathbf{v} = \\begin{bmatrix} 3 \\\\ -1 \\end{bmatrix}
\\]

\\[
\\begin{aligned}
\\mathbf{h} &= \\text{ReLU}(W x + \\mathbf{b}) = \\text{ReLU}\\left( \\begin{bmatrix} 1 \\cdot 2 \\\\ 0{,}5 \\cdot 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} \\right) = \\text{ReLU}\\left( \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\right) = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\\\[4pt]
\\hat{y} &= \\mathbf{v} \\cdot \\mathbf{h} = 3 \\cdot 1 + (-1) \\cdot 2 = 1
\\end{aligned}
\\]

São os mesmos \\(h\_1 = 1\\), \\(h\_2 = 2\\) e \\(\\hat{y} = 1\\), e a loss continua sendo \\((1 - 3)^2 = 4\\). As três linhas que levavam até \\(\\hat{y}\\) viraram duas, e continuariam sendo duas com mil neurônios.

## Quantos parâmetros

Uma camada com \\(n\\) entradas e \\(m\\) neurônios tem \\(m \\cdot n\\) pesos e \\(m\\) vieses:

\\[
m \\cdot n + m
\\]

A camada feita à mão tem \\(2 \\cdot 2 + 2 = 6\\). Uma camada que recebe uma imagem de 28 por 28 pixels, 784 números postos em fila, e tem 128 neurônios guarda \\(784 \\cdot 128 + 128 = 100.480\\) parâmetros. Quase todos os parâmetros de uma rede estão em matrizes assim.

# No código

No NumPy, o produto de matriz usa o sinal `@`:

```python
import numpy as np

R = np.array([[3, 1], [1, 2], [0, 1]])  # one row per ingredient
x = np.array([4, 2])                    # the order: bread, cake
print(R.shape)  # (3, 2)
print(R @ x)    # [14  8  2]
```

No PyTorch, a camada pronta se chama `Linear`:

```python
import torch

layer = torch.nn.Linear(2, 3)  # 2 inputs, 3 neurons
print(layer.weight.shape)      # torch.Size([3, 2]): one row per neuron
print(layer.bias.shape)        # torch.Size([3])
```

Você escreve as entradas e depois as saídas, e a matriz guardada tem o formato ao contrário: 3 linhas, uma por neurônio, e 2 colunas, uma por entrada. É o \\(W\\) desta aula.

# Embeddings: escolher uma coluna

Um modelo de linguagem guarda um vetor para cada palavra do vocabulário, o embedding da aula 13. Ponha esses vetores lado a lado, um por coluna, e eles formam uma matriz. Com as três palavras daquela aula, gato, cachorro e caminhão, nessa ordem:

\\[
E = \\begin{bmatrix} 2 & 2{,}6 & 8 \\\\ 6 & 6{,}8 & -2 \\end{bmatrix}
\\]

Para pedir a palavra 3, monte um vetor com 1 na posição 3 e 0 nas outras. Um vetor assim, com um único 1, se chama **one-hot**. Pela leitura das colunas, o produto devolve a coluna 3 inteira:

\\[
E \\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\end{bmatrix} = 0 \\begin{bmatrix} 2 \\\\ 6 \\end{bmatrix} + 0 \\begin{bmatrix} 2{,}6 \\\\ 6{,}8 \\end{bmatrix} + 1 \\begin{bmatrix} 8 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ -2 \\end{bmatrix}
\\]

Na prática ninguém faz essas multiplicações por zero. O programa vai direto à coluna pedida, e a operação se chama *lookup*, uma consulta. A conta com o one-hot continua valendo como explicação: a camada de embedding é uma camada linear comum, cuja entrada tem sempre um único 1.

Há uma diferença de convenção. O `Embedding` do PyTorch guarda a mesma tabela deitada, com uma palavra por linha, e aqui o formato seria (3, 2). Em um modelo de verdade as linhas são dezenas de milhares: com 50.000 palavras e 768 números por palavra, só essa tabela tem 38.400.000 parâmetros.

# Onde as pessoas tropeçam

O erro mais comum é trocar linha por coluna. Um formato \\(3 \\times 2\\) tem 3 linhas, e \\(W\_{21}\\) está na linha 2, coluna 1. Em uma camada, é o peso do neurônio 2 para a entrada 1. O peso do neurônio 1 para a entrada 2 é outro número, \\(W\_{12}\\).

O segundo é multiplicar posição por posição e esquecer a soma. Cada item de \\(R\\mathbf{x}\\) é um produto interno inteiro, com todas as parcelas da linha. No NumPy é a diferença entre `@` e `*`: com o `*`, a conta da padaria devolve uma tabela \\(3 \\times 2\\) sem avisar que algo saiu errado. A próxima aula explica o que ele faz.

O terceiro é ler `Linear(2, 3)` e esperar uma matriz \\(2 \\times 3\\). A matriz tem uma linha por saída, então é \\(3 \\times 2\\). Na dúvida, imprima o formato.

O último é chamar a camada inteira de linear. A parte \\(W\\mathbf{x}\\) é. O viés tira a saída do zero quando a entrada é zero, e a ativação põe uma quina ou uma curva em cada neurônio. Sem a ativação, empilhar camadas não adiantaria nada, como a aula 3 mostrou com retas.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| matriz | grade de números, com linhas e colunas |
| formato \\(m \\times n\\), \\(A \\in \\mathbb{R}^{m \\times n}\\) | \\(m\\) linhas e \\(n\\) colunas, nessa ordem |
| \\(A\_{ij}\\) | o número da linha \\(i\\), coluna \\(j\\) |
| \\(A\\mathbf{x}\\) | um produto interno por linha, ou a mistura das colunas com os pesos de \\(\\mathbf{x}\\) |
| \\((m \\times n) \\cdot (n) \\rightarrow (m)\\) | as colunas casam com o vetor, e sai um item por linha |
| função linear | \\(A(\\mathbf{a} + \\mathbf{b}) = A\\mathbf{a} + A\\mathbf{b}\\) e \\(A(c \\, \\mathbf{a}) = c \\, (A\\mathbf{a})\\) |
| \\(I\\), identidade | 1 na diagonal e 0 no resto, devolve o vetor que recebeu |
| \\(\\mathbf{h} = \\text{ReLU}(W\\mathbf{x} + \\mathbf{b})\\) | uma camada: uma linha de \\(W\\) por neurônio, ativação elemento a elemento |
| \\(m \\cdot n + m\\) | parâmetros de uma camada com \\(n\\) entradas e \\(m\\) neurônios |
| one-hot | vetor com um único 1, que escolhe uma coluna |

# Exercícios

**1.** Calcule a lista de compras para 2 fornadas de pão e 5 de bolo. Depois, para 10 de pão e nenhuma de bolo.

{% solution() %}
\\[
R \\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 2 + 1 \\cdot 5 \\\\ 1 \\cdot 2 + 2 \\cdot 5 \\\\ 0 \\cdot 2 + 1 \\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 11 \\\\ 12 \\\\ 5 \\end{bmatrix}
\\]

São 11 kg de farinha, 12 ovos e 5 kg de açúcar. Sem bolo, a segunda lista é 10 vezes a coluna do pão: \\((30; \\; 10; \\; 0)\\).
{% end %}

**2.** Considere a matriz e o vetor abaixo.

\\[
A = \\begin{bmatrix} 2 & -1 & 0 \\\\ 1 & 3 & -2 \\end{bmatrix} \\qquad\\qquad \\mathbf{x} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}
\\]

a) Qual é o formato de \\(A\\), e quantos itens tem \\(A\\mathbf{x}\\)?  
b) Calcule \\(A\\mathbf{x}\\) pelas linhas.  
c) O produto de \\(A\\) com o vetor \\((1; \\; 2)\\) existe?

{% solution() %}
a) O formato é \\(2 \\times 3\\). O resultado tem um item por linha, então tem 2.

b) Um produto interno por linha:

\\[
A\\mathbf{x} = \\begin{bmatrix} 2 \\cdot 1 + (-1) \\cdot 2 + 0 \\cdot 3 \\\\ 1 \\cdot 1 + 3 \\cdot 2 + (-2) \\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 2 - 2 + 0 \\\\ 1 + 6 - 6 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}
\\]

c) Não. A matriz tem 3 colunas e o vetor tem 2 itens.
{% end %}

**3.** Refaça o item (b) do exercício 2 pela leitura das colunas.

{% solution() %}
\\[
1 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 2 \\begin{bmatrix} -1 \\\\ 3 \\end{bmatrix} + 3 \\begin{bmatrix} 0 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + \\begin{bmatrix} -2 \\\\ 6 \\end{bmatrix} + \\begin{bmatrix} 0 \\\\ -6 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}
\\]
{% end %}

**4.** Responda sem fazer conta.

a) Quanto vale \\(A\\mathbf{x}\\) para o \\(A\\) do exercício 2 e \\(\\mathbf{x} = (0; \\; 1; \\; 0)\\)?  
b) Quanto vale \\(I\\mathbf{x}\\) para \\(\\mathbf{x} = (7; \\; -3)\\)?  
c) Qual vetor one-hot devolve o embedding de cachorro na matriz \\(E\\) da aula?

{% solution() %}
a) O vetor tem 1 na posição 2 e 0 nas outras, então o resultado é a coluna 2 de \\(A\\): \\((-1; \\; 3)\\).

b) A identidade devolve o que recebeu: \\((7; \\; -3)\\).

c) Cachorro está na coluna 2, então o vetor é \\((0; \\; 1; \\; 0)\\), e o produto devolve \\((2{,}6; \\; 6{,}8)\\).
{% end %}

**5.** Na camada feita à mão, troque a entrada por \\(\\mathbf{x} = (2; \\; -1)\\). Calcule \\(\\mathbf{h}\\) e \\(\\hat{y}\\).

{% solution() %}
\\[
W\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} 1 \\cdot 2 + 2 \\cdot (-1) \\\\ 3 \\cdot 2 + (-1) \\cdot (-1) \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 7 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 7 \\end{bmatrix}
\\]

A ReLU zera o primeiro item: \\(\\mathbf{h} = (0; \\; 7)\\). A saída é \\(\\hat{y} = 1 \\cdot 0 + (-2) \\cdot 7 = -14\\).

O primeiro neurônio ficou apagado, e nada do que ele calculou chega à saída.
{% end %}

**6.** Um bloco de um transformer tem duas camadas em fila. A primeira recebe 768 números e devolve 3.072, e a segunda recebe 3.072 e devolve 768. Qual é o formato de cada matriz de pesos? Quantos parâmetros há ao todo, contando os vieses?

{% solution() %}
Uma linha por saída e uma coluna por entrada. A primeira matriz é \\(3.072 \\times 768\\), e a segunda, \\(768 \\times 3.072\\). As duas têm \\(3.072 \\cdot 768 = 2.359.296\\) pesos, e a diferença está nos vieses:

\\[
\\begin{aligned}
\\text{primeira:}\\quad & 2.359.296 + 3.072 = 2.362.368 \\\\
\\text{segunda:}\\quad & 2.359.296 + 768 = 2.360.064 \\\\
\\text{total:}\\quad & 4.722.432
\\end{aligned}
\\]
{% end %}

**7.** Uma camada sem viés e sem ativação calcula só \\(W\\mathbf{x}\\). O que ela devolve para a entrada zero? E quando a entrada dobra? Explique por que o modelo de aluguel da aula 2, \\(\\hat{y} = 25 x\_1 + 300 x\_2 + 200\\), não cabe em uma camada assim.

{% solution() %}
Para a entrada zero, todas as parcelas valem zero, e a saída é o vetor zero. Quando a entrada dobra, a saída dobra, pela segunda propriedade das funções lineares.

O modelo do aluguel não faz nem uma coisa nem outra. Para 0 m² e 0 quartos ele prevê 200. Para 60 m² e 2 quartos prevê 2.300, e para o dobro, 120 m² e 4 quartos, prevê \\(25 \\cdot 120 + 300 \\cdot 4 + 200 = 4.400\\), menos que \\(2 \\cdot 2.300 = 4.600\\). Os 200 fixos não dobram. Eles são o viés, que fica fora da matriz.
{% end %}

**8.** A padaria paga R$ 5 pelo quilo de farinha, R$ 1 por ovo e R$ 4 pelo quilo de açúcar.

a) Quanto custa a encomenda de amanhã, cuja lista de compras é \\((14; \\; 8; \\; 2)\\)?  
b) Quanto custa uma fornada de pão? E uma de bolo?  
c) Use os custos por fornada para recalcular o custo da encomenda \\((4; \\; 2)\\).

{% solution() %}
a) É o produto interno dos preços com a lista: \\(5 \\cdot 14 + 1 \\cdot 8 + 4 \\cdot 2 = 70 + 8 + 8 = 86\\) reais.

b) O produto interno dos preços com cada coluna de \\(R\\). Pão: \\(5 \\cdot 3 + 1 \\cdot 1 + 4 \\cdot 0 = 16\\) reais. Bolo: \\(5 \\cdot 1 + 1 \\cdot 2 + 4 \\cdot 1 = 11\\) reais.

c) \\(16 \\cdot 4 + 11 \\cdot 2 = 64 + 22 = 86\\) reais, como no item (a).

No item (a) a conta passou por duas tabelas em fila, a das receitas e a dos preços. No item (c) as duas já tinham virado uma, \\((16; \\; 11)\\), que leva da encomenda direto ao custo. Juntar tabelas assim é o produto de matriz por matriz, assunto da próxima aula.
{% end %}
