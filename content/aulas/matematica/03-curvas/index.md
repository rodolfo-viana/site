+++
title = "Curvas"
description = "Potências, raízes, parábolas e funções com quina, explicadas com pizza, pipoca e plano de celular: por que a loss tem formato de vale e o que a ReLU faz com uma reta"
date = "2026-12-22"
weight = 3
slug = "curvas"

[taxonomies]
tags = ["matemática", "funções"]

[extra]
d3 = true
chart_script = "lesson-curves"
math = true
toc = true
+++

# A pizza que engana

A pizzaria vende uma pizza de 20 cm de diâmetro por R$ 25 e uma de 40 cm por R$ 70. A segunda tem o dobro do tamanho e custa quase o triplo. Parece um mau negócio, até você comparar a quantidade de comida:

{{ result_chart(id="pizza", title="Diâmetro e quantidade de pizza", description="Figura interativa: uma pizza de diâmetro ajustável ao lado de uma de 20 cm. Com 30 cm, ela tem 2,25 vezes a área da pequena. Com 40 cm, tem 4 vezes.") }}

A de 40 cm equivale a **quatro** pequenas, que custariam R$ 100. O que você come é a área, e ela não cresce no mesmo passo que o diâmetro. A pizza maior tem o dobro da largura e também o dobro da altura, e 2 vezes 2 são 4.

A área de um círculo de raio \\(r\\) (o raio é metade do diâmetro) é

\\[
A(r) = \\pi r^2
\\]

O \\(\\pi\\) (pi) é um número fixo, aproximadamente 3,14. O que interessa aqui é o \\(r^2\\). Faça a tabela como na aula passada e olhe a última linha:

| Raio (cm) | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|
| \\(r^2\\) | 100 | 121 | 144 | 169 | 196 |
| Quanto subiu | | +21 | +23 | +25 | +27 |

No táxi, cada quilômetro somava sempre R$ 3. Aqui, cada centímetro a mais acrescenta mais do que o anterior, porque a borda nova dá a volta em uma pizza maior. Quando o aumento muda de um trecho para outro, os pontos não ficam alinhados, e o gráfico é uma curva.

# Potências

Potência é uma abreviação para multiplicações repetidas:

\\[
2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32
\\]

O 2 é a **base** e o 5 é o **expoente**, que conta quantas vezes a base aparece. O expoente 2 se lê "ao quadrado", porque dá a área de um quadrado, e o 3 se lê "ao cubo", porque dá o volume de um cubo. Uma caixa de 2 metros de lado tem \\(2^3 = 8\\) metros cúbicos.

Escolha o expoente e veja a forma de cada curva:

{{ result_chart(id="curvas-das-potencias", title="Curvas das potências de x", description="Figura interativa com a curva de x elevado a n, para n de 1 a 4. Com expoente par, a curva fica acima do eixo dos dois lados. Com expoente ímpar, o lado negativo desce.") }}

Duas coisas para observar. A primeira é o lado esquerdo. Com expoente par, os sinais de menos se cancelam aos pares e a saída é positiva: \\((-2)^4 = 16\\). Com expoente ímpar, sobra um: \\((-2)^3 = -8\\).

A segunda é o trecho entre 0 e 1. Ali, elevar ao quadrado *diminui* o número: \\(0{,}5^2 = 0{,}25\\), que é metade da metade. Acima de 1 acontece o contrário, e o número cresce. O que vale para qualquer tamanho é a proporção: dobrar o número multiplica o quadrado por 4. É por isso que o erro ao quadrado da aula passada dá mais peso aos erros grandes.

## Duas regras que saem da contagem

Você não precisa decorar as regras de potência. Basta escrever as multiplicações por extenso e contar. Multiplicar duas potências de mesma base junta as duas filas:

\\[
2^3 \\cdot 2^2 = (2 \\cdot 2 \\cdot 2) \\cdot (2 \\cdot 2) = 2^5
\\]

Os expoentes se somam: \\(x^a \\cdot x^b = x^{a+b}\\). Já uma potência de potência repete a fila inteira:

\\[
(2^3)^2 = (2 \\cdot 2 \\cdot 2) \\cdot (2 \\cdot 2 \\cdot 2) = 2^6
\\]

Aqui os expoentes se multiplicam: \\((x^a)^b = x^{a \\cdot b}\\).

