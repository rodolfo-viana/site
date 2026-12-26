+++
title = "A curva do sino"
description = "Some muitos acasos pequenos e o sino aparece. A fórmula da normal, símbolo por símbolo, e quando ela não serve."
date = "2026-12-24"
weight = 27
slug = "a-curva-do-sino"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-bell-curve"
math = true
toc = true
+++

# Dez dados

Na aula 23, você jogou dois dados e escreveu as 36 combinações. O 7 saía em 6 delas, e as chances das somas subiam em escada até o 7 e desciam até o 12. Agora ponha mais dados na mesa e some todos.

| Dados | Somas possíveis | Soma mais provável | Chance dela |
|---|---|---|---|
| 1 | 1 a 6 | todas empatam | 0,167 |
| 2 | 2 a 12 | 7 | 0,167 |
| 5 | 5 a 30 | 17 e 18 | 0,100 cada |
| 10 | 10 a 60 | 35 | 0,073 |

Com dez dados há 60.466.176 combinações, que é \\(6^{10}\\). Só uma delas soma 60: seis em todos os dados. Já a soma 35 sai em 4.395.456 combinações. Para a soma ir parar longe do meio, quase todos os dados precisam errar para o mesmo lado. Perto do meio, um dado alto compensa um baixo, e há muitos jeitos de isso acontecer.

{{ result_chart(id="dados-somados", title="A soma de vários dados", description="Figura interativa: barras com a chance de cada soma de 1 a 10 dados. Com 10 dados, a soma vai de 10 a 60, a mais provável é 35, com chance 0,0727, e as barras formam um morro arredondado. Uma curva do sino pode ser ligada por cima das barras.") }}

Volte o controle para 1 e suba devagar. As barras começam todas iguais, viram um telhado com dois dados e depois arredondam: um morro no meio e duas caudas que encostam no eixo. O morro anda para a direita, porque cada dado traz 3,5 de média. E ele abaixa e se espalha, porque a mesma chance total, 1, passa a ser dividida entre mais somas.

Esse morro aparece quando um número é a soma de muitos acasos pequenos e independentes. Uma máquina enche pacotes de café de 500 g. O grão muda de tamanho, a esteira treme, a válvula fecha um instante antes ou depois. Cada acaso empurra o peso um pouco para cima ou para baixo, e o pacote sai com 500 g mais a soma de todos eles. Vou supor que os pesos têm média 500 g e desvio padrão 4 g (números inventados).

O desenho tem nome, **curva do sino**, e tem fórmula. A fórmula aparece em boa parte dos papers de modelos generativos, e esta aula a monta peça por peça.

# A fórmula, peça por peça

## Um morro

Quero uma função com a cara do morro: alta no meio, igual dos dois lados, caindo depressa e nunca negativa.

Comece por \\(-x^2\\). Em \\(x = 0\\) ela vale 0, e dali desce para os dois lados do mesmo jeito, porque o quadrado apaga o sinal de \\(x\\). O defeito é ser negativa. A exponencial da aula 4 conserta isso: \\(e\\) elevado a qualquer número dá um resultado positivo, e quanto mais negativo o expoente, mais perto de zero ele fica. Por um motivo que aparece logo abaixo, divido o expoente por 2:

\\[
e^{-x^2/2}
\\]

| \\(x\\) | 0 | 0,5 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| \\(-x^2/2\\) | 0 | −0,125 | −0,5 | −2 | −4,5 |
| \\(e^{-x^2/2}\\) | 1 | 0,882 | 0,607 | 0,135 | 0,011 |

Para \\(x\\) negativo os valores são os mesmos. A queda acelera: de 0 para 1 a altura perde uns 40%, e de 2 para 3 ela cai 12 vezes.

O 2 do denominador é uma escolha de conveniência. Com ele, o desvio padrão da curva pronta sai igual a 1. Confiro isso no computador mais adiante.

## Área 1

