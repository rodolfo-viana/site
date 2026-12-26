+++
title = "Matrizes que movem o espaço"
description = "Uma matriz pega todos os pontos do plano e os muda de lugar. O que dá para desfazer, o que se perde e como medir isso."
date = "2026-12-24"
weight = 20
slug = "matrizes-que-movem-o-espaco"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-transformations"
math = true
toc = true
+++

# A foto torta

Você fotografou um recibo em cima da mesa, e ele saiu de lado. O editor de fotos do celular resolve com um toque em "girar". Ao lado desse botão há outros: esticar, espelhar, inclinar. Cada um pega todos os pontos da foto de uma vez e os muda de lugar.

Na aula 16, uma matriz recebia um vetor e devolvia outro, e ninguém perguntou onde esses vetores ficavam. Um vetor de dois números é um ponto do plano, e uma matriz \\(2 \\times 2\\) leva cada ponto do plano para outro lugar. Girar, esticar, espelhar e inclinar são quatro matrizes.

Vista como movimento, a matriz responde a três perguntas que a tabela de números escondia: quanto ela aumenta as áreas, se o que ela fez pode ser desfeito e quanta informação ela joga fora. Nos papers de ML, as respostas têm os nomes de determinante, inversa e posto.

# Cada botão é uma matriz

Marque cada ponto da foto pela posição em relação ao centro. O ponto \\((2; \\; 1)\\) fica 2 para a direita e 1 para cima. É o vetor da aula 13, com o centro da foto no papel de origem.

O botão de esticar dobra a largura, e o ponto \\((2; \\; 1)\\) vai para \\((4; \\; 1)\\). Quem faz isso é uma matriz diagonal, como as da aula 16:

\\[
\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 \\cdot 2 + 0 \\cdot 1 \\\\ 0 \\cdot 2 + 1 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}
\\]

O botão de espelhar troca a direita pela esquerda, e \\((2; \\; 1)\\) vai para \\((-2; \\; 1)\\). O de inclinar empurra cada ponto para a direita, tanto mais quanto mais alto ele está: quem está na altura 1 anda 1, quem está na altura 2 anda 2, e quem está na altura 0 fica parado. O ponto \\((2; \\; 1)\\) vai para \\((3; \\; 1)\\). É o que o itálico faz com uma letra, e o nome técnico é **cisalhamento** (_shear_).

| Botão | Matriz | Para onde vai \\((2; \\; 1)\\) |
|---|---|---|
| esticar | \\(\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) | \\((4; \\; 1)\\) |
| espelhar | \\(\\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) | \\((-2; \\; 1)\\) |
| inclinar | \\(\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}\\) | \\((3; \\; 1)\\) |

Confira a última linha: \\(1 \\cdot 2 + 1 \\cdot 1 = 3\\) e \\(0 \\cdot 2 + 1 \\cdot 1 = 1\\).

## As colunas dizem tudo

A aula 16 deixou um fato para depois: a coluna \\(j\\) de uma matriz é o que ela devolve quando a entrada \\(j\\) vale 1 e as outras valem 0. No plano, essas entradas são as setas \\((1; \\; 0)\\), um passo para a direita, e \\((0; \\; 1)\\), um passo para cima. Então **a primeira coluna é o lugar para onde vai \\((1; \\; 0)\\), e a segunda é o lugar para onde vai \\((0; \\; 1)\\)**.

Na matriz de inclinar, a primeira coluna é \\((1; \\; 0)\\): a seta deitada, de altura 0, não saiu do lugar. A segunda é \\((1; \\; 1)\\): a seta em pé tombou para a direita.

As duas colunas bastam para achar o destino de qualquer ponto. O ponto \\((2; \\; 1)\\) é 2 passos para a direita e 1 para cima, ou \\(2 \\cdot (1; \\; 0) + 1 \\cdot (0; \\; 1)\\). Como a matriz é linear (aula 16), ela pode agir em cada parcela e somar depois, e o ponto vai para 2 vezes a primeira coluna mais 1 vez a segunda:

\\[
2 \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} + 1 \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}
\\]

Vale para qualquer matriz. Pegue a da padaria da aula 16, só com as linhas da farinha e dos ovos. Aqui ela se chama \\(A\\), porque a letra \\(R\\) vai ficar com o giro:

\\[
A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

Lá, as colunas eram o gasto de uma fornada de pão e o de uma fornada de bolo. Aqui são os destinos das duas setas, \\((3; \\; 1)\\) e \\((1; \\; 2)\\), e o ponto \\((2; \\; 1)\\) vai para \\(2 \\cdot (3; \\; 1) + 1 \\cdot (1; \\; 2) = (7; \\; 4)\\).

{{ result_chart(id="grade", title="O que uma matriz faz com a grade", description="Figura interativa: uma grade do plano e uma letra F, antes e depois de passar por uma matriz de quatro números ajustáveis. No início a matriz é a de inclinar, de colunas (1; 0) e (1; 1), e o ponto (2; 1) vai para (3; 1).") }}

A grade clara é o plano antes da matriz, e a escura, depois. Passe pelos botões e mexa nos quatro números. As linhas da grade continuam retas, e o centro não sai do lugar. As que eram paralelas continuam paralelas e igualmente espaçadas, embora o espaço entre elas possa mudar de tamanho. No caso extremo, o do botão "Achatar", elas caem todas em uma reta só; ele volta mais adiante. É o desenho da palavra "linear". Um efeito que entorta as linhas, como o da lente olho de peixe, não cabe em matriz nenhuma.

## Girar

Para montar a matriz de um movimento, basta descobrir para onde vão as duas setas. No giro de 90° no sentido anti-horário, o que conserta a foto do recibo, a seta \\((1; \\; 0)\\) apontava para a direita e passa a apontar para cima: \\((0; \\; 1)\\). A seta \\((0; \\; 1)\\) apontava para cima e passa a apontar para a esquerda: \\((-1; \\; 0)\\). Com os dois destinos nas colunas, a matriz está pronta:

\\[
R = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}
\\]

