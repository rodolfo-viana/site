+++
title = "Regras de derivação"
description = "As poucas regras que dispensam a conta do limite: potência, soma, produto, quociente, exponencial e logaritmo, cada uma com o motivo e com um exemplo do dia a dia"
date = "2026-12-22"
weight = 8
slug = "regras-de-derivacao"

[taxonomies]
tags = ["matemática", "derivadas"]

[extra]
d3 = true
chart_script = "lesson-rules"
math = true
toc = true
+++

# O jardim que cresce

Na aula passada, cada derivada custou uma conta com \\(h\\). Dá certo sempre, mas ninguém trabalha assim. Como na tabuada, algumas contas são feitas uma vez e o resultado fica guardado. Você precisa de umas poucas regras, e com elas, mais a regra da cadeia da próxima aula, deriva quase toda fórmula que aparecer neste curso. O seno e o cosseno ficam para a aula 14.

Comece com um jardim quadrado de lado \\(x\\). A área é \\(x^2\\). Você empurra a cerca e aumenta o lado em \\(h\\). Quanto terreno ganhou?

{{ lesson_video(name="square-growth", title="Animação: um quadrado de lado x cresce h e ganha duas tiras e um quadradinho no canto", caption="O terreno novo são duas tiras de x por h e um canto de h por h. Quando h encolhe, o canto some muito mais depressa que as tiras.") }}

Ganhou duas tiras compridas, cada uma com área \\(x \\cdot h\\), e um quadradinho no canto, com área \\(h^2\\). Dividindo tudo por \\(h\\), o ganho por metro que a cerca avançou é \\(2x + h\\). Se \\(x = 10\\) e \\(h = 0{,}1\\), as tiras somam 2 m² e o canto tem 0,01 m². Quando \\(h\\) encolhe, o canto deixa de contar, e sobra \\(2x\\).

Você já conhecia esse resultado. A novidade é o desenho: a derivada de \\(x^2\\) é \\(2x\\) porque o quadrado cresce por **dois lados**.

# Potências

Faça o mesmo com um cubo de lado \\(x\\). Ele cresce por três faces, cada uma com área \\(x^2\\), então a derivada do volume \\(x^3\\) deve ser \\(3x^2\\). A álgebra confirma. Para abrir o cubo, multiplique o quadrado da aula 3 por mais um \\(x + h\\): \\((x + h)^3 = (x + h)(x^2 + 2xh + h^2) = x^3 + 3x^2 h + 3xh^2 + h^3\\). Agora a definição:

\\[
\\begin{aligned}
\\frac{(x + h)^3 - x^3}{h} &= \\frac{x^3 + 3x^2 h + 3xh^2 + h^3 - x^3}{h} \\\\
&= 3x^2 + 3xh + h^2
\\end{aligned}
\\]

Os dois últimos termos ainda têm \\(h\\) e somem no limite. Sobra \\(3x^2\\).

Ponha os resultados lado a lado. O de \\(x^4\\) sai do mesmo jeito:

| Função | \\(x\\) | \\(x^2\\) | \\(x^3\\) | \\(x^4\\) |
|---|---|---|---|---|
| Derivada | \\(1\\) | \\(2x\\) | \\(3x^2\\) | \\(4x^3\\) |

O expoente desce e vira multiplicador, e no lugar dele fica um expoente com uma unidade a menos. É a **regra da potência**:

\\[
\\frac{d}{dx} x^n = n \\, x^{n-1}
\\]

Para \\(n = 1\\), ela dá \\(1 \\cdot x^0 = 1\\), a inclinação da reta \\(y = x\\).

A regra também vale para os expoentes negativos e quebrados da aula 3, nos lugares em que a derivada existe. Não vou demonstrar aqui, mas você pode conferir com a função `slope` da aula passada. Dois casos aparecem o tempo todo:

\\[
\\begin{aligned}
\\frac{d}{dx} \\frac{1}{x} &= \\frac{d}{dx} x^{-1} = -1 \\cdot x^{-2} = -\\frac{1}{x^2} \\\\
\\frac{d}{dx} \\sqrt{x} &= \\frac{d}{dx} x^{1/2} = \\frac{1}{2} \\, x^{-1/2} = \\frac{1}{2\\sqrt{x}}
\\end{aligned}
\\]

Leia o segundo com um número. Em \\(x = 9\\), a derivada é \\(1 / (2 \\cdot 3) \\approx 0{,}167\\). Em \\(x = 100\\), é \\(1 / 20 = 0{,}05\\). A raiz sobe cada vez mais devagar.

# Constantes e somas

