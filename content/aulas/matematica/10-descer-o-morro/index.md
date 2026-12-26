+++
title = "Descer o morro"
description = "Como achar o ponto mais baixo de uma função seguindo a derivada: gradient descent, o tamanho do passo, vales falsos e o treino dos aluguéis feito passo a passo"
date = "2026-12-22"
weight = 10
slug = "descer-o-morro"

[taxonomies]
tags = ["matemática", "derivadas"]

[extra]
d3 = true
chart_script = "lesson-descent"
math = true
toc = true
+++

# Neblina na serra

Você está em um morro, à noite, com neblina, e quer chegar ao vale. Não dá para ver nada além dos próprios pés. O que dá para fazer é sentir a inclinação do chão, dar um passo para o lado que desce e sentir de novo.

Treinar um modelo é assim. A altura é a loss, a sua posição é o valor do parâmetro, e a inclinação do chão é a derivada. O treino não vê o relevo. Ele só mede o lugar em que está.

Na aula 7 você viu como decidir o lado:

| Derivada em \\(w\\) | O terreno | Para descer |
|---|---|---|
| negativa | desce para a direita | aumente \\(w\\) |
| positiva | sobe para a direita | diminua \\(w\\) |

Nos dois casos, o passo tem o sinal **contrário** ao da derivada. Isso cabe em uma linha.

# A regra do passo

\\[
w\_{\\text{novo}} = w - \\eta \\cdot L^{\\prime}(w)
\\]

O \\(\\eta\\) é a letra grega eta. Ele é a **learning rate** (taxa de aprendizado), um número positivo que regula o tamanho do passo. O sinal de menos faz andar contra a subida. O algoritmo se chama **gradient descent**, descida do gradiente, e consiste em repetir essa linha.

Teste com uma loss simples, \\(L(w) = (w - 3)^2\\). O fundo está em \\(w = 3\\), mas finja que não sabe. Pela regra da cadeia, \\(L^{\\prime}(w) = 2(w - 3)\\). Comece em \\(w = 0\\) com \\(\\eta = 0{,}1\\):

\\[
\\begin{aligned}
L^{\\prime}(0) &= 2 \\cdot (0 - 3) = -6 & w &= 0 - 0{,}1 \\cdot (-6) = 0{,}6 \\\\
L^{\\prime}(0{,}6) &= 2 \\cdot (0{,}6 - 3) = -4{,}8 & w &= 0{,}6 - 0{,}1 \\cdot (-4{,}8) = 1{,}08 \\\\
L^{\\prime}(1{,}08) &= 2 \\cdot (1{,}08 - 3) = -3{,}84 & w &= 1{,}08 + 0{,}384 = 1{,}464
\\end{aligned}
\\]

O \\(w\\) vai chegando ao 3. Os passos ficam menores sozinhos: 0,6, depois 0,48, depois 0,384. Você não mexeu em \\(\\eta\\). O que diminuiu foi a derivada, porque o chão fica mais plano perto do fundo.

Dê os passos aqui e troque o \\(\\eta\\):

{{ result_chart(id="descida", title="Gradient descent em uma parábola", description="Figura interativa: a loss (w − 3) ao quadrado e os passos do gradient descent a partir de w igual a 0. Com learning rate 0,1, os três primeiros passos levam a 0,6, 1,08 e 1,464. Com 1,1, os passos se afastam do fundo.") }}

# O tamanho do passo

Experimente 0,02, 0,5, 0,9, 1 e 1,1. São cinco comportamentos diferentes, e dá para entender todos com uma conta. Veja o que um passo faz com \\(w - 3\\). O tamanho desse número é a distância até o fundo, e o sinal diz de que lado você está:

\\[
\\begin{aligned}
w\_{\\text{novo}} - 3 &= w - \\eta \\cdot 2(w - 3) - 3 \\\\
&= (w - 3) - 2\\eta \\cdot (w - 3) \\\\
&= (1 - 2\\eta) \\cdot (w - 3)
\\end{aligned}
\\]