\\[
R \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 0 \\cdot 2 + (-1) \\cdot 1 \\\\ 1 \\cdot 2 + 0 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 2 \\end{bmatrix}
\\]

Para um ângulo \\(\\theta\\) qualquer, a aula 14 já tem a resposta. A seta \\((1; \\; 0)\\) mede 1 e, girada de \\(\\theta\\), termina no ponto do círculo de raio 1 que fica nesse ângulo, \\((\\cos\\theta; \\; \\sin\\theta)\\). A seta \\((0; \\; 1)\\) continua 90° à frente dela: passe \\((\\cos\\theta; \\; \\sin\\theta)\\) pela matriz \\(R\\) e sai \\((-\\sin\\theta; \\; \\cos\\theta)\\). Essas duas colunas formam a **matriz de rotação**:

\\[
R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}
\\]

Com \\(\\theta = 90^{\\circ}\\), o cosseno é 0 e o seno é 1, e a fórmula devolve \\(R\\). Para outro ângulo de números redondos, use o do vetor \\((0{,}6; \\; 0{,}8)\\) da aula 13, que tem norma 1 e fica a uns 53° da horizontal:

\\[
\\begin{bmatrix} 0{,}6 & -0{,}8 \\\\ 0{,}8 & 0{,}6 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 1{,}2 - 0{,}8 \\\\ 1{,}6 + 0{,}6 \\end{bmatrix} = \\begin{bmatrix} 0{,}4 \\\\ 2{,}2 \\end{bmatrix}
\\]

# Um depois do outro

Gire a foto e depois estique. Chame de \\(D\\) a matriz do botão de esticar. O ponto \\((2; \\; 1)\\) vai para \\((-1; \\; 2)\\) no giro e para \\((-2; \\; 2)\\) na esticada. Na ordem contrária, ele vai para \\((4; \\; 1)\\) na esticada e para \\((-1; \\; 4)\\) no giro. Uma foto de 4 por 3, girada e depois esticada, fica com 6 de largura e 4 de altura. Esticada e depois girada, fica com 3 de largura e 8 de altura.

Aplicar uma matriz depois da outra é o produto da aula 17, que se lê da direita para a esquerda. "Girar e depois esticar" é \\(DR\\), porque \\(R\\) está encostada no vetor e age primeiro:

\\[
\\begin{aligned}
DR &= \\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & -2 \\\\ 1 & 0 \\end{bmatrix} \\\\[4pt]
RD &= \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 0 & -1 \\\\ 2 & 0 \\end{bmatrix}
\\end{aligned}
\\]

Dois giros escapam da regra da ordem, porque os ângulos se somam: \\(R(\\theta\_1)\\,R(\\theta\_2) = R(\\theta\_1 + \\theta\_2)\\). Girar 30° e depois 60° dá no mesmo que girar 60° e depois 30°. Dois giros de 90° dão \\(R \\cdot R\\), a matriz com \\(-1\\) nas duas posições da diagonal, que manda cada ponto para o lado oposto do centro: o giro de 180°. Guarde a soma dos ângulos, que ela volta no fim da aula.

# Quanto a área muda

Estique a foto para o dobro da largura e ela ocupa o dobro da área. Gire, e a área não muda. Para medir isso em uma matriz qualquer, olhe o quadrado que tem as setas \\((1; \\; 0)\\) e \\((0; \\; 1)\\) como lados. Ele tem área 1 e vira o paralelogramo que tem as duas colunas como lados.

Com a matriz \\(A\\), os cantos do paralelogramo são \\((0; \\; 0)\\), \\((3; \\; 1)\\), \\((4; \\; 3)\\) e \\((1; \\; 2)\\). Desenhe em volta um retângulo de 4 por 3, de área 12, e desconte as sobras:

- dois triângulos de catetos 3 e 1, cada um a metade de um retângulo de 3 por 1: área 3 ao todo
- dois triângulos de catetos 1 e 2: área 2 ao todo
- dois quadradinhos de lado 1 nos cantos: área 2 ao todo

Fica \\(12 - 3 - 2 - 2 = 5\\). A matriz \\(A\\) multiplica a área por 5.

{{ result_chart(id="determinante", title="O quadrado de lado 1 vira um paralelogramo", description="Figura interativa: as duas colunas de uma matriz, com pontas que se arrastam, e o paralelogramo que elas formam. Com as colunas (3; 1) e (1; 2), o retângulo de 4 por 3 em volta tem área 12, as sobras somam 7 e o paralelogramo tem área 5.") }}

Agora com letras. Chame os quatro números da matriz de \\(a\\), \\(b\\), \\(c\\) e \\(d\\), com colunas \\((a; \\; c)\\) e \\((b; \\; d)\\). O desenho supõe os quatro positivos e a primeira coluna mais deitada que a segunda, como em \\(A\\); a fórmula que sai dele vale para qualquer matriz. O retângulo tem largura \\(a + b\\) e altura \\(c + d\\). Um par de triângulos soma \\(ac\\), o outro soma \\(bd\\), e cada retângulo de canto mede \\(b\\) por \\(c\\):