## Expoente zero e expoente negativo

"Multiplicar o 2 por ele mesmo zero vezes" não quer dizer muita coisa. Mas olhe a sequência a seguir. A cada passo para a direita o expoente cai 1, e o resultado é dividido por 2:

| Potência | \\(2^3\\) | \\(2^2\\) | \\(2^1\\) | \\(2^0\\) | \\(2^{-1}\\) | \\(2^{-2}\\) |
|---|---|---|---|---|---|---|
| Valor | 8 | 4 | 2 | 1 | \\(\\frac{1}{2}\\) | \\(\\frac{1}{4}\\) |

Para o padrão continuar, \\(2^0\\) tem de ser 1, e os expoentes negativos têm de ser frações. A regra geral, para qualquer base diferente de zero:

\\[
x^0 = 1 \\qquad\\qquad x^{-n} = \\frac{1}{x^n}
\\]

O sinal de menos no expoente não deixa o número negativo. Ele manda dividir em vez de multiplicar. É assim que se lê uma learning rate (o tamanho do passo do treino, assunto da aula 10) de \\(10^{-3}\\): \\(1/10^3 = 1/1000 = 0{,}001\\).

# A raiz desfaz o quadrado

Um quarto quadrado tem 9 m². Quanto mede cada parede? Agora você conhece a área e quer o lado, ou seja, o número que ao quadrado dá 9. É o 3, e isso se escreve

\\[
\\sqrt{9} = 3
\\]

Uma máquina eleva ao quadrado, e a outra desfaz, desde que o número de partida não seja negativo. Duas funções assim são chamadas de **inversas**.

Há um detalhe. Tanto \\(3^2\\) quanto \\((-3)^2\\) dão 9. Se a raiz devolvesse os dois, ela não seria uma função, porque a entrada 9 teria duas saídas. O combinado é que \\(\\sqrt{x}\\) devolve sempre o que **não é negativo**. Já a equação \\(x^2 = 9\\) tem duas soluções, 3 e −3, e você precisa se lembrar da segunda por conta própria.

Raiz de número negativo não entra neste curso: nenhum número dos que usamos aqui, multiplicado por ele mesmo, dá −9. O domínio da raiz é o zero e os positivos.

Quase nenhuma raiz é um número redondo, mas dá para estimar cercando. Como \\(7^2 = 49\\) e \\(8^2 = 64\\), a raiz de 50 fica entre 7 e 8, bem perto do 7. A calculadora diz 7,07.

Dá para escrever a raiz como potência. Se vale a regra de multiplicar expoentes, \\((x^{1/2})^2 = x^{1} = x\\). O número que ao quadrado dá \\(x\\) é a raiz, então \\(x^{1/2} = \\sqrt{x}\\), para \\(x\\) maior ou igual a zero. Alguns papers usam essa forma.

Na aula passada, o erro quadrático médio dos aluguéis deu 10.833 em uma unidade sem sentido, reais ao quadrado. A raiz traz o número de volta para reais:

\\[
\\sqrt{10.833} \\approx 104
\\]

Isso também tem nome: **RMSE** (_root mean squared error_). Quando um paper informa RMSE em vez de MSE, o motivo costuma ser esse, deixar o erro na mesma unidade do que se está prevendo.

# Parábolas

Você vende pipoca. A R$ 0, todo mundo quer e você não ganha nada. A R$ 10, ninguém compra e você também não ganha nada. Em algum preço no meio, o caixa fica mais cheio.

Suponha que, ao preço de \\(p\\) reais, apareçam \\(100 - 10p\\) clientes. O dinheiro que entra é preço vezes clientes:

\\[
R(p) = p \\cdot (100 - 10p) = 100p - 10p^2
\\]

| Preço (R$) | 0 | 2 | 4 | 5 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|---|
| Clientes | 100 | 80 | 60 | 50 | 40 | 20 | 0 |
| Dinheiro (R$) | 0 | 160 | 240 | 250 | 240 | 160 | 0 |

O melhor preço é R$ 5, e a tabela é simétrica em volta dele. Toda função da forma \\(ax^2 + bx + c\\), em que \\(a\\), \\(b\\) e \\(c\\) são números e \\(a\\) não é zero, tem esse formato, chamado **parábola**. Ela tem um ponto de virada, o **vértice**.

Existe um jeito de escrever a parábola que mostra o vértice sem fazer conta:

\\[
f(x) = a(x - h)^2 + k
\\]

Aqui o \\(a\\) é um número, e não o nome de uma função. Então \\(a(x - h)^2\\) quer dizer \\(a \\cdot (x - h)^2\\).

O vértice é o ponto \\((h, k)\\). Dá para ver o motivo: o quadrado nunca é negativo, e vale zero só quando \\(x = h\\). Nesse ponto a saída é \\(k\\), e em qualquer outro você soma algo (se \\(a\\) for positivo) ou subtrai algo (se for negativo). Mexa nos três:

{{ result_chart(id="parabola", title="O que cada número faz com a parábola", description="Figura interativa com controles para a, h e k. O vértice fica no ponto (h, k). Com a positivo a parábola abre para cima, com a negativo abre para baixo, e quanto maior o tamanho de a, mais fechada ela fica.") }}

A pipoca, nessa forma, é \\(R(p) = -10(p - 5)^2 + 250\\). O −10 é o número que já multiplicava \\(p^2\\). O 5 e o 250 saem da tabela: o caixa é zero aos preços 0 e 10, a simetria põe o vértice no meio, em 5, e ali entram R$ 250. O \\(a\\) é negativo, então a parábola abre para baixo e o vértice é o ponto mais alto: R$ 5 de preço, R$ 250 no caixa.

## O quadrado de uma soma

Para conferir que as duas fórmulas da pipoca são a mesma, é preciso abrir \\((p - 5)^2\\), e muita gente erra nessa hora. Um quadrado é uma multiplicação, aqui \\(p - 5\\) vezes o número \\(p - 5\\). Ter \\(p - 5\\) cópias de um número é ter \\(p\\) cópias e tirar 5. Então separe em duas contas e depois abra cada uma:

\\[
\\begin{aligned}
(p - 5)^2 &= (p - 5) \\cdot (p - 5) \\\\
          &= p \\cdot (p - 5) - 5 \\cdot (p - 5) \\\\
          &= p \\cdot p - 5 \\cdot p - 5 \\cdot p + 25 \\\\
          &= p^2 - 10p + 25
\\end{aligned}
\\]

O \\(+25\\) veio de \\(-5 \\cdot (-5)\\), em que menos vezes menos dá mais. O termo do meio, \\(-10p\\), é o que costuma ser esquecido. Agora multiplique por −10 e some 250:

\\[
-10 \\cdot (p^2 - 10p + 25) + 250 = -10p^2 + 100p - 250 + 250 = 100p - 10p^2
\\]

É a fórmula do começo. No caso geral, \\((a + b)^2 = a^2 + 2ab + b^2\\).

## A loss é um vale

Volte aos seis apartamentos da aula 2. Deixe o intercepto parado em 460, varie só a inclinação \\(w\\) e anote o MSE de cada tentativa. O que se obtém é uma função em que a entrada é o **parâmetro** e a saída é o erro:

{{ result_chart(id="vale", title="O erro como função da inclinação", description="Figura interativa: o erro quadrático médio dos aluguéis para cada valor da inclinação w, com o intercepto fixo em 460. A curva é uma parábola com o ponto mais baixo em w igual a 28, onde o erro é 7.167.") }}

É uma parábola aberta para cima, com o fundo em \\(w = 28\\). Faz sentido: cada erro é \\(y - (wx + 460)\\), uma reta em \\(w\\), e o quadrado de uma reta que não seja plana é uma parábola. A média de várias parábolas abertas para cima também é uma parábola aberta para cima.

Repare na troca de papéis. Durante o uso do modelo, \\(x\\) varia e \\(w\\) fica parado. Durante o treino, os dados ficam parados e quem varia é \\(w\\). Treinar é descer até o fundo desse vale. Aqui o vale é um só e dá para ver o fundo. Em uma rede neural há milhões de parâmetros e o relevo não é uma parábola, mas a ideia de descer continua.

# Valor absoluto

Um ponto no quilômetro 3 da estrada e outro no quilômetro 10 estão a 7 km um do outro, não importa de qual você sai. Distância não tem sinal. O **valor absoluto** joga o sinal fora:

\\[
|7| = 7 \\qquad\\qquad |-7| = 7
\\]

Para escrever isso como função, é preciso separar dois casos:

\\[
|x| = \\begin{cases} x & \\text{se } x \\geq 0 \\\\ -x & \\text{se } x < 0 \\end{cases}
\\]

O sinal \\(\\geq\\) lê-se "maior ou igual a", e o \\(\\leq\\), que vem logo adiante, "menor ou igual a". A chave quer dizer "use a linha cuja condição for verdadeira", como um `if` e um `else`. A segunda linha assusta, já que \\(-x\\) parece negativo. Mas ela só é usada quando \\(x\\) já é negativo, e o menos de um negativo é positivo: \\(-(-7) = 7\\).

O gráfico é um V. São dois pedaços de reta que se encontram no zero em uma quina.

Com o valor absoluto dá para medir o erro sem elevar ao quadrado. A média dos \\(|y - \\hat{y}|\\) é o **MAE** (_mean absolute error_), citado na aula passada. Para a reta \\(30x + 400\\), os erros eram 0, −100, 50, −100, 50 e −200:

\\[
\\frac{0 + 100 + 50 + 100 + 50 + 200}{6} = \\frac{500}{6} \\approx 83
\\]

O RMSE da mesma reta era 104. Ele é maior porque o quadrado deu mais peso ao apartamento que errou por 200. Se seus dados têm alguns valores absurdos que você não quer que mandem no resultado, o MAE sofre menos com eles.

# Funções com quina

Seu plano de celular inclui 10 GB. Até ali, você não paga nada a mais. Depois, cada GB extra custa R$ 5. Quanto vem de excedente?

| GB usados | 4 | 8 | 10 | 11 | 14 |
|---|---|---|---|---|---|
| GB além do plano | 0 | 0 | 0 | 1 | 4 |
| Excedente (R$) | 0 | 0 | 0 | 5 | 20 |

Quem usou 4 GB não recebe dinheiro de volta pelos 6 que sobraram. A conta \\(x - 10\\) daria −6, e a operadora troca por zero. Isso se escreve com o máximo, que devolve o maior dos números entre parênteses:

\\[
e(x) = 5 \\cdot \\max(0,\\; x - 10)
\\]

Com 4 GB, \\(\\max(0, -6) = 0\\). Com 14 GB, \\(\\max(0, 4) = 4\\), e \\(5 \\cdot 4 = 20\\).

A parte "troque negativo por zero" é uma das funções mais usadas em deep learning. Ela se chama **ReLU** (_rectified linear unit_):

\\[
\\text{ReLU}(x) = \\max(0, x) = \\begin{cases} x & \\text{se } x > 0 \\\\ 0 & \\text{se } x \\leq 0 \\end{cases}
\\]

Se entra positivo, sai igual. Se entra negativo, sai zero. Não há mais nada nela.

## O neurônio, agora inteiro

Na aula passada ficou faltando metade do neurônio. A primeira metade calcula \\(wx + b\\), e a segunda passa o resultado por uma função que não seja uma reta. Com a ReLU:

\\[
h(x) = \\max(0,\\; wx + b)
\\]

{{ lesson_video(name="relu-fold", title="Animação: a ReLU dobra a parte negativa de duas retas, e a soma das duas forma uma figura com quinas", caption="A ReLU achata a parte negativa de cada reta. Somando os dois resultados aparece uma forma que nenhuma reta consegue fazer.") }}

A quina fica onde \\(wx + b = 0\\). O excedente do celular é um neurônio desses, com \\(w = 1\\) e \\(b = -10\\), seguido de uma multiplicação por 5.

## Por que a quina é necessária

Empilhe duas camadas *sem* ReLU. A primeira faz \\(f(x) = 3x + 1\\) e a segunda faz \\(g(x) = 2x + 4\\):

\\[
g(f(x)) = 2 \\cdot (3x + 1) + 4 = 6x + 2 + 4 = 6x + 6
\\]

O resultado é outra reta. Você pode empilhar cem camadas assim, e a rede inteira ainda será uma reta só, que uma única camada já faria. Toda a profundidade foi à toa.

Com a ReLU no meio, a composição deixa de ser uma reta. E somando neurônios, cada um com a sua quina em um lugar, dá para montar formas. Na soma, cada neurônio entra multiplicado por um número, como o 5 do excedente do celular. Se esse número for negativo, o neurônio puxa a soma para baixo. Monte uma forma aqui:

{{ result_chart(id="dobras", title="Somar dois neurônios com ReLU", description="Figura interativa: dois neurônios com ReLU, cada um com a posição da quina e o multiplicador ajustáveis, e a soma deles. Com quinas em −2 e 1 e multiplicadores 1 e −2, a soma fica em zero, sobe até 3 e depois desce.") }}

Cada neurônio acrescenta uma dobra. Com dois você faz uma ponta. Com muitos, as dobras ficam pequenas e próximas, e o conjunto imita uma curva, como um círculo desenhado com muitos lados. É por isso que uma rede com ReLU consegue aproximar relações que não são retas.

# Onde as pessoas tropeçam

O campeão é escrever \\((a + b)^2 = a^2 + b^2\\). Teste com números: \\((1 + 2)^2 = 9\\), enquanto \\(1^2 + 2^2 = 5\\). Falta o \\(2ab\\), que aqui vale 4. Com a raiz acontece o mesmo: \\(\\sqrt{9 + 16} = \\sqrt{25} = 5\\), e não \\(3 + 4 = 7\\).

O segundo é ler \\(-x^2\\) como \\((-x)^2\\). No primeiro, o quadrado age só no \\(x\\), e o menos entra depois. Com \\(x = 3\\), um dá −9 e o outro dá 9.

O terceiro é achar que \\(\\sqrt{x^2}\\) é sempre \\(x\\). Com \\(x = -3\\), o quadrado dá 9 e a raiz dá 3. O sinal se perdeu no caminho, então o certo é \\(\\sqrt{x^2} = |x|\\).

O último é confundir "\\(h\\) positivo" com "a parábola vai para a esquerda" por causa do sinal de menos em \\((x - h)^2\\). Em \\((x - 5)^2\\), o vértice está em \\(+5\\), porque é o 5 que zera o parêntese. Em \\((x + 5)^2\\), está em −5.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(x^n\\) | \\(x\\) multiplicado por ele mesmo, com \\(n\\) fatores |
| \\(x^0\\) e \\(x^{-n}\\) | 1 e \\(1/x^n\\) (com \\(x\\) diferente de 0) |
| \\(\\sqrt{x}\\) ou \\(x^{1/2}\\) | o número não negativo que ao quadrado dá \\(x\\) |
| RMSE | raiz do MSE, na unidade da saída |
| \\(a(x - h)^2 + k\\) | parábola com vértice em \\((h, k)\\) |
| \\(\\lvert x \\rvert\\) | \\(x\\) sem o sinal |
| MAE | média dos \\(\\lvert y - \\hat{y} \\rvert\\) |
| \\(\\max(0, x)\\) ou ReLU | troca negativo por zero e deixa o resto igual |

# Exercícios

**1.** Calcule: a) \\(3^4\\), b) \\((-2)^5\\), c) \\(5^0\\), d) \\(10^{-4}\\), e) \\(4^{1/2}\\).

{% solution() %}
a) \\(3 \\cdot 3 \\cdot 3 \\cdot 3 = 81\\)  
b) \\(-32\\). São cinco fatores negativos, um número ímpar, então o sinal fica.  
c) \\(1\\)  
d) \\(1/10^4 = 1/10.000 = 0{,}0001\\)  
e) \\(\\sqrt{4} = 2\\)
{% end %}

**2.** Uma pizza de 30 cm de diâmetro custa R$ 45. Pelo mesmo preço por área, quanto deveria custar uma de 45 cm?

{% solution() %}
Os raios são 15 e 22,5 cm. O segundo é \\(22{,}5 / 15 = 1{,}5\\) vez o primeiro, então a área é \\(1{,}5^2 = 2{,}25\\) vezes maior. O \\(\\pi\\) aparece nas duas áreas e se cancela na divisão.

\\[
45 \\cdot 2{,}25 = 101{,}25
\\]

Deveria custar R$ 101,25. Se custar menos, a grande compensa.
{% end %}

**3.** Sem calculadora, diga entre quais inteiros está \\(\\sqrt{30}\\). Depois resolva \\(x^2 = 49\\).

{% solution() %}
Como \\(5^2 = 25\\) e \\(6^2 = 36\\), a raiz de 30 está entre 5 e 6 (vale cerca de 5,48).

A equação \\(x^2 = 49\\) tem duas soluções, \\(x = 7\\) e \\(x = -7\\). O símbolo \\(\\sqrt{49}\\), sozinho, vale só 7.
{% end %}

