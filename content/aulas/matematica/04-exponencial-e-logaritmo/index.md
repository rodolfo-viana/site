+++
title = "Exponencial e logaritmo"
description = "Crescer multiplicando e desfazer isso, com cofre que dobra, cafeína e juros: o número e, o logaritmo como contador de multiplicações, a loss −ln p e a sigmoid"
date = "2026-12-22"
weight = 4
slug = "exponencial-e-logaritmo"

[taxonomies]
tags = ["matemática", "funções"]

[extra]
d3 = true
chart_script = "lesson-exponentials"
math = true
toc = true
+++

# Dois cofres

Alguém lhe oferece um de dois cofres, e você só pode abri-lo depois de 30 dias. O cofre A recebe R$ 100 por dia. O cofre B começa com R$ 1 no primeiro dia e, a cada dia seguinte, o que está lá dentro dobra.

| Dia | 1 | 2 | 3 | 4 | 8 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|
| Cofre A (R$) | 100 | 200 | 300 | 400 | 800 | 1.000 | 1.100 | 1.200 |
| Cofre B (R$) | 1 | 2 | 4 | 8 | 128 | 512 | 1.024 | 2.048 |

Durante mais de uma semana, o B parece uma piada. No dia 12 ele passa à frente, e a partir daí a comparação perde a graça. Mude o número de dias:

{{ result_chart(id="cofres", title="Um cofre que soma e um cofre que dobra", description="Figura interativa: o cofre A ganha R$ 100 por dia e o cofre B dobra a cada dia, a partir de R$ 1. No dia 11 o A tem R$ 1.100 e o B tem R$ 1.024. No dia 12 o B passa à frente, com R$ 2.048. No dia 20 ele tem R$ 524.288.") }}

No dia 30 o cofre A tem R$ 3.000. O B tem R$ 536.870.912, mais de quinhentos milhões.

O A cresce **somando**, e você já conhece essa função: é uma reta de inclinação 100. O B cresce **multiplicando**. Para chegar ao dia \\(d\\), o R$ 1 inicial foi dobrado \\(d - 1\\) vezes:

\\[
B(d) = 2^{d - 1}
\\]

A variável está no expoente, e por isso o nome é **função exponencial**. Não confunda com as potências da aula passada: em \\(x^2\\), a entrada é a base e o expoente fica parado. Em \\(2^x\\) é o contrário.

# Crescer multiplicando

A forma geral tem dois números:

\\[
f(x) = C \\cdot a^x
\\]

O \\(C\\) é o valor de partida, já que \\(a^0 = 1\\) e portanto \\(f(0) = C\\). O \\(a\\) é o **fator**, um número positivo pelo qual a saída é multiplicada cada vez que a entrada aumenta 1. Compare com a reta:

| | Reta \\(wx + b\\) | Exponencial \\(C \\cdot a^x\\) |
|---|---|---|
| Valor em \\(x = 0\\) | \\(b\\) | \\(C\\) |
| Quando \\(x\\) aumenta 1 | **soma** \\(w\\) | **multiplica** por \\(a\\) |
| Fica constante | a diferença entre vizinhos | a divisão entre vizinhos |

Um aumento de 10% ao ano é multiplicar por 1,1 a cada ano, porque você fica com os 100% que tinha e mais 10%. Mil reais viram \\(1000 \\cdot 1{,}1^x\\) depois de \\(x\\) anos. No segundo ano os 10% incidem também sobre o que rendeu no primeiro, e por isso o ganho aumenta: R$ 100 no primeiro, R$ 110 no segundo, R$ 121 no terceiro.

## Quando o fator é menor que 1

Você toma um café com 100 mg de cafeína às 16h. O corpo elimina metade a cada 5 horas, mais ou menos (varia bastante de pessoa para pessoa). Às 21h restam 50 mg. Às 2h da manhã, 25 mg.