\\[
\\begin{aligned}
\\text{área} &= (a + b)(c + d) - ac - bd - 2bc \\\\
&= ac + ad + bc + bd - ac - bd - 2bc \\\\
&= ad - bc
\\end{aligned}
\\]

Esse número é o **determinante** da matriz. Escreve-se \\(\\det(A)\\) e lê-se "determinante de A":

\\[
\\det \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc
\\]

É o produto de uma diagonal menos o produto da outra. Para \\(A\\), \\(3 \\cdot 2 - 1 \\cdot 1 = 5\\), como nas sobras. O fator vale para qualquer figura, porque a grade é feita de quadradinhos iguais e todos viram paralelogramos iguais.

Os botões do editor, pela mesma conta:

| Botão | Determinante | O que acontece |
|---|---|---|
| esticar | \\(2 \\cdot 1 - 0 \\cdot 0 = 2\\) | a área dobra |
| inclinar | \\(1 \\cdot 1 - 1 \\cdot 0 = 1\\) | a área não muda |
| girar 90° | \\(0 \\cdot 0 - (-1) \\cdot 1 = 1\\) | a área não muda |
| espelhar | \\((-1) \\cdot 1 - 0 \\cdot 0 = -1\\) | a área não muda, e a foto sai do avesso |

O cisalhamento entorta a foto sem mudar a área, como um baralho empurrado de lado, que fica torto e continua com as mesmas cartas. A rotação de qualquer ângulo tem determinante \\(\\cos\\theta \\cdot \\cos\\theta - (-\\sin\\theta) \\cdot \\sin\\theta\\), que é \\(\\cos^2\\theta + \\sin^2\\theta\\) e vale 1 pela aula 14.

O sinal negativo do espelho avisa que a figura virou do avesso: um texto na foto passa a ser lido de trás para a frente, e giro nenhum conserta isso. O tamanho do determinante diz quanto a área cresce, e o sinal, se houve espelhamento. Na figura, arraste a ponta de uma coluna até ela cruzar a outra e veja o sinal trocar.

Em um produto, os fatores de área se multiplicam: \\(\\det(AB) = \\det(A) \\cdot \\det(B)\\). O determinante de \\(DR\\) é \\(0 \\cdot 0 - (-2) \\cdot 1 = 2\\), o 2 da esticada vezes o 1 do giro.

## Determinante zero

Suponha que a padaria mude a receita do bolo, e ele passe a gastar exatamente o mesmo que o pão, 3 kg de farinha e 1 ovo:

\\[
B = \\begin{bmatrix} 3 & 3 \\\\ 1 & 1 \\end{bmatrix} \\qquad \\det(B) = 3 \\cdot 1 - 3 \\cdot 1 = 0
\\]

As duas colunas apontam para o mesmo lado, e o paralelogramo fechou. O plano inteiro foi junto: o ponto \\((x; \\; y)\\) vai para \\(x \\cdot (3; \\; 1) + y \\cdot (3; \\; 1) = (x + y) \\cdot (3; \\; 1)\\), e tudo cai na reta que passa pela origem e por \\((3; \\; 1)\\).

O botão "Achatar" da primeira figura faz algo parecido com a matriz de linhas \\((1; \\; 0)\\) e \\((0; \\; 0)\\): zera a altura e deixa de cada ponto só a sombra no eixo horizontal. Um movimento assim se chama **projeção**.

{{ lesson_video(name="grade-em-movimento", title="Animação: a mesma grade sob três matrizes", caption="A matriz de inclinar mantém a área do quadrado, a da padaria multiplica por 5 e a do bolo igual ao pão achata tudo em uma reta.") }}

# Desfazer

Sem o histórico do editor, como voltar à foto de antes? Cada botão tem outro que o anula:

| Botão | Quem desfaz | Matriz que desfaz |
|---|---|---|
| esticar | encolher a largura à metade | \\(\\begin{bmatrix} 0{,}5 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) |
| inclinar | inclinar para o outro lado | \\(\\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\end{bmatrix}\\) |
| girar 90° | girar 90° no sentido horário | \\(\\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}\\) |
| espelhar | espelhar de novo | \\(\\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) |

A matriz que desfaz \\(A\\) é a **inversa** de \\(A\\). Escreve-se \\(A^{-1}\\) e lê-se "A inversa". Aplicar \\(A\\) e depois \\(A^{-1}\\) devolve cada ponto ao lugar de onde saiu, que é o que a identidade da aula 16 faz:

\\[
A^{-1}A = I
\\]

O expoente é o da aula 3, em que \\(a^{-1}\\) era \\(1/a\\), o número que multiplicado por \\(a\\) dá 1.

Para a matriz da padaria, desfazer tem uso. Na aula 16, a encomenda de 4 fornadas de pão e 2 de bolo dava uma lista com 14 kg de farinha e 8 ovos. Faça o caminho de volta: você só tem a lista \\((14; \\; 8)\\) e quer a encomenda \\((x; \\; y)\\).

\\[
\\begin{aligned}
3x + y &= 14 \\\\
x + 2y &= 8
\\end{aligned}
\\]

Multiplique a primeira equação por 2, para as duas terem \\(2y\\): \\(6x + 2y = 28\\). Subtraia a segunda, e o \\(y\\) some: \\(5x = 20\\), então \\(x = 4\\). De volta à primeira, \\(y = 14 - 3 \\cdot 4 = 2\\).

A mesma manobra com letras resolve todos os casos de uma vez:

\\[
\\begin{aligned}
ax + by &= p \\\\
cx + dy &= q
\\end{aligned}
\\]

