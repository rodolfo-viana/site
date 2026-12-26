+++
title = "A regra da cadeia"
description = "Como derivar funções encadeadas, com engrenagens, gasolina e um neurônio: taxas em sequência se multiplicam, e é assim que o erro volta pelas camadas de uma rede"
date = "2026-12-22"
weight = 9
slug = "a-regra-da-cadeia"

[taxonomies]
tags = ["matemática", "derivadas"]

[extra]
d3 = true
chart_script = "lesson-chain"
math = true
toc = true
+++

# Três engrenagens

Uma engrenagem de 40 dentes encosta em uma de 20. Quando a grande dá uma volta, 40 dentes passam pelo ponto de contato, e a pequena tem de dar duas voltas. A de 20 encosta em outra, de 10, que pelo mesmo motivo gira duas vezes mais que ela.

{{ result_chart(id="engrenagens", title="Três engrenagens encostadas", description="Figura interativa: engrenagens de 40, 20 e 10 dentes. Uma volta da primeira faz a segunda dar 2 voltas e a terceira dar 4, porque 2 vezes 2 é 4.") }}

Uma volta da primeira faz a última dar \\(2 \\cdot 2 = 4\\) voltas. As taxas se **multiplicam**. (O sentido do giro se inverte a cada contato. Aqui conto só as voltas.)

Outro exemplo, com unidades. Um carro gasta 0,1 litro por quilômetro, e o litro custa R$ 6. Quanto custa cada quilômetro?

\\[
0{,}1 \\; \\frac{\\text{litro}}{\\text{km}} \\cdot 6 \\; \\frac{\\text{reais}}{\\text{litro}} = 0{,}6 \\; \\frac{\\text{reais}}{\\text{km}}
\\]

O litro aparece embaixo em uma taxa e em cima na outra, e some. Se o carro anda a 80 km por hora, multiplique mais uma vez: \\(0{,}6 \\cdot 80 = 48\\) reais por hora.

A regra da cadeia é isso. Se você entendeu a gasolina, o resto da aula é notação e treino.

# A regra

Na aula 1, você encadeou máquinas: a saída de uma entra na outra. Dê nome ao valor do meio:

\\[
u = f(x) \\qquad\\qquad y = g(u)
\\]

Dê um empurrão pequeno em \\(x\\). A primeira máquina o multiplica, mais ou menos, pela derivada dela, \\(\\frac{du}{dx}\\), e entrega o resultado à segunda. A segunda multiplica o que recebeu pela derivada dela, \\(\\frac{dy}{du}\\):

{{ lesson_video(name="chain-nudges", title="Animação: um empurrão de 0,1 em x vira 0,3 em u e 1,2 em y", caption="O empurrão passa por duas máquinas. A primeira triplica o tamanho dele, a segunda quadruplica, e o efeito total é 12 vezes.") }}

No fim, o empurrão foi multiplicado duas vezes. É a **regra da cadeia**:

\\[
\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}
\\]

O \\(du\\) parece se cancelar, como o litro. Derivadas são limites de frações, e não frações, mas a lembrança funciona para guardar a fórmula. Escrita com funções:

\\[
\\bigl( g(f(x)) \\bigr)^{\\prime} = g^{\\prime}(f(x)) \\cdot f^{\\prime}(x)
\\]

Em palavras: derive a função de fora **sem mexer no que está dentro**, e multiplique pela derivada do que está dentro.

## Um exemplo que dá para conferir

Derive \\(y = (3x + 1)^2\\). A primeira coisa que acontece com \\(x\\) é virar \\(3x + 1\\). Depois vem o quadrado:

\\[
\\begin{aligned}
u &= 3x + 1 & \\frac{du}{dx} &= 3 \\\\
y &= u^2 & \\frac{dy}{du} &= 2u
\\end{aligned}
\\]

Multiplique e troque \\(u\\) pelo que ele vale:

\\[
\\frac{dy}{dx} = 2u \\cdot 3 = 6u = 6(3x + 1) = 18x + 6
\\]

