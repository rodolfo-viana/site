+++
title = "Produto interno"
description = "Multiplicar em pares e somar. A mesma conta do cupom do mercado mede o quanto duas setas concordam e compara embeddings."
date = "2026-12-24"
weight = 15
slug = "produto-interno"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-dot-product"
math = true
toc = true
+++

# O cupom de novo

Na aula 5, o caixa do mercado multiplicava cada preço pela quantidade e somava tudo. Olhe a mesma conta com os olhos da aula 13. Os preços formam um vetor, \\(\\mathbf{p} = (6; \\; 5; \\; 18; \\; 4)\\), e as quantidades formam outro, \\(\\mathbf{q} = (2; \\; 4; \\; 1; \\; 3)\\). O total usa os dois:

\\[
6 \\cdot 2 + 5 \\cdot 4 + 18 \\cdot 1 + 4 \\cdot 3 = 12 + 20 + 18 + 12 = 62
\\]

Multiplicar as componentes aos pares e somar os resultados é o **produto interno** de dois vetores. Escreve-se com um ponto entre eles:

\\[
\\mathbf{a} \\cdot \\mathbf{b} = \\sum\_{i=1}^{n} a\_i b\_i = a\_1 b\_1 + a\_2 b\_2 + \\dots + a\_n b\_n
\\]

Lê-se "a escalar b". Entram dois vetores com o mesmo número de componentes e sai um escalar, um número só. No cupom, \\(\\mathbf{p} \\cdot \\mathbf{q} = 62\\). Em inglês o nome é *dot product*, por causa do ponto, e papers também escrevem *inner product*. A aula 13 avisou que multiplicar um vetor por outro ficaria para depois, e a conta é esta.

Vista assim, ela parece só um jeito de fechar uma compra. Esta aula mostra que o mesmo número mede o quanto duas setas apontam para o mesmo lado. Com isso dá para pagar duas dívidas: a da aula 11, que afirmou sem demonstrar que o gradiente aponta para a subida mais íngreme, e a da aula 14, sobre o cosseno de uma diferença.

# Uma nota de concordância

No cupom, todos os números eram positivos. Com negativos, a conta fica mais interessante. Um serviço de streaming inventado descreve cada filme com dois números de 0 a 5: quanto ele tem de ação e quanto tem de romance. O gosto de uma espectadora é o vetor \\(\\mathbf{u} = (4; \\; -3)\\): ela gosta bastante de ação e não gosta de romance. A nota que o serviço prevê para um filme \\(\\mathbf{f}\\) é \\(\\mathbf{u} \\cdot \\mathbf{f}\\).

| Filme | \\(\\mathbf{f}\\) = (ação; romance) | Nota \\(\\mathbf{u} \\cdot \\mathbf{f}\\) |
|---|---|---|
| A, quase só ação | \\((4; \\; 1)\\) | \\(4 \\cdot 4 + (-3) \\cdot 1 = 13\\) |
| B, quase só romance | \\((1; \\; 5)\\) | \\(4 \\cdot 1 + (-3) \\cdot 5 = -11\\) |
| C, um pouco mais de romance | \\((3; \\; 4)\\) | \\(12 - 12 = 0\\) |
| D, muito dos dois | \\((5; \\; 4)\\) | \\(20 - 12 = 8\\) |

Cada parcela é positiva quando gosto e filme combinam naquela componente, e negativa quando não combinam. O total faz o balanço. No filme C, a ação que ela quer e o romance que ela dispensa se cancelam, e a nota é zero.

Sistemas de recomendação de verdade dão nota desse jeito, com dezenas de componentes aprendidas no treino em vez de duas escolhidas à mão (Koren, Bell e Volinsky, 2009, "Matrix Factorization Techniques for Recommender Systems", revista Computer, do IEEE).

# Três regras

O produto interno herda regras da multiplicação comum. Os exemplos usam \\(\\mathbf{a} = (3; \\; 4)\\), \\(\\mathbf{b} = (5; \\; 0)\\) e \\(\\mathbf{c} = (1; \\; 2)\\).

A ordem não importa: \\(\\mathbf{a} \\cdot \\mathbf{b} = 3 \\cdot 5 + 4 \\cdot 0 = 15\\) e \\(\\mathbf{b} \\cdot \\mathbf{a} = 5 \\cdot 3 + 0 \\cdot 4 = 15\\). Cada parcela é um produto de dois números, e neles a ordem já não importava.

A conta se distribui sobre a soma. Como \\(\\mathbf{b} + \\mathbf{c} = (6; \\; 2)\\), temos \\(\\mathbf{a} \\cdot (\\mathbf{b} + \\mathbf{c}) = 18 + 8 = 26\\). Fazendo separado, \\(\\mathbf{a} \\cdot \\mathbf{b} + \\mathbf{a} \\cdot \\mathbf{c} = 15 + 11 = 26\\). Um escalar também pode sair da conta: \\((2\\mathbf{a}) \\cdot \\mathbf{b} = 6 \\cdot 5 + 8 \\cdot 0 = 30\\), o dobro de 15.

Um vetor com ele mesmo dá a norma ao quadrado: \\(\\mathbf{a} \\cdot \\mathbf{a} = 3 \\cdot 3 + 4 \\cdot 4 = 25\\). É a conta de Pitágoras da aula 13 antes de tirar a raiz.

