+++
title = "Matriz vezes matriz"
description = "Encadear duas tabelas de receitas dá a regra linha por coluna. Depois dela vêm os formatos, os batches e o custo das contas."
date = "2026-12-24"
weight = 17
slug = "matriz-vezes-matriz"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-matrix-matrix"
math = true
toc = true
+++

# Dois mercados

A padaria da aula passada compra farinha, ovos e açúcar em dois mercados, e os preços não são os mesmos. Os números continuam inventados:

| | Farinha (kg) | Ovo | Açúcar (kg) |
|---|---|---|---|
| Mercado A | R$ 5 | R$ 1 | R$ 4 |
| Mercado B | R$ 4 | R$ 2 | R$ 5 |

A encomenda de amanhã ainda é de 4 fornadas de pão e 2 de bolo. Para saber onde comprar, a conta passa por duas tabelas. A primeira é a das receitas, a matriz \\(R\\) da aula 16, que transformou essa encomenda na lista de compras: 14 kg de farinha, 8 ovos e 2 kg de açúcar. A segunda é a dos preços. O custo em cada mercado é o produto interno da linha dele com a lista:

\\[
\\begin{aligned}
\\text{mercado A:}\\quad & 5 \\cdot 14 + 1 \\cdot 8 + 4 \\cdot 2 = 86 \\\\
\\text{mercado B:}\\quad & 4 \\cdot 14 + 2 \\cdot 8 + 5 \\cdot 2 = 82
\\end{aligned}
\\]

O mercado B sai R$ 4 mais barato. Na sexta a encomenda muda para 2 fornadas de pão e 4 de bolo. A lista vira \\((10; \\; 10; \\; 4)\\), e os custos, \\(5 \\cdot 10 + 1 \\cdot 10 + 4 \\cdot 4 = 76\\) no A e \\(4 \\cdot 10 + 2 \\cdot 10 + 5 \\cdot 4 = 80\\) no B. Agora quem ganha é o A.

Toda encomenda nova repete o caminho inteiro, da encomenda aos ingredientes e dos ingredientes ao custo. A lista de compras é só uma parada no meio. Esta aula monta a tabela que vai direto da encomenda ao custo. A regra que sai daí é o produto de duas matrizes, a conta que liga uma camada de uma rede à seguinte.

# Uma tabela que pula o meio

Ponha os preços em uma matriz \\(P\\), com um mercado por linha, ao lado da matriz das receitas:

\\[
P = \\begin{bmatrix} 5 & 1 & 4 \\\\ 4 & 2 & 5 \\end{bmatrix} \\qquad\\qquad R = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix}
\\]

Com a encomenda no vetor \\(\\mathbf{x} = (4; \\; 2)\\), a lista de compras é \\(R\\mathbf{x}\\) e os dois custos são \\(P(R\\mathbf{x}) = (86; \\; 82)\\), dois produtos de matriz por vetor em fila.

A tabela direta precisa de quatro números: o custo de **uma** fornada de pão em cada mercado, e o de uma de bolo. Comece pelo pão no mercado A. Uma fornada de pão consome a primeira coluna de \\(R\\), que é \\((3; \\; 1; \\; 0)\\). Os preços do mercado A são a primeira linha de \\(P\\), \\((5; \\; 1; \\; 4)\\). O custo é o produto interno dos dois:

\\[
5 \\cdot 3 + 1 \\cdot 1 + 4 \\cdot 0 = 16
\\]

Os outros três saem do mesmo jeito, sempre uma linha de \\(P\\) com uma coluna de \\(R\\):

\\[
\\begin{aligned}
\\text{bolo no A:}\\quad & 5 \\cdot 1 + 1 \\cdot 2 + 4 \\cdot 1 = 11 \\\\
\\text{pão no B:}\\quad & 4 \\cdot 3 + 2 \\cdot 1 + 5 \\cdot 0 = 14 \\\\
\\text{bolo no B:}\\quad & 4 \\cdot 1 + 2 \\cdot 2 + 5 \\cdot 1 = 13
\\end{aligned}
\\]

Arrume os quatro em uma tabela, com um mercado por linha e um produto por coluna, e a encomenda vai direto ao custo:

\\[
C = \\begin{bmatrix} 16 & 11 \\\\ 14 & 13 \\end{bmatrix} \\qquad\\qquad C\\mathbf{x} = \\begin{bmatrix} 16 \\cdot 4 + 11 \\cdot 2 \\\\ 14 \\cdot 4 + 13 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 86 \\\\ 82 \\end{bmatrix}
\\]

São os mesmos R$ 86 e R$ 82. Com a encomenda de sexta, \\(16 \\cdot 2 + 11 \\cdot 4 = 76\\) e \\(14 \\cdot 2 + 13 \\cdot 4 = 80\\), também iguais aos de antes.

A matriz \\(C\\) é o **produto** das matrizes \\(P\\) e \\(R\\). Escreve-se com uma ao lado da outra:

\\[
PR = \\begin{bmatrix} 5 & 1 & 4 \\\\ 4 & 2 & 5 \\end{bmatrix} \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 16 & 11 \\\\ 14 & 13 \\end{bmatrix}
\\]

