+++
title = "SVD e PCA"
description = "Toda matriz é um giro, um esticão e outro giro. Guardar só os esticões grandes comprime imagens, resume dados e barateia o fine-tuning."
date = "2026-12-24"
weight = 22
slug = "svd-e-pca"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-svd"
math = true
toc = true
+++

# Uma tabela de notas

Quatro pessoas deram notas a três filmes:

| | Filme 1 | Filme 2 | Filme 3 |
|---|---|---|---|
| Ana | 6 | 2 | 4 |
| Bia | 3 | 1 | 2 |
| Caio | 9 | 3 | 6 |
| Davi | 6 | 2 | 4 |

São 12 números, mas olhe as linhas. A de Bia é \\((3; \\; 1; \\; 2)\\). A de Ana é o dobro dela, a de Caio é o triplo, e a de Davi é o dobro de novo. A tabela inteira cabe em uma coluna e uma linha:

\\[
\\begin{bmatrix} 2 \\\\ 1 \\\\ 3 \\\\ 2 \\end{bmatrix} \\begin{bmatrix} 3 & 1 & 2 \\end{bmatrix} = \\begin{bmatrix} 6 & 2 & 4 \\\\ 3 & 1 & 2 \\\\ 9 & 3 & 6 \\\\ 6 & 2 & 4 \\end{bmatrix}
\\]

É o produto de coluna por linha da aula 17. A linha diz quanto cada filme tem de ação, digamos, e a coluna diz quanto cada pessoa gosta de ação. Sete números fizeram o trabalho de doze.

Nenhuma tabela de verdade é tão arrumada, mas muitas chegam perto. Mil pessoas e quinhentos filmes dão 500.000 notas. Se meia dúzia de gostos explicar quase tudo, bastam 6 colunas de mil números e 6 linhas de quinhentos: 9.000 números. Esta aula mostra a conta que acha esses gostos sozinha, em ordem de importância, em qualquer tabela. Ela se chama SVD. É a mesma conta que comprime imagens, resume dados em um gráfico e está por trás do LoRA da aula 17.

# Um círculo vira uma elipse

A aula passada mostrou que as matrizes simétricas, vistas dos eixos certos, só esticam, e que \\(A = Q\\Lambda Q^{\\top}\\). A maioria das matrizes não é simétrica, e muitas nem são quadradas, como a tabela de notas. Mesmo assim, toda matriz faz algo parecido. Para ver, pegue a matriz do último exercício da aula 21:

\\[
A = \\begin{bmatrix} 3 & 0 \\\\ 4 & 5 \\end{bmatrix}
\\]

Aplique \\(A\\) a todas as setas de comprimento 1. As pontas delas formam um círculo, e as pontas das saídas formam uma elipse, que é um círculo esticado e inclinado. Na figura, \\(\\mathbf{v}\\) e \\(\\mathbf{w}\\) são duas setas de entrada perpendiculares. Em 0°, \\(\\mathbf{v} = (1; \\; 0)\\) vai em \\((3; \\; 4)\\) e \\(\\mathbf{w} = (0; \\; 1)\\) vai em \\((0; \\; 5)\\). As entradas faziam 90° entre si, e as saídas fazem 36,9°. Agora gire as entradas até 45°.

{{ result_chart(id="circulo-elipse", title="O círculo e a elipse", description="Figura interativa: o círculo das setas de comprimento 1 e a elipse das saídas da matriz de linhas (3; 0) e (4; 5). Duas entradas perpendiculares, v e w, giram com um controle. Em 0 grau, as saídas (3; 4) e (0; 5) têm comprimento 5 e fazem 36,9 graus. Em 45 graus, as saídas têm comprimentos 6,71 e 2,24 e ficam perpendiculares: são os eixos da elipse.") }}

Em 45° acontecem três coisas de uma vez: \\(A\\mathbf{v}\\) fica o mais comprida possível, \\(A\\mathbf{w}\\) fica o mais curta possível, e as duas saídas ficam perpendiculares. São os eixos da elipse. Dá para conferir com números inteiros, usando setas mais compridas nas mesmas direções:

\\[
A \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 1 + 0 \\cdot 1 \\\\ 4 \\cdot 1 + 5 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 9 \\end{bmatrix}
\\qquad\\qquad
A \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} -3 + 0 \\\\ -4 + 5 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}
\\]

As entradas são perpendiculares, porque \\(1 \\cdot (-1) + 1 \\cdot 1 = 0\\). As saídas também: \\(3 \\cdot (-3) + 9 \\cdot 1 = 0\\). Faltam os comprimentos. A seta \\((1; \\; 1)\\) tem norma \\(\\sqrt{2}\\), e a saída \\((3; \\; 9)\\) tem norma \\(\\sqrt{9 + 81} = \\sqrt{90}\\). A outra saída, \\((-3; \\; 1)\\), tem norma \\(\\sqrt{10}\\). Os fatores de esticão são