Multiplicar por 0,5 diminui, então o fator menor que 1 dá uma queda. São 5 horas para cada divisão por 2, e em \\(t\\) horas cabem \\(t/5\\) dessas divisões:

\\[
c(t) = 100 \\cdot 0{,}5^{\\,t/5}
\\]

Confira com \\(t = 10\\): o expoente é \\(10/5 = 2\\), e \\(100 \\cdot 0{,}5^2 = 100 \\cdot 0{,}25 = 25\\). Com \\(t = 3\\), o expoente é 0,6, que não é inteiro. Você já viu um caso assim na aula 3, com \\(x^{1/2}\\), que é a raiz. Os outros expoentes quebrados preenchem a curva entre os inteiros, e essa conta fica para a calculadora.

A queda é rápida no começo e lenta no fim, porque metade de um número pequeno é menor ainda. A curva chega cada vez mais perto do zero, mas nunca encosta, já que metade de algo positivo continua positivo.

Um fator menor que 1 repetido muitas vezes some depressa. Multiplicar por 0,9 parece quase nada, mas \\(0{,}9^{50} \\approx 0{,}005\\). Guarde esse número: quando chegarmos à regra da cadeia, na aula 9, ele vai explicar por que era tão difícil treinar redes profundas.

# O número e

Você empresta R$ 1 a juros de 100% ao ano. No fim do ano recebe R$ 2. Agora combine receber em duas parcelas de 50%, com a segunda incidindo sobre o que já rendeu. A conta fica \\(1{,}5 \\cdot 1{,}5 = 2{,}25\\). Em quatro parcelas de 25%, \\(1{,}25^4 \\approx 2{,}44\\).

Quanto mais vezes você divide, mais recebe. Com \\(n\\) parcelas, o resultado é \\((1 + 1/n)^n\\):

{{ result_chart(id="juros", title="Juros de 100% ao ano divididos em parcelas", description="Figura interativa: o valor de R$ 1 depois de um ano, com o rendimento dividido em n parcelas. Com 1 parcela, 2. Com 12, aproximadamente 2,613. Com 365, aproximadamente 2,715. Os valores se aproximam de 2,718.") }}

O ganho não dispara. Ele vai encostando em um número:

\\[
e \\approx 2{,}71828
\\]

O \\(e\\) é uma constante, como o \\(\\pi\\). A função \\(e^x\\) é a exponencial mais usada em ML, também escrita \\(\\exp(x)\\) quando o expoente é comprido. O motivo da preferência é que a derivada dela é a mais simples de todas, e isso você verá no próximo módulo. Por enquanto, trate como uma exponencial comum, com fator 2,718.

| \\(x\\) | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| \\(e^x\\) | 0,14 | 0,37 | 1 | 2,72 | 7,39 | 20,09 |

Preste atenção em uma propriedade que vai ser usada em toda a aula 6: entra qualquer número, até negativo, e **a saída é sempre positiva**. Entrada negativa só quer dizer saída menor que 1, porque \\(e^{-2} = 1/e^2\\).

# O logaritmo desfaz a exponencial

Em que dia o cofre B chega a R$ 1.024? A saída é conhecida, e falta o expoente:

\\[
2^{?} = 1024
\\]

O expoente que falta é 10. O **logaritmo** é a função que responde a essa pergunta:

\\[
\\log\_2(1024) = 10
\\]

Lê-se "log de 1024 na base 2". Em palavras: quantas vezes eu preciso multiplicar por 2, partindo do 1, para chegar a 1024? Dez vezes. O cofre começa com R$ 1 no dia 1, então isso acontece no dia 11.

Todo logaritmo é um expoente. Se você travar em um, reescreva como potência:

| Logaritmo | Pergunta | Resposta |
|---|---|---|
| \\(\\log\_2(8)\\) | \\(2^? = 8\\) | 3 |
| \\(\\log\_{10}(1000)\\) | \\(10^? = 1000\\) | 3 |
| \\(\\log\_{10}(0{,}01)\\) | \\(10^? = 0{,}01\\) | −2 |
| \\(\\log\_5(1)\\) | \\(5^? = 1\\) | 0 |

As duas últimas linhas mostram o sinal: o log de 1 é zero em qualquer base, e, com base maior que 1, o log de um número entre 0 e 1 é negativo.

O domínio são só os números positivos. Nenhum expoente faz \\(2^?\\) dar zero ou dar −8. A base também tem de ser positiva, e diferente de 1: como \\(1^?\\) dá sempre 1, a pergunta não teria uma resposta só. Em código, `log(0)` vira `-inf` ou um erro, e essa é uma causa comum de `nan` no meio de um treino.

Com base \\(e\\), o logaritmo se chama **natural** e se escreve \\(\\ln\\). As duas funções são inversas:

\\[
\\ln(e^x) = x \\qquad\\qquad e^{\\ln(x)} = x
\\]

{% note(header="Qual é a base?") %}
Em papers de ML, \\(\\log\\) sem base quase sempre é o natural. Em Python também: `math.log`, `np.log` e `torch.log` usam base \\(e\\). Na calculadora do celular, a tecla `log` costuma ser base 10, e a natural é a `ln`.
{% end %}

# Multiplicação vira soma

Escreva as potências de 2 em uma fila, com os logaritmos embaixo:

{{ lesson_video(name="log-steps", title="Animação: multiplicar 8 por 32 na fila das potências equivale a somar 3 e 5 na fila dos expoentes", caption="Em cima, cada passo multiplica por 2. Embaixo, cada passo soma 1. Multiplicar em cima equivale a somar embaixo.") }}

Para calcular \\(8 \\cdot 32\\), some os expoentes, \\(3 + 5 = 8\\), e leia o que está em cima do 8: é 256. É a regra \\(2^3 \\cdot 2^5 = 2^{3+5}\\) da aula passada, vista pelo lado do expoente. Ela vale para qualquer base, porque potências da mesma base sempre somam os expoentes ao se multiplicar. Com a base \\(e\\), para \\(x\\) e \\(y\\) positivos:

\\[
\\ln(x \\cdot y) = \\ln(x) + \\ln(y)
\\]

As outras duas regras saem do mesmo raciocínio. Dividir desfaz a multiplicação, então vira subtrair. E potência vira multiplicação: como \\(x = e^{\\ln(x)}\\), elevar a \\(n\\) dá \\((e^{\\ln(x)})^n = e^{n \\cdot \\ln(x)}\\), a potência de potência da aula 3, e o expoente é \\(n \\cdot \\ln(x)\\). Em fórmulas:

\\[
\\ln\\left(\\frac{x}{y}\\right) = \\ln(x) - \\ln(y) \\qquad\\qquad \\ln(x^n) = n \\cdot \\ln(x)
\\]

A última resolve o que as contas da aula 2 não resolviam: uma incógnita no expoente. Em quanto tempo um dinheiro que rende 10% ao ano dobra? Queremos \\(1{,}1^x = 2\\). Aplicar o \\(\\ln\\) dos dois lados mantém a igualdade:

\\[
\\begin{aligned}
1{,}1^x &= 2 \\\\
\\ln(1{,}1^x) &= \\ln(2) && \\text{apliquei ln dos dois lados} \\\\
x \\cdot \\ln(1{,}1) &= \\ln(2) && \\text{o expoente desceu} \\\\
x &= \\frac{\\ln(2)}{\\ln(1{,}1)} \\approx \\frac{0{,}693}{0{,}0953} \\approx 7{,}3
\\end{aligned}
\\]

Pouco mais de 7 anos. Confira: \\(1{,}1^7 \\approx 1{,}95\\) e \\(1{,}1^8 \\approx 2{,}14\\).

# O logaritmo como régua

