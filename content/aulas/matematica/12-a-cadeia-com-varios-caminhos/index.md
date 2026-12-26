+++
title = "A cadeia com vários caminhos"
description = "O que fazer quando uma variável influencia o resultado por mais de um caminho: o grafo de contas, o backpropagation em uma rede minúscula e a derivada da softmax"
date = "2026-12-22"
weight = 12
slug = "a-cadeia-com-varios-caminhos"

[taxonomies]
tags = ["matemática", "derivadas"]

[extra]
d3 = true
chart_script = "lesson-paths"
math = true
toc = true
+++

# A gasolina subiu

A gasolina aumentou R$ 1 por litro. Você enche um tanque de 40 litros por mês, então gasta mais R$ 40. Mas a comida também chega de caminhão, e a conta do mercado sobe junto. Suponha que ela suba R$ 20 por mês para cada real a mais no litro.

O aumento chega ao seu bolso por dois caminhos, e o efeito total é a soma: \\(40 + 20 = 60\\) reais por mês.

{{ result_chart(id="caminhos", title="Um aumento, dois caminhos até o bolso", description="Figura interativa: o preço da gasolina influencia o gasto do mês pelo tanque e pelo mercado. Com um tanque de 40 litros e o mercado subindo 20 reais por real, o efeito total é 60 reais por mês para cada real no litro.") }}

A regra da cadeia da aula 9 tratava de um caminho só, e nele as taxas se multiplicam. O que faltava dizer cabe em uma frase: **ao longo de um caminho, multiplique; entre caminhos, some.**

# A regra completa

Suponha que \\(x\\) influencie \\(y\\) por meio de dois valores intermediários, \\(u\\) e \\(v\\):

\\[
\\frac{dy}{dx} = \\frac{\\partial y}{\\partial u} \\cdot \\frac{du}{dx} + \\frac{\\partial y}{\\partial v} \\cdot \\frac{dv}{dx}
\\]

Cada parcela é um caminho. A regra não é uma invenção nova. Ela junta duas coisas que você já viu. Um empurrão \\(\\Delta x\\) empurra \\(u\\) em \\(\\frac{du}{dx} \\Delta x\\) e \\(v\\) em \\(\\frac{dv}{dx} \\Delta x\\), como na aula 7. E na aula passada os efeitos de dois empurrões se somavam:

\\[
\\Delta y \\approx \\frac{\\partial y}{\\partial u} \\Delta u + \\frac{\\partial y}{\\partial v} \\Delta v
\\]

Troque \\(\\Delta u\\) e \\(\\Delta v\\), divida por \\(\\Delta x\\), e a regra aparece. Com \\(K\\) caminhos, a soma fica compacta:

\\[
\\frac{dy}{dx} = \\sum\_{k=1}^{K} \\frac{\\partial y}{\\partial u\_k} \\cdot \\frac{du\_k}{dx}
\\]

## Um teste conhecido

Faça de conta que você esqueceu a derivada de \\(x^2\\). Escreva \\(y = u \\cdot v\\), com \\(u = x\\) e \\(v = x\\). O \\(x\\) entra duas vezes na conta, então são dois caminhos:

\\[
\\frac{dy}{dx} = \\underbrace{v \\cdot 1}\_{\\text{por } u} + \\underbrace{u \\cdot 1}\_{\\text{por } v} = x + x = 2x
\\]

São as duas tiras do quadrado da aula 8. A regra do produto inteira sai daqui, com \\(u = f(x)\\) e \\(v = g(x)\\).

# O grafo de contas

Quando a fórmula cresce, vale desenhar. Cada valor vira um nó, e uma seta liga cada valor aos que são calculados a partir dele. O desenho se chama **grafo computacional**. Use a função

\\[
a = x^2 \\qquad\\qquad b = 3x \\qquad\\qquad f = a \\cdot b
\\]

O \\(x\\) alimenta \\(a\\) e \\(b\\), e os dois se encontram em \\(f\\). Escreva em cada seta a derivada local, isto é, a derivada do valor em que a seta chega em relação ao valor de onde ela sai:

{{ result_chart(id="grafo", title="Um grafo de contas com dois caminhos", description="Figura interativa: x alimenta a = x ao quadrado e b = 3x, e f é o produto dos dois. Com x igual a 2, o caminho por a contribui com 24, o caminho por b contribui com 12, e a derivada total é 36.") }}