\\[
\\frac{\\sqrt{90}}{\\sqrt{2}} = \\sqrt{45} = 3\\sqrt{5} \\approx 6{,}71
\\qquad\\qquad
\\frac{\\sqrt{10}}{\\sqrt{2}} = \\sqrt{5} \\approx 2{,}24
\\]

## Os nomes

Dividindo cada seta pela sua norma, ficam quatro vetores unitários e dois fatores:

\\[
\\mathbf{v}\_1 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}
\\quad
\\mathbf{v}\_2 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}
\\quad
\\mathbf{u}\_1 = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}
\\quad
\\mathbf{u}\_2 = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}
\\quad
\\sigma\_1 = 3\\sqrt{5}
\\quad
\\sigma\_2 = \\sqrt{5}
\\]

\\[
A\\mathbf{v}\_1 = \\sigma\_1 \\mathbf{u}\_1 \\qquad\\qquad A\\mathbf{v}\_2 = \\sigma\_2 \\mathbf{u}\_2
\\]

Os fatores \\(\\sigma\\) (a letra grega sigma) são os **valores singulares** de \\(A\\). Nunca são negativos e vêm sempre do maior para o menor. Os \\(\\mathbf{v}\\) são os **vetores singulares à direita**, e os \\(\\mathbf{u}\\), os **vetores singulares à esquerda**. Compare com \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\) da aula passada. No autovetor, a saída fica na reta da entrada. Aqui a saída pode apontar para outro lado, e o que se pede é outra coisa: entradas perpendiculares que deem saídas perpendiculares. O \\(\\sigma\_1\\) é o maior esticão que a matriz dá a uma seta. É ele que responde à pergunta que a aula 21 deixou: em uma fila de matrizes diferentes, cada uma estica no máximo o seu \\(\\sigma\_1\\), então o produto todo estica no máximo o produto deles.

## Girar, esticar, girar

Ponha os \\(\\mathbf{v}\\) como colunas de uma matriz \\(V\\), os \\(\\mathbf{u}\\) como colunas de \\(U\\), e os \\(\\sigma\\) na diagonal de \\(\\Sigma\\):

\\[
V = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & -1 \\\\ 1 & 1 \\end{bmatrix}
\\qquad
\\Sigma = \\begin{bmatrix} 3\\sqrt{5} & 0 \\\\ 0 & \\sqrt{5} \\end{bmatrix}
\\qquad
U = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} 1 & -3 \\\\ 3 & 1 \\end{bmatrix}
\\]

As duas igualdades de cima, juntas, dizem que \\(AV = U\\Sigma\\): cada coluna de \\(V\\) entra, e sai a coluna de \\(U\\) multiplicada pelo seu \\(\\sigma\\). Como \\(V\\) é ortogonal, a transposta desfaz o que ela faz, \\(VV^{\\top} = I\\) (aula 20). Multiplicando os dois lados por \\(V^{\\top}\\), à direita:

\\[
A = U \\Sigma V^{\\top}
\\]

Lê-se "A é igual a U sigma V transposta". Essa é a **decomposição em valores singulares**, em inglês singular value decomposition, ou **SVD**. O \\(\\Sigma\\) aqui é uma matriz diagonal, e não o somatório da aula 5.

Da direita para a esquerda, são três movimentos. \\(V^{\\top}\\) gira o plano 45° no sentido horário, e com isso deita \\(\\mathbf{v}\_1\\) sobre \\((1; \\; 0)\\) e \\(\\mathbf{v}\_2\\) sobre \\((0; \\; 1)\\). \\(\\Sigma\\) estica 6,71 vezes na horizontal e 2,24 vezes na vertical. \\(U\\) gira 71,6° no sentido anti-horário e leva \\((1; \\; 0)\\) para \\(\\mathbf{u}\_1\\). Nem sempre são dois giros puros. \\(U\\) e \\(V\\) são ortogonais, e uma matriz ortogonal também pode espelhar (aula 20). Quando o determinante de \\(A\\) é negativo, um dos dois movimentos inclui um espelhamento.

{{ lesson_video(name="circulo-em-elipse", title="Animação: girar, esticar, girar", caption="O círculo das setas de comprimento 1 passa pelos três movimentos da matriz A: o giro de V transposta, o esticão de Σ e o giro de U.") }}

# De onde saem os números

Eu tirei \\((1; \\; 1)\\) da cartola. Para achá-lo sem a figura, comece pelo comprimento da saída. O quadrado da norma é o produto interno do vetor com ele mesmo, e a transposta de um produto inverte a ordem (aula 17):

\\[
\\lVert A\\mathbf{v} \\rVert^2 = (A\\mathbf{v})^{\\top}(A\\mathbf{v}) = \\mathbf{v}^{\\top} A^{\\top} A \\, \\mathbf{v}
\\]

Quem manda nos comprimentos, então, é a matriz \\(A^{\\top}A\\):

\\[
A^{\\top}A = \\begin{bmatrix} 3 & 4 \\\\ 0 & 5 \\end{bmatrix} \\begin{bmatrix} 3 & 0 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 3 + 4 \\cdot 4 & 3 \\cdot 0 + 4 \\cdot 5 \\\\ 0 \\cdot 3 + 5 \\cdot 4 & 0 \\cdot 0 + 5 \\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 25 & 20 \\\\ 20 & 25 \\end{bmatrix}
\\]