**Um número multiplicando fica onde está.** Se o jardim custa R$ 5 por metro quadrado, o custo é \\(5x^2\\) e cresce 5 vezes mais depressa que a área: \\(5 \\cdot 2x = 10x\\).

\\[
\\frac{d}{dx} \\bigl( c \\cdot f(x) \\bigr) = c \\cdot f^{\\prime}(x)
\\]

**A derivada da soma é a soma das derivadas.** Se o seu salário sobe R$ 100 por ano e o que você ganha com bicos sobe R$ 40 por ano, a sua renda sobe R$ 140 por ano.

\\[
\\frac{d}{dx} \\bigl( f(x) + g(x) \\bigr) = f^{\\prime}(x) + g^{\\prime}(x)
\\]

**Uma constante somada desaparece.** A bandeirada do táxi não muda com a distância, então a derivada dela é zero.

Com essas três e a regra da potência, dá para derivar uma expressão longa sem susto. Vá termo por termo:

\\[
\\begin{aligned}
f(x) &= 4x^3 - 2x^2 + 7x - 5 \\\\
f^{\\prime}(x) &= 4 \\cdot 3x^2 - 2 \\cdot 2x + 7 \\cdot 1 - 0 \\\\
&= 12x^2 - 4x + 7
\\end{aligned}
\\]

Uma soma dessas, de números vezes \\(x\\), \\(x^2\\), \\(x^3\\) e assim por diante, com ou sem uma constante, se chama **polinômio**. A reta e a parábola são os mais simples. A derivada de um polinômio é outro polinômio, e o maior expoente cai 1.

A pipoca da aula 3 rendia \\(R(p) = 100p - 10p^2\\). Agora sai em uma linha: \\(R^{\\prime}(p) = 100 - 20p\\). Ao preço de R$ 2 a derivada é +60, e subir o preço aumenta o caixa. A R$ 8 é −60, e subir o preço piora. A R$ 5 é zero, o topo da parábola. Você achou o melhor preço sem tabela e sem gráfico.

# Produto

Agora o jardim é um retângulo, e os dois lados crescem ao mesmo tempo, cada um no seu ritmo. Mexa no tempo:

{{ result_chart(id="retangulo", title="Um retângulo cujos dois lados crescem", description="Figura interativa: um retângulo de 6 por 4 metros. A largura cresce 2 metros por hora e a altura cresce 1 metro por hora. Depois de 0,1 hora, as duas tiras somam 1,4 metro quadrado e o canto tem 0,02.") }}

O terreno novo tem outra vez duas tiras e um canto. A tira da direita tem a altura antiga, vezes o que a largura cresceu. A de cima tem a largura antiga, vezes o que a altura cresceu. O canto é o produto de dois números pequenos e some no limite. Escrevendo \\(f\\) para a largura e \\(g\\) para a altura:

\\[
\\frac{d}{dx} \\bigl( f(x) \\cdot g(x) \\bigr) = f^{\\prime}(x) \\cdot g(x) + f(x) \\cdot g^{\\prime}(x)
\\]

Em palavras: derive o primeiro e deixe o segundo parado, depois derive o segundo e deixe o primeiro parado. Some. No retângulo da figura, \\(2 \\cdot 4 + 6 \\cdot 1 = 14\\) metros quadrados por hora.

Confira com a pipoca, que é um produto de preço por número de clientes, \\(p \\cdot (100 - 10p)\\):

\\[
R^{\\prime}(p) = \\underbrace{1 \\cdot (100 - 10p)}\_{\\text{cobro mais de cada um}} + \\underbrace{p \\cdot (-10)}\_{\\text{perco clientes}} = 100 - 20p
\\]

É o mesmo resultado, e desta vez cada parte tem uma história. Subir o preço em R$ 1 rende cerca de R$ 1 a mais por cliente que ficou, e espanta 10 clientes que pagariam \\(p\\).

# Quociente

Um churrasco custa R$ 200 de aluguel do espaço, mais R$ 20 por pessoa. Com \\(x\\) pessoas, a parte de cada uma é

\\[
c(x) = \\frac{200 + 20x}{x}
\\]

Quanto essa parte muda se vier mais alguém? Há uma regra para divisões, e ela sai da regra do produto. Chame o quociente de \\(q\\):