Multiplique a primeira por \\(d\\), a segunda por \\(b\\), e subtraia: \\((ad - bc)\\,x = dp - bq\\). Para o \\(y\\), multiplique a primeira por \\(c\\), a segunda por \\(a\\), e subtraia a primeira da segunda: \\((ad - bc)\\,y = aq - cp\\). O determinante apareceu sozinho, e passa dividindo:

\\[
x = \\frac{dp - bq}{ad - bc} \\qquad y = \\frac{-cp + aq}{ad - bc}
\\]

Cada resposta combina \\(p\\) e \\(q\\) com números fixos, e isso é uma matriz vezes o vetor \\((p; \\; q)\\). Essa matriz é a inversa:

\\[
\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}
\\]

Em palavras: troque de lugar os dois números da diagonal, troque o sinal dos outros dois e divida tudo pelo determinante. Para a padaria:

\\[
A^{-1} = \\frac{1}{5} \\begin{bmatrix} 2 & -1 \\\\ -1 & 3 \\end{bmatrix} = \\begin{bmatrix} 0{,}4 & -0{,}2 \\\\ -0{,}2 & 0{,}6 \\end{bmatrix}
\\]

\\[
A^{-1} \\begin{bmatrix} 14 \\\\ 8 \\end{bmatrix} = \\begin{bmatrix} 5{,}6 - 1{,}6 \\\\ -2{,}8 + 4{,}8 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}
\\]

A encomenda voltou.

O determinante fica no denominador. Com a matriz \\(B\\), a do bolo igual ao pão, a fórmula manda dividir por zero, e a padaria explica por quê. As encomendas \\((4; \\; 2)\\), \\((3; \\; 3)\\) e \\((6; \\; 0)\\) dão todas a lista \\((18; \\; 6)\\): com receitas iguais, a lista só conta quantas fornadas foram, sem dizer de quê. Quem recebe \\((18; \\; 6)\\) não tem como saber qual das três era, e matriz nenhuma adivinha. Uma matriz de determinante zero não tem inversa, e é chamada de **singular**. A foto achatada em um risco também não volta.

## A melhor reta em uma linha

Na aula 11, a melhor reta dos aluguéis saiu de duas derivadas parciais igualadas a zero, e o exercício 6 da aula 10 separou as somas que aparecem nelas. Dá para montar esse sistema direto dos dados. Empilhe os seis apartamentos em uma matriz \\(X\\) de formato \\(6 \\times 2\\), com as áreas na primeira coluna e o número 1 na segunda, a que multiplica \\(b\\). Ponha os aluguéis em um vetor \\(\\mathbf{y}\\). Então

\\[
\\begin{aligned}
X^{\\top}X &= \\begin{bmatrix} 19.900 & 330 \\\\ 330 & 6 \\end{bmatrix} \\\\[4pt]
X^{\\top}\\mathbf{y} &= \\begin{bmatrix} 709.000 \\\\ 12.000 \\end{bmatrix}
\\end{aligned}
\\]

Cada número de \\(X^{\\top}X\\) é o produto interno de duas colunas de \\(X\\) (aula 17): as áreas com as áreas, as áreas com a coluna de 1, e a coluna de 1 com ela mesma. Com os dois parâmetros em um vetor \\(\\mathbf{w} = (w; \\; b)\\), o sistema e a solução ficam

\\[
\\begin{aligned}
X^{\\top}X\\,\\mathbf{w} &= X^{\\top}\\mathbf{y} \\\\[4pt]
\\mathbf{w} &= (X^{\\top}X)^{-1}X^{\\top}\\mathbf{y}
\\end{aligned}
\\]

Linha por linha, a primeira igualdade diz que \\(19.900\\,w + 330\\,b = 709.000\\) e que \\(330\\,w + 6\\,b = 12.000\\), as duas equações da aula 11 com as somas feitas. É um sistema como o da padaria, com números maiores. O determinante é \\(19.900 \\cdot 6 - 330 \\cdot 330 = 10.500\\), e a fórmula da inversa dá

\\[
\\begin{aligned}
w &= \\frac{6 \\cdot 709.000 - 330 \\cdot 12.000}{10.500} \\\\[4pt]
&= \\frac{294.000}{10.500} = 28 \\\\[10pt]
b &= \\frac{-330 \\cdot 709.000 + 19.900 \\cdot 12.000}{10.500} \\\\[4pt]
&= \\frac{4.830.000}{10.500} = 460
\\end{aligned}
\\]

São o 28 e o 460 da aula 2.

Aquela primeira igualdade tem o nome de **equações normais**. Ela vale para qualquer número de features, porque cada feature a mais é só uma coluna a mais em \\(X\\). A segunda é que pode falhar: ela pede a inversa de \\(X^{\\top}X\\), que não existe quando essa matriz é singular. Basta uma coluna de \\(X\\) repetir a informação de outra, como a área em metros quadrados ao lado da área em pés quadrados. Aí as equações normais continuam tendo solução, mas infinitas: muitas combinações de pesos dão exatamente as mesmas previsões.

# O que sobra depois de achatar

A matriz \\(B\\) achata o plano em uma reta, e \\(A\\) não achata nada. O número que separa as duas é o **posto** (_rank_): a dimensão do que sobra depois que a matriz age. O posto de \\(A\\) é 2, porque os resultados ainda cobrem o plano todo. O de \\(B\\) é 1, uma reta. A matriz só de zeros manda tudo para a origem e tem posto 0.