Ela é simétrica, e isso vale para qualquer \\(A\\). Pela aula 21, tem autovetores perpendiculares. Os autovalores saem de \\(\\det(A^{\\top}A - \\lambda I) = 0\\):

\\[
\\begin{aligned}
(25 - \\lambda)^2 - 20 \\cdot 20 &= 0 \\\\
(25 - \\lambda)^2 &= 400 && \\text{passei o 400 para o outro lado} \\\\
25 - \\lambda &= 20 \\;\\text{ ou }\\; 25 - \\lambda = -20 && \\text{dois números têm quadrado 400} \\\\
\\lambda &= 5 \\;\\text{ ou }\\; \\lambda = 45
\\end{aligned}
\\]

Os autovetores são os da figura. Para \\((1; \\; 1)\\), a matriz devolve \\((25 + 20; \\; 20 + 25) = (45; \\; 45)\\), que é 45 vezes a entrada. Para \\((-1; \\; 1)\\), devolve \\((-25 + 20; \\; -20 + 25) = (-5; \\; 5)\\), que é 5 vezes a entrada.

Falta ver por que os autovetores de \\(A^{\\top}A\\) servem. Se \\(A^{\\top}A\\mathbf{v} = \\lambda\\mathbf{v}\\) e \\(\\mathbf{v}\\) tem norma 1, então

\\[
\\lVert A\\mathbf{v} \\rVert^2 = \\mathbf{v}^{\\top}(A^{\\top}A\\mathbf{v}) = \\mathbf{v}^{\\top}(\\lambda\\mathbf{v}) = \\lambda \\, \\mathbf{v}^{\\top}\\mathbf{v} = \\lambda
\\]

O esticão ao quadrado é o autovalor: \\(\\sigma\_1 = \\sqrt{45} = 3\\sqrt{5}\\) e \\(\\sigma\_2 = \\sqrt{5}\\). A mesma conta, com um autovetor de cada lado, mostra que as saídas são perpendiculares:

\\[
(A\\mathbf{v}\_1)^{\\top}(A\\mathbf{v}\_2) = \\mathbf{v}\_1^{\\top}(A^{\\top}A\\mathbf{v}\_2) = 5 \\, \\mathbf{v}\_1^{\\top}\\mathbf{v}\_2 = 0
\\]

Os \\(\\mathbf{u}\\) vêm por último, de \\(\\mathbf{u} = A\\mathbf{v} / \\sigma\\):

\\[
\\mathbf{u}\_1 = \\frac{1}{3\\sqrt{5}} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 3 \\\\ 9 \\end{bmatrix} = \\frac{1}{3\\sqrt{10}} \\begin{bmatrix} 3 \\\\ 9 \\end{bmatrix} = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}
\\qquad
\\mathbf{u}\_2 = \\frac{1}{\\sqrt{5}} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix} = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}
\\]

A receita inteira tem quatro passos: montar \\(A^{\\top}A\\); achar os autovalores e os autovetores unitários dela, do maior para o menor; tirar a raiz dos autovalores; calcular \\(\\mathbf{u} = A\\mathbf{v}/\\sigma\\) para cada \\(\\sigma\\) diferente de zero. Ela não pede que \\(A\\) seja quadrada. Para a tabela de notas, de formato \\(4 \\times 3\\), \\(A^{\\top}A\\) é \\(3 \\times 3\\), os \\(\\mathbf{v}\\) têm um número por filme e os \\(\\mathbf{u}\\), um por pessoa. A quantidade de valores singulares diferentes de zero é o posto da aula 20. Na tabela de notas, só um.

# Uma soma de peças

Escrito por extenso, o produto \\(U\\Sigma V^{\\top}\\) é uma soma com uma parcela para cada valor singular:

\\[
A = \\sigma\_1 \\mathbf{u}\_1 \\mathbf{v}\_1^{\\top} + \\sigma\_2 \\mathbf{u}\_2 \\mathbf{v}\_2^{\\top}
\\]

Cada parcela é uma coluna vezes uma linha, como a tabela de notas, multiplicada por um número. Vou chamar de peça. A primeira:

\\[
\\sigma\_1 \\mathbf{u}\_1 \\mathbf{v}\_1^{\\top} = 3\\sqrt{5} \\cdot \\frac{1}{\\sqrt{10}} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\end{bmatrix} = \\frac{3}{2} \\begin{bmatrix} 1 & 1 \\\\ 3 & 3 \\end{bmatrix} = \\begin{bmatrix} 1{,}5 & 1{,}5 \\\\ 4{,}5 & 4{,}5 \\end{bmatrix}
\\]

Os números na frente se juntam porque \\(\\sqrt{10} \\cdot \\sqrt{2} = \\sqrt{20} = 2\\sqrt{5}\\), e \\(3\\sqrt{5}\\) dividido por \\(2\\sqrt{5}\\) é \\(3/2\\). A segunda, do mesmo jeito, fica com \\(\\sqrt{5}\\) dividido por \\(2\\sqrt{5}\\), que é \\(1/2\\):