Com \\(x = 2\\), a ida dá \\(a = 4\\), \\(b = 6\\) e \\(f = 24\\). As derivadas locais são:

\\[
\\frac{\\partial f}{\\partial a} = b = 6 \\qquad \\frac{da}{dx} = 2x = 4 \\qquad \\frac{\\partial f}{\\partial b} = a = 4 \\qquad \\frac{db}{dx} = 3
\\]

O caminho por \\(a\\) contribui com \\(6 \\cdot 4 = 24\\), e o caminho por \\(b\\) com \\(4 \\cdot 3 = 12\\). O total é 36.

Confira sem o grafo. A função é \\(x^2 \\cdot 3x = 3x^3\\), a derivada é \\(9x^2\\), e em \\(x = 2\\) isso dá 36.

# Por que ir de trás para a frente

Com dois caminhos, dá para listar todos. Em uma rede, não. Com 20 camadas de apenas 2 neurônios, há \\(2^{20}\\) caminhos da entrada até a saída, mais de um milhão. As redes de verdade têm centenas ou milhares de neurônios por camada.

O jeito é não listar caminhos. Comece no fim e ande para trás. Em cada nó, guarde um número só: a derivada da saída em relação àquele nó. Para calculá-lo, olhe apenas para os nós seguintes, que já estão prontos:

- pegue a derivada guardada em cada nó seguinte
- multiplique pela derivada local da seta que leva até ele
- some tudo

Cada seta é usada uma vez. O trabalho cresce com o número de setas, e não com o número de caminhos. É a economia de quem calcula a distância até a praia a partir de cada cidade: se a próxima cidade já sabe a distância dela, você só soma o seu trecho.

Esse procedimento é o **backpropagation**. O nome vem de "propagar para trás".

# Uma rede inteira, à mão

Hora de fazer uma vez na vida, em uma rede com dois neurônios **escondidos**. O nome vem de eles ficarem entre a entrada e a saída: o valor deles não aparece nos dados.

\\[
\\begin{aligned}
h\_1 &= \\text{ReLU}(w\_1 x - 1) \\\\
h\_2 &= \\text{ReLU}(w\_2 x + 1) \\\\
\\hat{y} &= v\_1 h\_1 + v\_2 h\_2 \\\\
L &= (\\hat{y} - y)^2
\\end{aligned}
\\]

O dado é \\(x = 2\\), com resposta \\(y = 3\\). Os pesos começam em \\(w\_1 = 1\\), \\(w\_2 = 0{,}5\\), \\(v\_1 = 3\\) e \\(v\_2 = -1\\). Os interceptos, −1 e 1, ficam parados para a conta não ficar comprida.

**Ida:**

\\[
\\begin{aligned}
h\_1 &= \\text{ReLU}(1 \\cdot 2 - 1) = 1 \\\\
h\_2 &= \\text{ReLU}(0{,}5 \\cdot 2 + 1) = 2 \\\\
\\hat{y} &= 3 \\cdot 1 + (-1) \\cdot 2 = 1 \\\\
L &= (1 - 3)^2 = 4
\\end{aligned}
\\]

**Volta.** Comece pela saída:

\\[
\\frac{\\partial L}{\\partial \\hat{y}} = 2(\\hat{y} - y) = 2 \\cdot (1 - 3) = -4
\\]

Agora os quatro valores que entram em \\(\\hat{y} = v\_1 h\_1 + v\_2 h\_2\\). A derivada local de cada um é o que o multiplica:

\\[
\\begin{aligned}
\\frac{\\partial L}{\\partial v\_1} &= -4 \\cdot h\_1 = -4 \\cdot 1 = -4 &
\\frac{\\partial L}{\\partial v\_2} &= -4 \\cdot h\_2 = -4 \\cdot 2 = -8 \\\\
\\frac{\\partial L}{\\partial h\_1} &= -4 \\cdot v\_1 = -4 \\cdot 3 = -12 &
\\frac{\\partial L}{\\partial h\_2} &= -4 \\cdot v\_2 = -4 \\cdot (-1) = 4
\\end{aligned}
\\]