Cada passo **multiplica** \\(w - 3\\) por \\(1 - 2\\eta\\). Se o fator for negativo, o passo atravessa o fundo. É uma exponencial, e tudo depende desse fator:

| \\(\\eta\\) | Fator \\(1 - 2\\eta\\) | O que acontece |
|---|---|---|
| 0,02 | 0,96 | chega, mas devagar |
| 0,1 | 0,8 | chega |
| 0,5 | 0 | cai no fundo em um passo |
| 0,9 | −0,8 | passa do fundo e volta, cada vez mais perto |
| 1 | −1 | fica pulando de um lado para o outro |
| 1,1 | −1,2 | cada pulo é maior que o anterior |

O último caso se chama **divergir**. A loss sobe em vez de descer, cada vez mais depressa. Se ninguém interromper o treino, ela acaba passando do maior número que o computador guarda. Quando a loss de um treino vira `nan`, uma learning rate alta demais é uma das primeiras suspeitas.

{{ lesson_video(name="learning-rates", title="Animação: três bolinhas descem a mesma parábola com learning rates 0,1, 0,9 e 1,05", caption="A mesma parábola com três learning rates: 0,1 chega aos poucos, 0,9 atravessa o fundo várias vezes, e 1,05 vai embora.") }}

O limite 1 vale só para esta parábola. Em uma mais fechada, a derivada cresce mais depressa, e o passo tem de ser menor. Você vai ver isso daqui a pouco com os aluguéis. Por isso não existe uma learning rate boa para tudo, e quase todo treino começa com uma busca por ela.

# Onde a derivada é zero

No fundo do vale o chão é plano, e a derivada é zero. Isso dá um atalho para as funções simples. Em vez de descer, resolva a equação:

\\[
L^{\\prime}(w) = 0 \\quad \\Rightarrow \\quad 2(w - 3) = 0 \\quad \\Rightarrow \\quad w = 3
\\]

A flecha \\(\\Rightarrow\\) quer dizer "portanto". Foi assim que você achou o preço da pipoca na aula 8.

Só que chão plano não é sempre fundo de vale. São três possibilidades:

{{ result_chart(id="planos", title="Três lugares em que a derivada é zero", description="Figura interativa: x ao quadrado tem um mínimo em zero, menos x ao quadrado tem um máximo e x ao cubo tem um trecho plano no meio da subida. Nos três casos a derivada em zero é zero.") }}

Para saber em qual você está, olhe a derivada um pouco antes e um pouco depois. Em um mínimo ela passa de negativa a positiva: vinha descendo, passa a subir. Em um máximo é o contrário. Se o sinal é o mesmo dos dois lados, é só um trecho plano no caminho.

## A derivada da derivada

Existe um jeito de resumir isso. A derivada é uma função, então ela também tem derivada, a **derivada segunda**, escrita \\(f^{\\prime\\prime}(x)\\). No carro da aula 7, a primeira é a velocidade, e a segunda é a aceleração, que diz como a velocidade muda.

- \\(f^{\\prime\\prime} > 0\\): a inclinação está aumentando, e a curva tem formato de tigela. Se ali \\(f^{\\prime} = 0\\), é um mínimo.
- \\(f^{\\prime\\prime} < 0\\): formato de tigela virada. Se \\(f^{\\prime} = 0\\), é um máximo.
- \\(f^{\\prime\\prime} = 0\\): não dá para concluir, e é preciso olhar os dois lados.

Para \\(L(w) = (w - 3)^2\\), a primeira é \\(2w - 6\\) e a segunda é 2, positiva em todo lugar. O número também mede quanto a tigela é fechada. O limite da learning rate em uma parábola é \\(2 / f^{\\prime\\prime}\\), que aqui dá \\(2/2 = 1\\).

# Mais de um vale

A parábola tem um fundo só. Muitas funções têm vários, e a descida para no primeiro que encontrar. Escolha o ponto de partida:

{{ result_chart(id="relevo", title="Um relevo com dois vales", description="Figura interativa: uma função com dois vales, um mais fundo perto de w igual a −2,1 e um mais raso perto de w igual a 1,9, separados por um morro perto de 0,25. O ponto de partida decide em qual deles a descida termina.") }}

O vale mais fundo de todos é o **mínimo global**. Os outros são **mínimos locais**. Partindo do lado direito do morro, a descida termina no vale raso e não sai mais. Ali a derivada é zero, e do ponto de vista dela não há nada a fazer.

Uma rede neural não é uma parábola e pode ter muitos lugares planos. A descida não garante o melhor de todos. Na prática, redes grandes costumam chegar a losses baixas mesmo assim, e entender bem por quê ainda é assunto de pesquisa.

# O treino dos aluguéis

Hora de usar dados. São os seis apartamentos da aula 2, com o intercepto parado em 460, e só \\(w\\) para ajustar. A loss é o MSE:

\\[
L(w) = \\frac{1}{n} \\sum\_{i=1}^{n} (w x\_i + 460 - y\_i)^2
\\]

(Escrevi o previsto menos o verdadeiro. Ao quadrado, a ordem não faz diferença.) Para derivar, use o que você já tem. A derivada de uma soma é a soma das derivadas, e o \\(\\frac{1}{n}\\) fica onde está. Dentro do quadrado, a regra da cadeia dá \\(2 \\cdot (\\text{erro}) \\cdot x\_i\\), como no neurônio da aula passada:

\\[
L^{\\prime}(w) = \\frac{2}{n} \\sum\_{i=1}^{n} (w x\_i + 460 - y\_i) \\cdot x\_i
\\]

Em \\(w = 19\\), a conta para cada apartamento é:

| \\(x\_i\\) | \\(y\_i\\) | Previsto \\(19x\_i + 460\\) | Previsto − verdadeiro | Vezes \\(x\_i\\) |
|---|---|---|---|---|
| 30 | 1.300 | 1.030 | −270 | −8.100 |
| 40 | 1.500 | 1.220 | −280 | −11.200 |
| 50 | 1.950 | 1.410 | −540 | −27.000 |
| 60 | 2.100 | 1.600 | −500 | −30.000 |
| 70 | 2.550 | 1.790 | −760 | −53.200 |
| 80 | 2.600 | 1.980 | −620 | −49.600 |

A última coluna soma −179.100, e \\(L^{\\prime}(19) = \\frac{2}{6} \\cdot (-179.100) = -59.700\\).

A derivada é enorme, porque os aluguéis e as áreas são números grandes. Com \\(\\eta = 0{,}1\\), o passo seria de 5.970, e \\(w\\) iria parar em 5.989. O fundo está em 28. Aqui a learning rate precisa ser minúscula. Com \\(\\eta = 0{,}0001\\):

\\[
w = 19 - 0{,}0001 \\cdot (-59.700) = 19 + 5{,}97 = 24{,}97
\\]

Continue:

{{ result_chart(id="treino", title="Treino da inclinação dos aluguéis", description="Figura interativa: gradient descent no erro dos aluguéis a partir de w igual a 19. Com learning rate 0,0001, os passos levam a 24,97, 26,98, 27,66 e 27,88, em direção a 28. Com 0,0004, o treino diverge.") }}

Em oito passos, \\(w\\) fica a menos de 0,01 de 28. Com 0,00001, dez vezes menor, depois de oito passos ele ainda está em 22,8. Com 0,0003, logo abaixo do limite para este problema, ele quica de um lado para o outro e quase não avança. Com 0,0004, diverge. A mesma learning rate que é tímida em um problema é um desastre em outro, conforme a escala dos dados. É um dos motivos para colocar as entradas em uma escala parecida antes de treinar, assunto que volta na próxima aula.

O treino completo, em Python:

```python
areas = [30, 40, 50, 60, 70, 80]
rents = [1300, 1500, 1950, 2100, 2550, 2600]

w, lr = 19, 0.0001
for step in range(8):
    grad = 2 / 6 * sum((w * x + 460 - y) * x for x, y in zip(areas, rents))
    w = w - lr * grad

print(w)  # 27.998...
```

O nome `grad` vem de gradiente, que é a derivada quando há mais de um parâmetro.

# O que muda em uma rede de verdade

A linha da atualização é a mesma, com três adaptações que você vai encontrar em quase todo paper de deep learning.

**Mini-batch.** Somar os erros de milhões de exemplos para dar um passo só é caro. O treino sorteia alguns, por exemplo 64, e usa a derivada calculada neles. Ela sai com ruído, mas aponta para o lado certo em média. Isso se chama **stochastic gradient descent**, ou SGD. Uma passagem por todos os dados é uma **época**.

**Learning rate que muda.** Passos grandes ajudam no começo e atrapalham perto do fundo. Muitos treinos diminuem \\(\\eta\\) ao longo do tempo, seguindo um plano chamado _schedule_.

**Ajuste por parâmetro.** Otimizadores como o Adam guardam um histórico das derivadas e usam um passo de tamanho diferente para cada parâmetro.

# Onde as pessoas tropeçam

O erro mais comum é esquecer o menos e somar a derivada. O modelo sobe o morro com toda a eficiência.

O segundo é achar que derivada zero quer dizer loss zero. No fundo do vale dos aluguéis a derivada é zero e o MSE é 7.167. No fundo do vale, ela só diz que, mexendo pouco em \\(w\\), não dá para melhorar.

O terceiro é confundir o que varia. Em \\(L(w)\\), a variável é o parâmetro. Os \\(x\_i\\) e \\(y\_i\\) são dados, e ninguém deriva em relação a eles durante o treino.

O último é diminuir a learning rate toda vez que algo dá errado. Uma taxa baixa demais também parece um problema do modelo: a loss cai tão devagar que você conclui que ele não aprende.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(w - \\eta \\, L^{\\prime}(w)\\) | um passo de gradient descent |
| \\(\\eta\\), learning rate | regula o tamanho do passo |
| divergir | os passos aumentam e a loss sobe |
| \\(f^{\\prime}(x) = 0\\) | tangente plana: mínimo, máximo ou trecho plano |
| \\(f^{\\prime\\prime}(x)\\) | derivada segunda: positiva em tigela, negativa em tigela virada |
| mínimo local e global | fundo de um vale e fundo do vale mais fundo |
| mini-batch, SGD | derivada calculada em alguns exemplos sorteados |
| época | uma passagem por todos os dados |

# Exercícios

**1.** A loss é \\(L(w) = w^2\\). Comece em \\(w = 4\\) com \\(\\eta = 0{,}25\\) e dê três passos.

{% solution() %}
A derivada é \\(2w\\), e o passo é \\(w - 0{,}25 \\cdot 2w = w - 0{,}5w = 0{,}5w\\). Cada passo divide \\(w\\) por 2:

\\[
4 \\to 2 \\to 1 \\to 0{,}5
\\]
{% end %}

**2.** Na mesma loss, o que acontece com \\(\\eta = 1{,}5\\), partindo de \\(w = 1\\)?

{% solution() %}
O passo é \\(w - 1{,}5 \\cdot 2w = -2w\\):

\\[
1 \\to -2 \\to 4 \\to -8
\\]

A distância até o zero dobra a cada passo, trocando de lado. O treino diverge.
{% end %}

**3.** Você tem 40 metros de tela para cercar um canteiro retangular. Se um lado mede \\(x\\), o outro mede \\(20 - x\\). Que valor de \\(x\\) dá a maior área?

{% solution() %}
\\[
A(x) = x(20 - x) = 20x - x^2 \\qquad\\qquad A^{\\prime}(x) = 20 - 2x
\\]