\\[
\\sigma\_2 \\mathbf{u}\_2 \\mathbf{v}\_2^{\\top} = \\frac{1}{2} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix} \\begin{bmatrix} -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1{,}5 & -1{,}5 \\\\ -0{,}5 & 0{,}5 \\end{bmatrix}
\\]

Some as duas, entrada por entrada: \\(1{,}5 + 1{,}5 = 3\\), \\(1{,}5 - 1{,}5 = 0\\), \\(4{,}5 - 0{,}5 = 4\\) e \\(4{,}5 + 0{,}5 = 5\\). Voltou a matriz \\(A\\), e a decomposição está conferida.

## Jogar fora a peça pequena

Agora guarde só a primeira peça e chame de \\(A\_1\\). O que ficou faltando é a segunda. Medindo o erro como nas aulas 5 e 11, pela soma dos quadrados das diferenças:

\\[
1{,}5^2 + (-1{,}5)^2 + (-0{,}5)^2 + 0{,}5^2 = 2{,}25 + 2{,}25 + 0{,}25 + 0{,}25 = 5
\\]

Deu \\(\\sigma\_2^2\\). E a soma dos quadrados das entradas de \\(A\\) é \\(9 + 0 + 16 + 25 = 50\\), que é \\(\\sigma\_1^2 + \\sigma\_2^2 = 45 + 5\\). A primeira peça, sozinha, carrega 45 dos 50, ou 90%.

Nenhuma outra matriz de posto 1 chega mais perto de \\(A\\) do que \\(A\_1\\). O resultado geral é de Eckart e Young (1936, "The approximation of one matrix by another of lower rank", revista Psychometrika), e fica sem demonstração: entre todas as matrizes de posto até \\(k\\), a que tem o menor erro ao quadrado é a soma das \\(k\\) maiores peças da SVD, e o erro é a soma dos \\(\\sigma^2\\) descartados.

Isso vira economia de espaço. Uma tabela \\(m \\times n\\) tem \\(m \\cdot n\\) números. Cada peça custa uma coluna de \\(m\\) números, uma linha de \\(n\\) e um \\(\\sigma\\). Com \\(k\\) peças são \\(k(m + n + 1)\\). (Dá para embutir o \\(\\sigma\\) na coluna, como na tabela de notas, e economizar um número por peça.) A figura faz a conta com um desenho de \\(24 \\times 24\\) quadradinhos, 576 números entre 0 e 1.

{{ result_chart(id="compressao", title="Um desenho em poucas peças", description="Figura interativa: um rosto desenhado em 24 por 24 quadradinhos e, ao lado, a soma das k maiores peças da SVD dele, com k de 1 a 10. Cada peça custa 49 números. Com 1 peça aparece só um borrão. Com 3 peças, 147 números no lugar de 576, o rosto já se reconhece e 96,2% da soma dos quadrados está guardada. Com 10 peças o desenho volta inteiro.") }}

Com \\(k = 3\\) são \\(3 \\cdot 49 = 147\\) números, um quarto do original, e o rosto já se reconhece. Com 10 peças o desenho volta inteiro, porque o posto dele é 10. Em um desenho tão pequeno a economia é modesta. Em uma foto de \\(1.000 \\times 1.000\\) pixels, 50 peças custam \\(50 \\cdot 2.001 = 100.050\\) números no lugar de 1.000.000.

No NumPy, a função é a `np.linalg.svd`:

```python
import numpy as np

A = np.array([[3.0, 0.0], [4.0, 5.0]])
U, s, Vt = np.linalg.svd(A)
print(s.round(3))                     # singular values, largest first
print(Vt[0].round(3))                 # v1, the first row of V transposed
print(U[:, 0].round(3))               # u1, the first column of U
piece = s[0] * np.outer(U[:, 0], Vt[0])
print(piece.round(3))                 # the largest piece
```

```
[6.708 2.236]
[-0.707 -0.707]
[-0.316 -0.949]
[[1.5 1.5]
 [4.5 4.5]]
```

Duas surpresas. A função devolve \\(V^{\\top}\\) já transposta, com os \\(\\mathbf{v}\\) nas linhas. E os sinais vieram trocados: saiu \\(-\\mathbf{v}\_1\\) e \\(-\\mathbf{u}\_1\\). Não há erro nisso. Trocar o sinal dos dois ao mesmo tempo dá a mesma peça, e a biblioteca escolhe um dos jeitos.

# A direção em que os dados mais se espalham

Cinco alunos fizeram duas provas, com notas de 0 a 10:

| Aluno | Prova 1 | Prova 2 |
|---|---|---|
| 1 | 8 | 5 |
| 2 | 6 | 7 |
| 3 | 4 | 1 |
| 4 | 2 | 3 |
| 5 | 5 | 4 |

Se eu tiver de descrever cada aluno com um número só, qual número perde menos informação? A resposta usa a SVD, em três passos.