O posto se lê nas colunas. Tudo o que a matriz devolve é combinação linear das colunas dela (aula 13), e o conjunto dessas combinações é o **espaço gerado** pelas colunas (_span_). Duas colunas que não ficam na mesma reta pela origem geram o plano. Quando uma é múltipla da outra, as duas juntas só geram uma reta. Colunas em que nenhuma é combinação das outras são **linearmente independentes**, e o posto é o número de colunas independentes.

{{ result_chart(id="posto", title="Dezesseis encomendas e as listas que elas geram", description="Figura interativa: um quadro com 16 encomendas de pão e bolo e outro com a lista de farinha e ovos de cada uma. Um controle leva a receita do bolo de (1; 2) até (3; 1), que é a do pão. No início o determinante é 5 e as 16 listas são diferentes. No fim ele é 0 e sobram 7 listas, todas em uma reta.") }}

Leve o controle devagar até o fim. As listas vão se apertando, e só no último passo se empilham. As quatro encomendas em destaque, todas com 3 fornadas, terminam na mesma lista.

Achatar tem outro sintoma. Com \\(B\\), a seta \\((1; \\; -1)\\) vai para \\((3 - 3; \\; 1 - 1) = (0; \\; 0)\\): trocar uma fornada de bolo por uma de pão não muda a lista. Uma matriz com inversa nunca faz isso. Se \\(A\\mathbf{v} = \\mathbf{0}\\), então \\(\\mathbf{v} = A^{-1}\\mathbf{0} = \\mathbf{0}\\), e a única seta que vai para a origem é a que já estava nela. Só as matrizes que achatam mandam para o zero um vetor diferente de zero. E toda matriz que achata faz isso: quando \\(ad - bc = 0\\), a seta \\((d; \\; -c)\\) vai para \\((ad - bc; \\; cd - dc) = (0; \\; 0)\\). Em \\(B\\), ela é a própria \\((1; \\; -1)\\). (Se \\(c\\) e \\(d\\) forem zero, use \\((b; \\; -a)\\). Se os quatro forem zero, qualquer seta serve.) A aula 21 começa por esse fato.

Em matrizes maiores a ideia é a mesma, e o posto nunca passa do menor lado da matriz. Uma camada que recebe 768 números e devolve 64 tem posto 64 no máximo, e joga o resto fora de propósito. No LoRA da aula 17, o produto das duas matrizes magras tem posto \\(r\\) no máximo, e esse é o "low-rank" do nome.

# Matrizes que não deformam

O giro e o espelho são os botões que não deformam a foto: os comprimentos e os ângulos saem como entraram. Matrizes assim se chamam **ortogonais**.

Dá para reconhecê-las pelas colunas. As setas \\((1; \\; 0)\\) e \\((0; \\; 1)\\) medem 1 e são perpendiculares, e precisam continuar assim depois da matriz. Então o produto interno de cada coluna com ela mesma é 1, e o de uma com a outra é 0 (aula 15).

Chame a matriz de \\(Q\\), a letra de costume para as ortogonais (aqui ela não tem a ver com as queries da aula 19). Esses produtos internos são as entradas de \\(Q^{\\top}Q\\), já que as linhas de \\(Q^{\\top}\\) são as colunas de \\(Q\\). Para o giro de 53°:

\\[
\\begin{aligned}
Q^{\\top}Q &= \\begin{bmatrix} 0{,}6 & 0{,}8 \\\\ -0{,}8 & 0{,}6 \\end{bmatrix} \\begin{bmatrix} 0{,}6 & -0{,}8 \\\\ 0{,}8 & 0{,}6 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 0{,}36 + 0{,}64 & -0{,}48 + 0{,}48 \\\\ -0{,}48 + 0{,}48 & 0{,}64 + 0{,}36 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}
\\end{aligned}
\\]

A definição cabe em uma linha: \\(Q^{\\top}Q = I\\). Compare com \\(A^{-1}A = I\\): **a inversa de uma matriz ortogonal é a transposta**, e sai sem conta nenhuma.

Daí vem a garantia sobre os comprimentos. O quadrado da norma é o produto interno do vetor com ele mesmo, que se escreve \\(\\mathbf{x}^{\\top}\\mathbf{x}\\) (aula 17). Para o vetor depois do giro:

\\[
\\begin{aligned}
\\lVert Q\\mathbf{x} \\rVert^2 &= (Q\\mathbf{x})^{\\top}(Q\\mathbf{x}) = \\mathbf{x}^{\\top}Q^{\\top}Q\\,\\mathbf{x} \\\\[4pt]
&= \\mathbf{x}^{\\top}\\mathbf{x} = \\lVert \\mathbf{x} \\rVert^2
\\end{aligned}
\\]

O segundo passo usa a regra \\((AB)^{\\top} = B^{\\top}A^{\\top}\\), e o terceiro troca \\(Q^{\\top}Q\\) pela identidade. Com dois vetores diferentes a conta é igual, então os produtos internos se conservam, e os ângulos, que saem deles, também.

Teste com o vetor \\((3; \\; 4)\\), de norma 5:

\\[
\\begin{gathered}
Q \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 1{,}8 - 3{,}2 \\\\ 2{,}4 + 2{,}4 \\end{bmatrix} = \\begin{bmatrix} -1{,}4 \\\\ 4{,}8 \\end{bmatrix} \\\\[10pt]
\\sqrt{1{,}96 + 23{,}04} = 5
\\end{gathered}
\\]

O determinante de uma matriz ortogonal é 1, ou \\(-1\\) quando ela espelha. A volta não vale: o cisalhamento tem determinante 1 e leva \\((0; \\; 1)\\), que mede 1, para \\((1; \\; 1)\\), que mede uns 1,41. As matrizes ortogonais voltam nas aulas 21 e 22.