A regra que saiu da padaria vale para quaisquer duas matrizes: **a entrada da linha \\(i\\), coluna \\(j\\) do produto é o produto interno da linha \\(i\\) da primeira matriz com a coluna \\(j\\) da segunda**. Linha por coluna.

Ninguém escolheu essa regra por gosto. Ela existe para que \\((PR)\\mathbf{x}\\) dê o mesmo que \\(P(R\\mathbf{x})\\) com qualquer encomenda, e nenhuma outra tabela consegue isso. A aula passada mostrou que a coluna \\(j\\) de uma matriz é o que ela devolve quando a entrada \\(j\\) vale 1 e as outras valem 0. A encomenda \\((1; \\; 0)\\), uma fornada de pão e mais nada, tem que custar \\(P\\) vezes a coluna do pão. Isso obriga a primeira coluna de \\(C\\) a ser \\((16; \\; 14)\\).

Para matrizes \\(A\\) e \\(B\\) quaisquer, a regra fica assim:

\\[
(AB)\_{ij} = \\sum\_{k=1}^{n} A\_{ik} \\, B\_{kj}
\\]

O \\(i\\) e o \\(j\\) ficam parados e dizem qual entrada está sendo calculada. O \\(k\\) anda pela linha \\(i\\) de \\(A\\) e pela coluna \\(j\\) de \\(B\\) ao mesmo tempo, de 1 até \\(n\\), o tamanho das duas. Na padaria, \\(k\\) é o ingrediente. Cada termo da soma é um caminho que sai do produto \\(j\\), passa pelo ingrediente \\(k\\) e chega ao mercado \\(i\\). Ao longo de um caminho os números se multiplicam, e os caminhos se somam. É a frase da aula 12, e a aula 18 mostra que isso não é acaso.

Escolha uma entrada do produto e veja de onde ela vem:

{{ result_chart(id="linha-coluna", title="Linha da primeira, coluna da segunda", description="Figura interativa: a matriz dos preços, a matriz das receitas e o produto das duas. A entrada do mercado A com o pão usa a linha (5; 1; 4) dos preços e a coluna (3; 1; 0) das receitas: 5 vezes 3 mais 1 vezes 1 mais 4 vezes 0, igual a 16. O produto completo tem 16 e 11 na primeira linha e 14 e 13 na segunda.") }}

Cada entrada usa uma linha inteira de \\(P\\) e uma coluna inteira de \\(R\\). Baixe o preço da farinha no mercado A. Só a linha do mercado A muda no produto, porque a linha do B nunca encontra esse número. Com a farinha a R$ 4, a encomenda de amanhã custa R$ 72 no A, e ele passa a ser o mais barato.

A animação monta o produto entrada por entrada:

{{ lesson_video(name="linha-por-coluna", title="Animação: cada linha da matriz dos preços encontra cada coluna da matriz das receitas, e o produto das duas é preenchido número por número", caption="Uma linha da primeira matriz e uma coluna da segunda dão um número do produto. Com duas linhas e duas colunas, são quatro encontros: 16, 11, 14 e 13.") }}

## A regra dos formatos

O produto interno pede duas listas do mesmo tamanho. Uma linha de \\(P\\) tem 3 números, um por ingrediente, e uma coluna de \\(R\\) também. Por isso o número de colunas da primeira matriz precisa bater com o número de linhas da segunda. O resultado fica com as linhas da primeira e as colunas da segunda:

\\[
(m \\times n)(n \\times p) \\rightarrow (m \\times p)
\\]

Na padaria, \\((2 \\times 3)(3 \\times 2) \\rightarrow (2 \\times 2)\\). Os dois números de dentro se encontram e somem, como os ingredientes sumiram da tabela \\(C\\). Os de fora ficam. O produto de matriz por vetor da aula passada é o caso \\(p = 1\\): um vetor em pé é uma matriz de uma coluna só.

A mesma regra dá o tamanho do trabalho. O produto tem \\(m \\cdot p\\) entradas, e cada uma pede \\(n\\) multiplicações. São \\(m \\cdot n \\cdot p\\) ao todo, e na padaria, \\(2 \\cdot 3 \\cdot 2 = 12\\).

Mude os formatos e veja quando o produto existe:

{{ result_chart(id="formatos", title="Quando o produto existe", description="Figura interativa: duas matrizes desenhadas como grades vazias, com controles para as linhas e as colunas de cada uma. Com A de formato 2 por 3 e B de formato 3 por 2, o produto existe, tem formato 2 por 2 e pede 12 multiplicações. Com 3 colunas em A e 2 linhas em B, ele não existe.") }}

Ponha 3 colunas em \\(A\\) e 2 linhas em \\(B\\). A linha destacada fica com uma casa sem par, e o produto não existe. Os tamanhos de fora podem ser quaisquer: eles só decidem o formato do resultado.

# A ordem importa