**Centrar.** A média da prova 1 é 5 e a da prova 2 é 4. Subtraia de cada coluna a sua média. O que sobra é quanto cada aluno ficou acima ou abaixo da turma:

\\[
X = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\\\ -1 & -3 \\\\ -3 & -1 \\\\ 0 & 0 \\end{bmatrix}
\\]

**Medir o espalhamento em uma direção.** Escolha uma reta que passa pela origem, na direção de um vetor unitário \\(\\mathbf{d}\\). A sombra de um ponto \\(\\mathbf{x}\\) sobre essa reta, a projeção da aula 15, é o número \\(\\mathbf{x} \\cdot \\mathbf{d}\\). Vou chamar de **espalhamento** nessa direção a soma dos quadrados das sombras. Na horizontal, \\(\\mathbf{d} = (1; \\; 0)\\), as sombras são as notas centradas da prova 1:

\\[
3^2 + 1^2 + (-1)^2 + (-3)^2 + 0^2 = 20
\\]

Na diagonal, \\(\\mathbf{d} = \\frac{1}{\\sqrt{2}}(1; \\; 1)\\), a sombra do aluno 1 é \\((3 + 1)/\\sqrt{2} = 4/\\sqrt{2}\\), cujo quadrado é 8. As dos alunos 2, 3 e 4 têm o mesmo quadrado, e a do aluno 5 é zero. O espalhamento é \\(8 + 8 + 8 + 8 = 32\\). Na figura, gire a reta e acompanhe.

{{ result_chart(id="pca", title="Girar a reta e medir o espalhamento", description="Figura interativa: as notas de cinco alunos em duas provas, a média (5; 4) e uma reta que gira em torno dela. As sombras dos pontos sobre a reta aparecem como marcas. Com a reta na horizontal, o espalhamento é 20 de 40. A 45 graus é 32 de 40, o máximo. A 135 graus é 8, o mínimo.") }}

**Achar a melhor direção sem tentar todas.** As cinco sombras, juntas, são o vetor \\(X\\mathbf{d}\\), e o espalhamento é \\(\\lVert X\\mathbf{d} \\rVert^2\\). É a conta de "De onde saem os números": quem manda é \\(X^{\\top}X\\).

\\[
X^{\\top}X = \\begin{bmatrix} 9 + 1 + 1 + 9 + 0 & 3 + 3 + 3 + 3 + 0 \\\\ 3 + 3 + 3 + 3 + 0 & 1 + 9 + 9 + 1 + 0 \\end{bmatrix} = \\begin{bmatrix} 20 & 12 \\\\ 12 & 20 \\end{bmatrix}
\\]

De \\((20 - \\lambda)^2 = 144\\) saem \\(\\lambda = 32\\), com \\(\\mathbf{v}\_1 = \\frac{1}{\\sqrt{2}}(1; \\; 1)\\), e \\(\\lambda = 8\\), com \\(\\mathbf{v}\_2 = \\frac{1}{\\sqrt{2}}(-1; \\; 1)\\). Qualquer direção unitária é uma mistura \\(\\mathbf{d} = a\\mathbf{v}\_1 + b\\mathbf{v}\_2\\) com \\(a^2 + b^2 = 1\\), por Pitágoras. O espalhamento nela é

\\[
\\begin{aligned}
\\lVert X\\mathbf{d} \\rVert^2 &= (aX\\mathbf{v}\_1 + bX\\mathbf{v}\_2) \\cdot (aX\\mathbf{v}\_1 + bX\\mathbf{v}\_2) \\\\
&= a^2 \\lVert X\\mathbf{v}\_1 \\rVert^2 + 2ab \\, (X\\mathbf{v}\_1) \\cdot (X\\mathbf{v}\_2) + b^2 \\lVert X\\mathbf{v}\_2 \\rVert^2 && \\text{distribuí o produto} \\\\
&= 32a^2 + 0 + 8b^2 && \\text{as saídas são perpendiculares}
\\end{aligned}
\\]

Com \\(a^2 + b^2 = 1\\), dá para trocar \\(b^2\\) por \\(1 - a^2\\): \\(32a^2 + 8(1 - a^2) = 8 + 24a^2\\). O maior valor possível é 32, quando \\(a = 1\\) e \\(b = 0\\). A direção de maior espalhamento é \\(\\mathbf{v}\_1\\), o primeiro vetor singular à direita da tabela centrada. Ela é a **primeira componente principal**. A segunda é \\(\\mathbf{v}\_2\\), perpendicular à primeira, e fica com os 8 que sobram.

O total é 40, medido de qualquer jeito: \\(20 + 20\\) nos eixos das provas, \\(32 + 8\\) nos eixos novos. A **fração explicada** pela primeira componente é \\(32/40 = 80\\%\\). O número que resume cada aluno é a sombra dele em \\(\\mathbf{v}\_1\\), a soma das duas notas centradas dividida por \\(\\sqrt{2}\\). Para os alunos 1 e 2 dá 2,83, para os alunos 3 e 4 dá −2,83, e para o 5 dá zero. É uma nota geral. O que se perdeu foi a diferença entre as provas, que distinguia o aluno 1 do aluno 2.