\\[
\\mathbf{a} \\cdot \\mathbf{b} = \\mathbf{b} \\cdot \\mathbf{a}
\\qquad
\\mathbf{a} \\cdot (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\cdot \\mathbf{b} + \\mathbf{a} \\cdot \\mathbf{c}
\\qquad
\\mathbf{a} \\cdot \\mathbf{a} = \\lVert \\mathbf{a} \\rVert^2
\\]

Com elas, uma expressão com vetores se abre como uma com números. A que vai ser usada daqui a pouco é o quadrado de uma diferença, parente do \\((a + b)^2\\) da aula 3:

\\[
\\begin{aligned}
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= (\\mathbf{a} - \\mathbf{b}) \\cdot (\\mathbf{a} - \\mathbf{b}) && \\text{terceira regra} \\\\
&= \\mathbf{a} \\cdot \\mathbf{a} - \\mathbf{a} \\cdot \\mathbf{b} - \\mathbf{b} \\cdot \\mathbf{a} + \\mathbf{b} \\cdot \\mathbf{b} && \\text{segunda regra} \\\\
&= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\, \\mathbf{a} \\cdot \\mathbf{b} && \\text{primeira e terceira}
\\end{aligned}
\\]

Com os números: \\(\\mathbf{a} - \\mathbf{b} = (-2; \\; 4)\\), e \\((-2)^2 + 4^2 = 20\\). Pelo outro lado, \\(25 + 25 - 2 \\cdot 15 = 20\\).

# O ângulo entre duas setas

Desenhe \\(\\mathbf{a} = (3; \\; 4)\\) e \\(\\mathbf{b} = (5; \\; 0)\\) saindo da origem. Pela aula 14, o ângulo \\(\\theta\\) entre elas já é conhecido, porque \\(\\mathbf{b}\\) está deitada no eixo horizontal: \\(\\cos\\theta = 3/5 = 0{,}6\\) e \\(\\sin\\theta = 4/5 = 0{,}8\\). As duas setas e o caminho da ponta de \\(\\mathbf{b}\\) até a ponta de \\(\\mathbf{a}\\), que é \\(\\mathbf{a} - \\mathbf{b}\\), fecham um triângulo.

## Pitágoras para qualquer triângulo

Esse triângulo não tem ângulo reto, e Pitágoras não entra direto. Para criar um ângulo reto, desça da ponta de \\(\\mathbf{a}\\) uma linha que encontre \\(\\mathbf{b}\\) em ângulo reto. Aqui ela é vertical e cai no ponto \\((3; \\; 0)\\). Pelas definições da aula 14, a altura é o cateto oposto, \\(\\lVert \\mathbf{a} \\rVert \\sin\\theta = 5 \\cdot 0{,}8 = 4\\), e o trecho da origem até o pé da linha é o adjacente, \\(\\lVert \\mathbf{a} \\rVert \\cos\\theta = 5 \\cdot 0{,}6 = 3\\). Do pé até a ponta de \\(\\mathbf{b}\\) sobra \\(\\lVert \\mathbf{b} \\rVert - \\lVert \\mathbf{a} \\rVert \\cos\\theta = 5 - 3 = 2\\).

O terceiro lado é a hipotenusa de um triângulo retângulo de catetos 4 e 2, e o quadrado dele é \\(4^2 + 2^2 = 20\\), o número de antes. Agora a mesma conta com letras:

\\[
\\begin{aligned}
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= (\\lVert \\mathbf{a} \\rVert \\sin\\theta)^2 + (\\lVert \\mathbf{b} \\rVert - \\lVert \\mathbf{a} \\rVert \\cos\\theta)^2 && \\text{Pitágoras} \\\\
&= \\lVert \\mathbf{a} \\rVert^2 \\sin^2\\theta + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta + \\lVert \\mathbf{a} \\rVert^2 \\cos^2\\theta && \\text{abrindo o quadrado} \\\\
&= \\lVert \\mathbf{a} \\rVert^2 (\\sin^2\\theta + \\cos^2\\theta) + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta && \\text{juntando os termos com } \\lVert \\mathbf{a} \\rVert^2 \\\\
&= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta && \\sin^2\\theta + \\cos^2\\theta = 1 \\text{, da aula 14}
\\end{aligned}
\\]

Essa é a **lei dos cossenos**. Ela é Pitágoras com um termo de correção, que some quando \\(\\theta = 90°\\), porque \\(\\cos 90° = 0\\). A conta foi feita com o pé da linha caindo em cima da seta \\(\\mathbf{b}\\), e vale nos outros dois casos. Se o pé cair depois da ponta de \\(\\mathbf{b}\\), o cateto de baixo fica com o sinal trocado, e o quadrado dele não muda. Se o ângulo passar de 90°, o pé cai atrás da origem. Pela definição no círculo da aula 14, \\(\\lVert \\mathbf{a} \\rVert \\cos\\theta\\) é negativo e continua marcando onde o pé está, a altura continua sendo \\(\\lVert \\mathbf{a} \\rVert \\sin\\theta\\), e o cateto de baixo mede \\(\\lVert \\mathbf{b} \\rVert - \\lVert \\mathbf{a} \\rVert \\cos\\theta\\), agora maior que \\(\\lVert \\mathbf{b} \\rVert\\). Com \\(\\mathbf{a} = (-3; \\; 4)\\) e \\(\\mathbf{b} = (5; \\; 0)\\), ele mede \\(5 - 5 \\cdot (-0{,}6) = 8\\), e \\(8^2 + 4^2 = 80\\), o mesmo que as componentes dão. As linhas da conta não mudam.

## As duas contas lado a lado

Agora há duas expressões para o mesmo comprimento ao quadrado, uma pelas componentes e outra pelo triângulo:

\\[
\\begin{aligned}
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\, \\mathbf{a} \\cdot \\mathbf{b} \\\\
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta
\\end{aligned}
\\]

Os lados esquerdos são iguais, e os direitos só diferem no último termo. Então \\(-2 \\, \\mathbf{a} \\cdot \\mathbf{b}\\) e \\(-2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta\\) são o mesmo número. Dividindo os dois por −2:

\\[
\\mathbf{a} \\cdot \\mathbf{b} = \\lVert \\mathbf{a} \\rVert \\, \\lVert \\mathbf{b} \\rVert \\cos\\theta
\\]

O produto interno é o comprimento de uma seta, vezes o comprimento da outra, vezes o cosseno do ângulo entre elas. No exemplo, \\(5 \\cdot 5 \\cdot 0{,}6 = 15\\), o mesmo que \\(3 \\cdot 5 + 4 \\cdot 0\\). A conta de caixa não sabe nada de ângulos e chega ao mesmo número.

O desenho tinha duas componentes, mas o argumento só usou o triângulo. Duas setas que saem do mesmo ponto cabem em uma folha plana mesmo quando têm 768 componentes, e nessa folha tudo se repete. Em dimensão alta não há desenho para conferir, e a fórmula passa a ser a definição de ângulo.

{{ result_chart(id="angulo", title="O produto interno pelas componentes e pelo ângulo", description="Figura interativa: duas setas arrastáveis, a = (3; 4) e b = (5; 0). Pelas componentes, a · b = 3 · 5 + 4 · 0 = 15. Pelo ângulo de 53,13° entre elas, 5 · 5 · 0,6 = 15.") }}

## O sinal

Isolando o cosseno, \\(\\cos\\theta = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lVert \\mathbf{a} \\rVert \\, \\lVert \\mathbf{b} \\rVert}\\). Na tabela, todas as setas \\(\\mathbf{b}\\) têm norma 5, como \\(\\mathbf{a} = (3; \\; 4)\\), e só o ângulo muda:

| \\(\\mathbf{b}\\) | \\(\\mathbf{a} \\cdot \\mathbf{b}\\) | \\(\\cos\\theta = \\mathbf{a} \\cdot \\mathbf{b} / 25\\) | \\(\\theta\\) |
|---|---|---|---|
| \\((3; \\; 4)\\) | 25 | 1 | 0° |
| \\((4; \\; 3)\\) | 24 | 0,96 | 16,26° |
| \\((5; \\; 0)\\) | 15 | 0,6 | 53,13° |
| \\((4; \\; -3)\\) | 0 | 0 | 90° |
| \\((0; \\; -5)\\) | −20 | −0,8 | 143,13° |
| \\((-3; \\; -4)\\) | −25 | −1 | 180° |

Os ângulos saem do \\(\\arccos\\) da aula 14, que responde sempre entre 0° e 180°. Normas nunca são negativas, então o sinal do produto interno é o sinal do cosseno. Positivo quer dizer menos de 90° de abertura. Negativo quer dizer mais de 90°. Zero quer dizer ângulo reto, e dois vetores assim são chamados de **perpendiculares** ou **ortogonais**, a palavra que os papers preferem. O gosto \\((4; \\; -3)\\) e o filme C, \\((3; \\; 4)\\), são ortogonais. Os extremos são \\(\\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert\\), com as setas alinhadas, e o mesmo número com sinal de menos, com elas opostas.

A receita serve para duas setas quaisquer: produto interno, divisão pelas normas e \\(\\arccos\\). Entre o gosto \\((4; \\; -3)\\) e o filme A, \\((4; \\; 1)\\), nenhum dos dois deitado em um eixo, o cosseno é \\(13 / (5 \\cdot \\sqrt{17}) \\approx 0{,}631\\), e o ângulo é de cerca de 50,9°.

# A sombra

Agrupe a fórmula de outro jeito: \\(\\mathbf{a} \\cdot \\mathbf{b} = \\lVert \\mathbf{b} \\rVert \\cdot (\\lVert \\mathbf{a} \\rVert \\cos\\theta)\\). O pedaço entre parênteses apareceu na demonstração: é o trecho da origem até o pé da linha que desce da ponta de \\(\\mathbf{a}\\). Com luz caindo em ângulo reto sobre \\(\\mathbf{b}\\), esse trecho é a sombra de \\(\\mathbf{a}\\) no chão.

{{ lesson_video(name="projecao", title="Animação: uma seta gira e a sombra dela sobre a outra encolhe, some e muda de lado", caption="A sombra de a sobre b mede ‖a‖ cos θ. O produto interno é o comprimento de b vezes essa sombra, e fica negativo quando a sombra cai para o lado contrário de b.") }}