Com números, \\(3 \\cdot 5 = 5 \\cdot 3\\). Com matrizes, a troca muda a conta. O produto \\(RP\\) até existe, mas é \\((3 \\times 2)(2 \\times 3) \\rightarrow (3 \\times 3)\\), uma tabela de outro formato, que casa o pão com o mercado A e o bolo com o mercado B e não quer dizer nada.

Mesmo com matrizes quadradas, em que os dois produtos têm o mesmo formato, o resultado muda:

\\[
A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\qquad\\qquad B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}
\\]

\\[
\\begin{aligned}
AB &= \\begin{bmatrix} 1 \\cdot 0 + 2 \\cdot 1 & 1 \\cdot 1 + 2 \\cdot 0 \\\\ 0 \\cdot 0 + 1 \\cdot 1 & 0 \\cdot 1 + 1 \\cdot 0 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 0 \\end{bmatrix} \\\\[4pt]
BA &= \\begin{bmatrix} 0 \\cdot 1 + 1 \\cdot 0 & 0 \\cdot 2 + 1 \\cdot 1 \\\\ 1 \\cdot 1 + 0 \\cdot 0 & 1 \\cdot 2 + 0 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\end{aligned}
\\]

O motivo aparece quando você lembra que matriz é função. Em \\((AB)\\mathbf{x} = A(B\\mathbf{x})\\), o vetor passa primeiro por \\(B\\), que está encostada nele, e depois por \\(A\\). Um produto de matrizes se lê da direita para a esquerda, como a composição da aula 1, em que a função da direita age primeiro. E fazer duas coisas na ordem trocada costuma dar outro resultado, como sabe quem já calçou o sapato antes da meia.

O que se pode mudar são os parênteses:

\\[
(AB)C = A(BC)
\\]

Tanto faz juntar primeiro as duas da esquerda ou as duas da direita, desde que a fila continue na mesma ordem. Você já usou isso, porque \\((PR)\\mathbf{x} = P(R\\mathbf{x})\\) foi a conta da padaria.

Daí sai uma consequência para as redes. Duas camadas sem função de ativação calculam \\(W\_2(W\_1\\mathbf{x})\\), que é igual a \\((W\_2 W\_1)\\mathbf{x}\\). As duas matrizes viram uma, e a rede de duas camadas faz o mesmo que uma de uma camada só. O viés não salva: \\(W\_2(W\_1\\mathbf{x} + \\mathbf{b}\_1) + \\mathbf{b}\_2 = (W\_2 W\_1)\\mathbf{x} + (W\_2\\mathbf{b}\_1 + \\mathbf{b}\_2)\\), que ainda é uma matriz e um viés. É o empilhamento de retas da aula 3, agora com matrizes, e a ativação entre as camadas existe para impedir essa fusão.

## Os parênteses mudam o custo

Os parênteses não mudam o resultado, mas mudam o trabalho. Suponha \\(A\\) e \\(B\\) de formato \\(1.000 \\times 1.000\\) e um vetor \\(\\mathbf{v}\\) com 1.000 números. Há dois jeitos de calcular \\(AB\\mathbf{v}\\):

- em \\((AB)\\mathbf{v}\\), o produto \\(AB\\) custa \\(1.000 \\cdot 1.000 \\cdot 1.000\\), 1 bilhão de multiplicações, e o vetor pede mais 1 milhão
- em \\(A(B\\mathbf{v})\\), o produto \\(B\\mathbf{v}\\) custa 1 milhão e devolve um vetor, e \\(A\\) vezes esse vetor custa mais 1 milhão

São 2 milhões de multiplicações contra mais de 1 bilhão, umas 500 vezes menos. Quando há um vetor na ponta, vale começar por ele. O backpropagation da aula 18 faz essa escolha o tempo todo.

Em papers, o custo aparece em uma notação como \\(O(n^2 d)\\), que se lê "da ordem de \\(n\\) ao quadrado vezes \\(d\\)". Ela diz como o trabalho cresce e ignora os fatores fixos. Um exemplo que você vai encontrar é o do attention. Um texto com \\(n\\) palavras, cada uma com um embedding de \\(d\\) números, é uma matriz \\(n \\times d\\). O attention a multiplica por outra de formato \\(d \\times n\\), para comparar cada palavra com todas as outras. O resultado é \\(n \\times n\\) e custa \\(n \\cdot d \\cdot n = n^2 d\\) multiplicações. Dobrar o texto multiplica esse custo por 4.

# A transposta

Em \\(R\\), cada linha é um ingrediente e cada coluna é um produto. Nada impede de guardar os mesmos números deitados, com um produto por linha:

\\[
R = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\qquad\\rightarrow\\qquad R^{\\top} = \\begin{bmatrix} 3 & 1 & 0 \\\\ 1 & 2 & 1 \\end{bmatrix}
\\]

Essa é a **transposta** de \\(R\\). Escreve-se \\(R^{\\top}\\) e lê-se "R transposta". A coluna 1 virou a linha 1, a coluna 2 virou a linha 2, e o formato passou de \\(3 \\times 2\\) para \\(2 \\times 3\\). Em símbolos, \\((A^{\\top})\_{ij} = A\_{ji}\\): os dois índices trocam de lugar.