Uma densidade precisa ter área total 1 (aula 26). A curva \\(e^{-x^2/2}\\) não tem linha na tabela de integrais, mas o exercício 8 da aula 26 mediu a área com fatias: 2,5066, que é \\(\\sqrt{2\\pi}\\). Por que o \\(\\pi\\) do círculo aparece aqui é uma conta bonita, que pede ferramentas que este curso não montou. Fico devendo. Divida a altura por esse número e a área vira 1:

\\[
p(x) = \\frac{1}{\\sqrt{2\\pi}} \\, e^{-x^2/2}
\\]

Essa é a **normal padrão**. O pico fica em \\(x = 0\\) e tem altura \\(1/\\sqrt{2\\pi} \\approx 0{,}399\\). A média é 0, pela simetria, e o desvio padrão é 1.

## Centro e largura

O café tem média 500 e desvio padrão 4. A normal padrão tem média 0 e desvio padrão 1. Quem liga uma à outra é o \\(z\\) da aula 25, a distância até a média contada em desvios padrão:

\\[
z = \\frac{x - \\mu}{\\sigma}
\\]

Um pacote de 506 g tem \\(z = (506 - 500)/4 = 1{,}5\\). Ponha \\(z\\) no lugar do \\(x\\) da normal padrão: a altura da curva do café em 506 g vem da altura da normal padrão em 1,5.

Falta um ajuste. O morro ficou 4 vezes mais largo: o trecho que ia de −1 a 1 agora vai de 496 a 504. Com as mesmas alturas e a base 4 vezes maior, a área virou 4. Divida a altura por \\(\\sigma\\) e ela volta a ser 1:

\\[
p(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}
\\]

O expoente é \\(-z^2/2\\) escrito por extenso. De dentro para fora:

- \\(x - \\mu\\) é a distância até o centro. O pico fica onde ela é zero, em \\(x = \\mu\\).
- A divisão por \\(\\sigma\\) mede essa distância em desvios padrão. Com \\(\\sigma\\) grande, é preciso ir longe para a altura cair, e o morro fica largo.
- O quadrado apaga o sinal. Estar 6 g acima ou 6 g abaixo da média dá a mesma altura.
- O sinal de menos e o \\(e\\) transformam distância grande em altura pequena.
- \\(\\frac{1}{\\sigma\\sqrt{2\\pi}}\\) não depende de \\(x\\). É um número fixo que acerta a área em 1.

Uma densidade com essa fórmula é uma **distribuição normal**, ou **gaussiana**. Escreve-se

\\[
X \\sim \\mathcal{N}(\\mu, \\sigma^2)
\\]

e lê-se "X segue uma normal de média mi e variância sigma ao quadrado". O til é o da aula 23. Repare no segundo lugar: ali vai a variância. O café é \\(\\mathcal{N}(500, 16)\\), e a normal padrão é \\(\\mathcal{N}(0, 1)\\).

Em papers, o expoente costuma descer para a linha com o exp da aula 4: \\(\\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)\\) é \\(e\\) elevado ao que está entre parênteses.

{{ result_chart(id="sino", title="Média e desvio padrão na curva do sino", description="Figura interativa: a curva do sino do peso dos pacotes de café. Com média 500 g e desvio padrão 4 g, o pico fica em 500 g, com altura 0,399 dividido por 4, cerca de 0,1. Mudar a média desliza a curva, e mudar o desvio padrão a deixa mais larga e baixa ou mais estreita e alta.") }}

Mexa em \\(\\mu\\): a curva desliza sem mudar de forma. Mexa em \\(\\sigma\\): com 2 g, o pico dobra de altura e o morro fica com metade da largura. A área não muda. A altura do pico é densidade, em "por grama", e não chance. Com \\(\\sigma = 0{,}2\\) ela seria quase 2, e tudo bem (aula 26).

# 68, 95 e 99,7

Que fração dos pacotes sai a até 4 g do alvo? É a área debaixo da curva entre 496 e 504. Como a normal não tem linha na tabela de integrais, quem faz essa conta é o computador, com fatias. Três resultados aparecem tanto que vale decorar:

| Trecho | No café | Área |
|---|---|---|
| \\(\\mu \\pm 1\\sigma\\) | de 496 a 504 g | 0,683 |
| \\(\\mu \\pm 2\\sigma\\) | de 492 a 508 g | 0,954 |
| \\(\\mu \\pm 3\\sigma\\) | de 488 a 512 g | 0,997 |

O \\(\\pm\\) lê-se "mais ou menos": tantos desvios para cada lado. É a regra **68-95-99,7**. Ela vale para qualquer normal, porque medir em desvios padrão leva todas à mesma curva. De cada 1.000 pacotes, uns 3 saem a mais de 12 g do alvo.

{{ result_chart(id="area", title="A área de um trecho da normal", description="Figura interativa: a normal padrão com um trecho pintado. De um desvio padrão abaixo da média a um acima, que no café vai de 496 g a 504 g, a área é 0,6827, cerca de 68,3% dos pacotes. As pontas do trecho podem ser arrastadas.") }}

A regra só cobre trechos centrados, e a figura responde aos outros. Um cliente reclama de pacotes com menos de 490 g. Isso é \\(z = (490 - 500)/4 = -2{,}5\\). Leve uma ponta para \\(\\mu - 4\\sigma\\) e a outra para \\(\\mu - 2{,}5\\sigma\\): a área é 0,0062, uns 6 pacotes em cada 1.000. A figura para em 4 desvios porque quase nada fica além deles: 0,006% do total, somando os dois lados.

# Ida e volta

O \\(z\\) leva um valor para a escala da normal padrão. Isso vale para a variável inteira. Se \\(X \\sim \\mathcal{N}(\\mu, \\sigma^2)\\), então

\\[
Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)
\\]

Essa operação é **padronizar**. A volta é a mesma conta resolvida para \\(X\\):

\\[
X = \\mu + \\sigma Z
\\]

Para sortear o peso de um pacote, sorteie \\(Z\\) da normal padrão, multiplique por 4 e some 500. Um \\(Z = 1{,}5\\) vira \\(500 + 4 \\cdot 1{,}5 = 506\\) g. A aula 28 apoia muita coisa nessa linha.

A mesma ideia cobre qualquer mudança de escala. Pela aula 25, \\(aX + b\\) tem média \\(a\\mu + b\\) e variância \\(a^2\\sigma^2\\). A novidade é o formato: esticar e deslocar uma normal dá outra normal.

# Por que ela aparece tanto

Um dado sozinho não tem nada de sino: são seis barras iguais. O sino apareceu na soma. O **teorema central do limite** diz que isso não é particularidade dos dados de jogar.

Pegue \\(n\\) variáveis aleatórias independentes, todas com a mesma distribuição, de média \\(\\mu\\) e desvio padrão \\(\\sigma\\). Chame de \\(S\\) a soma delas. Pela aula 25, a média de \\(S\\) é \\(n\\mu\\). Como as parcelas são independentes, as variâncias somam e dão \\(n\\sigma^2\\), então o desvio padrão de \\(S\\) é \\(\\sigma\\sqrt{n}\\). Padronize a soma:

\\[
Z = \\frac{S - n\\mu}{\\sigma\\sqrt{n}}
\\]

O teorema diz que, quando \\(n\\) cresce, a distribuição de \\(Z\\) se aproxima da normal padrão. A chance de \\(Z\\) cair em um trecho tende à área do sino sobre aquele trecho.

O teorema não pergunta qual é o formato da distribuição de cada parcela. Serve o dado, a moeda, o tempo de entrega da aula 26, com sua densidade em rampa. As exigências são outras: parcelas independentes, em grande número e com variância finita. Toda distribuição deste curso até aqui tem variância finita. Existem versões do teorema para parcelas de distribuições diferentes, desde que nenhuma domine a soma.

{{ lesson_video(name="dados-viram-sino", title="Animação: as barras da soma de 1, 2, 5, 10 e 30 dados, padronizadas, encostando na curva do sino", caption="Sem padronizar, as barras andam para a direita e achatam. Padronizadas, elas ficam no lugar e só o formato muda, até encostar na normal padrão.") }}