O comprimento da sombra, com sinal, é a **projeção escalar** de \\(\\mathbf{a}\\) em \\(\\mathbf{b}\\):

\\[
\\lVert \\mathbf{a} \\rVert \\cos\\theta = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lVert \\mathbf{b} \\rVert}
\\]

Para \\(\\mathbf{a} = (3; \\; 4)\\) e \\(\\mathbf{b} = (5; \\; 0)\\), ela vale \\(15/5 = 3\\): com \\(\\mathbf{b}\\) deitada no eixo, a sombra é a primeira componente de \\(\\mathbf{a}\\). Com \\(\\mathbf{b} = (4; \\; 3)\\), a figura já não entrega a resposta, e a conta entrega: \\(24/5 = 4{,}8\\).

A sombra também pode ser escrita como seta. Ela tem a direção de \\(\\mathbf{b}\\), então é o vetor unitário \\(\\mathbf{b} / \\lVert \\mathbf{b} \\rVert\\) esticado até o comprimento da sombra. As duas divisões por \\(\\lVert \\mathbf{b} \\rVert\\) se juntam em \\(\\lVert \\mathbf{b} \\rVert^2\\), que é \\(\\mathbf{b} \\cdot \\mathbf{b}\\):

\\[
\\text{proj}\_{\\mathbf{b}} \\, \\mathbf{a} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lVert \\mathbf{b} \\rVert} \\cdot \\frac{\\mathbf{b}}{\\lVert \\mathbf{b} \\rVert} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{b} \\cdot \\mathbf{b}} \\, \\mathbf{b}
\\]

Lê-se "projeção de a sobre b". Com \\(\\mathbf{b} = (4; \\; 3)\\), dá \\(\\frac{24}{25} (4; \\; 3) = (3{,}84; \\; 2{,}88)\\). O que sobra de \\(\\mathbf{a}\\) é \\((3; \\; 4) - (3{,}84; \\; 2{,}88) = (-0{,}84; \\; 1{,}12)\\), e essa sobra é ortogonal a \\(\\mathbf{b}\\): \\(4 \\cdot (-0{,}84) + 3 \\cdot 1{,}12 = 0\\). A projeção separa um vetor em uma parte ao longo de \\(\\mathbf{b}\\) e outra em ângulo reto com ela.

{{ result_chart(id="projecao", title="A sombra de uma seta sobre a outra", description="Figura interativa: as setas a = (3; 4) e b = (5; 0), com a sombra de a sobre a direção de b. A sombra mede a · b / ‖b‖ = 15 / 5 = 3 e a seta da projeção é (3; 0). Com b = (4; 3), a sombra mede 4,8.") }}

Quando \\(\\mathbf{b}\\) é um vetor unitário, a divisão some: o produto interno com um vetor unitário é a própria sombra, isto é, quanto de \\(\\mathbf{a}\\) vai naquela direção.

# A direção mais íngreme

Na aula 11, o gradiente em um ponto era \\((3; \\; 4)\\), e um passo \\((\\Delta x; \\; \\Delta y)\\) fazia a função subir cerca de \\(3\\,\\Delta x + 4\\,\\Delta y\\). Essa conta é um produto interno. Com \\(\\mathbf{g}\\) para o gradiente e \\(\\mathbf{d}\\) para o passo, a subida prevista é \\(\\mathbf{g} \\cdot \\mathbf{d}\\). A tabela daquela aula comparava cinco passos de comprimento 1. Aqui está ela de novo, com o ângulo entre cada passo e o gradiente:

| Passo \\(\\mathbf{d}\\) | Subida \\(\\mathbf{g} \\cdot \\mathbf{d}\\) | Ângulo \\(\\theta\\) com o gradiente | \\(5 \\cos\\theta\\) |
|---|---|---|---|
| \\((1; \\; 0)\\) | 3 | 53,13° | \\(5 \\cdot 0{,}6 = 3\\) |
| \\((0; \\; 1)\\) | 4 | 36,87° | \\(5 \\cdot 0{,}8 = 4\\) |
| \\((0{,}8; \\; 0{,}6)\\) | 4,8 | 16,26° | \\(5 \\cdot 0{,}96 = 4{,}8\\) |
| \\((0{,}6; \\; 0{,}8)\\) | 5 | 0° | \\(5 \\cdot 1 = 5\\) |
| \\((0{,}8; \\; -0{,}6)\\) | 0 | 90° | \\(5 \\cdot 0 = 0\\) |

O melhor era \\((0{,}6; \\; 0{,}8)\\), mas cinco passos não são todos os passos. Faltou mostrar que nenhum outro de comprimento 1 ganha dele. A última coluna já entrega o motivo, e a demonstração cabe em uma linha:

\\[
\\mathbf{g} \\cdot \\mathbf{d} = \\lVert \\mathbf{g} \\rVert \\, \\lVert \\mathbf{d} \\rVert \\cos\\theta = 5 \\cdot 1 \\cdot \\cos\\theta
\\]

A norma do gradiente é 5 e não depende do passo. O comprimento do passo foi combinado em 1. Só sobra o ângulo \\(\\theta\\) entre o passo e o gradiente, e a subida é a sombra do gradiente na direção do passo. O cosseno nunca passa de 1, e só vale 1 em \\(\\theta = 0°\\). Então a maior subida possível é 5, e ela acontece quando o passo aponta para onde o gradiente aponta: \\(\\mathbf{d} = \\mathbf{g} / \\lVert \\mathbf{g} \\rVert = (0{,}6; \\; 0{,}8)\\).