É o que o `Embedding` do PyTorch faz com a matriz \\(E\\) da aula passada. Ele guarda \\(E^{\\top}\\), com uma palavra por linha.

Um vetor em pé é uma matriz \\(n \\times 1\\), e o transposto dele é uma linha, \\(1 \\times n\\). Daí vem uma notação que aparece em quase todo paper. O produto de uma linha por uma coluna é \\((1 \\times n)(n \\times 1) \\rightarrow (1 \\times 1)\\), um número só. Com \\(\\mathbf{a} = (3; \\; 1)\\) e \\(\\mathbf{b} = (4; \\; 2)\\):

\\[
\\mathbf{a}^{\\top}\\mathbf{b} = \\begin{bmatrix} 3 & 1 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} = 3 \\cdot 4 + 1 \\cdot 2 = 14
\\]

É o produto interno da aula 15 escrito como produto de matrizes: \\(\\mathbf{a}^{\\top}\\mathbf{b} = \\mathbf{a} \\cdot \\mathbf{b}\\).

Na outra ordem o formato é \\((n \\times 1)(1 \\times n) \\rightarrow (n \\times n)\\), e sai uma tabela inteira:

\\[
\\mathbf{a}\\mathbf{b}^{\\top} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} \\begin{bmatrix} 4 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 4 & 3 \\cdot 2 \\\\ 1 \\cdot 4 & 1 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 12 & 6 \\\\ 4 & 2 \\end{bmatrix}
\\]

Cada linha de \\(\\mathbf{a}\\) e cada coluna de \\(\\mathbf{b}^{\\top}\\) tem um número só, então cada entrada é uma multiplicação, sem soma. Esse produto de uma coluna por uma linha se chama outer product, ou produto externo, e no NumPy é o `np.outer`. Guarde esse produto. É com ele que a aula 18 monta o gradiente de uma matriz de pesos.

A transposta de um produto inverte a ordem:

\\[
(AB)^{\\top} = B^{\\top}A^{\\top}
\\]

Confira com a padaria. De um lado, \\((PR)^{\\top}\\) é a transposta de \\(C\\). Do outro:

\\[
R^{\\top}P^{\\top} = \\begin{bmatrix} 3 & 1 & 0 \\\\ 1 & 2 & 1 \\end{bmatrix} \\begin{bmatrix} 5 & 4 \\\\ 1 & 2 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 16 & 14 \\\\ 11 & 13 \\end{bmatrix}
\\]

A primeira entrada é \\(3 \\cdot 5 + 1 \\cdot 1 + 0 \\cdot 4 = 16\\), a mesma soma do pão no mercado A com os fatores trocados de lado, e as outras três seguem igual. O resultado é \\(C\\) deitada. Os formatos já avisavam: \\(P^{\\top}\\) é \\(3 \\times 2\\) e \\(R^{\\top}\\) é \\(2 \\times 3\\), então \\(P^{\\top}R^{\\top}\\) seria \\(3 \\times 3\\), e só \\(R^{\\top}P^{\\top}\\) devolve o \\(2 \\times 2\\) esperado.

# Um batch inteiro de uma vez

Na aula passada a camada recebia um exemplo por vez, \\(\\mathbf{h} = W\\mathbf{x} + \\mathbf{b}\\). No treino, a rede recebe o mini-batch inteiro da aula 10, e os exemplos chegam em uma tabela \\(X\\) com **um exemplo por linha**, como nas tabelas da aula 5. Três exemplos para a camada da aula 16:

\\[
X = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\\\ 0 & 1 \\end{bmatrix} \\qquad\\qquad W = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} \\qquad\\qquad \\mathbf{b} = \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix}
\\]

A saída também deve ter um exemplo por linha. Só que \\(W\\) foi montada para receber um vetor em pé, à direita dela, e em \\(X\\) os exemplos estão deitados. Deitar a conta inteira é transpor: pela regra da transposta de um produto, \\((W\\mathbf{x})^{\\top} = \\mathbf{x}^{\\top}W^{\\top}\\). O exemplo deitado fica à esquerda e a matriz entra transposta. Para o batch todo:

\\[
H = XW^{\\top} + \\mathbf{b}
\\]

Os formatos confirmam: \\((3 \\times 2)(2 \\times 2) \\rightarrow (3 \\times 2)\\), uma linha por exemplo e uma coluna por neurônio. Com os números:

\\[
XW^{\\top} = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 1 + 2 \\cdot 2 & 1 \\cdot 3 + 2 \\cdot (-1) \\\\ 2 \\cdot 1 + (-1) \\cdot 2 & 2 \\cdot 3 + (-1) \\cdot (-1) \\\\ 0 \\cdot 1 + 1 \\cdot 2 & 0 \\cdot 3 + 1 \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} 5 & 1 \\\\ 0 & 7 \\\\ 2 & -1 \\end{bmatrix}
\\]

A primeira linha, com 5 e 1, é o \\(W\\mathbf{x}\\) que a aula 16 calculou para \\(\\mathbf{x} = (1; \\; 2)\\). Cada exemplo passou pela camada sem saber dos outros.