Essa técnica é a **análise de componentes principais**, ou **PCA**, de principal component analysis. Vem de Pearson (1901, "On lines and planes of closest fit to systems of points in space", revista Philosophical Magazine). No código, é a SVD da tabela centrada:

```python
import numpy as np

scores = np.array([[8, 5], [6, 7], [4, 1], [2, 3], [5, 4]], dtype=float)
X = scores - scores.mean(axis=0)      # subtract the mean of each column
U, s, Vt = np.linalg.svd(X)
print(Vt[0].round(3))                 # first principal component
print(s**2)                           # spread along each component
print((X @ Vt[0]).round(2))           # each student as one number
```

```
[-0.707 -0.707]
[32.  8.]
[-2.83 -2.83  2.83  2.83  0.  ]
```

O sinal veio trocado de novo, e nesta saída os alunos acima da média têm número negativo. O espalhamento dividido pelo número de pontos tem nome próprio, variância, e é assunto da aula 25. Lá, \\(X^{\\top}X\\) dividida pelo número de pontos também ganha nome: matriz de covariância. Um aviso de notação: lá, \\(\\sigma\\) passa a ser o desvio padrão e \\(\\Sigma\\), a matriz de covariância. São as letras desta aula com outro significado.

# Onde isso aparece em ML

## O LoRA, de novo

Na aula 17, o LoRA trocava a correção de uma matriz de pesos \\(4.096 \\times 4.096\\) por um produto \\(BA\\), com \\(B\\) de formato \\(4.096 \\times 8\\) e \\(A\\) de \\(8 \\times 4.096\\): 65.536 números no lugar de 16.777.216. Agora dá para dizer o que se perde com isso. O produto \\(BA\\) é a soma de 8 peças, uma para cada coluna de \\(B\\) com a linha correspondente de \\(A\\), e por isso tem posto no máximo 8. Pelo resultado de Eckart e Young, a melhor matriz de posto 8 para imitar uma correção qualquer é a soma das 8 maiores peças da SVD dela, e o erro é a soma dos \\(\\sigma^2\\) que ficam de fora.

Se a correção de que a tarefa precisa tem poucos valores singulares grandes, perde-se pouco. Essa é a hipótese de Hu e colegas (2022, "LoRA: Low-Rank Adaptation of Large Language Models", conferência ICLR): a de que a mudança dos pesos no fine-tuning tem posto baixo. O LoRA não calcula SVD nenhuma. Ele treina \\(B\\) e \\(A\\) direto, com gradient descent. A SVD serve para medir o tamanho do corte na matriz. O estrago na tarefa é outra conta, porque uma peça pequena pode ser a que certas entradas usam. Na matriz diagonal com 100 e 1, guardar só a maior peça conserva 99,99% da soma dos \\(\\sigma^2\\), e a entrada \\((0; \\; 1)\\) passa a dar zero.

## Embeddings em um gráfico

Um embedding tem centenas de dimensões, e ninguém enxerga 768 eixos. O PCA escolhe os dois eixos em que os pontos mais se espalham, e cada palavra vira um ponto no plano.

O gráfico esconde muita coisa. Se as duas primeiras componentes explicam 15% do espalhamento, os outros 85% não estão no desenho. Dois grupos separados no plano são só uma pista: a separação pode vir de um detalhe sem importância, como o tamanho dos textos. Dois grupos misturados no plano podem estar bem separados em uma direção que o desenho não mostra. E cada eixo é uma mistura de todas as dimensões, quase nunca com um significado limpo.

# Onde as pessoas tropeçam

O primeiro tropeço é confundir valor singular com autovalor. A matriz \\(A\\) desta aula tem autovalores 3 e 5, com autovetores \\((1; \\; -2)\\) e \\((0; \\; 1)\\), e valores singulares 6,71 e 2,24. Os dois só coincidem em matrizes simétricas sem autovalor negativo.

O segundo é esquecer de centrar. Sem subtrair as médias, a primeira direção das notas sai \\((0{,}77; \\; 0{,}63)\\), quase a direção da média \\((5; \\; 4)\\), que com norma 1 é \\((0{,}78; \\; 0{,}62)\\). Ela "explica" 97% e só diz onde a nuvem de pontos está, e não como ela se espalha.