O logaritmo também serve para desenhar números de tamanhos muito diferentes no mesmo gráfico. Volte aos cofres e troque a escala do eixo vertical:

{{ result_chart(id="escala", title="Os dois cofres em escala comum e em escala logarítmica", description="Figura interativa com os cofres do dia 1 ao dia 20. Na escala comum, o cofre A parece colado no zero. Na escala logarítmica, o cofre B vira uma reta e o cofre A aparece como uma curva que vai perdendo o fôlego.") }}

Na escala comum, cada marca do eixo *soma* o mesmo tanto. Na logarítmica, cada marca *multiplica* por 10. O cofre B vira uma reta, porque subir sempre pelo mesmo fator é andar sempre a mesma distância no logaritmo.

Isso muda a leitura de muita figura de paper. Se só o eixo vertical é logarítmico, uma reta que sobe é um crescimento exponencial. Se os dois eixos são logarítmicos, a reta é uma potência, como \\(x^2\\). Nos dois casos, uma distância pequena no papel pode ser uma diferença enorme. Olhe as marcas antes de olhar as curvas: 1, 10, 100, 1.000 em espaços iguais denunciam a escala.

# Para que ML usa isso

## Produtos que somem

Uma probabilidade é um número de 0 a 1 que mede a chance de algo acontecer. Por enquanto, leia 0 como impossível e 1 como certeza (a aula 26 corrige um detalhe disso). Uma moeda dá cara com probabilidade 0,5. A probabilidade de várias coisas independentes acontecerem juntas é o produto das probabilidades. Independentes quer dizer que o resultado de uma não muda as chances da outra, assunto do módulo de probabilidade. Duas moedas dão cara as duas com probabilidade \\(0{,}5 \\cdot 0{,}5 = 0{,}25\\).

Um modelo de linguagem dá uma probabilidade a cada palavra, levando em conta as anteriores, e a do texto inteiro é o produto delas. As palavras de um texto não são independentes, mas o produto continua valendo, porque cada probabilidade já considera o que veio antes. A aula 24 mostra por quê. Com 400 palavras, cada uma com probabilidade 0,1, o produto é \\(0{,}1^{400} = 10^{-400}\\). O `float` do Python, que é um `float64`, não consegue guardar um número tão perto de zero. O menor valor positivo que ele aceita é da ordem de \\(10^{-324}\\). A conta devolve 0, e a informação se perde.

Com o logaritmo, o produto vira soma:

\\[
\\ln(0{,}1^{400}) = 400 \\cdot \\ln(0{,}1) \\approx 400 \\cdot (-2{,}303) \\approx -921
\\]

−921 é um número comum, que qualquer computador guarda. Por isso os papers falam em **log-probabilidade**. Nada se perde na troca, porque o logaritmo respeita a ordem: a probabilidade maior tem sempre o logaritmo maior.

## A loss que castiga quem erra com convicção

O logaritmo também mede erro. Um modelo olha uma foto de gato e dá probabilidade \\(p\\) para "gato", a resposta certa. A penalidade é

\\[
\\text{loss} = -\\ln(p)
\\]

O logaritmo de um número entre 0 e 1 é negativo ou zero, e o menos na frente deixa a loss positiva ou zero.

{{ result_chart(id="surpresa", title="A penalidade −ln(p)", description="Figura interativa: a loss para cada probabilidade dada à resposta certa. Com p igual a 0,9 a loss é 0,105. Com 0,5 é 0,693. Com 0,01 é 4,605. A curva sobe sem limite quando p se aproxima de zero.") }}

| Probabilidade na resposta certa | 0,99 | 0,9 | 0,5 | 0,1 | 0,01 |
|---|---|---|---|---|---|
| Loss | 0,010 | 0,105 | 0,693 | 2,303 | 4,605 |