Dá para conferir com os dez dados. Um dado tem média 3,5. A média dos quadrados das faces é \\((1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 \\approx 15{,}17\\), e o atalho da aula 25 dá a variância: \\(15{,}17 - 3{,}5^2 \\approx 2{,}92\\). Dez dados têm média 35, variância 29,17 e desvio padrão \\(\\sqrt{29{,}17} \\approx 5{,}4\\).

| Pergunta | Contando as combinações | Pela regra da normal |
|---|---|---|
| chance de soma 35 | 0,0727 | altura do pico: \\(0{,}399 / 5{,}4 \\approx 0{,}0739\\) |
| soma de 30 a 40, um desvio para cada lado | 0,687 | 0,683 |
| soma de 25 a 45, dois desvios para cada lado | 0,950 | 0,954 |

Na primeira linha, comparei chance com altura porque cada barra tem largura 1, e uma área de largura 1 é a própria altura. Volte à primeira figura e ligue a curva. Com 1 dado ela erra feio, e com 10 já passa pelo topo das barras.

## O que o teorema não promete

Ele fala de somas. Sobre as medidas uma a uma, não diz nada. A renda das pessoas, o tamanho dos arquivos de um computador e o número de vezes que cada palavra aparece em um texto têm histogramas tortos: muitos valores perto do chão e uns poucos gigantes, em uma cauda comprida que o sino não tem. Coletar mais medidas não muda isso. O histograma de um milhão de rendas é tão torto quanto o de mil.

A soma também precisa de parcelas de tamanho parecido. Se uma delas é muito maior que as outras, a soma fica com a cara dela.

O teorema também não diz quantas parcelas bastam. Na soma de lançamentos de um dado, dez já servem. Com parcelas muito tortas, mil podem ser poucas. Conte as falhas em 1.000 tentativas, com chance de falha de 0,001 em cada uma. A contagem é uma soma de 1.000 parcelas que valem 0 ou 1. Ela dá zero em 37% das vezes (\\(0{,}999^{1000} \\approx 0{,}37\\)), dá 1 em outros 37%, e dali em diante as barras só descem. Não parece um sino.

E há as caudas. Pela normal, um valor a mais de 5 desvios da média aparece uma vez em 1,7 milhão. Em dados de cauda comprida, valores assim aparecem bem mais. Quem usa a normal onde ela não serve é surpreendido pelos extremos.

# Somar normais

O teorema pede muitas parcelas. Quando as parcelas já são normais, bastam duas, e o resultado é exato. Se \\(X \\sim \\mathcal{N}(\\mu\_1, \\sigma\_1^2)\\) e \\(Y \\sim \\mathcal{N}(\\mu\_2, \\sigma\_2^2)\\) são independentes, então

\\[
X + Y \\sim \\mathcal{N}(\\mu\_1 + \\mu\_2, \\; \\sigma\_1^2 + \\sigma\_2^2)
\\]

As médias somam e as variâncias somam, como na aula 25. O que há de novo é o formato, que continua sendo um sino.

Uma caixa leva 4 pacotes de café, enchidos um de cada vez. O café da caixa tem média de 2.000 g, quatro vezes 500, e variância \\(4 \\cdot 16 = 64\\). O desvio padrão é \\(\\sqrt{64} = 8\\) g. Somar os desvios daria 16 g, e está errado: quando um pacote sai pesado, outro pode sair leve, e parte do erro se cancela. Com 4 parcelas iguais o desvio padrão só dobra, porque \\(\\sqrt{4} = 2\\).

# O logaritmo do sino

Na aula 4, a loss de um classificador era \\(-\\ln p\\). Faça o mesmo com a densidade da normal. O logaritmo transforma o produto em soma e desfaz a exponencial:

\\[
\\ln p(x) = \\ln\\frac{1}{\\sigma\\sqrt{2\\pi}} - \\frac{(x-\\mu)^2}{2\\sigma^2}
\\]

Troque o sinal. Dividir vira subtrair e \\(\\ln 1 = 0\\), então o log de \\(1/a\\) é \\(-\\ln a\\):

\\[
-\\ln p(x) = \\underbrace{\\ln\\left(\\sigma\\sqrt{2\\pi}\\right)}\_{\\text{não depende de } x} + \\underbrace{\\frac{(x-\\mu)^2}{2\\sigma^2}}\_{\\text{distância ao quadrado}}
\\]

A exponencial sumiu e sobrou uma parábola. Na normal padrão, a constante é \\(\\ln\\sqrt{2\\pi} \\approx 0{,}919\\) e a segunda parcela é \\(z^2/2\\):

| Distância até a média | 0 | \\(1\\sigma\\) | \\(2\\sigma\\) | \\(3\\sigma\\) |
|---|---|---|---|---|
| \\(z^2/2\\) | 0 | 0,5 | 2 | 4,5 |

Ficar duas vezes mais longe custa quatro vezes mais. Leia \\(\\mu\\) como a previsão de um modelo e \\(x\\) como o valor que aconteceu. A segunda parcela é o erro ao quadrado da aula 2, dividido por \\(2\\sigma^2\\). Quem treina com erro quadrático está apostando, sem dizer, em um sino em volta de cada previsão. A aula 29 faz essa conta inteira.

# No computador

As fatias da aula 26 conferem as duas promessas feitas lá em cima, a área 1 e o desvio padrão 1. Como a média é 0, a variância é a integral de \\(x^2 \\, p(x)\\):

```python
import numpy as np

n = 10_000
width = 10 / n
x = -5 + width * np.arange(1, n + 1)            # right end of each slice
p = np.exp(-x**2 / 2) / np.sqrt(2 * np.pi)      # standard normal density

print(np.sum(p * width))                        # 0.99999942..., the area
print(np.sum(x**2 * p * width))                 # 0.99998455..., the variance
```

O que falta para 1 é a parte da curva além de 5 desvios, que ficou de fora.

Para sortear, o NumPy tem a normal pronta:

```python
rng = np.random.default_rng(0)

bags = rng.normal(500, 4, size=100_000)         # mean and STANDARD DEVIATION
print(np.mean(np.abs(bags - 500) <= 4))         # 0.68391
print(np.mean(bags < 490))                      # 0.00655

dice = rng.integers(1, 7, size=(100_000, 10)).sum(axis=1)
print(dice.mean(), dice.std())                  # 35.01952 5.4024...
print(np.mean((dice >= 30) & (dice <= 40)))     # 0.68661
```

O segundo argumento de `rng.normal` é o desvio padrão, 4. Na notação \\(\\mathcal{N}(500, 16)\\), o segundo número é a variância. Essa diferença entre o paper e o código já estragou muito experimento.

# Onde isso aparece em ML

Em muitas redes, os pesos começam como sorteios de uma normal de média 0 e desvio padrão pequeno (outras usam uma uniforme com a mesma variância), e a aula 25 mostrou como esse desvio é escolhido. Nas bibliotecas, a função que sorteia da normal padrão costuma se chamar `randn`, com n de normal. O resto é \\(\\mu + \\sigma Z\\).

O ruído que os modelos de difusão somam a uma imagem é normal. A aula 28 faz isso passo a passo e usa a soma de normais desta aula para pular vários passos de uma vez.

Um modelo pode devolver dois números no lugar de um: \\(\\mu\\), a previsão, e \\(\\sigma\\), o tamanho da dúvida. A loss é o \\(-\\ln p(x)\\) da seção anterior, com a constante separada:

\\[
-\\ln p(x) = \\ln \\sigma + \\frac{(x - \\mu)^2}{2\\sigma^2} + \\ln\\sqrt{2\\pi}
\\]

As duas primeiras parcelas puxam para lados opostos. Um \\(\\sigma\\) grande encolhe a segunda, e o modelo paga na primeira. Um \\(\\sigma\\) pequeno barateia a primeira e multiplica o custo de cada erro. Sai mais barato um \\(\\sigma\\) do tamanho dos erros que o modelo comete de fato. No código, a rede costuma devolver \\(\\ln \\sigma^2\\), em uma variável de nome `logvar`, porque esse número pode ser negativo e \\(\\sigma\\) não pode.

# Onde as pessoas tropeçam

O erro mais comum é trocar variância por desvio padrão. Em \\(\\mathcal{N}(0, 4)\\), o desvio padrão é 2. Em `rng.normal(0, 4)`, é 4.

O segundo é somar desvios padrão. A caixa com 4 pacotes tem desvio de 8 g, e não de 16 g. O que soma é a variância.

O terceiro é ler o teorema central do limite como "com dados suficientes, tudo vira sino". O que vira sino é a soma, ou a média, de muitas parcelas. Os dados continuam com o formato que têm.

O último é aplicar a regra 68-95-99,7 a qualquer coisa que tenha média e desvio padrão. O tempo de entrega da aula 26 tem média 0,667 h e desvio padrão 0,236 h. Entre 0,431 e 0,902, um desvio para cada lado, a área é \\(0{,}902^2 - 0{,}431^2 \\approx 0{,}63\\). São 63%, e não 68%.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\mathcal{N}(\\mu, \\sigma^2)\\) | normal, ou gaussiana, de média \\(\\mu\\) e variância \\(\\sigma^2\\) |
| \\(\\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}\\) | densidade da normal: a curva do sino |
| \\(\\mathcal{N}(0, 1)\\) | normal padrão |
| \\(z = \\frac{x - \\mu}{\\sigma}\\) | padronizar: distância até a média, em desvios padrão |
| \\(X = \\mu + \\sigma Z\\) | uma normal qualquer feita da normal padrão |
| 68-95-99,7 | área a até 1, 2 e 3 desvios padrão da média, em % |
| teorema central do limite | a soma padronizada de muitas parcelas independentes, de mesma distribuição e variância finita, se aproxima da normal padrão |
| \\(\\mathcal{N}(\\mu\_1 + \\mu\_2, \\; \\sigma\_1^2 + \\sigma\_2^2)\\) | soma de duas normais independentes |
| \\(-\\ln p(x)\\) | uma constante mais \\(\\frac{(x-\\mu)^2}{2\\sigma^2}\\): uma parábola |