Mais um passo para trás. As duas ReLUs receberam números positivos (1 e 2), então a derivada delas é 1. A de \\(w\_1 x - 1\\) em relação a \\(w\_1\\) é \\(x = 2\\):

\\[
\\frac{\\partial L}{\\partial w\_1} = -12 \\cdot 1 \\cdot 2 = -24 \\qquad\\qquad \\frac{\\partial L}{\\partial w\_2} = 4 \\cdot 1 \\cdot 2 = 8
\\]

Acabou. São os quatro números de que o gradient descent precisa.

{{ lesson_video(name="backward-pass", title="Animação: os valores percorrem a rede da entrada até a loss, e depois as derivadas voltam da loss até os pesos", caption="Na ida, os valores. Na volta, as derivadas, cada uma calculada com a que está logo à frente. As ReLUs ficaram fora do desenho, porque aqui recebem números positivos e não mudam nada.") }}

E o segundo caminho? Ele aparece se você perguntar pelo \\(x\\), que alimenta os dois neurônios:

\\[
\\frac{\\partial L}{\\partial x} = \\underbrace{-12 \\cdot 1 \\cdot w\_1}\_{\\text{por } h\_1} + \\underbrace{4 \\cdot 1 \\cdot w\_2}\_{\\text{por } h\_2} = -12 + 2 = -10
\\]

Durante o treino ninguém ajusta \\(x\\), que é um dado. Mas, em uma rede com mais camadas, o lugar de \\(x\\) é ocupado por neurônios da camada anterior, e cada um deles alimenta todos os da frente. A soma sobre caminhos acontece em cada um.

Desconfie da conta e confira. Com \\(w\_1 = 1{,}001\\), \\(h\_1\\) passa a 1,002, \\(\\hat{y}\\) a 1,006 e a loss a \\((-1{,}994)^2 = 3{,}976036\\). Caiu 0,023964 para um passo de 0,001, uma taxa de −23,96. O backpropagation disse −24.

## Um peso usado duas vezes

Às vezes o mesmo parâmetro aparece em vários lugares da rede. Em uma camada convolucional, um filtro é aplicado em cada pedaço da imagem. Em uma rede recorrente, os mesmos pesos servem para cada palavra. Cada uso é um caminho, e a derivada do parâmetro é a soma das contribuições de todos.

Tem parentesco com um detalhe do PyTorch que pega muita gente. O `.backward()` **soma** no `.grad` o que calculou, em vez de substituir, e continua somando de uma chamada para a outra. Por isso o laço de treino precisa zerar os gradientes a cada passo:

```python
optimizer.zero_grad()  # forget the gradients of the previous step
loss = loss_fn(model(x), y)
loss.backward()        # backpropagation: adds to .grad of every parameter
optimizer.step()       # w = w - lr * grad, or a variation of it
```

Você acaba de fazer a terceira linha à mão.

# A derivada da softmax

Falta uma peça para treinar um classificador. Na aula 6, as notas \\(z\_1, \\dots, z\_K\\) viravam probabilidades:

\\[
p\_i = \\frac{e^{z\_i}}{S} \\qquad\\qquad S = \\sum\_{j=1}^{K} e^{z\_j}
\\]

Aqui cada entrada mexe em **todas** as saídas, porque a nota \\(z\_k\\) está dentro do \\(S\\), e o \\(S\\) divide todo mundo. Quero saber quanto \\(p\_i\\) muda quando mexo em \\(z\_k\\). Antes, a derivada de \\(S\\): só um termo da soma contém \\(z\_k\\), então \\(\\frac{\\partial S}{\\partial z\_k} = e^{z\_k}\\).

**Primeiro caso: a própria nota**, \\(i = k\\). O \\(z\_k\\) está em cima e embaixo, e a regra do quociente dá

\\[
\\begin{aligned}
\\frac{\\partial p\_k}{\\partial z\_k} &= \\frac{e^{z\_k} \\cdot S - e^{z\_k} \\cdot e^{z\_k}}{S^2} \\\\
&= \\frac{e^{z\_k}}{S} - \\left( \\frac{e^{z\_k}}{S} \\right)^2 && \\text{separei em duas frações} \\\\
&= p\_k - p\_k^2 = p\_k (1 - p\_k)
\\end{aligned}
\\]