Falta somar \\(\\mathbf{b}\\). No papel essa soma nem existe, porque \\(XW^{\\top}\\) é uma tabela \\(3 \\times 2\\) e \\(\\mathbf{b}\\) é um vetor de 2 números. O que se quer é somar \\(\\mathbf{b}\\) a cada linha:

\\[
\\begin{bmatrix} 5 & 1 \\\\ 0 & 7 \\\\ 2 & -1 \\end{bmatrix} + \\begin{bmatrix} -1 & 0 \\\\ -1 & 0 \\\\ -1 & 0 \\end{bmatrix} = \\begin{bmatrix} 4 & 1 \\\\ -1 & 7 \\\\ 1 & -1 \\end{bmatrix}
\\]

O código faz essa cópia sozinho. O mecanismo se chama broadcasting.

# As regras do broadcasting

NumPy e PyTorch seguem a mesma regra quando uma conta feita posição por posição recebe dois formatos diferentes:

1. Escreva os formatos um embaixo do outro, alinhados pela direita.
2. Em cada posição, os tamanhos precisam ser iguais, ou um deles precisa ser 1. Um tamanho que falta à esquerda conta como 1.
3. Quem tem tamanho 1 é copiado até alcançar o outro.

No código, o formato de um vetor de 2 números se escreve `(2,)`, e o de uma tabela de 3 linhas e 2 colunas, `(3, 2)`. Três casos que você vai encontrar:

**A soma do viés.** Em `(3, 2) + (2,)`, à direita ficam 2 e 2. À esquerda falta um tamanho no vetor, que conta como 1 e estica para 3. O vetor é copiado nas 3 linhas, como na conta acima.

**Um número por linha.** Para dividir cada linha de uma tabela pela soma dela, as somas ficam em pé, com formato `(3, 1)`. Em `(3, 2) / (3, 1)`, o 1 estica para 2, e cada linha é dividida pelo seu próprio número. A softmax de um batch termina assim.

**O bug silencioso.** As previsões de um modelo vêm em um vetor `(3,)`, e as respostas certas, em uma coluna `(3, 1)`. Na subtração, o 1 da coluna estica para 3, e o tamanho que falta no vetor também. O resultado tem formato `(3, 3)`: cada previsão menos **cada** resposta, nove diferenças onde deveria haver três. Nenhum erro aparece, e a loss sai errada.

Escolha um caso e veja o que é copiado:

{{ result_chart(id="broadcasting", title="O que o broadcasting copia", description="Figura interativa: quatro contas entre tabelas de formatos diferentes, com as cópias do broadcasting desenhadas mais apagadas. Na soma de uma tabela (3, 2) com o vetor (−1; 0), o vetor é copiado nas três linhas. Na subtração de um vetor (3,) por uma coluna (3, 1), os dois são copiados, e o resultado tem formato (3, 3).") }}

Os números apagados são cópias. No bug silencioso, os dois lados são copiados, e só a diagonal da tabela tem as três diferenças que você queria. O último botão repete a divisão com as somas deitadas, em um vetor `(3,)`. É o único dos quatro casos que dá erro: 2 e 3 são diferentes, e nenhum deles é 1.

## Dois sinais de vezes

O `*` do NumPy multiplica posição por posição, com broadcasting. Entre dois vetores ou duas matrizes do mesmo formato, essa conta tem nome, **produto de Hadamard**, e símbolo, \\(\\odot\\). Por exemplo, \\((1; \\; 2; \\; 3) \\odot (4; \\; 5; \\; 6) = (1 \\cdot 4; \\; 2 \\cdot 5; \\; 3 \\cdot 6) = (4; \\; 10; \\; 18)\\). Não há linha por coluna nem soma, e o resultado tem o formato do que entrou.

A aula passada avisou que `R * x` devolvia uma tabela \\(3 \\times 2\\) em vez da lista de compras. Agora dá para dizer qual. O broadcasting copia a encomenda \\((4; \\; 2)\\) em cada linha de \\(R\\), e a tabela guarda as multiplicações antes da soma: 12 e 2 na primeira linha, 4 e 4 na segunda, 0 e 2 na terceira. Some cada linha e a lista aparece, com 14, 8 e 2. O `@` faz as multiplicações e a soma.

# No código

No NumPy, `P @ R` devolve a tabela \\(C\\) da padaria, e `(P @ R).T`, a transposta dela. O que vale rodar é o bug silencioso, com previsões 2, 4 e 6 e respostas certas 1, 4 e 7:

```python
import numpy as np

pred = np.array([2.0, 4.0, 6.0])       # shape (3,)
y = np.array([[1.0], [4.0], [7.0]])    # shape (3, 1)
print((pred - y).shape)                # (3, 3)
print(((pred - y) ** 2).mean())        # 8.666666666666666
```

Os erros são 1, 0 e −1, e o MSE certo é \\(\\frac{1 + 0 + 1}{3} \\approx 0{,}67\\). O programa calculou 8,67 sem reclamar. Antes de abrir a solução, tente consertar a última linha com o `.T` desta aula.