# Exercícios

**1.** Um paper diz que uma medida segue \\(\\mathcal{N}(10, 9)\\). Qual é o desvio padrão? Entre que valores ficam 68% dos casos? E 95%?

{% solution() %}
O segundo número é a variância, então \\(\\sigma = \\sqrt{9} = 3\\).

Um desvio para cada lado: de 7 a 13 ficam 68% dos casos. Dois desvios: de 4 a 16 ficam 95%.
{% end %}

**2.** No café, com média 500 g e desvio padrão 4 g: a) qual é o \\(z\\) de um pacote de 506 g? b) Que fração dos pacotes passa de 508 g? c) Que fração fica entre 500 e 504 g? Use a regra 68-95-99,7 e a simetria da curva.

{% solution() %}
a) \\(z = (506 - 500)/4 = 1{,}5\\).

b) 508 g é \\(\\mu + 2\\sigma\\). Fora do trecho \\(\\mu \\pm 2\\sigma\\) fica \\(1 - 0{,}954 = 0{,}046\\) da área, metade de cada lado. Acima de 508 g: 0,023.

c) O trecho de 496 a 504 tem área 0,683, e a metade direita dele vai de 500 a 504: cerca de 0,34.
{% end %}

**3.** Uma colega mede o tempo de resposta de um servidor um milhão de vezes. O histograma sai torto, com uma cauda comprida à direita. Ela esperava um sino, "pelo teorema central do limite". O que ela entendeu errado? O que, nesse experimento, teria formato de sino?