É a derivada da sigmoid outra vez.

**Segundo caso: a nota de outra classe**, \\(i \\neq k\\). (O símbolo \\(\\neq\\) quer dizer "diferente de".) Agora o \\(z\_k\\) só está embaixo, e a derivada do numerador é zero:

\\[
\\frac{\\partial p\_i}{\\partial z\_k} = \\frac{0 \\cdot S - e^{z\_i} \\cdot e^{z\_k}}{S^2} = -p\_i \\, p\_k
\\]

Com as notas 2, 1 e −1 de gato, cachorro e pato, as probabilidades eram 0,705, 0,259 e 0,035. Se a nota do gato sobe um pouquinho:

| | Gato | Cachorro | Pato |
|---|---|---|---|
| Derivada em relação à nota do gato | \\(0{,}705 \\cdot 0{,}295 \\approx 0{,}208\\) | \\(-0{,}259 \\cdot 0{,}705 \\approx -0{,}183\\) | \\(-0{,}035 \\cdot 0{,}705 \\approx -0{,}025\\) |

A soma é zero. Tem de ser, porque as probabilidades sempre somam 1: o que o gato ganha sai dos outros dois.

# O gradiente da cross-entropy

Agora ligue a softmax à loss. A resposta certa vem em uma lista \\(y\\) com 1 na classe certa e 0 nas outras, e a loss é \\(L = -\\sum\_i y\_i \\ln(p\_i)\\).

A nota \\(z\_k\\) mexe em todas as probabilidades, e todas entram na loss. São \\(K\\) caminhos:

\\[
\\frac{\\partial L}{\\partial z\_k} = \\sum\_{i=1}^{K} \\frac{\\partial L}{\\partial p\_i} \\cdot \\frac{\\partial p\_i}{\\partial z\_k}
\\]

A derivada de cada parcela da loss é \\(\\frac{\\partial L}{\\partial p\_i} = -\\frac{y\_i}{p\_i}\\). Separe o caminho \\(i = k\\) dos demais, porque a derivada da softmax é diferente nele:

\\[
\\begin{aligned}
\\frac{\\partial L}{\\partial z\_k} &= -\\frac{y\_k}{p\_k} \\cdot p\_k (1 - p\_k) + \\sum\_{i \\neq k} \\left( -\\frac{y\_i}{p\_i} \\right) \\cdot (-p\_i \\, p\_k) \\\\
&= -y\_k (1 - p\_k) + \\sum\_{i \\neq k} y\_i \\, p\_k && \\text{os } p \\text{ se cancelaram} \\\\
&= -y\_k + y\_k \\, p\_k + p\_k \\sum\_{i \\neq k} y\_i && \\text{abri os parênteses} \\\\
&= -y\_k + p\_k \\sum\_{i} y\_i && \\text{juntei o } k \\text{ com os outros} \\\\
&= p\_k - y\_k && \\text{os } y \\text{ somam 1}
\\end{aligned}
\\]

Uma conta desse tamanho termina em uma subtração: **probabilidade menos resposta**. Mexa nas notas e escolha a classe certa:

{{ result_chart(id="gradiente", title="O gradiente da loss em cada nota", description="Figura interativa: três notas ajustáveis, a classe certa e o gradiente da cross-entropy em cada nota, igual à probabilidade menos a resposta. Com notas 2, 1 e −1 e gato como resposta certa, o gradiente é −0,295, 0,259 e 0,035.") }}

Se o certo é gato, o gradiente é \\((0{,}705 - 1; \\; 0{,}259; \\; 0{,}035) = (-0{,}295; \\; 0{,}259; \\; 0{,}035)\\). O gradient descent anda contra ele: empurra a nota do gato para cima e as outras duas para baixo, como a aula 6 adiantou, cada uma na medida do próprio erro. Quando o modelo dá quase 100% para a resposta certa, o gradiente fica perto de zero e não há mais o que corrigir.