O terceiro é misturar unidades. Se uma coluna está em metros e a outra em milímetros, a de números grandes domina o espalhamento, e a primeira componente vira essa coluna. O remédio é pôr as colunas na mesma escala antes, e a aula 25 mostra como.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(A = U\\Sigma V^{\\top}\\) | SVD: um giro, um esticão e outro giro (um dos giros pode vir com um espelho); vale para qualquer matriz |
| valores singulares \\(\\sigma\\) | os esticões, do maior para o menor, nunca negativos |
| \\(A\\mathbf{v} = \\sigma\\mathbf{u}\\) | entradas perpendiculares \\(\\mathbf{v}\\) dão saídas perpendiculares \\(\\mathbf{u}\\) |
| \\(A^{\\top}A\\) | matriz simétrica com autovetores \\(\\mathbf{v}\\) e autovalores \\(\\sigma^2\\) |
| peça \\(\\sigma\\mathbf{u}\\mathbf{v}^{\\top}\\) | coluna vezes linha, de posto 1; a matriz é a soma das peças |
| aproximação de posto \\(k\\) | as \\(k\\) maiores peças; o erro ao quadrado é a soma dos \\(\\sigma^2\\) descartados |
| centrar | subtrair de cada coluna a sua média |
| espalhamento | soma dos quadrados das sombras dos pontos em uma direção |
| componente principal | direção de maior espalhamento: \\(\\mathbf{v}\_1\\) da tabela centrada |
| fração explicada | \\(\\sigma\_1^2\\) dividido pela soma de todos os \\(\\sigma^2\\) |

# Exercícios

**1.** A tabela de linhas \\((2; \\; 4; \\; 6)\\), \\((1; \\; 2; \\; 3)\\) e \\((3; \\; 6; \\; 9)\\) tem posto 1. Escreva-a como uma coluna vezes uma linha. Quantos números bastam para guardá-la?

{% solution() %}
Todas as linhas são múltiplos de \\((1; \\; 2; \\; 3)\\): o dobro, uma vez e o triplo. A coluna é \\((2; \\; 1; \\; 3)\\) e a linha é \\((1; \\; 2; \\; 3)\\). Bastam 6 números no lugar de 9.
{% end %}

**2.** Ache a SVD da matriz \\(B\\) de linhas \\((2; \\; 2)\\) e \\((-1; \\; 1)\\), seguindo os quatro passos.

{% solution() %}
Primeiro, \\(B^{\\top}B\\). As colunas de \\(B\\) são \\((2; \\; -1)\\) e \\((2; \\; 1)\\), e cada entrada é o produto interno de duas colunas:

\\[
B^{\\top}B = \\begin{bmatrix} 4 + 1 & 4 - 1 \\\\ 4 - 1 & 4 + 1 \\end{bmatrix} = \\begin{bmatrix} 5 & 3 \\\\ 3 & 5 \\end{bmatrix}
\\]

De \\((5 - \\lambda)^2 = 9\\) saem \\(5 - \\lambda = 3\\) ou \\(5 - \\lambda = -3\\), isto é, \\(\\lambda = 2\\) ou \\(\\lambda = 8\\). Para \\((1; \\; 1)\\), a matriz devolve \\((8; \\; 8)\\). Para \\((-1; \\; 1)\\), devolve \\((-2; \\; 2)\\). Então \\(\\mathbf{v}\_1 = \\frac{1}{\\sqrt{2}}(1; \\; 1)\\) e \\(\\mathbf{v}\_2 = \\frac{1}{\\sqrt{2}}(-1; \\; 1)\\).

Os valores singulares são \\(\\sigma\_1 = \\sqrt{8} = 2\\sqrt{2} \\approx 2{,}83\\) e \\(\\sigma\_2 = \\sqrt{2} \\approx 1{,}41\\).

Por fim, \\(B(1; \\; 1) = (4; \\; 0)\\) e \\(B(-1; \\; 1) = (0; \\; 2)\\). Dividindo por \\(\\sqrt{2}\\), da norma da entrada, e pelo \\(\\sigma\\):

\\[
\\mathbf{u}\_1 = \\frac{1}{\\sqrt{2} \\cdot 2\\sqrt{2}} \\begin{bmatrix} 4 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}
\\qquad
\\mathbf{u}\_2 = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}
\\]

\\(U\\) é a identidade. Esta matriz gira 45° no sentido horário, estica, e não precisa do segundo giro.
{% end %}

**3.** Com a resposta do exercício 2, escreva as duas peças de \\(B\\). Guardando só a primeira, qual é o erro ao quadrado, e que fração da soma dos quadrados fica guardada?

{% solution() %}
\\[
\\sigma\_1\\mathbf{u}\_1\\mathbf{v}\_1^{\\top} = \\frac{2\\sqrt{2}}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & 2 \\\\ 0 & 0 \\end{bmatrix}
\\qquad
\\sigma\_2\\mathbf{u}\_2\\mathbf{v}\_2^{\\top} = \\frac{\\sqrt{2}}{\\sqrt{2}} \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix} \\begin{bmatrix} -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ -1 & 1 \\end{bmatrix}
\\]

A soma das duas devolve \\(B\\). O erro de guardar só a primeira é a segunda peça: \\((-1)^2 + 1^2 = 2\\), que é \\(\\sigma\_2^2\\). A soma dos quadrados de \\(B\\) é \\(4 + 4 + 1 + 1 = 10\\), e a primeira peça guarda \\(8/10 = 80\\%\\).
{% end %}

**4.** Uma tabela tem 1.000 linhas e 800 colunas. Quantos números custa guardar as 20 maiores peças da SVD dela? Que porcentagem do original é isso?