{{ result_chart(id="direcao", title="A subida prevista em cada direção do passo", description="Figura interativa: o gradiente (3; 4) e um passo de comprimento 1 que gira. Com o passo (1; 0), a 53,13° do gradiente, a subida prevista é 3 = 5 · cos 53,13°. A curva da subida em função da direção tem o ponto mais alto, 5, na direção do gradiente.") }}

A mesma linha explica o resto da tabela. Com \\(\\theta = 90°\\), o cosseno é 0: quem dá um passo pequeno em ângulo reto com o gradiente segue a curva de nível. Com \\(\\theta = 180°\\), o cosseno é −1 e a função cai 5, a descida mais íngreme possível. É por isso que gradient descent subtrai o gradiente em vez de procurar outra direção. E a subida na melhor direção é a própria norma \\(\\lVert \\mathbf{g} \\rVert\\), o que explica a flecha comprida onde as curvas de nível estão apertadas.

Nada na conta dependeu de haver duas componentes. Com os milhões de parâmetros de uma rede, a demonstração é a mesma. Continua valendo o aviso da aula 11: a previsão \\(\\mathbf{g} \\cdot \\mathbf{d}\\) serve para passos pequenos.

Dá para ver o erro em números. Em \\(x^2 + y^2\\), no ponto \\((1; \\; 0)\\), o gradiente é \\((2; \\; 0)\\), e o passo \\((0; \\; 0{,}1)\\) faz ângulo reto com ele. A subida prevista é 0, mas a altura vai de 1 a \\(1 + 0{,}1^2 = 1{,}01\\). Com o passo \\((0; \\; 1)\\), dez vezes maior, ela vai a 2, e o erro é cem vezes maior. A curva de nível ali é um círculo: ela entorta, e o passo segue reto.

# O cosseno de uma diferença

A aula 14 conferiu com dois exemplos, sem demonstrar, que \\(\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b\\). Aqui \\(a\\) e \\(b\\) são ângulos, como lá. Pegue os pontos do círculo unitário nesses ângulos, \\(\\mathbf{p} = (\\cos a; \\; \\sin a)\\) e \\(\\mathbf{q} = (\\cos b; \\; \\sin b)\\), e calcule \\(\\mathbf{p} \\cdot \\mathbf{q}\\) dos dois jeitos.

Pelas componentes, \\(\\mathbf{p} \\cdot \\mathbf{q} = \\cos a \\cos b + \\sin a \\sin b\\). Pelo ângulo, as duas setas têm norma 1 e a abertura entre elas é \\(a - b\\), então \\(\\mathbf{p} \\cdot \\mathbf{q} = 1 \\cdot 1 \\cdot \\cos(a - b)\\). São duas contas do mesmo número, e a igualdade está demonstrada. Com \\(a = 80°\\) e \\(b = 20°\\), um dos exemplos da aula 14, as setas estão a 60° uma da outra e o produto interno é \\(\\cos 60° = 0{,}5\\). Se a diferença for negativa ou passar de 180°, as simetrias da aula 14 garantem o mesmo cosseno.

# O neurônio e a fronteira

A primeira metade de um neurônio, que a aula 5 escreveu como \\(\\sum\_j w\_j x\_j + b\\), agora cabe em \\(\\mathbf{w} \\cdot \\mathbf{x} + b\\). A espectadora do começo é um neurônio: os pesos são o gosto, \\(\\mathbf{w} = (4; \\; -3)\\), e a entrada \\(\\mathbf{x}\\) é o filme. A **fronteira de decisão** separa os filmes de nota positiva dos de nota negativa. Ela é feita dos pontos em que \\(\\mathbf{w} \\cdot \\mathbf{x} + b = 0\\).

Com \\(b = 0\\), a condição é \\(\\mathbf{w} \\cdot \\mathbf{x} = 0\\): todos os \\(\\mathbf{x}\\) ortogonais a \\(\\mathbf{w}\\). Eles formam uma reta que passa pela origem, em ângulo reto com \\(\\mathbf{w}\\), e o filme C está em cima dela.

Com viés, a condição vira \\(\\mathbf{w} \\cdot \\mathbf{x} = -b\\). Pela seção da sombra, \\(\\mathbf{w} \\cdot \\mathbf{x}\\) é \\(\\lVert \\mathbf{w} \\rVert\\) vezes a sombra de \\(\\mathbf{x}\\) em \\(\\mathbf{w}\\). A fronteira reúne os pontos com a mesma sombra, \\(-b / \\lVert \\mathbf{w} \\rVert\\), e continua sendo uma reta em ângulo reto com \\(\\mathbf{w}\\), agora afastada da origem. Com \\(b = -5\\) e \\(\\lVert \\mathbf{w} \\rVert = 5\\), ela anda 1 unidade na direção de \\(\\mathbf{w}\\), e as notas viram 8, −16, −5 e 3. Com \\(b = -10\\), anda 2, e o filme D passa para o lado negativo, com −2.