{% solution() %}
O teorema fala da soma de muitas parcelas independentes, e não de cada medida. Um milhão de medidas só mostram com mais nitidez o formato que os tempos têm, que é torto.

Teria cara de sino a soma, ou a média, de muitos tempos. Separe as medidas em 1.000 grupos de 1.000, tire a média de cada grupo e faça o histograma das 1.000 médias. Ele sai perto de um sino, desde que nenhuma medida gigante domine o seu grupo.
{% end %}

**4.** \\(X \\sim \\mathcal{N}(3, 4)\\) e \\(Y \\sim \\mathcal{N}(1, 12)\\) são independentes. Qual é a distribuição de \\(X + Y\\)? E a de \\(X - Y\\)?

{% solution() %}
Na soma, as médias somam e as variâncias somam: \\(X + Y \\sim \\mathcal{N}(4, 16)\\), com desvio padrão 4.

A diferença é \\(X + (-1) \\cdot Y\\). Pela aula 25, \\(-Y\\) tem média −1 e variância \\((-1)^2 \\cdot 12 = 12\\). Então \\(X - Y \\sim \\mathcal{N}(2, 16)\\). A variância soma mesmo na subtração: tirar uma incerteza de outra não diminui a incerteza.
{% end %}

**5.** Você joga 30 dados e soma. Use a normal para dizer entre que valores a soma fica em 95% das vezes.