Passar de 0,9 para 0,99 quase não muda a loss. Cair de 0,1 para 0,01 custa mais 2,3 pontos. O modelo que diz "tenho 99% de certeza de que não é gato", e é gato, paga caro. Essa loss se chama **cross-entropy**, e na próxima aula você vai ler a fórmula completa.

# A sigmoid

Falta um caso muito comum. O modelo calculou \\(wx + b\\) e obteve, digamos, 2,3 ou −15. Você queria uma probabilidade, um número entre 0 e 1. A **sigmoid** faz essa tradução, e ela é feita de peças que você já tem:

\\[
\\sigma(x) = \\frac{1}{1 + e^{-x}}
\\]

O \\(\\sigma\\) é a letra grega sigma. Calcule \\(\\sigma(2)\\) de dentro para fora:

\\[
\\begin{aligned}
e^{-2} &\\approx 0{,}135 \\\\
1 + 0{,}135 &= 1{,}135 \\\\
\\frac{1}{1{,}135} &\\approx 0{,}88
\\end{aligned}
\\]

| \\(x\\) | −6 | −4 | −2 | 0 | 2 | 4 | 6 |
|---|---|---|---|---|---|---|---|
| \\(\\sigma(x)\\) | 0,002 | 0,018 | 0,119 | 0,5 | 0,881 | 0,982 | 0,998 |

Dá para entender o formato sem calcular. Com \\(x\\) muito positivo, \\(e^{-x}\\) é quase zero e sobra \\(1/1 = 1\\). Com \\(x\\) muito negativo, \\(e^{-x}\\) é enorme, e 1 dividido por algo enorme é quase zero. Com \\(x = 0\\), \\(e^0 = 1\\) e a saída é \\(1/2\\). Ela chega perto de 0 e de 1, mas não encosta.

Junte com a reta. Suponha um modelo que prevê se um estudante passa em uma prova a partir das horas de estudo \\(x\\) (os números são inventados):

\\[
p(x) = \\sigma(wx + b)
\\]

{{ result_chart(id="sigmoid", title="Da reta à probabilidade", description="Figura interativa: probabilidade de passar na prova conforme as horas de estudo, com w e b ajustáveis. Com w igual a 1 e b igual a −4, a probabilidade é 0,5 em 4 horas, e a curva em S sobe de perto de 0 até perto de 1.") }}

O \\(w\\) regula a rapidez da passagem do "não" para o "sim". A probabilidade é 0,5 onde \\(wx + b = 0\\), ou seja, em \\(x = -b/w\\), desde que \\(w\\) não seja zero. Com \\(w\\) negativo, a curva desce em vez de subir. Esse modelo se chama **regressão logística**, e apesar do nome ele serve para classificar. É também um neurônio, com a sigmoid no lugar da ReLU.

Nas pontas a sigmoid é quase plana: de \\(x = 6\\) para \\(x = 10\\) a saída vai de 0,998 para 0,99995. Uma mudança grande na entrada mal aparece na saída. Isso atrapalha o treino, e foi um dos motivos para a ReLU tomar o lugar dela nas camadas do meio das redes. No fim da rede, para dar uma probabilidade de sim ou não, a sigmoid continua em uso.

# Onde as pessoas tropeçam

O erro mais comum é inventar uma regra para o log de uma soma. \\(\\ln(x + y)\\) **não** é \\(\\ln(x) + \\ln(y)\\). A soma dos logs é o log do *produto*. Teste com \\(x = y = 1\\): \\(\\ln(1 + 1) \\approx 0{,}69\\), enquanto \\(\\ln(1) + \\ln(1) = 0\\).

O segundo é chamar de "exponencial" qualquer coisa que cresça depressa. Exponencial é o que multiplica pelo mesmo fator a cada passo. A área da pizza cresce depressa e não é exponencial.

O terceiro é achar que \\(e^{-x}\\) é negativo. O menos está no expoente, e o resultado é a fração \\(1/e^x\\), positiva.