{{ result_chart(id="gosto", title="O gosto, os filmes e a fronteira", description="Figura interativa: os filmes A = (4; 1), B = (1; 5), C = (3; 4) e D = (5; 4) como pontos, a seta do gosto w = (4; −3) e a fronteira, uma reta em ângulo reto com w. Com viés 0, as notas são 13, −11, 0 e 8, e a fronteira passa pela origem e pelo filme C.") }}

Os pesos escolhem a inclinação da fronteira, e o viés a empurra sem girar. Com três entradas a fronteira é um plano, e com mais ela se chama hiperplano. Um neurônio sozinho só separa com fronteira reta, e as dobras da aula 3 aparecem quando vários se juntam.

# No computador

No NumPy, o produto interno é o operador `@` ou a função `np.dot`:

```python
import numpy as np

a = np.array([3.0, 4.0])
b = np.array([5.0, 0.0])

a @ b                                     # 15.0
np.dot(a, b)                              # 15.0
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
cos                                       # 0.6
np.degrees(np.arccos(cos))                # 53.13...
(a @ b) / (b @ b) * b                     # [3. 0.]
```

Cuidado com `a * b`, que multiplica componente por componente e não soma: devolve `[15. 0.]`. No PyTorch, `torch.dot(a, b)` faz a primeira conta, e `torch.nn.functional.cosine_similarity(a, b, dim=0)` devolve o cosseno.

# Em ML: comparar embeddings

## Similaridade do cosseno

A aula 13 comparou embeddings pela distância. O outro jeito comum é pelo ângulo, e o cosseno entre dois embeddings ganhou nome próprio, **similaridade do cosseno** (*cosine similarity*). Com os embeddings inventados daquela aula, gato \\(= (2; \\; 6)\\), cachorro \\(= (2{,}6; \\; 6{,}8)\\) e caminhão \\(= (8; \\; -2)\\):

\\[
\\frac{\\text{gato} \\cdot \\text{cachorro}}{\\lVert \\text{gato} \\rVert \\, \\lVert \\text{cachorro} \\rVert} = \\frac{46}{6{,}325 \\cdot 7{,}280} \\approx 0{,}999
\\qquad
\\frac{\\text{gato} \\cdot \\text{caminhão}}{\\lVert \\text{gato} \\rVert \\, \\lVert \\text{caminhão} \\rVert} = \\frac{4}{6{,}325 \\cdot 8{,}246} \\approx 0{,}077
\\]

Gato e cachorro apontam quase para o mesmo lado, e gato e caminhão estão quase em ângulo reto. A medida vai de −1 a 1 e ignora o comprimento. O vetor \\((4; \\; 12)\\), o dobro de gato, tem similaridade 1 com gato, embora fique a 6,32 de distância e tenha produto interno 80 com ele, contra os 40 de gato com gato. Isso é bom quando o comprimento só reflete algo como o tamanho do texto, e ruim quando ele carrega informação.

Com vetores normalizados, de norma 1, produto interno e cosseno são o mesmo número. O CLIP, que aprende embeddings de imagens e de legendas no mesmo espaço, normaliza os dois lados e compara cada imagem com cada legenda desse jeito (Radford e outros, 2021, "Learning Transferable Visual Models From Natural Language Supervision", ICML).

## Softmax de produtos internos

Compare um vetor \\(\\mathbf{q} = (2; \\; 1)\\) com três outros: \\((1; \\; 0)\\), \\((0; \\; 1)\\) e \\((-1; \\; 1)\\). Os produtos internos são 2, 1 e −1. Passados pela softmax da aula 6, viram 70,5%, 25,9% e 3,5%: pesos positivos que somam 1, maiores para quem mais concorda com \\(\\mathbf{q}\\). Usar esses pesos em uma média ponderada é o miolo do mecanismo de attention (Vaswani e outros, 2017, "Attention Is All You Need", NeurIPS). A aula 19 monta o mecanismo inteiro.

## Em dimensão alta, quase tudo é ortogonal

Sorteie dois vetores, com cada componente escolhida ao acaso entre −1 e 1, e meça o cosseno entre eles. O código repete isso mil vezes para cada dimensão \\(d\\) e tira a média do valor absoluto:

```python
rng = np.random.default_rng(0)

def cosine(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

for d in [2, 10, 100, 1000]:
    values = [abs(cosine(rng.uniform(-1, 1, d), rng.uniform(-1, 1, d))) for _ in range(1000)]
    print(d, round(float(np.mean(values)), 3))
# 2 0.64
# 10 0.26
# 100 0.076
# 1000 0.026
```

Com duas componentes, sai qualquer ângulo. Com mil, o tamanho típico do cosseno é 0,026, um ângulo de 88,5° ou de 91,5°, e o maior dos mil sorteios foi 0,12. Duas direções tiradas ao acaso em dimensão alta são quase ortogonais. Por isso cabe tanta coisa em um espaço desses: há muito mais direções quase ortogonais entre si do que componentes. Dois vetores de 768 componentes sorteados assim quase nunca chegam a um cosseno de 0,3. Mas isso não basta para julgar um 0,3 entre dois embeddings. Eles não são sorteados, e em muitos modelos até textos sem relação têm cosseno bem acima de zero. O que conta é a comparação com os outros pares do mesmo modelo. A queda tem ritmo: quando \\(d\\) é multiplicado por 100, o cosseno típico é dividido por 10, como de 0,26 para 0,026. A aula 25 mostra que o produto interno de vetores sorteados cresce como \\(\\sqrt{d}\\). As duas normas multiplicadas crescem como \\(d\\), e a divisão de um pelo outro cai como \\(1/\\sqrt{d}\\).