{% solution() %}
Com o `.T`, a coluna deita e vira uma linha, de formato `(1, 3)`, e cada previsão encontra a sua resposta. Outro jeito, muito comum, é `y[:, 0]`: todas as linhas, só a coluna 0. O resultado é um vetor `(3,)`, como `pred`:

```python
print(((pred - y.T) ** 2).mean())      # 0.6666666666666666
print(((pred - y[:, 0]) ** 2).mean())  # 0.6666666666666666
```
{% end %}

Os formatos também podem ter três tamanhos. Um batch de 32 frases, com 10 palavras em cada uma e 768 números por palavra, tem formato `(32, 10, 768)`, uma pilha de 32 matrizes \\(10 \\times 768\\). O `@` trabalha nos dois últimos tamanhos e trata os anteriores como pilha:

```python
import torch

x = torch.randn(32, 10, 768)  # 32 sentences, 10 words, 768 numbers per word
w = torch.randn(64, 768)      # one layer: 768 inputs, 64 neurons
print((x @ w.T).shape)        # torch.Size([32, 10, 64])
```

É a regra dos formatos, \\((10 \\times 768)(768 \\times 64) \\rightarrow (10 \\times 64)\\), repetida 32 vezes. Cada uma das 320 palavras passou pela mesma matriz.

# Matrizes magras: o LoRA

Ajustar um modelo já treinado para uma tarefa nova se chama fine-tuning. Se uma matriz de pesos \\(W\\) tem formato \\(4.096 \\times 4.096\\), ajustá-la é mexer em \\(4.096^2 = 16.777.216\\) números, e um modelo grande tem dezenas de matrizes assim.

O método LoRA, de Hu e colegas (2022, "LoRA: Low-Rank Adaptation of Large Language Models", conferência ICLR), deixa \\(W\\) congelada e treina só uma correção, escrita como o produto de duas matrizes magras:

\\[
W + BA \\qquad\\qquad B \\text{ de formato } d \\times r, \\quad A \\text{ de formato } r \\times d
\\]

Pela regra dos formatos, \\((d \\times r)(r \\times d) \\rightarrow (d \\times d)\\). O produto tem o tamanho de \\(W\\) e pode ser somado a ela, mas só \\(B\\) e \\(A\\) são treinadas. Em uma conta de exemplo, com \\(d = 4.096\\) e \\(r = 8\\), são \\(2 \\cdot 4.096 \\cdot 8 = 65.536\\) números, 256 vezes menos. No artigo, a correção entra só em parte das matrizes do modelo, e o resto fica congelado.

O preço é que nem toda matriz \\(d \\times d\\) pode ser escrita como um produto assim. Com \\(r = 1\\), \\(B\\) é uma coluna, \\(A\\) é uma linha, e \\(BA\\) é uma tabela como a do \\(\\mathbf{a}\\mathbf{b}^{\\top}\\) de antes, em que a primeira linha, com 12 e 6, é 3 vezes a segunda, com 4 e 2. A aposta do LoRA é que a correção de que a tarefa nova precisa cabe nesse formato apertado. Nos experimentos do artigo, valores pequenos de \\(r\\) ficaram no nível do fine-tuning completo, e em alguns casos acima.

# Onde as pessoas tropeçam

O erro mais comum é tratar o produto de matrizes como o de números e trocar a ordem. \\(AB\\) e \\(BA\\) são contas diferentes, e muitas vezes só uma delas existe. Na dúvida, escreva os formatos lado a lado e veja se os de dentro batem.

O segundo é ler o produto da esquerda para a direita. Em \\(AB\\mathbf{x}\\), quem age primeiro é \\(B\\), que está ao lado do vetor.

O terceiro é confundir os dois sinais de vezes. No código, `A * B` é posição por posição e `A @ B` é linha por coluna. Com matrizes quadradas os dois rodam sem erro e dão resultados diferentes.

O último é confiar no broadcasting sem olhar os formatos. Um vetor `(n,)` e uma coluna `(n, 1)` parecem a mesma coisa e se combinam em uma tabela `(n, n)`. Imprimir o formato do resultado antes de tirar uma média pega esse bug na hora.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(AB\\) | a entrada \\(ij\\) é a linha \\(i\\) de \\(A\\) com a coluna \\(j\\) de \\(B\\); como função, primeiro \\(B\\), depois \\(A\\) |
| \\((m \\times n)(n \\times p) \\rightarrow (m \\times p)\\) | os tamanhos de dentro batem e somem; custa \\(m \\cdot n \\cdot p\\) multiplicações |
| \\(AB \\neq BA\\), \\((AB)C = A(BC)\\) | a ordem importa, os parênteses não |
| \\(A^{\\top}\\), transposta | linhas viram colunas: \\((A^{\\top})\_{ij} = A\_{ji}\\) |
| \\(\\mathbf{a}^{\\top}\\mathbf{b}\\) | o produto interno, escrito como linha vezes coluna |
| \\((AB)^{\\top} = B^{\\top}A^{\\top}\\) | transpor um produto inverte a ordem |
| \\(H = XW^{\\top} + \\mathbf{b}\\) | a camada para um batch, com um exemplo por linha de \\(X\\) |
| broadcasting | cópia automática de quem tem tamanho 1, com os formatos alinhados pela direita |
| \\(A \\odot B\\) | produto posição por posição, o `*` do código |
| \\(O(n^2 d)\\) | o custo cresce como \\(n^2 d\\) |