O empurrão não é uma garantia, porque o treino mexe nos pesos, e um mesmo peso pode entrar em várias notas. Veja um caso em que uma das notas não obedece. São duas classes, a primeira é a certa, e as notas \\(2w\\) e \\(w\\) saem do mesmo peso. Em \\(w = 0\\), as duas notas são 0, a softmax dá 0,5 para cada classe, e o gradiente nas notas é \\((-0{,}5; \\; 0{,}5)\\): suba a primeira, desça a segunda. O peso recebe a soma dos dois caminhos, \\(2 \\cdot (-0{,}5) + 1 \\cdot 0{,}5 = -0{,}5\\). Um passo com \\(\\eta = 0{,}2\\) leva o peso de 0 a 0,1, e as notas vão a 0,2 e 0,1. As duas subiram, a segunda contra o empurrão, e mesmo assim a loss caiu, de 0,693 para 0,644, porque a primeira abriu distância da segunda. No exercício 5 da aula 18 cada classe tem os próprios pesos, e ali as notas obedecem.

O \\(p - y\\) é o ponto de partida do backpropagation em quase todo classificador e em todo modelo de linguagem treinado para prever a próxima palavra. Dele para trás, é a regra da cadeia, camada por camada.

# O que ainda falta

Você já sabe o que o backpropagation faz e como. O que atrapalha é a escrita: com mil neurônios por camada, ninguém faz um índice de cada vez. O módulo 3 apresenta vetores e matrizes, que são um jeito de escrever e calcular tudo isso em uma linha.

# Onde as pessoas tropeçam

O erro mais comum é esquecer um caminho. Se uma variável aparece duas vezes na conta, são dois caminhos, mesmo que na fórmula ela pareça uma só.

O segundo é trocar as operações: somar ao longo do caminho e multiplicar entre eles. Volte à gasolina. O efeito do tanque *e* o do mercado se somam no bolso.

O terceiro é usar os valores errados na volta. As derivadas locais são calculadas com os números da ida, antes de atualizar qualquer peso.

O último é achar que backpropagation e gradient descent são a mesma coisa. O backpropagation **calcula** o gradiente. O gradient descent **usa** o gradiente para dar o passo.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\sum\_k \\frac{\\partial y}{\\partial u\_k} \\cdot \\frac{du\_k}{dx}\\) | multiplique ao longo de cada caminho, some entre caminhos |
| grafo computacional | desenho das contas, com um nó para cada valor |
| derivada local | derivada do valor em que a seta chega em relação ao valor de onde ela sai |
| backpropagation | percorrer o grafo de trás para a frente, guardando uma derivada por nó |
| \\(\\frac{\\partial p\_k}{\\partial z\_k} = p\_k(1 - p\_k)\\) | softmax: efeito da própria nota |
| \\(\\frac{\\partial p\_i}{\\partial z\_k} = -p\_i \\, p\_k\\) | softmax: efeito da nota de outra classe |
| \\(\\frac{\\partial L}{\\partial z\_k} = p\_k - y\_k\\) | gradiente da cross-entropy com softmax |

# Exercícios

**1.** Uma padaria usa 0,5 kg de farinha e 10 g de sal por pão. A farinha custa R$ 6 o quilo e o sal, R$ 2 o quilo. Ela decide fazer mais pães. Quanto o custo aumenta por pão, e quais são os dois caminhos?

{% solution() %}
Pela farinha: \\(0{,}5 \\cdot 6 = 3\\) reais. Pelo sal: \\(0{,}01 \\cdot 2 = 0{,}02\\) real. O total é R$ 3,02 por pão.
{% end %}

**2.** Seja \\(y = u + v\\), com \\(u = x^2\\) e \\(v = 5x\\). Calcule \\(\\frac{dy}{dx}\\) pelos caminhos e confira derivando direto.

{% solution() %}
As derivadas de \\(y\\) em relação a \\(u\\) e a \\(v\\) são 1:

\\[
\\frac{dy}{dx} = 1 \\cdot 2x + 1 \\cdot 5 = 2x + 5
\\]

Direto, \\(y = x^2 + 5x\\), com a mesma derivada. A regra da soma é um caso da regra dos caminhos.
{% end %}

**3.** Seja \\(f = a \\cdot b\\), com \\(a = x + 1\\) e \\(b = x^2\\). Em \\(x = 3\\), calcule a contribuição de cada caminho e o total.

{% solution() %}
Ida: \\(a = 4\\) e \\(b = 9\\).