**4.** Abra \\((x + 3)^2\\) e confira o resultado com \\(x = 2\\).

{% solution() %}
\\[
(x + 3)^2 = x \\cdot x + 3 \\cdot x + 3 \\cdot x + 9 = x^2 + 6x + 9
\\]

Com \\(x = 2\\), o lado esquerdo é \\(5^2 = 25\\) e o direito é \\(4 + 12 + 9 = 25\\).
{% end %}

**5.** Qual é o vértice de \\(f(x) = 2(x + 1)^2 - 8\\)? Ele é o ponto mais alto ou o mais baixo? Para quais valores de \\(x\\) a saída é zero?

{% solution() %}
Como \\(x + 1 = x - (-1)\\), temos \\(h = -1\\) e \\(k = -8\\). O vértice é \\((-1, -8)\\). O \\(a = 2\\) é positivo, a parábola abre para cima e o vértice é o ponto mais baixo.

\\[
\\begin{aligned}
2(x + 1)^2 - 8 &= 0 \\\\
2(x + 1)^2 &= 8 && \\text{somei 8 de cada lado} \\\\
(x + 1)^2 &= 4 && \\text{dividi cada lado por 2} \\\\
x + 1 &= 2 \\;\\text{ ou }\\; x + 1 = -2 && \\text{dois números ao quadrado dão 4}
\\end{aligned}
\\]

Portanto, \\(x = 1\\) ou \\(x = -3\\). Os dois estão à mesma distância do vértice, que fica em −1.
{% end %}

**6.** Um modelo cometeu os erros 1, −1, 2 e −10. Calcule o MAE e o RMSE. Depois troque o −10 por −2 e calcule de novo. Qual medida mudou mais?

{% solution() %}
Com o −10:

\\[
\\begin{aligned}
\\text{MAE} &= \\frac{1 + 1 + 2 + 10}{4} = \\frac{14}{4} = 3{,}5 \\\\[4pt]
\\text{RMSE} &= \\sqrt{\\frac{1 + 1 + 4 + 100}{4}} = \\sqrt{26{,}5} \\approx 5{,}15
\\end{aligned}
\\]

Com o −2:

\\[
\\begin{aligned}
\\text{MAE} &= \\frac{1 + 1 + 2 + 2}{4} = 1{,}5 \\\\[4pt]
\\text{RMSE} &= \\sqrt{\\frac{1 + 1 + 4 + 4}{4}} = \\sqrt{2{,}5} \\approx 1{,}58
\\end{aligned}
\\]

O RMSE caiu mais. Um único erro grande pesava 100 dos 106 da soma dos quadrados.
{% end %}

**7.** Um neurônio calcula \\(h(x) = \\max(0,\\; 2x - 6)\\). Quanto valem \\(h(1)\\), \\(h(3)\\) e \\(h(5)\\)? Onde fica a quina?

{% solution() %}
\\[
\\begin{aligned}
h(1) &= \\max(0, -4) = 0 \\\\
h(3) &= \\max(0, 0) = 0 \\\\
h(5) &= \\max(0, 4) = 4
\\end{aligned}
\\]

A quina fica onde \\(2x - 6 = 0\\), ou seja, em \\(x = 3\\).
{% end %}

**8.** Mostre que \\(\\text{ReLU}(x) + \\text{ReLU}(-x) = |x|\\). Teste antes com \\(x = 4\\) e \\(x = -4\\).

{% solution() %}
Com 4: \\(\\text{ReLU}(4) + \\text{ReLU}(-4) = 4 + 0 = 4\\). Com −4: \\(\\text{ReLU}(-4) + \\text{ReLU}(4) = 0 + 4 = 4\\). Nos dois casos saiu o valor absoluto.

Para qualquer número, separe os casos:

- Se \\(x \\geq 0\\), a primeira ReLU devolve \\(x\\) e a segunda devolve 0. A soma é \\(x\\).
- Se \\(x < 0\\), a primeira devolve 0 e a segunda devolve \\(-x\\), que é positivo. A soma é \\(-x\\).

É a definição de \\(|x|\\), linha por linha. Dois neurônios com ReLU, um com \\(w = 1\\) e outro com \\(w = -1\\), ambos com \\(b = 0\\), fazem o valor absoluto exato.
{% end %}