# Exercícios

**1.** Calcule \\(AB\\) e \\(BA\\) para as matrizes abaixo.

\\[
A = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix} \\qquad\\qquad B = \\begin{bmatrix} 1 & 4 \\\\ -1 & 2 \\end{bmatrix}
\\]

{% solution() %}
\\[
\\begin{aligned}
AB &= \\begin{bmatrix} 2 \\cdot 1 + 0 \\cdot (-1) & 2 \\cdot 4 + 0 \\cdot 2 \\\\ 1 \\cdot 1 + 3 \\cdot (-1) & 1 \\cdot 4 + 3 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 2 & 8 \\\\ -2 & 10 \\end{bmatrix} \\\\[4pt]
BA &= \\begin{bmatrix} 1 \\cdot 2 + 4 \\cdot 1 & 1 \\cdot 0 + 4 \\cdot 3 \\\\ (-1) \\cdot 2 + 2 \\cdot 1 & (-1) \\cdot 0 + 2 \\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 6 & 12 \\\\ 0 & 6 \\end{bmatrix}
\\end{aligned}
\\]

Os dois existem, têm o mesmo formato e são diferentes.
{% end %}

**2.** Diga se cada produto existe e, se existir, qual é o formato do resultado.

a) \\((2 \\times 3)(3 \\times 4)\\)  
b) \\((3 \\times 4)(2 \\times 3)\\)  
c) \\((4 \\times 1)(1 \\times 4)\\)  
d) \\((1 \\times 4)(4 \\times 1)\\)

{% solution() %}
a) Existe, \\(2 \\times 4\\). São \\(2 \\cdot 3 \\cdot 4 = 24\\) multiplicações.

b) Não existe: a primeira tem 4 colunas e a segunda tem 2 linhas. São as matrizes do item (a) na ordem trocada.

c) Existe, \\(4 \\times 4\\). É uma coluna vezes uma linha, como o \\(\\mathbf{a}\\mathbf{b}^{\\top}\\).

d) Existe, \\(1 \\times 1\\). É uma linha vezes uma coluna, um produto interno.
{% end %}

**3.** A padaria passa a fazer biscoito. Uma fornada usa 2 kg de farinha, 1 ovo e 1 kg de açúcar.

a) Qual das matrizes, \\(P\\) ou \\(R\\), ganha uma coluna? Qual é o novo formato de \\(PR\\)?  
b) Calcule a coluna nova de \\(PR\\).  
c) Quanto custa, em cada mercado, a encomenda de 4 fornadas de pão, 2 de bolo e 3 de biscoito?

{% solution() %}
a) A das receitas. \\(R\\) passa a ser \\(3 \\times 3\\), e o produto, \\((2 \\times 3)(3 \\times 3) \\rightarrow (2 \\times 3)\\). Os preços não mudam.

b) Cada linha de \\(P\\) com a coluna do biscoito, \\((2; \\; 1; \\; 1)\\). No mercado A, \\(5 \\cdot 2 + 1 \\cdot 1 + 4 \\cdot 1 = 15\\). No B, \\(4 \\cdot 2 + 2 \\cdot 1 + 5 \\cdot 1 = 15\\).

c) Os R$ 86 e R$ 82 de antes, mais 3 fornadas de biscoito a R$ 15: R$ 131 no mercado A e R$ 127 no B.
{% end %}

**4.** Para \\(\\mathbf{u} = (1; \\; 2)\\) e \\(\\mathbf{v} = (3; \\; 4)\\), calcule \\(\\mathbf{u}^{\\top}\\mathbf{v}\\) e \\(\\mathbf{u}\\mathbf{v}^{\\top}\\). Depois escreva a transposta da matriz \\(AB\\) do exercício 1.

{% solution() %}
O primeiro é um número e o segundo é uma tabela:

\\[
\\mathbf{u}^{\\top}\\mathbf{v} = 1 \\cdot 3 + 2 \\cdot 4 = 11 \\qquad\\qquad \\mathbf{u}\\mathbf{v}^{\\top} = \\begin{bmatrix} 1 \\cdot 3 & 1 \\cdot 4 \\\\ 2 \\cdot 3 & 2 \\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 6 & 8 \\end{bmatrix}
\\]

Na transposta de \\(AB\\), o 8 e o −2 trocam de lugar, e a diagonal fica onde estava: a primeira linha é \\((2; \\; -2)\\) e a segunda, \\((8; \\; 10)\\).
{% end %}

**5.** Passe um batch de dois exemplos pela rede da aula 16, com \\(W\\) e \\(\\mathbf{b}\\) desta aula e \\(\\mathbf{v} = (1; \\; -2)\\). Calcule \\(H = \\text{ReLU}(XW^{\\top} + \\mathbf{b})\\) e depois as duas previsões, \\(H\\mathbf{v}\\).