\\[
\\begin{aligned}
q &= \\frac{f}{g} \\\\
q \\cdot g &= f && \\text{multipliquei os dois lados por } g \\\\
q^{\\prime} \\cdot g + q \\cdot g^{\\prime} &= f^{\\prime} && \\text{derivei os dois lados} \\\\
q^{\\prime} &= \\frac{f^{\\prime} - q \\cdot g^{\\prime}}{g} && \\text{isolei } q^{\\prime} \\\\
q^{\\prime} &= \\frac{f^{\\prime} \\cdot g - f \\cdot g^{\\prime}}{g^2} && \\text{troquei } q \\text{ por } f/g \\text{ e juntei}
\\end{aligned}
\\]

A última linha é a **regra do quociente**. Vale onde \\(g(x)\\) não é zero. No churrasco, \\(f = 200 + 20x\\) e \\(g = x\\):

\\[
c^{\\prime}(x) = \\frac{20 \\cdot x - (200 + 20x) \\cdot 1}{x^2} = -\\frac{200}{x^2}
\\]

Com 5 pessoas, a derivada é \\(-200/25 = -8\\): mais uma pessoa alivia uns R$ 8 de cada um. Com 20, é \\(-0{,}50\\). O sexto convidado ajuda bem mais que o vigésimo primeiro. (Pessoa não vem em pedaços, então aqui a derivada é só uma aproximação: de 5 para 6 a parte cai de R$ 60 para R$ 53,33.)

A ordem importa. O termo com \\(f^{\\prime}\\) vem primeiro, e o outro entra com o sinal de menos.

# Exponencial

O R$ 1 do cofre B dobrava a cada dia. Aplique a definição à função \\(2^x\\):

\\[
\\frac{2^{x + h} - 2^x}{h} = \\frac{2^x \\cdot 2^h - 2^x}{h} = 2^x \\cdot \\frac{2^h - 1}{h}
\\]

O \\(2^x\\) saiu da fração porque não tem \\(h\\). A fração que sobrou não tem \\(x\\). Se ela se aproximar de algum número quando \\(h\\) encolhe, esse número é o mesmo em qualquer ponto da curva. Calcule para duas bases e veja que se aproxima:

| \\(h\\) | \\(\\frac{2^h - 1}{h}\\) | \\(\\frac{3^h - 1}{h}\\) |
|---|---|---|
| 1 | 1 | 2 |
| 0,1 | 0,718 | 1,161 |
| 0,01 | 0,696 | 1,105 |
| 0,001 | 0,693 | 1,099 |

Para a base 2, o número é cerca de 0,693. Para a base 3, cerca de 1,099. A derivada de uma exponencial é ela mesma vezes um número que depende da base. Quem tem mais cresce mais depressa, como o dinheiro a juros.

Entre 2 e 3 deve haver uma base em que esse número é exatamente 1. Chegue o mais perto que conseguir:

{{ result_chart(id="base", title="A base em que a função é igual à derivada", description="Figura interativa: a curva de a elevado a x e a derivada dela, com a base a ajustável. Com base 2, a derivada fica abaixo da função. Com base 3, fica acima. Com base próxima de 2,718, as duas coincidem.") }}

É o \\(e\\) da aula 4, o dos juros em parcelas. Se \\(\\frac{a^h - 1}{h}\\) fica perto de 1, então \\(a^h\\) fica perto de \\(1 + h\\). Com \\(h = 1/n\\), isso é \\(a^{1/n} \\approx 1 + 1/n\\), e elevar os dois lados a \\(n\\) dá \\(a \\approx (1 + 1/n)^n\\), a conta das \\(n\\) parcelas. E fica explicada a preferência por ele:

\\[
\\frac{d}{dx} e^x = e^x
\\]

A altura da curva em cada ponto é também a inclinação dela ali. Em \\(x = 0\\), altura 1 e inclinação 1. Em \\(x = 2\\), as duas são 7,39.

E os números 0,693 e 1,099? São \\(\\ln(2)\\) e \\(\\ln(3)\\). Não é coincidência, e a próxima aula mostra por quê. Para uma base positiva qualquer:

\\[
\\frac{d}{dx} a^x = a^x \\cdot \\ln(a)
\\]

Com base menor que 1, \\(\\ln(a)\\) é negativo e a função desce, como a cafeína.

# Logaritmo

Se um dólar custa 5 reais, um real custa 1/5 de dólar. Trocar a pergunta de lado inverte a taxa. Com funções inversas acontece a mesma coisa, e o logaritmo é a inversa da exponencial.

Chame \\(y = \\ln(x)\\). Então \\(x = e^y\\). A derivada de \\(x\\) em relação a \\(y\\) é \\(e^y\\), ou seja, o próprio \\(x\\). Como \\(e^y\\) nunca é zero, dá para inverter a taxa:

\\[
\\frac{d}{dx} \\ln(x) = \\frac{1}{x}
\\]

Confira em \\(x = 2\\), com um passo de 0,001: \\(\\ln(2{,}001) - \\ln(2) \\approx 0{,}0004999\\), e dividir por 0,001 dá 0,4999. A fórmula diz \\(1/2\\).

O significado é que o logaritmo mede proporção. Ganhar R$ 100 pesa muito para quem tem R$ 1.000 e quase nada para quem tem R$ 100.000. Quanto maior o \\(x\\), menos o logaritmo se mexe com o mesmo passo.

Agora derive a loss da aula 4, \\(-\\ln(p)\\), em que \\(p\\) é a probabilidade dada à resposta certa. O menos é um −1 multiplicando:

\\[
\\frac{d}{dp} \\bigl( -\\ln(p) \\bigr) = -\\frac{1}{p}
\\]

| \\(p\\) | 0,9 | 0,5 | 0,1 | 0,01 |
|---|---|---|---|---|
| Derivada da loss | −1,11 | −2 | −10 | −100 |

O sinal é sempre negativo, já que aumentar a probabilidade da resposta certa diminui a loss. O tamanho mostra a urgência. Com \\(p\\) em 1%, a derivada é 90 vezes maior que com \\(p\\) em 90%. Quanto desse empurrão chega aos parâmetros depende das contas que vêm antes de \\(p\\), e a próxima aula trata disso.

# As regras em uma tabela

Escolha uma função e compare a curva com a derivada:

{{ result_chart(id="regras", title="Funções da aula e as derivadas delas", description="Figura interativa: gráfico de uma função e da derivada dela, para 1/x, raiz de x, logaritmo natural e x ao cubo. Em x igual a 2, 1/x vale 0,5 e tem derivada −0,25, e o logaritmo vale 0,69 e tem derivada 0,5.") }}

| Função | Derivada |
|---|---|
| \\(c\\) (constante) | \\(0\\) |
| \\(x^n\\) | \\(n \\, x^{n-1}\\) |
| \\(1/x\\) | \\(-1/x^2\\) |
| \\(\\sqrt{x}\\), com \\(x > 0\\) | \\(1/(2\\sqrt{x})\\) |
| \\(e^x\\) | \\(e^x\\) |
| \\(a^x\\) | \\(a^x \\ln(a)\\) |
| \\(\\ln(x)\\), com \\(x > 0\\) | \\(1/x\\) |
| \\(c \\cdot f\\) | \\(c \\cdot f^{\\prime}\\) |
| \\(f + g\\) | \\(f^{\\prime} + g^{\\prime}\\) |
| \\(f \\cdot g\\) | \\(f^{\\prime} g + f g^{\\prime}\\) |
| \\(f / g\\), onde \\(g\\) não é zero | \\((f^{\\prime} g - f g^{\\prime})/g^2\\) |

Ninguém decora isso lendo. Faça os exercícios com a tabela ao lado, e em uma semana você não vai mais precisar dela.

Falta uma situação: funções encadeadas, como \\(e^{-x}\\) ou \\((3x + 1)^2\\). Nenhuma linha da tabela se aplica diretamente a elas, e quase tudo em uma rede neural é desse tipo. É a próxima aula.

# Onde as pessoas tropeçam

O campeão é derivar um produto multiplicando as derivadas. Teste com \\(x \\cdot x\\): o certo é \\(2x\\), e o produto das derivadas daria \\(1 \\cdot 1 = 1\\).

O segundo é usar a regra da potência em uma exponencial. A derivada de \\(2^x\\) **não** é \\(x \\cdot 2^{x-1}\\). A regra da potência serve quando a variável está na base. Antes de derivar, olhe onde está o \\(x\\).

O terceiro é não reconhecer uma constante. Em \\(f(x) = e^2 + \\ln(5)\\) não há \\(x\\). É um número com roupa de festa, e a derivada é zero.

O último é trocar a ordem no quociente. Se a sua resposta saiu com o sinal contrário ao que o bom senso diz, comece a procurar por aí.

# Exercícios

**1.** Derive: a) \\(x^6\\), b) \\(3x^4\\), c) \\(x^2 + 5x - 8\\), d) \\(\\frac{1}{x^2}\\).

{% solution() %}
a) \\(6x^5\\)

b) \\(3 \\cdot 4x^3 = 12x^3\\)

c) \\(2x + 5\\)

d) É \\(x^{-2}\\). A derivada é \\(-2x^{-3} = -\\frac{2}{x^3}\\).
{% end %}