O último acontece em gráficos: comparar alturas em escala logarítmica como se fosse a comum. Uma barra com o dobro da altura pode valer cem vezes mais.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(C \\cdot a^x\\) | começa em \\(C\\) e multiplica por \\(a\\) a cada passo |
| \\(e\\) | constante, aproximadamente 2,718 |
| \\(e^x\\) ou \\(\\exp(x)\\) | exponencial de base \\(e\\), sempre positiva |
| \\(\\log\_a(x)\\) | o expoente que leva \\(a\\) até \\(x\\), com \\(a\\) positivo e diferente de 1 |
| \\(\\ln(x)\\) | logaritmo de base \\(e\\), só para \\(x > 0\\) |
| \\(\\ln(xy) = \\ln(x) + \\ln(y)\\) | multiplicação vira soma |
| \\(-\\ln(p)\\) | loss pequena se \\(p\\) está perto de 1, grande se está perto de 0 |
| \\(\\sigma(x) = 1/(1 + e^{-x})\\) | sigmoid: leva qualquer número para entre 0 e 1 |

# Exercícios

Use uma calculadora com as teclas \\(e^x\\) e \\(\\ln\\) (a do celular deitado costuma ter) ou o Python.

**1.** Uma colônia tem 50 bactérias e dobra a cada hora. Escreva a função e calcule a quantidade depois de 6 horas.

{% solution() %}
Valor de partida 50 e fator 2:

\\[
f(x) = 50 \\cdot 2^x \\qquad\\qquad f(6) = 50 \\cdot 64 = 3200
\\]
{% end %}

**2.** Para cada tabela, diga se a função é uma reta, uma exponencial ou nenhuma das duas.

| \\(x\\) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| a) | 5 | 8 | 11 | 14 |
| b) | 5 | 10 | 20 | 40 |
| c) | 1 | 2 | 5 | 10 |

{% solution() %}
a) Reta. A diferença entre vizinhos é sempre 3: \\(f(x) = 3x + 5\\).

b) Exponencial. A divisão entre vizinhos é sempre 2: \\(f(x) = 5 \\cdot 2^x\\).

c) Nenhuma das duas. As diferenças são 1, 3 e 5, e as divisões são 2, 2,5 e 2. É a parábola \\(x^2 + 1\\).
{% end %}

**3.** Calcule sem calculadora: a) \\(\\log\_2(32)\\), b) \\(\\log\_{10}(0{,}001)\\), c) \\(\\ln(e^5)\\), d) \\(\\log\_3(1)\\).

{% solution() %}
a) 5, porque \\(2^5 = 32\\)  
b) −3, porque \\(10^{-3} = 0{,}001\\)  
c) 5, porque o \\(\\ln\\) desfaz o \\(e^x\\)  
d) 0, porque \\(3^0 = 1\\)
{% end %}

**4.** Um carro de R$ 80.000 perde 15% do valor por ano. Quanto vale depois de 3 anos? Depois de quantos anos vale metade?

{% solution() %}
Perder 15% é ficar com 85%, então o fator é 0,85:

\\[
80.000 \\cdot 0{,}85^3 = 80.000 \\cdot 0{,}614125 = 49.130
\\]

Vale R$ 49.130. Para a metade:

\\[
\\begin{aligned}
0{,}85^x &= 0{,}5 \\\\
x \\cdot \\ln(0{,}85) &= \\ln(0{,}5) \\\\
x &= \\frac{\\ln(0{,}5)}{\\ln(0{,}85)} \\approx \\frac{-0{,}693}{-0{,}163} \\approx 4{,}3
\\end{aligned}
\\]

Pouco mais de 4 anos. Os dois logaritmos são negativos, e o resultado saiu positivo, como deveria.
{% end %}

**5.** Sabendo que \\(\\ln(2) \\approx 0{,}69\\) e \\(\\ln(3) \\approx 1{,}10\\), calcule \\(\\ln(6)\\), \\(\\ln(8)\\) e \\(\\ln(1{,}5)\\) usando só as regras.