{% solution() %}
A média é \\(30 \\cdot 3{,}5 = 105\\). A variância de um dado é \\(35/12 \\approx 2{,}92\\), e a da soma é \\(30 \\cdot 35/12 = 87{,}5\\). O desvio padrão é \\(\\sqrt{87{,}5} \\approx 9{,}35\\).

Dois desvios são 18,7. O trecho vai de 86,3 a 123,7, ou seja, somas de 87 a 123. Contando as combinações, a chance exata desse trecho é 0,953.
{% end %}

**6.** A temperatura de uma sala, em graus Celsius, segue \\(\\mathcal{N}(20, 25)\\). Em Fahrenheit, a conta é \\(F = 1{,}8 \\, C + 32\\). Qual é a distribuição em Fahrenheit?

{% solution() %}
A média passa pela mesma conta: \\(1{,}8 \\cdot 20 + 32 = 68\\).

A variância é multiplicada pelo quadrado de 1,8, e o 32 não a altera: \\(1{,}8^2 \\cdot 25 = 3{,}24 \\cdot 25 = 81\\). O desvio padrão é 9 graus Fahrenheit, que é \\(1{,}8 \\cdot 5\\).

Esticar e deslocar uma normal dá outra normal: \\(F \\sim \\mathcal{N}(68, 81)\\).
{% end %}

**7.** Um modelo aposta em uma normal com \\(\\sigma = 1\\) em volta da sua previsão. Em um exemplo ele erra por 1, e em outro erra por 3. Qual é a diferença entre os \\(-\\ln p(x)\\) dos dois? Quantas vezes a densidade é menor no segundo?

{% solution() %}
A constante é a mesma nos dois e some na subtração. A parcela \\(z^2/2\\) vale 0,5 no primeiro e 4,5 no segundo. A diferença é 4.

Uma diferença de 4 no logaritmo é um fator de \\(e^4 \\approx 54{,}6\\) na densidade. Errar três vezes mais custou nove vezes mais na parcela do erro, e a densidade ficou quase 55 vezes menor.
{% end %}

**8.** O tempo de entrega da aula 26 tem densidade \\(p(x) = 2x\\), média \\(2/3\\) e variância \\(1/18\\). Some 30 tempos de entrega independentes. Quais são a média e o desvio padrão da soma? No computador, sorteie 100.000 somas, padronize e confira os 68% e os 95%.

{% solution() %}
A média é \\(30 \\cdot 2/3 = 20\\) horas. A variância é \\(30/18 \\approx 1{,}667\\), e o desvio padrão é \\(\\sqrt{1{,}667} \\approx 1{,}291\\) hora.

```python
import numpy as np

rng = np.random.default_rng(0)
times = np.sqrt(rng.random((100_000, 30))).sum(axis=1)   # 30 delivery times per row
z = (times - 20) / np.sqrt(30 / 18)

print(np.mean(np.abs(z) <= 1))     # 0.68212
print(np.mean(np.abs(z) <= 2))     # 0.95568
```

Cada tempo sozinho vem de uma densidade em rampa, que não lembra um sino. A soma de 30 já segue a regra de perto.
{% end %}