**2.** Uma bola é jogada para cima, e a altura em metros é \\(a(t) = 20t - 5t^2\\), com \\(t\\) em segundos. Qual é a velocidade em \\(t = 1\\)? Em que instante ela para de subir, e a que altura?

{% solution() %}
A velocidade é a derivada: \\(a^{\\prime}(t) = 20 - 10t\\). Em \\(t = 1\\), são 10 m/s, para cima.

Ela para de subir quando a velocidade é zero: \\(20 - 10t = 0\\), ou seja, \\(t = 2\\) segundos. A altura é \\(a(2) = 40 - 20 = 20\\) metros.
{% end %}

**3.** Derive \\(f(x) = x^2 \\cdot (x + 3)\\) de dois jeitos: pela regra do produto e abrindo a multiplicação antes.

{% solution() %}
Pela regra do produto:

\\[
2x \\cdot (x + 3) + x^2 \\cdot 1 = 2x^2 + 6x + x^2 = 3x^2 + 6x
\\]

Abrindo antes, \\(f(x) = x^3 + 3x^2\\), e a derivada é \\(3x^2 + 6x\\). Os dois caminhos concordam.
{% end %}

**4.** Derive \\(f(x) = x \\cdot e^x\\). Quanto vale a derivada em \\(x = 0\\)? E em \\(x = -1\\)?

{% solution() %}
\\[
f^{\\prime}(x) = 1 \\cdot e^x + x \\cdot e^x = e^x (1 + x)
\\]

Em \\(x = 0\\), \\(f^{\\prime}(0) = 1 \\cdot 1 = 1\\). Em \\(x = -1\\), \\(f^{\\prime}(-1) = e^{-1} \\cdot 0 = 0\\). Ali a curva é plana.
{% end %}

**5.** Derive \\(f(x) = \\frac{x}{x + 1}\\). A função sobe ou desce?

{% solution() %}
\\[
f^{\\prime}(x) = \\frac{1 \\cdot (x + 1) - x \\cdot 1}{(x + 1)^2} = \\frac{1}{(x + 1)^2}
\\]

O quadrado de baixo é positivo em todo o domínio (que não inclui \\(x = -1\\)). A derivada é sempre positiva, e a função sobe em cada um dos dois lados do −1.
{% end %}

**6.** Uma dívida de R$ 1.000 cresce como \\(1000 \\cdot 1{,}1^x\\), com \\(x\\) em anos. Com que rapidez ela cresce no instante \\(x = 0\\)? E em \\(x = 10\\)? Use \\(\\ln(1{,}1) \\approx 0{,}0953\\) e \\(1{,}1^{10} \\approx 2{,}594\\).

{% solution() %}
A derivada é \\(1000 \\cdot 1{,}1^x \\cdot \\ln(1{,}1) \\approx 95{,}3 \\cdot 1{,}1^x\\).

Em \\(x = 0\\), cerca de R$ 95 por ano. Em \\(x = 10\\), \\(95{,}3 \\cdot 2{,}594 \\approx 247\\) reais por ano.

No primeiro ano ela cresce R$ 100, e não R$ 95, porque o ritmo aumenta durante o ano.
{% end %}

**7.** Ache a derivada de cada função no ponto \\(x = 4\\): a) \\(\\sqrt{x}\\), b) \\(\\ln(x)\\), c) \\(\\frac{1}{x}\\). Qual delas muda mais depressa ali?

{% solution() %}
a) \\(\\frac{1}{2\\sqrt{4}} = \\frac{1}{4} = 0{,}25\\)

b) \\(\\frac{1}{4} = 0{,}25\\)

c) \\(-\\frac{1}{16} = -0{,}0625\\)

As duas primeiras empatam. A última é a que menos muda, e é a única que desce.
{% end %}

**8.** O erro ao quadrado de uma previsão \\(\\hat{y}\\) é \\((\\hat{y} - y)^2\\), com \\(y\\) fixo. Abra o quadrado, derive em relação a \\(\\hat{y}\\) e mostre que o resultado é \\(2(\\hat{y} - y)\\).

{% solution() %}
\\[
(\\hat{y} - y)^2 = \\hat{y}^2 - 2 y \\hat{y} + y^2
\\]

A variável é \\(\\hat{y}\\), e \\(y\\) é uma constante. Termo por termo:

\\[
2\\hat{y} - 2y + 0 = 2(\\hat{y} - y)
\\]

A derivada é proporcional ao erro: quem errou por muito recebe um empurrão grande, e quem acertou recebe zero. É a facilidade do quadrado que a aula 2 prometeu.
{% end %}