Agora faça sem a regra. Abrindo o quadrado, \\((3x + 1)^2 = 9x^2 + 6x + 1\\), e a derivada é \\(18x + 6\\). Bateu.

Com o quadrado dá para abrir. Com \\((3x + 1)^{50}\\) você passaria a tarde nisso, e com a regra é uma linha: \\(50(3x + 1)^{49} \\cdot 3\\).

## Mais quatro

| Função | De dentro (\\(u\\)) | De fora | Derivada |
|---|---|---|---|
| \\(e^{-x}\\) | \\(-x\\) | \\(e^u\\) | \\(e^{-x} \\cdot (-1) = -e^{-x}\\) |
| \\(\\ln(x^2 + 1)\\) | \\(x^2 + 1\\) | \\(\\ln(u)\\) | \\(\\frac{1}{x^2 + 1} \\cdot 2x\\) |
| \\(\\sqrt{5x}\\) | \\(5x\\) | \\(\\sqrt{u}\\) | \\(\\frac{1}{2\\sqrt{5x}} \\cdot 5\\) |
| \\(a^x = e^{x \\ln(a)}\\) | \\(x \\ln(a)\\) | \\(e^u\\) | \\(e^{x \\ln(a)} \\cdot \\ln(a) = a^x \\ln(a)\\) |

A última linha é a que a aula 8 ficou devendo. Como \\(a = e^{\\ln(a)}\\), a função \\(a^x\\) é \\(e^{x \\ln(a)}\\), e o \\(\\ln(a)\\) que aparecia do nada é a derivada do que está dentro.

Para achar o que está dentro, pergunte o que você calcularia primeiro se tivesse um número no lugar do \\(x\\).

# Cadeias compridas

Com três máquinas, são três fatores. Com cem, são cem:

\\[
\\frac{dy}{dx} = \\frac{dy}{dv} \\cdot \\frac{dv}{du} \\cdot \\frac{du}{dx}
\\]

Na prática, faça em duas passagens. Na **ida**, calcule os valores, da entrada até a saída. Na **volta**, calcule as derivadas e vá multiplicando. Mexa no \\(x\\) e acompanhe:

{{ result_chart(id="cadeia", title="Ida e volta em uma cadeia de três funções", description="Figura interativa: x passa por u = 2x − 1, v = u ao quadrado e y = v/4 + 1. Com x igual a 2, u é 3, v é 9 e y é 3,25. As derivadas são 2, 6 e 0,25, e o produto é 3.") }}

Repare que a derivada de uma máquina pode depender do valor que entrou nela. A do quadrado é \\(2u\\), e para saber quanto é, você precisa ter guardado o \\(u\\) da ida. É por isso que treinar uma rede gasta muito mais memória do que só usá-la: os valores do meio têm de ficar guardados até a volta.

# A derivada da sigmoid

Na aula 4, a sigmoid era feita de peças: \\(\\sigma(x) = \\frac{1}{1 + e^{-x}}\\). Chame o denominador de \\(u = 1 + e^{-x}\\), e a função de fora é \\(1/u\\).

\\[
\\begin{aligned}
\\frac{d\\sigma}{du} &= -\\frac{1}{u^2} && \\text{derivada de } 1/u \\\\
\\frac{du}{dx} &= -e^{-x} && \\text{a da tabela acima} \\\\
\\frac{d\\sigma}{dx} &= -\\frac{1}{u^2} \\cdot (-e^{-x}) = \\frac{e^{-x}}{(1 + e^{-x})^2}
\\end{aligned}
\\]

Está certo, mas dá para arrumar. Separe a fração em duas:

\\[
\\frac{e^{-x}}{(1 + e^{-x})^2} = \\frac{1}{1 + e^{-x}} \\cdot \\frac{e^{-x}}{1 + e^{-x}}
\\]

A primeira é \\(\\sigma(x)\\). A segunda é o que falta para 1, ou seja, \\(1 - \\sigma(x)\\), porque as duas têm o mesmo denominador, e os numeradores, 1 e \\(e^{-x}\\), somam esse denominador. Portanto:

\\[
\\sigma^{\\prime}(x) = \\sigma(x) \\cdot \\bigl( 1 - \\sigma(x) \\bigr)
\\]

Quem já calculou a sigmoid na ida tem a derivada quase de graça.

{{ result_chart(id="sigmoid-derivada", title="A sigmoid e a derivada dela", description="Figura interativa: a sigmoid, a reta tangente e a derivada em um ponto ajustável. Em x igual a 0 a derivada é 0,25, o maior valor possível. Em x igual a 4 é 0,018 e em x igual a 6 é 0,002.") }}

O maior valor da derivada é 0,25, no meio. Nas pontas ela é quase zero. É a parte plana que a aula 4 chamou de problema para o treino, e agora dá para ver o tamanho dele.

# Fatores pequenos somem, fatores grandes explodem

Em uma rede, cada camada contribui com fatores para a multiplicação. Se cada uma passar pela sigmoid, um desses fatores é no máximo 0,25. Com 10 camadas, só essa parte do produto é no máximo \\(0{,}25^{10}\\), cerca de 0,000001. Os outros fatores, que vêm dos pesos, podem compensar: em \\(\\sigma(4x - 2)\\), a derivada no ponto \\(x = 0{,}5\\) é \\(4 \\cdot 0{,}25 = 1\\). Se não compensarem, uma mudança em um parâmetro da primeira camada quase não aparece na loss, e o treino fica quase sem sinal para ajustá-lo.

{{ result_chart(id="camadas", title="O produto de um fator por camada", description="Figura interativa: o produto acumulado de um mesmo fator por até 50 camadas, em escala logarítmica. Com fator 0,9, depois de 50 camadas sobra 0,005. Com fator 1,1, o produto chega a 117. Com fator 1, fica em 1.") }}

Esse é o **vanishing gradient**, o gradiente que some. (Por enquanto, leia "gradiente" como "derivada". A aula 11 explica a diferença.) O caso contrário também existe: fatores um pouco maiores que 1 crescem sem controle, e aí se fala em **exploding gradient**. É a exponencial da aula 4 de novo. O \\(0{,}9^{50} \\approx 0{,}005\\) que pedi para você guardar era isto.

Boa parte das redes profundas de hoje foi desenhada para manter esse produto perto de 1. A derivada da ReLU é 1 do lado positivo, e multiplicar por 1 não encolhe nada. As conexões residuais da ResNet e dos transformers somam a entrada da camada à saída dela: a camada faz \\(x + f(x)\\), a derivada vira \\(1 + f^{\\prime}(x)\\), e o 1 abre uma passagem direta.

# Um neurônio de ponta a ponta

Junte tudo no menor modelo possível. A previsão é \\(\\hat{y} = wx + b\\), e a loss é o erro ao quadrado, \\(L = (\\hat{y} - y)^2\\). Os dados são \\(x = 3\\) e \\(y = 10\\). Os parâmetros começam em \\(w = 2\\) e \\(b = 1\\). Quero saber como a loss reage a \\(w\\).

**Ida:**

\\[
\\hat{y} = 2 \\cdot 3 + 1 = 7 \\qquad\\qquad L = (7 - 10)^2 = 9
\\]

**Volta:** o \\(w\\) mexe em \\(\\hat{y}\\), que mexe em \\(L\\). São dois fatores, e o primeiro é o do exercício 8 da aula passada:

\\[
\\begin{aligned}
\\frac{dL}{d\\hat{y}} &= 2(\\hat{y} - y) = 2 \\cdot (7 - 10) = -6 \\\\
\\frac{d\\hat{y}}{dw} &= x = 3 \\\\
\\frac{dL}{dw} &= -6 \\cdot 3 = -18
\\end{aligned}
\\]

O segundo fator costuma causar estranheza. Em \\(wx + b\\), a variável agora é \\(w\\), e o \\(x\\) é um dado, um número fixo. A derivada de \\(3w + 1\\) em relação a \\(w\\) é 3.