\\[
X = \\begin{bmatrix} 3 & 0 \\\\ -1 & 1 \\end{bmatrix}
\\]

{% solution() %}
\\[
XW^{\\top} = \\begin{bmatrix} 3 & 0 \\\\ -1 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 1 + 0 \\cdot 2 & 3 \\cdot 3 + 0 \\cdot (-1) \\\\ (-1) \\cdot 1 + 1 \\cdot 2 & (-1) \\cdot 3 + 1 \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} 3 & 9 \\\\ 1 & -4 \\end{bmatrix}
\\]

Somando \\((-1; \\; 0)\\) a cada linha e passando pela ReLU:

\\[
\\begin{bmatrix} 2 & 9 \\\\ 0 & -4 \\end{bmatrix} \\quad\\rightarrow\\quad H = \\begin{bmatrix} 2 & 9 \\\\ 0 & 0 \\end{bmatrix}
\\]

O produto \\(H\\mathbf{v}\\) tem formato \\((2 \\times 2)(2 \\times 1) \\rightarrow (2 \\times 1)\\), uma previsão por exemplo: \\(2 \\cdot 1 + 9 \\cdot (-2) = -16\\) e \\(0 \\cdot 1 + 0 \\cdot (-2) = 0\\).
{% end %}

**6.** Diga o formato do resultado, ou se a conta dá erro.

a) `(4, 3) + (3,)`  
b) `(4, 3) + (4,)`  
c) `(4, 1) * (1, 3)`  
d) `(5,) - (5, 1)`  
e) `(32, 10, 768) + (768,)`

{% solution() %}
a) `(4, 3)`. O vetor é copiado nas 4 linhas.

b) Erro. Alinhados pela direita, ficam 3 e 4, e nenhum é 1. Com o vetor em pé, de formato `(4, 1)`, a soma funciona e põe um número em cada linha.

c) `(4, 3)`. A coluna é copiada 3 vezes para o lado, e a linha, 4 vezes para baixo.

d) `(5, 5)`. É o bug silencioso, com 25 diferenças no lugar de 5.

e) `(32, 10, 768)`. O vetor é somado a cada uma das 320 palavras.
{% end %}

**7.** \\(A\\) tem formato \\(10 \\times 1.000\\), \\(B\\) tem formato \\(1.000 \\times 1.000\\) e \\(\\mathbf{v}\\) tem 1.000 números. Quantas multiplicações pedem \\((AB)\\mathbf{v}\\) e \\(A(B\\mathbf{v})\\)?

{% solution() %}
Em \\((AB)\\mathbf{v}\\), o produto \\(AB\\) custa \\(10 \\cdot 1.000 \\cdot 1.000 = 10.000.000\\) e devolve uma matriz \\(10 \\times 1.000\\). Multiplicá-la pelo vetor custa mais \\(10 \\cdot 1.000 = 10.000\\), e o total é 10.010.000. Em \\(A(B\\mathbf{v})\\), o produto \\(B\\mathbf{v}\\) custa \\(1.000 \\cdot 1.000 = 1.000.000\\), e \\(A\\) vezes o vetor que sai custa mais 10.000. O total é 1.010.000, quase 10 vezes menos.
{% end %}

**8.** Uma rede tem duas camadas sem viés: \\(W\_1\\) é a matriz \\(W\\) desta aula e \\(W\_2 = \\begin{bmatrix} 1 & -2 \\end{bmatrix}\\).

a) Calcule \\(W\_2 W\_1\\).  
b) Para \\(\\mathbf{x} = (-1; \\; 1)\\), calcule \\(W\_2(W\_1\\mathbf{x})\\) e \\((W\_2 W\_1)\\mathbf{x}\\).  
c) Ponha uma ReLU entre as duas camadas e refaça a conta com o mesmo \\(\\mathbf{x}\\).

{% solution() %}
a) O formato é \\((1 \\times 2)(2 \\times 2) \\rightarrow (1 \\times 2)\\):

\\[
W\_2 W\_1 = \\begin{bmatrix} 1 & -2 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 1 + (-2) \\cdot 3 & 1 \\cdot 2 + (-2) \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} -5 & 4 \\end{bmatrix}
\\]

b) Pela primeira camada, \\(W\_1\\mathbf{x} = (1 \\cdot (-1) + 2 \\cdot 1; \\; 3 \\cdot (-1) + (-1) \\cdot 1) = (1; \\; -4)\\). Pela segunda, \\(1 \\cdot 1 + (-2) \\cdot (-4) = 9\\). Com a matriz única, \\((-5) \\cdot (-1) + 4 \\cdot 1 = 9\\). As duas camadas eram uma só.

c) A ReLU transforma \\((1; \\; -4)\\) em \\((1; \\; 0)\\), e a segunda camada devolve \\(1 \\cdot 1 + (-2) \\cdot 0 = 1\\), longe do 9 da matriz única. Com a ReLU no meio, as duas camadas não se fundem.

Na próxima aula a regra da cadeia junta camadas com este mesmo produto: as taxas de variação de cada camada formam uma matriz, e as de duas camadas em fila são o produto das duas.
{% end %}