# Posição como giro: o RoPE

A attention da aula 19 não enxerga a ordem dos tokens, e o remédio da aula 14 era somar ao embedding um vetor que marca a posição. O RoPE, de Su e colegas (2024, "RoFormer: Enhanced Transformer with Rotary Position Embedding", revista Neurocomputing), usa rotações. Antes de calcular as notas, a query e a key de cada token são giradas por um ângulo proporcional à posição dele: o token da posição \\(m\\) gira \\(m \\cdot \\theta\\).

Para a conta sair de cabeça, tome \\(\\theta = 90^{\\circ}\\), a matriz \\(R\\) desta aula, com uma query \\(\\mathbf{q} = (1; \\; 2)\\) e uma key \\(\\mathbf{k} = (3; \\; 1)\\) inventadas. Ponha a query na posição 1 e a key na posição 3. A query gira uma vez, e a key, três:

\\[
\\begin{aligned}
R\\mathbf{q} &= (-2; \\; 1) \\qquad R^3\\mathbf{k} = (1; \\; -3) \\\\
\\text{nota} &= (-2) \\cdot 1 + 1 \\cdot (-3) = -5
\\end{aligned}
\\]

Agora empurre o par uma casa para a frente, com a query na posição 2 e a key na posição 4. A key dá a volta inteira e para onde começou:

\\[
\\begin{aligned}
R^2\\mathbf{q} &= (-1; \\; -2) \\qquad R^4\\mathbf{k} = (3; \\; 1) \\\\
\\text{nota} &= (-1) \\cdot 3 + (-2) \\cdot 1 = -5
\\end{aligned}
\\]

A nota não mudou. O que conta é a diferença entre as duas posições, 2 nos dois casos, e não o lugar do par na frase.

A razão está em duas propriedades dos giros. Escreva a nota como um produto de matrizes, com a regra da transposta:

\\[
\\begin{aligned}
&(R(m\\theta)\\,\\mathbf{q})^{\\top}(R(n\\theta)\\,\\mathbf{k}) \\\\[4pt]
&\\quad = \\mathbf{q}^{\\top}R(m\\theta)^{\\top}R(n\\theta)\\,\\mathbf{k}
\\end{aligned}
\\]

A matriz \\(R(m\\theta)\\) é ortogonal, então a transposta dela é a inversa, o giro de volta \\(R(-m\\theta)\\). E dois giros em fila somam os ângulos. O miolo da expressão vira um giro só:

\\[
\\begin{aligned}
R(m\\theta)^{\\top}R(n\\theta) &= R(-m\\theta)\\,R(n\\theta) \\\\[4pt]
&= R((n - m)\\,\\theta)
\\end{aligned}
\\]

Só a diferença \\(n - m\\) aparece. No exemplo ela vale 2, um giro de 180°, que leva \\(\\mathbf{k}\\) a \\((-3; \\; -1)\\), e \\((1; \\; 2) \\cdot (-3; \\; -1) = -5\\). É o que se quer de um modelo de linguagem: "banco" duas posições antes de "faliu" deve valer o mesmo no começo e no fim do texto. A ordem também entra na conta: com a key uma posição depois da query, a nota é \\((1; \\; 2) \\cdot (-1; \\; 3) = 5\\); uma posição antes, \\((1; \\; 2) \\cdot (1; \\; -3) = -5\\).

No método de verdade, os vetores têm dezenas ou centenas de números, agrupados em pares. Cada par gira como um ponto do plano, com a velocidade de um dos ponteiros do positional encoding da aula 14, dos rápidos aos lentos. Os values não giram.

# O que uma camada faz com o espaço

A camada da aula 16 calcula \\(W\\mathbf{x} + \\mathbf{b}\\). A matriz \\(W\\) gira, estica, inclina e, com posto baixo, achata. O viés desloca tudo, coisa que nenhuma matriz faz sozinha, e o conjunto se chama **transformação afim** (_affine_). Depois a ReLU zera as coordenadas negativas e dobra a grade. Por causa dessa dobra, duas camadas com ativação no meio não se fundem em uma só, como se fundiam na aula 17.

# No código

```python
import numpy as np

A = np.array([[3, 1], [1, 2]])
print(np.linalg.det(A))             # 5.000000000000001
print(np.linalg.inv(A))             # [[ 0.4 -0.2] [-0.2  0.6]]
print(np.linalg.solve(A, [14, 8]))  # [4. 2.]

B = np.array([[3, 3], [1, 1]])
print(np.linalg.matrix_rank(B))     # 1

areas = np.array([30, 40, 50, 60, 70, 80])
rents = np.array([1300, 1500, 1950, 2100, 2550, 2600])
X = np.column_stack([areas, np.ones(6, dtype=int)])
print(X.T @ X)                      # [[19900 330] [330 6]]
print(np.linalg.solve(X.T @ X, X.T @ rents))  # [ 28. 460.]
```

O determinante de \\(A\\) veio com um 1 perdido na décima quinta casa. É arredondamento, e por causa dele não se testa `det == 0` para saber se uma matriz é singular. Use `matrix_rank`.

A `solve` resolve o sistema sem montar a inversa, o que é mais rápido e erra menos. Já `np.linalg.inv(B)` termina no erro `Singular matrix`. No PyTorch os nomes são os mesmos, com `torch.linalg` na frente.

# Onde as pessoas tropeçam