{% solution() %}
Cada peça custa \\(1.000 + 800 + 1 = 1.801\\) números, e 20 peças custam \\(20 \\cdot 1.801 = 36.020\\). A tabela tem \\(1.000 \\cdot 800 = 800.000\\). São \\(36.020 / 800.000 \\approx 4{,}5\\%\\) do original.
{% end %}

**5.** A matriz \\(S\\) de linhas \\((0; \\; 2)\\) e \\((2; \\; 0)\\) é simétrica. Ache os autovalores dela, testando \\((1; \\; 1)\\) e \\((1; \\; -1)\\), e os valores singulares. Depois faça o mesmo com a matriz da aula 21, de linhas \\((2; \\; 1)\\) e \\((1; \\; 2)\\), que tem autovalores 3 e 1. O que muda de um caso para o outro?

{% solution() %}
\\(S(1; \\; 1) = (2; \\; 2)\\), autovalor 2. \\(S(1; \\; -1) = (-2; \\; 2)\\), que é \\(-2\\) vezes a entrada: autovalor −2.  
\\(S^{\\top}S\\) tem linhas \\((4; \\; 0)\\) e \\((0; \\; 4)\\). É diagonal, com autovalores 4 e 4, e os valores singulares são 2 e 2.  
Na matriz da aula 21, \\(A^{\\top}A\\) tem linhas \\((5; \\; 4)\\) e \\((4; \\; 5)\\). De \\((5 - \\lambda)^2 = 16\\) saem \\(\\lambda = 9\\) e \\(\\lambda = 1\\), e os valores singulares são 3 e 1, iguais aos autovalores.  
Em uma matriz simétrica, cada valor singular é um autovalor sem o sinal. Um valor singular nunca é negativo. O sinal de menos de \\(S\\) foi parar nos vetores: a saída aponta para o lado oposto ao da entrada.
{% end %}

**6.** Quatro pontos: \\((6; \\; 4)\\), \\((2; \\; 2)\\), \\((5; \\; 5)\\) e \\((3; \\; 1)\\). Centre a tabela, monte \\(X^{\\top}X\\), ache a primeira componente principal e a fração explicada. Compare com o espalhamento na horizontal.

{% solution() %}
As médias são 4 e 3. Os pontos centrados são \\((2; \\; 1)\\), \\((-2; \\; -1)\\), \\((1; \\; 2)\\) e \\((-1; \\; -2)\\).

\\[
X^{\\top}X = \\begin{bmatrix} 4 + 4 + 1 + 1 & 2 + 2 + 2 + 2 \\\\ 2 + 2 + 2 + 2 & 1 + 1 + 4 + 4 \\end{bmatrix} = \\begin{bmatrix} 10 & 8 \\\\ 8 & 10 \\end{bmatrix}
\\]

De \\((10 - \\lambda)^2 = 64\\) saem \\(\\lambda = 18\\) e \\(\\lambda = 2\\). Para \\((1; \\; 1)\\), a matriz devolve \\((18; \\; 18)\\), então a primeira componente é \\(\\frac{1}{\\sqrt{2}}(1; \\; 1)\\), com espalhamento 18. O total é \\(10 + 10 = 20\\), e a fração explicada é \\(18/20 = 90\\%\\). Na horizontal, o espalhamento é 10, metade do total.
{% end %}

**7.** Na tabela das provas, suponha que a prova 2 valesse de 0 a 100, com todas as notas dela multiplicadas por 10. Calcule o espalhamento na vertical e o total. Sem achar autovalores, o que dá para dizer sobre a primeira componente?

{% solution() %}
As notas centradas da prova 2 passam a ser 10, 30, −30, −10 e 0. O espalhamento na vertical é \\(100 + 900 + 900 + 100 = 2.000\\). Na horizontal continua 20, e o total é 2.020.  
A primeira componente é a direção de maior espalhamento, então explica no mínimo o que a vertical explica: \\(2.000 / 2.020 \\approx 99\\%\\). Ela é praticamente a prova 2 sozinha. A prova 1 sumiu da análise só porque seus números são menores. É por isso que se põem as colunas na mesma escala antes do PCA.
{% end %}

**8.** Um LoRA usa \\(d = 1.024\\) e \\(r = 4\\). Quantos números são treinados, e quantas vezes isso é menor que a matriz inteira? Suponha agora que a correção ideal tenha valores singulares 10, 5, 1 e 0,5, e os demais iguais a zero. Que fração da soma dos quadrados a melhor matriz de posto 2 guarda?

{% solution() %}
\\(B\\) tem \\(1.024 \\cdot 4 = 4.096\\) números e \\(A\\) tem outros 4.096: 8.192 ao todo. A matriz inteira tem \\(1.024^2 = 1.048.576\\), 128 vezes mais.  
A melhor matriz de posto 2 fica com as duas maiores peças. A soma dos \\(\\sigma^2\\) é \\(100 + 25 + 1 + 0{,}25 = 126{,}25\\). As duas maiores guardam \\(125 / 126{,}25 \\approx 99\\%\\), e o erro ao quadrado é \\(1 + 0{,}25 = 1{,}25\\).
{% end %}