Por \\(a\\): \\(\\frac{\\partial f}{\\partial a} \\cdot \\frac{da}{dx} = 9 \\cdot 1 = 9\\). Por \\(b\\): \\(\\frac{\\partial f}{\\partial b} \\cdot \\frac{db}{dx} = 4 \\cdot 6 = 24\\). O total é 33.

Confira: \\(f = x^3 + x^2\\), a derivada é \\(3x^2 + 2x\\), e em 3 dá \\(27 + 6 = 33\\).
{% end %}

**4.** Uma conexão residual calcula \\(y = x + g(x)\\). Quantos caminhos há de \\(x\\) até \\(y\\)? Quanto vale \\(\\frac{dy}{dx}\\)? O que acontece se \\(g^{\\prime}(x)\\) for quase zero?

{% solution() %}
São dois caminhos: um passa direto, com derivada 1, e o outro passa por \\(g\\). A derivada é \\(1 + g^{\\prime}(x)\\).

Se \\(g^{\\prime}(x)\\) for quase zero, ainda sobra 1. O gradiente atravessa a camada pelo caminho direto, e por isso as conexões residuais ajudam a treinar redes profundas.
{% end %}

**5.** Na rede feita à mão, dê um passo de gradient descent com \\(\\eta = 0{,}01\\) nos quatro pesos. Calcule a previsão nova e a loss nova.

{% solution() %}
\\[
\\begin{aligned}
w\_1 &= 1 - 0{,}01 \\cdot (-24) = 1{,}24 & w\_2 &= 0{,}5 - 0{,}01 \\cdot 8 = 0{,}42 \\\\
v\_1 &= 3 - 0{,}01 \\cdot (-4) = 3{,}04 & v\_2 &= -1 - 0{,}01 \\cdot (-8) = -0{,}92
\\end{aligned}
\\]

A nova ida: \\(h\_1 = 1{,}24 \\cdot 2 - 1 = 1{,}48\\) e \\(h\_2 = 0{,}42 \\cdot 2 + 1 = 1{,}84\\).

\\[
\\hat{y} = 3{,}04 \\cdot 1{,}48 - 0{,}92 \\cdot 1{,}84 = 4{,}4992 - 1{,}6928 = 2{,}8064
\\]

A loss é \\((2{,}8064 - 3)^2 \\approx 0{,}037\\). Era 4.
{% end %}

**6.** Na mesma rede, com os pesos originais, troque o dado por \\(x = 0{,}5\\). O que acontece com \\(\\frac{\\partial L}{\\partial w\_1}\\)?

{% solution() %}
O valor que entra na primeira ReLU é \\(1 \\cdot 0{,}5 - 1 = -0{,}5\\), negativo. A saída \\(h\_1\\) é 0, e a derivada da ReLU também é 0.

A derivada da loss em relação a \\(w\_1\\) é um produto que contém esse 0, então vale 0. Esse exemplo não ensina nada ao \\(w\_1\\).
{% end %}

**7.** Um modelo com três classes dá probabilidades \\((0{,}2; \\; 0{,}5; \\; 0{,}3)\\), e a resposta certa é a terceira. Escreva o gradiente da cross-entropy em relação às notas. Se as próprias notas fossem os parâmetros, quais subiriam em um passo de gradient descent?

{% solution() %}
\\[
p - y = (0{,}2; \\; 0{,}5; \\; 0{,}3 - 1) = (0{,}2; \\; 0{,}5; \\; -0{,}7)
\\]

O passo é contra o gradiente, então só a terceira nota subiria. A segunda é a que mais desceria, porque é a que mais roubou probabilidade.
{% end %}

**8.** Mostre que o gradiente \\(p - y\\) sempre soma zero. O que isso tem a ver com o fato de que somar o mesmo número a todas as notas não muda a softmax?

{% solution() %}
\\[
\\sum\_k (p\_k - y\_k) = \\sum\_k p\_k - \\sum\_k y\_k = 1 - 1 = 0
\\]

Aumentar todas as notas em \\(\\Delta\\) muda a loss em cerca de \\(\\sum\_k \\frac{\\partial L}{\\partial z\_k} \\cdot \\Delta = 0 \\cdot \\Delta = 0\\). A derivada está dizendo o mesmo que a aula 6: só a diferença entre as notas importa.
{% end %}