O erro mais comum é ler os destinos nas linhas. Na matriz \\(R\\), de linhas \\((0; \\; -1)\\) e \\((1; \\; 0)\\), a seta \\((1; \\; 0)\\) vai para a primeira coluna, \\((0; \\; 1)\\), e não para a primeira linha. Na dúvida, multiplique a matriz por \\((1; \\; 0)\\) e veja o que sai.

O segundo é escrever o produto na ordem da fala. "Girar e depois esticar" é \\(DR\\), com a matriz que age primeiro à direita, encostada no vetor.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| colunas de uma matriz | os lugares para onde vão \\((1; \\; 0)\\) e \\((0; \\; 1)\\) |
| \\(R(\\theta)\\) | matriz de rotação, de colunas \\((\\cos\\theta; \\; \\sin\\theta)\\) e \\((-\\sin\\theta; \\; \\cos\\theta)\\) |
| cisalhamento (_shear_) | empurrar cada ponto de lado, na proporção da altura |
| projeção | apagar uma direção, como a sombra de cada ponto em um eixo |
| \\(AB\\) | aplicar \\(B\\) e depois \\(A\\) |
| \\(\\det(A) = ad - bc\\) | determinante: o fator que multiplica as áreas, negativo quando há espelhamento |
| \\(A^{-1}\\) | inversa: a matriz que desfaz \\(A\\), com \\(A^{-1}A = I\\) |
| matriz singular | tem determinante zero, achata o plano e não tem inversa |
| posto (_rank_) | dimensão do que sobra, igual ao número de colunas linearmente independentes |
| espaço gerado (_span_) | tudo o que se alcança com combinações lineares das colunas |
| matriz ortogonal | \\(Q^{\\top}Q = I\\): conserva comprimentos e ângulos, e a inversa é a transposta |
| equações normais | \\(X^{\\top}X\\,\\mathbf{w} = X^{\\top}\\mathbf{y}\\), o sistema que dá a melhor reta |
| RoPE | girar queries e keys conforme a posição, para a posição entrar na nota só pela diferença entre as posições dos dois tokens |
| transformação afim | matriz seguida de deslocamento, \\(W\\mathbf{x} + \\mathbf{b}\\) |

# Exercícios

**1.** Um botão novo leva a seta \\((1; \\; 0)\\) para \\((0; \\; 2)\\) e a seta \\((0; \\; 1)\\) para \\((-1; \\; 0)\\).

a) Escreva a matriz.  
b) Para onde vai o ponto \\((2; \\; 1)\\)?  
c) Qual é o determinante, e o que ele diz sobre a foto?

{% solution() %}
a) Os destinos vão nas colunas:

\\[
\\begin{bmatrix} 0 & -1 \\\\ 2 & 0 \\end{bmatrix}
\\]

b) \\(2 \\cdot (0; \\; 2) + 1 \\cdot (-1; \\; 0) = (-1; \\; 4)\\).

c) \\(0 \\cdot 0 - (-1) \\cdot 2 = 2\\). A área dobra, e o sinal positivo diz que não há espelhamento. É a matriz \\(RD\\) do texto, esticar e depois girar 90°.
{% end %}

**2.** Chame o espelho de \\(M\\), a matriz de linhas \\((-1; \\; 0)\\) e \\((0; \\; 1)\\). Calcule a matriz de "espelhar e depois girar 90°" e a de "girar 90° e depois espelhar". Para onde cada uma leva o ponto \\((2; \\; 1)\\)?

{% solution() %}
A que age primeiro fica à direita:

\\[
\\begin{aligned}
RM &= \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 0 & -1 \\\\ -1 & 0 \\end{bmatrix} \\\\[10pt]
MR &= \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}
\\end{aligned}
\\]

Com \\(RM\\), o ponto vai para \\((-1; \\; -2)\\): o espelho o leva a \\((-2; \\; 1)\\), e o giro, a \\((-1; \\; -2)\\). Com \\(MR\\), vai para \\((1; \\; 2)\\): o giro o leva a \\((-1; \\; 2)\\), e o espelho, a \\((1; \\; 2)\\). As duas têm determinante \\(-1\\), o \\(-1\\) do espelho vezes o 1 do giro.
{% end %}

**3.** Calcule o determinante e diga o que cada matriz faz com as áreas.

a) \\(\\begin{bmatrix} 4 & 2 \\\\ 1 & 3 \\end{bmatrix}\\)  
b) \\(\\begin{bmatrix} 1 & 3 \\\\ 4 & 2 \\end{bmatrix}\\)  
c) \\(\\begin{bmatrix} 2 & -1 \\\\ -4 & 2 \\end{bmatrix}\\)

{% solution() %}
a) \\(4 \\cdot 3 - 2 \\cdot 1 = 10\\). As áreas ficam 10 vezes maiores: uma foto de 12 cm² sai com 120.

b) \\(1 \\cdot 2 - 3 \\cdot 4 = -10\\). As áreas também ficam 10 vezes maiores, e a figura sai espelhada.

c) \\(2 \\cdot 2 - (-1) \\cdot (-4) = 0\\). A segunda coluna, \\((-1; \\; 2)\\), é a primeira vezes \\(-0{,}5\\), e a matriz achata o plano em uma reta.
{% end %}

**4.** Use a inversa da matriz da padaria.

a) Na aula 16, a lista de terça tinha 6 kg de farinha e 7 ovos. Qual foi a encomenda?  
b) Calcule \\(AA^{-1}\\), com a inversa do lado direito.

{% solution() %}
a) \\((0{,}4 \\cdot 6 - 0{,}2 \\cdot 7; \\; -0{,}2 \\cdot 6 + 0{,}6 \\cdot 7) = (2{,}4 - 1{,}4; \\; -1{,}2 + 4{,}2) = (1; \\; 3)\\). Uma fornada de pão e três de bolo, como na aula 16.