# Onde as pessoas tropeçam

O erro mais comum é esperar um vetor como resposta. O produto interno de \\((3; \\; 4)\\) com \\((5; \\; 0)\\) é o número 15, e não \\((15; \\; 0)\\). No código, é a diferença entre `a @ b` e `a * b`.

O segundo é ler um produto interno grande como sinal de direções parecidas. Ele também cresce com os comprimentos: o dobro de gato tem produto interno 80 com gato, mais do que cachorro, que tem 46. Para comparar só direções, divida pelas normas.

O último é confundir cosseno zero com vetores opostos. Zero é ângulo reto, o caso em que um vetor não diz nada sobre o outro. Opostos dão −1.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\mathbf{a} \\cdot \\mathbf{b} = \\sum\_i a\_i b\_i\\) | produto interno (*dot product*): multiplicar aos pares e somar, com um número como resultado |
| \\(\\mathbf{a} \\cdot \\mathbf{a} = \\lVert \\mathbf{a} \\rVert^2\\) | um vetor com ele mesmo dá a norma ao quadrado |
| lei dos cossenos | \\(\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 = \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta\\) |
| \\(\\mathbf{a} \\cdot \\mathbf{b} = \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta\\) | a mesma conta vista pelos comprimentos e pelo ângulo |
| ortogonais, perpendiculares | vetores com produto interno zero, em ângulo reto |
| projeção escalar, \\(\\mathbf{a} \\cdot \\mathbf{b} / \\lVert \\mathbf{b} \\rVert\\) | comprimento, com sinal, da sombra de \\(\\mathbf{a}\\) em \\(\\mathbf{b}\\) |
| \\(\\text{proj}\_{\\mathbf{b}} \\, \\mathbf{a} = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{b} \\cdot \\mathbf{b}} \\, \\mathbf{b}\\) | a sombra escrita como vetor |
| \\(\\mathbf{g} \\cdot \\mathbf{d} = \\lVert \\mathbf{g} \\rVert \\cos\\theta\\), com \\(\\lVert \\mathbf{d} \\rVert = 1\\) | subida prevista para um passo de comprimento 1, que é máxima na direção do gradiente |
| similaridade do cosseno | \\(\\mathbf{a} \\cdot \\mathbf{b} / (\\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert)\\), de −1 a 1, sem olhar o comprimento |
| \\(\\mathbf{w} \\cdot \\mathbf{x} + b = 0\\) | fronteira de decisão de um neurônio: reta (ou hiperplano) em ângulo reto com \\(\\mathbf{w}\\) |
| `a @ b`, `np.dot(a, b)` | produto interno no NumPy |

# Exercícios

**1.** Calcule \\((2; \\; -1; \\; 3) \\cdot (4; \\; 5; \\; 1)\\) e \\((1; \\; 2) \\cdot (-4; \\; 2)\\). O que o segundo resultado diz sobre as duas setas?

{% solution() %}
O primeiro é \\(8 - 5 + 3 = 6\\). O segundo é \\(-4 + 4 = 0\\): as setas são ortogonais.
{% end %}

**2.** Qual é o ângulo entre \\(\\mathbf{a} = (3; \\; 1)\\) e \\(\\mathbf{b} = (1; \\; 2)\\)?

{% solution() %}
O produto interno é \\(3 + 2 = 5\\). As normas são \\(\\sqrt{10}\\) e \\(\\sqrt{5}\\), e o produto delas é \\(\\sqrt{50} \\approx 7{,}071\\). Então \\(\\cos\\theta = 5 / 7{,}071 \\approx 0{,}707\\), o valor que a aula 14 guardou para 45°.
{% end %}

**3.** Calcule a projeção escalar e o vetor projeção de \\(\\mathbf{a} = (2; \\; 4)\\) sobre \\(\\mathbf{b} = (4; \\; 3)\\). Confira que a sobra é ortogonal a \\(\\mathbf{b}\\).

{% solution() %}
\\(\\mathbf{a} \\cdot \\mathbf{b} = 8 + 12 = 20\\) e \\(\\lVert \\mathbf{b} \\rVert = 5\\), então a sombra mede \\(20/5 = 4\\). O vetor é \\(\\frac{20}{25} (4; \\; 3) = (3{,}2; \\; 2{,}4)\\). A sobra é \\((2; \\; 4) - (3{,}2; \\; 2{,}4) = (-1{,}2; \\; 1{,}6)\\), e \\(4 \\cdot (-1{,}2) + 3 \\cdot 1{,}6 = 0\\).
{% end %}

**4.** Em certo ponto, o gradiente de uma loss é \\(\\mathbf{g} = (-6; \\; 8)\\). Para um passo de comprimento 1, qual direção faz a loss cair mais, e quanto ela cai? Dê uma direção em que a mudança prevista é zero.