Para o \\(b\\), o primeiro fator é o mesmo, e \\(\\frac{d\\hat{y}}{db} = 1\\). Então \\(\\frac{dL}{db} = -6\\).

Confira com um empurrão. Com \\(w = 2{,}01\\), a previsão é 7,03 e a loss é \\((-2{,}97)^2 = 8{,}8209\\). Caiu 0,1791, e \\(-0{,}1791 / 0{,}01 \\approx -17{,}9\\). Bateu com −18.

As duas derivadas são negativas, então aumentar \\(w\\) e aumentar \\(b\\) diminuem a loss. Faz sentido, porque a previsão estava abaixo do certo.

Repare também no reaproveitamento. O \\(-6\\) foi calculado uma vez e serviu para os dois parâmetros. O **backpropagation** é isso em escala grande: a regra da cadeia, aplicada da saída para a entrada, guardando os pedaços que se repetem.

# Onde as pessoas tropeçam

O erro mais comum é esquecer a derivada de dentro. A derivada de \\((3x + 1)^2\\) não é \\(2(3x + 1)\\). Faltou o 3.

O segundo é calcular a derivada de fora no lugar errado. Em \\(g^{\\prime}(f(x))\\), o que entra é \\(f(x)\\), e não \\(x\\). No exemplo, \\(2u\\) com \\(x = 2\\) é \\(2 \\cdot 7\\), e não \\(2 \\cdot 2\\).

O terceiro é confundir encadear com multiplicar. \\(x^2 \\cdot e^x\\) é um produto e pede a regra da aula passada. \\(e^{x^2}\\) é uma função dentro da outra e pede a da cadeia. Algumas fórmulas pedem as duas.

O último é perder o sinal de \\(e^{-x}\\). O menos do expoente é uma função de dentro, com derivada −1.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}\\) | regra da cadeia: taxas em sequência se multiplicam |
| \\(g^{\\prime}(f(x)) \\cdot f^{\\prime}(x)\\) | a mesma regra com funções |
| ida | calcular os valores, da entrada até a saída |
| volta | multiplicar as derivadas, da saída até a entrada |
| \\(\\sigma^{\\prime}(x) = \\sigma(x)(1 - \\sigma(x))\\) | derivada da sigmoid, no máximo 0,25 |
| vanishing gradient | produto de muitos fatores menores que 1, que vai a zero |
| exploding gradient | produto de muitos fatores maiores que 1, que cresce sem controle |
| backpropagation | regra da cadeia de trás para a frente, reaproveitando contas |

# Exercícios

**1.** Um ciclista dá 60 pedaladas por minuto. Cada pedalada faz a roda girar 3 vezes, e cada volta da roda avança 2 metros. A que velocidade ele vai?

{% solution() %}
\\[
60 \\; \\frac{\\text{pedaladas}}{\\text{minuto}} \\cdot 3 \\; \\frac{\\text{voltas}}{\\text{pedalada}} \\cdot 2 \\; \\frac{\\text{metros}}{\\text{volta}} = 360 \\; \\frac{\\text{metros}}{\\text{minuto}}
\\]

São 21,6 km/h.
{% end %}

**2.** Derive: a) \\((5x - 2)^3\\), b) \\(e^{4x}\\), c) \\(\\ln(3x)\\), d) \\((x^2 + 1)^5\\).

{% solution() %}
a) \\(3(5x - 2)^2 \\cdot 5 = 15(5x - 2)^2\\)

b) \\(e^{4x} \\cdot 4 = 4e^{4x}\\)

c) \\(\\frac{1}{3x} \\cdot 3 = \\frac{1}{x}\\). É a mesma derivada de \\(\\ln(x)\\), porque \\(\\ln(3x) = \\ln(3) + \\ln(x)\\), e \\(\\ln(3)\\) é uma constante.

d) \\(5(x^2 + 1)^4 \\cdot 2x = 10x(x^2 + 1)^4\\)
{% end %}

**3.** Para \\(y = (2x - 6)^2\\), calcule \\(\\frac{dy}{dx}\\) em \\(x = 1\\), \\(x = 3\\) e \\(x = 5\\). O que há de especial em \\(x = 3\\)?