b)

\\[
\\begin{aligned}
AA^{-1} &= \\begin{bmatrix} 1{,}2 - 0{,}2 & -0{,}6 + 0{,}6 \\\\ 0{,}4 - 0{,}4 & -0{,}2 + 1{,}2 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}
\\end{aligned}
\\]

A inversa desfaz pelos dois lados.
{% end %}

**5.** Considere a matriz \\(F\\), de linhas \\((2; \\; 4)\\) e \\((1; \\; 2)\\).

a) Calcule o determinante.  
b) Ache duas entradas diferentes que dão a mesma saída.  
c) Ache um vetor diferente de zero que ela manda para \\((0; \\; 0)\\).  
d) Qual é o posto, e em que reta cai tudo?

{% solution() %}
a) \\(2 \\cdot 2 - 4 \\cdot 1 = 0\\).

b) As colunas são \\((2; \\; 1)\\) e \\((4; \\; 2)\\), a segunda igual a 2 vezes a primeira. Então \\((2; \\; 0)\\) e \\((0; \\; 1)\\) vão as duas para \\((4; \\; 2)\\). Há outras respostas.

c) \\((2; \\; -1)\\): duas vezes a primeira coluna menos uma vez a segunda dá \\((4 - 4; \\; 2 - 2) = (0; \\; 0)\\).

d) O posto é 1. Tudo cai na reta dos múltiplos de \\((2; \\; 1)\\).
{% end %}

**6.** Considere a matriz \\(G\\), de linhas \\((0{,}8; \\; 0{,}6)\\) e \\((0{,}6; \\; -0{,}8)\\).

a) Mostre que ela é ortogonal.  
b) Calcule o determinante. Ela gira ou espelha?  
c) Qual é a inversa de \\(G\\)?

{% solution() %}
a) As colunas são \\((0{,}8; \\; 0{,}6)\\) e \\((0{,}6; \\; -0{,}8)\\). Cada uma tem norma 1, porque \\(0{,}64 + 0{,}36 = 1\\), e o produto interno das duas é \\(0{,}48 - 0{,}48 = 0\\).

b) \\(0{,}8 \\cdot (-0{,}8) - 0{,}6 \\cdot 0{,}6 = -0{,}64 - 0{,}36 = -1\\). Ela espelha.

c) A transposta. Como as linhas de \\(G\\) são iguais às colunas, a transposta é a própria \\(G\\): ela desfaz a si mesma, como todo espelho.
{% end %}

**7.** Na aula 11, a tabela dos aluguéis usava as áreas menos a média, \\(x\_i - 55\\). Monte \\(X\\) com essa coluna no lugar das áreas, ao lado da coluna de 1. As somas são \\(\\sum (x\_i - 55)^2 = 1.750\\), \\(\\sum (x\_i - 55) = 0\\), \\(\\sum (x\_i - 55)\\,y\_i = 49.000\\) e \\(\\sum y\_i = 12.000\\). Escreva \\(X^{\\top}X\\) e \\(X^{\\top}\\mathbf{y}\\), resolva o sistema e diga que reta saiu.

{% solution() %}
\\[
\\begin{aligned}
X^{\\top}X &= \\begin{bmatrix} 1.750 & 0 \\\\ 0 & 6 \\end{bmatrix} \\\\[4pt]
X^{\\top}\\mathbf{y} &= \\begin{bmatrix} 49.000 \\\\ 12.000 \\end{bmatrix}
\\end{aligned}
\\]

A matriz é diagonal, e cada equação tem uma incógnita só: \\(1.750\\,w = 49.000\\) dá \\(w = 28\\), e \\(6\\,b = 12.000\\) dá \\(b = 2.000\\).

A reta é \\(\\hat{y} = 28\\,(x - 55) + 2.000 = 28x + 460\\), a mesma de antes. Subtrair a média deixou as duas colunas de \\(X\\) perpendiculares, com produto interno zero, e os dois parâmetros pararam de interferir um no outro.
{% end %}

**8.** No RoPE com \\(\\theta = 90^{\\circ}\\), tome \\(\\mathbf{q} = (2; \\; 1)\\) e \\(\\mathbf{k} = (1; \\; 3)\\).

a) Calcule a nota com a query na posição 0 e a key na posição 1.  
b) Calcule a nota com a query na posição 2 e a key na posição 3.  
c) Calcule a nota com a query na posição 0 e a key na posição 4. O que deu errado, e como o RoPE de verdade evita isso?

{% solution() %}
a) A query não gira, e a key gira uma vez: \\(R\\mathbf{k} = (-3; \\; 1)\\). A nota é \\(2 \\cdot (-3) + 1 \\cdot 1 = -5\\).

b) \\(R^2\\mathbf{q} = (-2; \\; -1)\\) e \\(R^3\\mathbf{k} = (3; \\; -1)\\). A nota é \\((-2) \\cdot 3 + (-1) \\cdot (-1) = -5\\), igual à do item a, porque a diferença entre as posições é 1 nos dois casos.

c) Quatro giros de 90° dão a volta inteira, e \\(R^4\\mathbf{k} = \\mathbf{k}\\). A nota é \\(2 \\cdot 1 + 1 \\cdot 3 = 5\\), a mesma de dois tokens na mesma posição. Com um par só e 90° por posição, a diferença 4 se confunde com a diferença 0. O RoPE usa muitos pares, e os mais lentos levam dezenas de milhares de posições para completar uma volta.
{% end %}