{% solution() %}
A norma é \\(\\sqrt{36 + 64} = 10\\). A loss sobe mais na direção \\(\\mathbf{g}/10 = (-0{,}6; \\; 0{,}8)\\) e cai mais na oposta, \\((0{,}6; \\; -0{,}8)\\), onde a queda prevista é 10. A mudança prevista é zero em ângulo reto com o gradiente, por exemplo em \\((0{,}8; \\; 0{,}6)\\): \\(-4{,}8 + 4{,}8 = 0\\). A mudança de verdade pode não ser zero, porque a previsão só vale para passos pequenos.
{% end %}

**5.** Três embeddings inventados: \\(\\mathbf{p} = (1; \\; 2)\\), \\(\\mathbf{q} = (3; \\; 6)\\) e \\(\\mathbf{r} = (2; \\; 1)\\). Qual dos dois últimos é mais parecido com \\(\\mathbf{p}\\) segundo o produto interno, a similaridade do cosseno e a distância?

{% solution() %}
Produto interno: \\(\\mathbf{p} \\cdot \\mathbf{q} = 15\\) e \\(\\mathbf{p} \\cdot \\mathbf{r} = 4\\), ganha \\(\\mathbf{q}\\). Cosseno: \\(\\mathbf{q}\\) é o triplo de \\(\\mathbf{p}\\) e tem similaridade 1, e \\(\\mathbf{r}\\) tem \\(4 / (\\sqrt{5} \\cdot \\sqrt{5}) = 0{,}8\\), ganha \\(\\mathbf{q}\\). Distância: \\(\\lVert \\mathbf{q} - \\mathbf{p} \\rVert = \\lVert (2; \\; 4) \\rVert \\approx 4{,}47\\) e \\(\\lVert \\mathbf{r} - \\mathbf{p} \\rVert = \\lVert (1; \\; -1) \\rVert \\approx 1{,}41\\), ganha \\(\\mathbf{r}\\). As medidas discordam por causa do comprimento de \\(\\mathbf{q}\\): o produto interno o premia, o cosseno o ignora e a distância o castiga.
{% end %}

**6.** Um neurônio tem \\(\\mathbf{w} = (1; \\; 2)\\) e \\(b = -4\\). De que lado da fronteira ficam \\((2; \\; 2)\\) e \\((1; \\; 1)\\)? Ache dois pontos da fronteira, confira que o caminho entre eles é ortogonal a \\(\\mathbf{w}\\) e diga a que distância da origem ela passa.

{% solution() %}
Para \\((2; \\; 2)\\): \\(2 + 4 - 4 = 2\\), lado positivo. Para \\((1; \\; 1)\\): \\(1 + 2 - 4 = -1\\), lado negativo. Os pontos \\((4; \\; 0)\\) e \\((0; \\; 2)\\) dão zero e estão na fronteira. O caminho entre eles é \\((4; \\; -2)\\), e \\(1 \\cdot 4 + 2 \\cdot (-2) = 0\\). A distância até a origem é \\(-b / \\lVert \\mathbf{w} \\rVert = 4 / \\sqrt{5} \\approx 1{,}79\\).
{% end %}

**7.** Abra \\(\\lVert \\mathbf{a} + \\mathbf{b} \\rVert^2\\) com as três regras. Depois calcule \\(\\lVert \\mathbf{a} + \\mathbf{b} \\rVert\\) para \\(\\lVert \\mathbf{a} \\rVert = 3\\) e \\(\\lVert \\mathbf{b} \\rVert = 4\\) em dois casos: setas ortogonais e setas a 60° uma da outra.

{% solution() %}
\\((\\mathbf{a} + \\mathbf{b}) \\cdot (\\mathbf{a} + \\mathbf{b}) = \\lVert \\mathbf{a} \\rVert^2 + 2 \\, \\mathbf{a} \\cdot \\mathbf{b} + \\lVert \\mathbf{b} \\rVert^2\\). Com setas ortogonais, o termo do meio é zero e sobra Pitágoras: \\(\\sqrt{9 + 16} = 5\\). A 60°, \\(\\mathbf{a} \\cdot \\mathbf{b} = 3 \\cdot 4 \\cdot 0{,}5 = 6\\), e a norma é \\(\\sqrt{9 + 12 + 16} = \\sqrt{37} \\approx 6{,}08\\).
{% end %}

**8.** Um vetor \\(\\mathbf{q} = (1; \\; 1)\\) é comparado com \\((2; \\; 0)\\), \\((0; \\; 1)\\) e \\((-1; \\; -1)\\). Calcule os três produtos internos e passe-os pela softmax. Depois troque \\(\\mathbf{q}\\) pelo dobro dele e repita. O que muda nos pesos, e o que isso tem a ver com a temperatura da aula 6?

{% solution() %}
Os produtos internos são 2, 1 e −2. As exponenciais são \\(e^2 \\approx 7{,}389\\), \\(e^1 \\approx 2{,}718\\) e \\(e^{-2} \\approx 0{,}135\\), a soma é cerca de 10,243, e os pesos são 72,1%, 26,5% e 1,3%. Com \\(2\\mathbf{q} = (2; \\; 2)\\), a segunda regra dobra os produtos, que passam a 4, 2 e −4, e os pesos viram 88,1%, 11,9% e 0,03%. A ordem é a mesma, e o primeiro fica com quase tudo: dobrar um dos vetores equivale a usar temperatura 0,5. O comprimento dos vetores decide o quanto a softmax se concentra, e a aula 19 mostra o que a fórmula de attention faz a respeito.
{% end %}