{% solution() %}
\\[
\\begin{aligned}
\\ln(6) &= \\ln(2 \\cdot 3) = \\ln(2) + \\ln(3) \\approx 1{,}79 \\\\
\\ln(8) &= \\ln(2^3) = 3 \\cdot \\ln(2) \\approx 2{,}07 \\\\
\\ln(1{,}5) &= \\ln(3/2) = \\ln(3) - \\ln(2) \\approx 0{,}41
\\end{aligned}
\\]

O valor mais preciso de \\(\\ln(8)\\) é 2,08. A diferença vem de arredondar \\(\\ln(2)\\) antes de multiplicar.
{% end %}

**6.** Dois modelos analisam três fotos. O modelo A dá à resposta certa as probabilidades 0,9, 0,9 e 0,01. O modelo B dá 0,6, 0,6 e 0,6. Calcule a média de \\(-\\ln(p)\\) de cada um. Qual tem a loss menor?

{% solution() %}
\\[
\\begin{aligned}
\\text{A:}\\quad & \\frac{0{,}105 + 0{,}105 + 4{,}605}{3} = \\frac{4{,}815}{3} \\approx 1{,}61 \\\\[4pt]
\\text{B:}\\quad & \\frac{0{,}511 + 0{,}511 + 0{,}511}{3} \\approx 0{,}51
\\end{aligned}
\\]

O B tem a loss menor. O A foi melhor em duas fotos, mas errou a terceira com muita convicção, e esse erro sozinho responde por quase toda a loss dele.
{% end %}

**7.** Calcule \\(\\sigma(1)\\) e \\(\\sigma(-1)\\) e some os dois. O que você nota?

{% solution() %}
\\[
\\begin{aligned}
\\sigma(1) &= \\frac{1}{1 + e^{-1}} \\approx \\frac{1}{1{,}368} \\approx 0{,}731 \\\\[4pt]
\\sigma(-1) &= \\frac{1}{1 + e^{1}} \\approx \\frac{1}{3{,}718} \\approx 0{,}269
\\end{aligned}
\\]

A soma é 1, e isso vale para qualquer número: \\(\\sigma(-x) = 1 - \\sigma(x)\\). Se \\(\\sigma(x)\\) é a probabilidade de "sim", \\(\\sigma(-x)\\) é a de "não".
{% end %}

**8.** A sigmoid transforma um número em probabilidade. Ache a função que faz o caminho de volta: partindo de \\(p = \\dfrac{1}{1 + e^{-x}}\\), isole o \\(x\\).

{% solution() %}
\\[
\\begin{aligned}
p \\cdot (1 + e^{-x}) &= 1 && \\text{multipliquei cada lado por } 1 + e^{-x} \\\\
1 + e^{-x} &= \\frac{1}{p} && \\text{dividi cada lado por } p \\\\
e^{-x} &= \\frac{1}{p} - 1 && \\text{subtraí 1} \\\\
e^{-x} &= \\frac{1}{p} - \\frac{p}{p} = \\frac{1 - p}{p} && \\text{escrevi o 1 como } p/p \\\\
-x &= \\ln\\left(\\frac{1 - p}{p}\\right) && \\text{apliquei ln} \\\\
x &= \\ln\\left(\\frac{p}{1 - p}\\right) && \\text{o menos inverte a fração}
\\end{aligned}
\\]

O último passo usa a regra da divisão: \\(-(\\ln(1 - p) - \\ln(p)) = \\ln(p) - \\ln(1 - p)\\). Com \\(p = 0{,}8\\), \\(x = \\ln(4) \\approx 1{,}39\\).

Essa função se chama **logit**. É daí que vem o nome *logits*, os números que a última camada de uma rede produz antes de virarem probabilidades.
{% end %}