{% solution() %}
A derivada é \\(2(2x - 6) \\cdot 2 = 4(2x - 6)\\).

\\[
4 \\cdot (-4) = -16 \\qquad\\qquad 4 \\cdot 0 = 0 \\qquad\\qquad 4 \\cdot 4 = 16
\\]

Em \\(x = 3\\) a tangente é plana. É o fundo da parábola.
{% end %}

**4.** Calcule \\(\\sigma^{\\prime}(2)\\) usando \\(\\sigma(2) \\approx 0{,}881\\). Depois calcule \\(\\sigma^{\\prime}(-2)\\). O que você percebe?

{% solution() %}
\\[
\\sigma^{\\prime}(2) \\approx 0{,}881 \\cdot (1 - 0{,}881) = 0{,}881 \\cdot 0{,}119 \\approx 0{,}105
\\]

Para −2, a tabela da aula 4 dá \\(\\sigma(-2) \\approx 0{,}119\\), e a conta é \\(0{,}119 \\cdot 0{,}881\\), a mesma. A derivada é simétrica em volta do zero.
{% end %}

**5.** Derive \\(f(x) = x^2 \\cdot e^{-x}\\). Você vai precisar de duas regras.

{% solution() %}
É um produto, e um dos fatores é uma função encadeada:

\\[
f^{\\prime}(x) = 2x \\cdot e^{-x} + x^2 \\cdot (-e^{-x}) = e^{-x}(2x - x^2)
\\]
{% end %}

**6.** Um neurônio com ReLU calcula \\(h = \\text{ReLU}(wx + b)\\), com \\(x = 2\\), \\(w = 1\\) e \\(b = -5\\). Quanto vale \\(\\frac{dh}{dw}\\)? E com \\(b = 1\\)?

{% solution() %}
Com \\(b = -5\\), o valor de dentro é \\(1 \\cdot 2 - 5 = -3\\), negativo. A derivada da ReLU ali é 0, e \\(\\frac{dh}{dw} = 0 \\cdot 2 = 0\\). Mexer um pouquinho em \\(w\\) não faz efeito nenhum.

Com \\(b = 1\\), o valor de dentro é 3, positivo. A derivada da ReLU é 1, e \\(\\frac{dh}{dw} = 1 \\cdot 2 = 2\\).
{% end %}

**7.** Repita a conta do neurônio de ponta a ponta com \\(x = 2\\), \\(y = 1\\), \\(w = 3\\) e \\(b = 0\\). Os parâmetros devem aumentar ou diminuir?

{% solution() %}
Ida: \\(\\hat{y} = 3 \\cdot 2 + 0 = 6\\) e \\(L = (6 - 1)^2 = 25\\).

Volta: \\(\\frac{dL}{d\\hat{y}} = 2 \\cdot 5 = 10\\). Então \\(\\frac{dL}{dw} = 10 \\cdot 2 = 20\\) e \\(\\frac{dL}{db} = 10 \\cdot 1 = 10\\).

As duas são positivas. Para diminuir a loss, os dois parâmetros devem diminuir. A previsão estava alta demais.
{% end %}

**8.** Na regressão logística, \\(p = \\sigma(z)\\), e a loss quando a resposta certa é "sim" é \\(L = -\\ln(p)\\). Mostre que \\(\\frac{dL}{dz} = p - 1\\).

{% solution() %}
São duas máquinas: \\(z\\) vira \\(p\\), e \\(p\\) vira \\(L\\).

\\[
\\frac{dL}{dz} = \\frac{dL}{dp} \\cdot \\frac{dp}{dz} = -\\frac{1}{p} \\cdot p(1 - p) = -(1 - p) = p - 1
\\]

O \\(p\\) se cancelou. Com \\(p = 0{,}9\\) a derivada é −0,1, e com \\(p = 0{,}01\\) é −0,99. A parte plana da sigmoid deixou de atrapalhar: quem erra feio recebe um empurrão perto do máximo. É um dos motivos para usar as duas juntas.
{% end %}