A derivada é zero em \\(x = 10\\). A derivada segunda é −2, negativa, então é um máximo. O melhor canteiro é um quadrado de 10 por 10, com 100 m².
{% end %}

**4.** Ache os pontos em que a derivada de \\(f(x) = x^3 - 3x\\) é zero e diga se cada um é mínimo ou máximo.

{% solution() %}
\\[
f^{\\prime}(x) = 3x^2 - 3 = 0 \\quad \\Rightarrow \\quad x^2 = 1 \\quad \\Rightarrow \\quad x = 1 \\text{ ou } x = -1
\\]

A derivada segunda é \\(6x\\). Em \\(x = 1\\) ela vale 6, e o ponto é um mínimo, com \\(f(1) = -2\\). Em \\(x = -1\\) ela vale −6, e o ponto é um máximo, com \\(f(-1) = 2\\).

São mínimo e máximo locais. A função inteira não tem nem um nem outro, porque sobe e desce sem limite nas pontas.
{% end %}

**5.** Para \\(L(w) = 5(w - 2)^2\\), com quais learning rates o treino chega ao fundo? E com quais ele diverge? Qual delas chega em um passo?

{% solution() %}
A derivada é \\(10(w - 2)\\). Refazendo a conta da aula:

\\[
w\_{\\text{novo}} - 2 = (1 - 10\\eta)(w - 2)
\\]

Para chegar, o fator tem de ficar entre −1 e 1, sem ser nenhum dos dois. Isso dá \\(0 < \\eta < 0{,}2\\). Em \\(\\eta = 0{,}2\\) o fator é −1, e o treino fica pulando de um lado para o outro, sempre à mesma distância: não chega, mas também não diverge. Acima de 0,2, diverge. O limite é \\(2 / f^{\\prime\\prime}\\), com \\(f^{\\prime\\prime} = 10\\).

Para chegar em um passo, o fator tem de ser zero: \\(\\eta = 0{,}1\\).
{% end %}

**6.** Resolva \\(L^{\\prime}(w) = 0\\) para os aluguéis, com o intercepto em 460. Use \\(\\sum x\_i y\_i = 709.000\\), \\(\\sum x\_i = 330\\) e \\(\\sum x\_i^2 = 19.900\\).

{% solution() %}
\\[
\\begin{aligned}
\\sum\_i (w x\_i + 460 - y\_i) \\cdot x\_i &= 0 \\\\
w \\sum\_i x\_i^2 + 460 \\sum\_i x\_i - \\sum\_i x\_i y\_i &= 0 && \\text{separei a soma} \\\\
19.900\\,w + 151.800 - 709.000 &= 0 \\\\
w &= \\frac{557.200}{19.900} = 28
\\end{aligned}
\\]

O fator \\(\\frac{2}{n}\\) não aparece porque dá para dividir os dois lados por ele. É o fundo que o treino procurava.
{% end %}

**7.** Um treino mostra esta loss a cada passo: 2,0, 2,6, 4,1, 9,8, `nan`. O que você tentaria primeiro? E se fosse 2,000, 1,999, 1,998, 1,997?

{% solution() %}
No primeiro caso a loss cresce cada vez mais, sinal de divergência. A primeira tentativa é diminuir a learning rate, por exemplo dividindo por 10.

No segundo, a loss cai muito devagar. Uma learning rate baixa demais é uma explicação possível, e vale tentar uma maior. Há outras, como um trecho plano do relevo ou um erro no código, então mude uma coisa de cada vez.
{% end %}

**8.** Por que, na regra do passo, usamos o valor da derivada, e não só o sinal dela?

{% solution() %}
Só com o sinal, todos os passos teriam o mesmo tamanho, \\(\\eta\\). Perto do fundo, o passo passaria por cima dele e voltaria, sem nunca se acomodar.

Com o valor, o passo encolhe à medida que o terreno fica plano. O outro lado dessa escolha é que, em um trecho plano longe do fundo, o passo também fica pequeno, e o treino demora.
{% end %}
