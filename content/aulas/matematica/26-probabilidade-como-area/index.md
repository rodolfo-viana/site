+++
title = "Probabilidade como área"
description = "A chance de o ônibus chegar em exatamente 4 minutos é zero. Quando o resultado é contínuo, probabilidade vira área."
date = "2026-12-24"
weight = 26
slug = "probabilidade-como-area"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-density"
math = true
toc = true
+++

# O ônibus de dez em dez minutos

O ônibus passa de 10 em 10 minutos, e você chega ao ponto sem olhar o horário. A espera pode ser qualquer coisa entre 0 e 10 minutos, e nenhum pedaço desse intervalo é mais provável que outro.

Qual é a chance de esperar exatamente 4 minutos? Depende do relógio.

| O relógio mede em | Leituras possíveis | Chance de cada uma |
|---|---|---|
| minutos inteiros | 10 | 0,1 |
| décimos de minuto | 100 | 0,01 |
| segundos | 600 | cerca de 0,0017 |
| milésimos de segundo | 600.000 | cerca de 0,0000017 |

No relógio de minutos, ler 4 quer dizer que a espera ficou entre 4 e 5. A cada relógio melhor, uma leitura cobre um trecho mais curto, e a chance dela encolhe. Um relógio perfeito teria casas decimais sem fim, e a chance de "exatamente 4" ficaria abaixo de qualquer número positivo que você escolhesse. Só sobra o zero.

Parece que nada pode acontecer, mas a pergunta é que estava malfeita. Faça esta outra: qual é a chance de esperar entre 4 e 6 minutos? O relógio de minutos marca 5 desde os 5 minutos até quase 6, então servem as leituras 4 e 5: 2 casos em 10, chance de 0,2. No de segundos, servem as leituras de 4:00 a 5:59: 120 casos em 600, chance de 0,2. A resposta não depende do relógio. O trecho de 4 a 6 ocupa 2 dos 10 minutos, e a chance é essa fração.

Nas aulas 23 a 25, a variável aleatória tinha uma lista de valores e uma chance para cada um, como as faces de um dado. A espera do ônibus é uma **variável aleatória contínua**: pode cair em qualquer ponto de um intervalo. A tabela de chances deixa de servir, porque teria zero em todas as linhas. O que dá para perguntar é a chance de um trecho.

# Uma altura no lugar de uma chance

Desenhe um retângulo com a base de 0 a 10 no eixo da espera. Quero que a área dele seja a chance total, que é 1. A altura precisa ser 0,1, porque \\(10 \\times 0{,}1 = 1\\). Feito isso, a chance de um trecho é a área em cima dele. O trecho de 4 a 6 tem largura 2:

\\[
P(4 \\leq X \\leq 6) = \\underbrace{2}\_{\\text{largura}} \\times \\underbrace{0{,}1}\_{\\text{altura}} = 0{,}2
\\]

A altura do retângulo se chama **densidade de probabilidade**, e se escreve com \\(p\\) minúsculo:

\\[
p(x) = 0{,}1 \\quad \\text{para } x \\text{ entre 0 e 10}
\\]

Fora desse intervalo, \\(p(x) = 0\\). Este é um ônibus de exemplo, que nunca atrasa. Uma densidade plana assim, igual em todo o intervalo, se chama **uniforme**.

A densidade tem unidade: aqui, 0,1 por minuto. Multiplicada por uma largura em minutos, ela vira um número puro, que é a chance. Uma barra de ferro de 1 quilo e 10 centímetros tem 0,1 quilo por centímetro. Um ponto da barra não pesa nada, e um pedaço de 2 centímetros pesa 0,2 quilo. A chance fica espalhada pelo eixo como o ferro pela barra.

{{ result_chart(id="densidade", title="A chance de um trecho é uma área", description="Figura interativa: um retângulo com a base de 0 a 10 minutos e altura 0,1. O trecho de 4 a 6 minutos está pintado, e a área dele é 2 vezes 0,1, igual a 0,2. Com as duas pontas do trecho no mesmo lugar, a área é zero.") }}

Junte as duas pontas no mesmo lugar. A largura vai a zero, e a área vai junto. É o "exatamente 4 minutos" do começo.

## Densidade não é chance

O metrô, no horário de pico, passa a cada meio minuto. A espera fica entre 0 e 0,5, e a altura tem de ser 2 para a área fechar em 1: \\(0{,}5 \\times 2 = 1\\). Uma densidade de 2 não é uma chance de 200%. A chance de esperar entre 0,1 e 0,2 minuto é \\(0{,}1 \\times 2 = 0{,}2\\), um número comportado.

Guarde isso: a densidade pode passar de 1, a área não. Uma densidade se lê comparando alturas. Onde \\(p(x)\\) é o dobro, um trecho estreito recebe o dobro da chance de um trecho igual em outro lugar.

# Quando a altura muda

Um aplicativo promete a entrega em até 1 hora. Chamo de \\(X\\) o tempo até a entrega, em horas. Peguei o histórico de 1.000 pedidos (números inventados) e contei quantos chegaram em cada faixa de 0,2 hora, que são 12 minutos:

| Chegou entre (h) | 0 e 0,2 | 0,2 e 0,4 | 0,4 e 0,6 | 0,6 e 0,8 | 0,8 e 1 |
|---|---|---|---|---|---|
| Pedidos | 43 | 128 | 200 | 274 | 355 |
| Fração | 0,043 | 0,128 | 0,2 | 0,274 | 0,355 |
| Altura da barra | 0,215 | 0,64 | 1 | 1,37 | 1,775 |

Quase ninguém recebe cedo, e mais de um terço dos pedidos chega nos últimos 12 minutos.

A última linha usa o retângulo do ônibus ao contrário. Quero que a área de cada barra seja a fração dos pedidos. A largura é 0,2, então a altura é a fração dividida por 0,2. Na última faixa, \\(0{,}355 / 0{,}2 = 1{,}775\\). Um gráfico de barras em que cada barra cobre uma faixa de valores é um **histograma**.

Faixas mais finas mostram mais detalhe. Só que cada uma fica com menos pedidos, e o acaso aparece no desenho.

{{ result_chart(id="histograma", title="Do histograma à densidade", description="Figura interativa: histograma de 1.000 tempos de entrega em 5 faixas de 0,2 hora, com alturas 0,215, 0,64, 1, 1,37 e 1,775. Com 100.000 pedidos e 50 faixas, o topo das barras acompanha a reta p(x) = 2x.") }}

Com 100.000 pedidos e 50 faixas, o topo das barras encosta em uma reta que sai de 0 e chega a 2. Essa reta é a densidade:

\\[
p(x) = 2x \\quad \\text{para } x \\text{ entre 0 e 1}
\\]

A densidade é o histograma de um mundo ideal, com pedidos sem fim e faixas de largura quase nula. Aqui a concordância não surpreende, porque sorteei os pedidos da figura no computador usando essa mesma reta. Com dados de verdade, a densidade é um modelo que alguém escolhe porque o histograma se parece com ele.

# A área debaixo de uma reta inclinada

Qual é a chance de o pedido chegar na primeira meia hora? É a área debaixo de \\(p(x) = 2x\\), de 0 até 0,5. A região é um triângulo de base 0,5 e altura \\(p(0{,}5) = 1\\). Um triângulo desses é metade de um retângulo, então a área é \\(0{,}5 \\times 1 / 2 = 0{,}25\\). Um quarto dos pedidos.

O triângulo foi sorte. Quase toda densidade é curva, e para curva a geometria da escola não tem fórmula. O método que serve em todos os casos é o do histograma: cobrir a região com retângulos finos e somar as áreas.

## Quatro fatias

Vou testar o método na área total, de 0 a 1, que eu já sei que vale 1. Corte o intervalo em 4 fatias de largura 0,25. Em cada uma, levante um retângulo com a altura da reta na ponta direita da fatia:

| Fatia | Ponta direita \\(x\\) | Altura \\(2x\\) | Área: 0,25 × altura |
|---|---|---|---|
| 1 | 0,25 | 0,5 | 0,125 |
| 2 | 0,5 | 1 | 0,25 |
| 3 | 0,75 | 1,5 | 0,375 |
| 4 | 1 | 2 | 0,5 |

A soma é 1,25. Passou de 1 porque cada retângulo tem um canto acima da reta.

{{ result_chart(id="fatias", title="Fatias debaixo da reta", description="Figura interativa: a reta p(x) = 2x entre 0 e 1, coberta por retângulos. Com 4 fatias de largura 0,25, a soma das áreas é 1,25. Com 100 fatias, é 1,01. A área exata é 1.") }}

Aumente o número de fatias. Os cantos encolhem, e a soma desce para perto de 1.

## Muitas fatias

Para saber quanto ela desce, faça a conta com \\(n\\) fatias. Cada uma tem largura \\(1/n\\). A ponta direita da fatia \\(i\\) fica em \\(i/n\\), e a altura da reta ali é \\(2i/n\\). A área da fatia é largura vezes altura:

\\[
\\frac{1}{n} \\cdot \\frac{2i}{n} = \\frac{2i}{n^2}
\\]

Some as \\(n\\) fatias, com o \\(\\Sigma\\) da aula 5. O \\(2/n^2\\) aparece em todas as parcelas e sai para a frente:

\\[
\\sum\_{i=1}^{n} \\frac{2i}{n^2} = \\frac{2}{n^2} \\, (1 + 2 + \\cdots + n)
\\]

Falta a soma \\(1 + 2 + \\cdots + n\\). Escreva-a duas vezes, uma em cada ordem. Com \\(n = 4\\):

\\[
\\begin{array}{ccccccc}
1 & + & 2 & + & 3 & + & 4 \\\\
4 & + & 3 & + & 2 & + & 1
\\end{array}
\\]

Cada coluna soma 5, que é \\(n + 1\\). São 4 colunas, total 20. Isso é o dobro da soma, que portanto vale 10. Para qualquer \\(n\\), são \\(n\\) colunas de \\(n + 1\\):

\\[
1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}
\\]

Volte com isso para a soma das fatias:

\\[
\\frac{2}{n^2} \\cdot \\frac{n(n+1)}{2} = \\frac{n(n+1)}{n^2} = \\frac{n+1}{n} = 1 + \\frac{1}{n}
\\]

| Fatias \\(n\\) | 4 | 10 | 100 | 1.000 |
|---|---|---|---|---|
| Soma das áreas | 1,25 | 1,1 | 1,01 | 1,001 |

É a cena da aula 7, em que a velocidade média ia de 7 para 6,1 e 6,01. A sobra \\(1/n\\) fica tão pequena quanto você quiser, e o limite da soma é 1.

{{ lesson_video(name="fatias", title="Animação: retângulos cada vez mais finos debaixo da reta p(x) = 2x, e a soma das áreas chegando perto de 1", caption="Com 4 fatias a soma é 1,25. Com 100, é 1,01. O limite é a área exata, 1.") }}

## Parando antes

Repita a conta parando em um \\(x\\) qualquer, no lugar de 1. As \\(n\\) fatias têm largura \\(x/n\\). A ponta direita da fatia \\(i\\) fica em \\(ix/n\\), e a altura ali é \\(2ix/n\\):

\\[
\\sum\_{i=1}^{n} \\frac{x}{n} \\cdot \\frac{2ix}{n} = \\frac{2x^2}{n^2} \\cdot \\frac{n(n+1)}{2} = x^2 \\left(1 + \\frac{1}{n}\\right)
\\]

No limite, sobra \\(x^2\\). A área debaixo de \\(p(x) = 2x\\), de 0 até \\(x\\), é \\(x^2\\). Com \\(x = 0{,}5\\) dá 0,25, o valor do triângulo.

# O sinal de integral

O limite da soma das fatias tem símbolo próprio:

\\[
\\int\_{a}^{b} p(x) \\, dx
\\]

Lê-se "integral de \\(a\\) até \\(b\\) de \\(p\\) de \\(x\\), dê xis". Cada peça veio da soma:

- \\(\\int\\) é um S esticado, de soma. O \\(\\Sigma\\) soma uma lista, e o \\(\\int\\) soma fatias finas demais para listar.
- \\(a\\) e \\(b\\) são os **limites de integração**: onde a área começa e onde termina.
- \\(p(x)\\) é a altura da fatia que fica em \\(x\\).
- \\(dx\\) é a largura da fatia, o \\(\\Delta x\\) depois de encolher. É o mesmo \\(d\\) do \\(\\frac{dy}{dx}\\) da aula 7.

Então \\(p(x) \\, dx\\) é altura vezes largura, a área de uma fatia, e o \\(\\int\\) soma todas. As contas desta aula, na notação nova:

\\[
P(a \\leq X \\leq b) = \\int\_{a}^{b} p(x) \\, dx
\\qquad\\qquad
\\int\_{0}^{0{,}5} 2x \\, dx = 0{,}25
\\]

Uma função só serve de densidade se cumprir duas exigências: nunca ficar abaixo de zero e ter área total igual a 1.

# A derivada de trás para a frente

Chame de \\(F(x)\\) a área de 0 até \\(x\\). Na entrega, \\(F(x) = x^2\\). Derive com a regra da aula 8: \\(F^{\\prime}(x) = 2x\\). Saiu a densidade.

Não foi coincidência. Dê um empurrãozinho em \\(x\\), de tamanho \\(\\Delta x\\). A área ganha uma fatia fina, de largura \\(\\Delta x\\) e altura \\(p(x)\\):

\\[
\\Delta F \\approx p(x) \\cdot \\Delta x
\\]

Na aula 7, o empurrãozinho era \\(\\Delta F \\approx F^{\\prime}(x) \\cdot \\Delta x\\). As duas linhas só combinam se

\\[
F^{\\prime}(x) = p(x)
\\]

A área cresce na velocidade da altura da curva. Esse resultado é o **teorema fundamental do cálculo**. Ele troca a soma de fatias por uma pergunta sobre derivadas: qual função tem \\(p\\) como derivada? Achada a \\(F\\), a área de \\(a\\) até \\(b\\) é a área até \\(b\\) menos a área até \\(a\\):

\\[
\\int\_{a}^{b} p(x) \\, dx = F(b) - F(a)
\\]

A chance de o pedido chegar entre 0,5 e 0,8 hora:

\\[
\\int\_{0{,}5}^{0{,}8} 2x \\, dx = \\Big[ x^2 \\Big]\_{0{,}5}^{0{,}8} = 0{,}8^2 - 0{,}5^2 = 0{,}64 - 0{,}25 = 0{,}39
\\]

Os colchetes mandam calcular \\(x^2\\) no número de cima, depois no de baixo, e subtrair.

A tabela de derivadas da aula 8, lida da direita para a esquerda, vira uma tabela de integrais:

| A curva | Uma função com essa derivada | Conferindo |
|---|---|---|
| \\(1\\) | \\(x\\) | a reta \\(x\\) tem inclinação 1 |
| \\(x^n\\) | \\(\\frac{x^{n+1}}{n+1}\\) | o expoente \\(n + 1\\) desce e cancela a divisão (menos com \\(n = -1\\), que dividiria por zero) |
| \\(e^x\\) | \\(e^x\\) | a exponencial é a própria derivada |
| \\(e^{-x}\\) | \\(-e^{-x}\\) | regra da cadeia: \\(-e^{-x} \\cdot (-1) = e^{-x}\\) |

Como na derivação, um número que multiplica continua multiplicando, e uma soma se integra parcela por parcela.

Qualquer função com a derivada certa serve, mesmo que não seja a área contada a partir de 0. Duas funções com a mesma derivada só diferem por um número fixo, e ele some na subtração \\(F(b) - F(a)\\). Por isso \\(-e^{-x}\\) está na tabela, embora valha −1 em \\(x = 0\\).

Nem toda curva tem linha nessa tabela. A da aula 27, a mais famosa das densidades, não tem. Para ela as fatias voltam, feitas pelo computador.

# A função acumulada

A função \\(F(x)\\) responde "qual é a chance de \\(X\\) ficar abaixo de \\(x\\)?", e tem nome: **função de distribuição acumulada**. Em código e em papers ela aparece como CDF, de *cumulative distribution function*.

\\[
F(x) = P(X \\leq x)
\\]

Na entrega, \\(F(x) = x^2\\) para \\(x\\) de 0 a 1 hora. No ônibus, \\(F(x) = x/10\\) para \\(x\\) de 0 a 10 minutos, e a chance de esperar até 4 minutos é 0,4. Antes do trecho a acumulada vale 0, e depois dele, 1: a chance de esperar até 12 minutos é 1. Toda acumulada vai de 0 a 1 e nunca desce, porque não se perde área andando para a direita. Em algumas, como a da espera sem teto mais abaixo, o 1 só vem no limite. A densidade é a inclinação dela.

{{ result_chart(id="acumulada", title="A densidade e a acumulada", description="Figura interativa com dois gráficos. No de cima, a densidade da entrega, p(x) = 2x, com a área até 0,5 hora pintada. No de baixo, a acumulada x ao quadrado, que em 0,5 vale 0,25, a área pintada. A inclinação da acumulada nesse ponto é 1, a altura da densidade.") }}

Na entrega, a acumulada sobe devagar no começo, onde a densidade é baixa, e depressa no fim. No ônibus, a densidade é plana e a acumulada é uma reta.

# Média e variância com integral

Na aula 25, o valor esperado era cada valor vezes a chance dele, tudo somado. Com densidade, cada fatia tem um valor \\(x\\) e uma chance \\(p(x) \\, dx\\), e a soma vira integral:

\\[
\\mathbb{E}[X] = \\int x \\, p(x) \\, dx
\\]

Sem limites escritos, a integral cobre todos os valores possíveis. Na entrega, de 0 a 1:

\\[
\\mathbb{E}[X] = \\int\_{0}^{1} x \\cdot 2x \\, dx = \\int\_{0}^{1} 2x^2 \\, dx = \\Big[ \\frac{2x^3}{3} \\Big]\_{0}^{1} = \\frac{2}{3}
\\]

Dois terços de hora são 40 minutos. Passou de meia hora porque a densidade pesa mais no fim.

A variância sai pelo atalho da aula 25, \\(\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2\\). O valor esperado de \\(X^2\\) pesa \\(x^2\\) pela mesma densidade:

\\[
\\mathbb{E}[X^2] = \\int\_{0}^{1} x^2 \\cdot 2x \\, dx = \\int\_{0}^{1} 2x^3 \\, dx = \\Big[ \\frac{x^4}{2} \\Big]\_{0}^{1} = \\frac{1}{2}
\\]

\\[
\\operatorname{Var}(X) = \\frac{1}{2} - \\left(\\frac{2}{3}\\right)^2 = \\frac{9}{18} - \\frac{8}{18} = \\frac{1}{18} \\approx 0{,}056
\\]

O desvio padrão é \\(\\sigma = \\sqrt{1/18} \\approx 0{,}236\\) hora, uns 14 minutos.

# Uma espera sem teto

As mensagens chegam ao seu celular sem horário, em média uma por minuto. A espera até a próxima não tem limite: quase sempre é curta, e de vez em quando passa de 5 minutos. A densidade usada para esse tipo de espera é a exponencial da aula 4, descendo. Não vou deduzir de onde ela vem:

\\[
p(x) = e^{-x} \\quad \\text{para } x \\geq 0
\\]

A curva nunca encosta no eixo, e mesmo assim a área debaixo dela é finita. Até um ponto \\(b\\):

\\[
\\int\_{0}^{b} e^{-x} \\, dx = \\Big[ -e^{-x} \\Big]\_{0}^{b} = -e^{-b} - (-e^{0}) = 1 - e^{-b}
\\]

Com \\(b = 5\\), a área é 0,9933. Com \\(b = 10\\), é 0,99995. Quanto maior o \\(b\\), menor o \\(e^{-b}\\), e a área tende a 1. Escreve-se com o símbolo de infinito no limite de cima:

\\[
\\int\_{0}^{\\infty} e^{-x} \\, dx = 1
\\]

O \\(\\infty\\) não é um número. Ele avisa que \\(b\\) cresce sem parar e que o resultado é o limite. A chance de esperar mais de 3 minutos é o que falta para 1 na acumulada, que aqui é \\(F(x) = 1 - e^{-x}\\): \\(1 - F(3) = e^{-3} \\approx 0{,}05\\).

# No computador

As fatias cabem em poucas linhas de NumPy:

```python
import numpy as np

n = 1000
x = np.arange(1, n + 1) / n          # right end of each slice
print(np.sum(2 * x * (1 / n)))       # 1.0010000000000001
```

Para sortear tempos de entrega, o computador parte do que sabe fazer, que é sortear números entre 0 e 1 sem preferência por nenhum. A acumulada \\(F(x) = x^2\\) leva um tempo \\(x\\) à fração dos pedidos que chegam antes dele. Faça o caminho de volta: sorteie a fração \\(u\\) e ache o \\(x\\) com \\(F(x) = u\\), que é \\(x = \\sqrt{u}\\).

```python
rng = np.random.default_rng(0)
u = rng.random(100_000)              # uniform numbers between 0 and 1
x = np.sqrt(u)                       # undo F(x) = x^2

print(x.mean())                      # 0.6663..., close to 2/3
print(x.var())                       # 0.0555..., close to 1/18
print(np.mean(x <= 0.5))             # 0.25015
```

Funciona porque a chance de \\(u\\) cair abaixo de um número \\(c\\) entre 0 e 1 é o próprio \\(c\\). Pedir \\(\\sqrt{u} \\leq x\\) é o mesmo que pedir \\(u \\leq x^2\\), e a chance disso é \\(x^2\\), a acumulada da entrega.

As três últimas linhas acharam uma média, uma variância e uma chance sem integral nenhuma, só com a média de muitos sorteios. O nome disso é **Monte Carlo**. A aula 30 mostra quanto dá para confiar no resultado.

# Onde isso aparece em ML

Em papers, o valor esperado costuma vir com a distribuição pendurada embaixo:

\\[
\\mathbb{E}\_{x \\sim p}[f(x)] = \\int f(x) \\, p(x) \\, dx
\\]

É a média de \\(f\\), com a densidade \\(p\\) no papel dos pesos. Ninguém calcula essa integral quando \\(x\\) é uma imagem. A loss que o treino quer diminuir é um valor esperado desses, sobre todos os exemplos que poderiam existir, e o batch faz Monte Carlo: tira a média da loss em alguns exemplos sorteados.

Modelos que dão densidade a dados contínuos, como o brilho de um pixel ou uma amostra de áudio, trazem uma surpresa. Na aula 4, \\(-\\ln p\\) nunca era negativo, porque uma probabilidade não passa de 1. Uma densidade passa. No metrô, \\(p(x) = 2\\) e \\(\\ln 2 \\approx 0{,}69\\). Uma loss do tipo \\(-\\ln p(x)\\) pode ficar abaixo de zero sem que haja erro no código.

A densidade também depende da unidade. Medido em horas, o ônibus passa a cada \\(1/6\\) de hora, e a altura do retângulo vira 6. O ônibus é o mesmo, e a chance de cada trecho também. Com imagens acontece igual: se o pixel vai de 0 a 255 ou de 0 a 1, a log-densidade de cada pixel muda em \\(\\ln 255 \\approx 5{,}54\\). Comparar log-densidades de dois papers só faz sentido se os dois usam a mesma escala.

Por fim, a soma que tirava uma variável da tabela, na aula 24, vira integral quando a variável é contínua: \\(p(x) = \\int p(x, z) \\, dz\\), em que \\(p(x, z)\\) é a densidade conjunta, uma superfície com volume 1 no lugar de uma curva com área 1. A aula 33 depende dessa linha.

# Onde as pessoas tropeçam

O erro mais comum é ler \\(p(x)\\) como chance. Na entrega, \\(p(0{,}9) = 1{,}8\\), e isso não é chance de nada. A chance está na área: um trecho de largura 0,01 em volta de 0,9 recebe \\(1{,}8 \\times 0{,}01 = 0{,}018\\).

O segundo é esquecer a largura. Somar só as alturas \\(2i/n\\) dá 5 com 4 fatias e 101 com 100 fatias, um número que cresce sem parar. O \\(dx\\) faz parte da conta.

O terceiro é perder tempo com \\(<\\) e \\(\\leq\\). Em uma variável contínua, \\(P(X < 4)\\) e \\(P(X \\leq 4)\\) são iguais, porque o ponto 4 sozinho tem chance zero. Em um dado, a diferença existe.

O último é concluir que chance zero quer dizer impossível. Toda espera exata tem chance zero, e alguma espera acontece. Zero é a área de um trecho sem largura.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| variável aleatória contínua | pode cair em qualquer ponto de um intervalo |
| densidade \\(p(x)\\) | altura da curva; a chance de um trecho é a área em cima dele |
| uniforme | densidade plana, igual em todo o intervalo |
| \\(\\int\_{a}^{b} p(x) \\, dx\\) | integral: a área de \\(a\\) até \\(b\\), limite da soma das fatias |
| \\(F^{\\prime}(x) = p(x)\\) | a derivada da área é a altura da curva |
| \\(\\int\_{a}^{b} p(x) \\, dx = F(b) - F(a)\\) | integral calculada com uma função cuja derivada é \\(p\\) |
| \\(F(x) = P(X \\leq x)\\) | função de distribuição acumulada (CDF) |
| \\(\\mathbb{E}[X] = \\int x \\, p(x) \\, dx\\) | valor esperado de uma variável contínua |
| \\(1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}\\) | soma dos \\(n\\) primeiros inteiros |
| Monte Carlo | trocar uma integral pela média de muitos sorteios |

# Exercícios

**1.** O ônibus passa de 10 em 10 minutos e você chega ao acaso. Qual é a chance de esperar a) mais de 7 minutos, b) entre 2,5 e 4 minutos, c) exatamente 2,5 minutos?

{% solution() %}
a) O trecho vai de 7 a 10 e tem largura 3: \\(3 \\times 0{,}1 = 0{,}3\\).

b) A largura é 1,5: \\(1{,}5 \\times 0{,}1 = 0{,}15\\).

c) Zero. O trecho não tem largura.
{% end %}

**2.** Meça a espera do mesmo ônibus em horas. Qual é a altura da densidade? Refaça a chance de esperar entre 4 e 6 minutos.

{% solution() %}
Dez minutos são \\(1/6\\) de hora. A altura precisa ser 6, porque \\(\\frac{1}{6} \\times 6 = 1\\).

O trecho de 4 a 6 minutos tem 2 minutos de largura, que são \\(2/60 = 1/30\\) de hora:

\\[
\\frac{1}{30} \\times 6 = \\frac{6}{30} = 0{,}2
\\]

A densidade mudou de 0,1 para 6, e a chance continuou 0,2.
{% end %}

**3.** Refaça as fatias de \\(p(x) = 2x\\) entre 0 e 1 com 5 fatias, usando a altura da reta na ponta esquerda de cada fatia. A soma fica acima ou abaixo de 1?

{% solution() %}
A largura é 0,2. As pontas esquerdas ficam em 0; 0,2; 0,4; 0,6 e 0,8, e as alturas são 0; 0,4; 0,8; 1,2 e 1,6.

\\[
0{,}2 \\times (0 + 0{,}4 + 0{,}8 + 1{,}2 + 1{,}6) = 0{,}2 \\times 4 = 0{,}8
\\]

Abaixo de 1, porque agora cada retângulo fica inteiro debaixo da reta. Com a ponta direita, a soma seria \\(1 + \\frac{1}{5} = 1{,}2\\). A área exata está entre as duas.
{% end %}

**4.** Calcule: a) \\(\\int\_{0}^{3} x^2 \\, dx\\), b) \\(\\int\_{1}^{2} 2x \\, dx\\), c) a chance de a próxima mensagem demorar entre 1 e 2 minutos, com \\(p(x) = e^{-x}\\).

{% solution() %}
a) \\(\\Big[ \\frac{x^3}{3} \\Big]\_{0}^{3} = \\frac{27}{3} - 0 = 9\\)

b) \\(\\Big[ x^2 \\Big]\_{1}^{2} = 4 - 1 = 3\\)

c) \\(\\Big[ -e^{-x} \\Big]\_{1}^{2} = -e^{-2} + e^{-1} \\approx -0{,}135 + 0{,}368 = 0{,}233\\)
{% end %}

**5.** Na entrega, a acumulada é \\(F(x) = x^2\\). a) Qual é a chance de o pedido chegar nos últimos 6 minutos? b) Em quanto tempo metade dos pedidos já chegou?

{% solution() %}
a) Seis minutos são 0,1 hora, então a pergunta é a chance de \\(X\\) passar de 0,9. É o que falta para 1 na acumulada:

\\[
1 - F(0{,}9) = 1 - 0{,}81 = 0{,}19
\\]

b) Procuro o \\(x\\) com \\(F(x) = 0{,}5\\):

\\[
x^2 = 0{,}5 \\quad \\Rightarrow \\quad x = \\sqrt{0{,}5} \\approx 0{,}707
\\]

Uns 42 minutos. Esse ponto se chama mediana, e não coincide com a média, que deu 40 minutos.
{% end %}

**6.** A função \\(p(x) = 3x^2\\), para \\(x\\) entre 0 e 1, serve de densidade? Ache a acumulada, a chance de \\(X \\leq 0{,}5\\) e o valor esperado.

{% solution() %}
Ela nunca é negativa, e a área total é

\\[
\\int\_{0}^{1} 3x^2 \\, dx = \\Big[ x^3 \\Big]\_{0}^{1} = 1
\\]

Serve. A acumulada é \\(F(x) = x^3\\), e \\(P(X \\leq 0{,}5) = 0{,}5^3 = 0{,}125\\).

\\[
\\mathbb{E}[X] = \\int\_{0}^{1} x \\cdot 3x^2 \\, dx = \\int\_{0}^{1} 3x^3 \\, dx = \\Big[ \\frac{3x^4}{4} \\Big]\_{0}^{1} = \\frac{3}{4}
\\]
{% end %}

**7.** Um modelo devolve \\(\\ln p(x) = 1{,}2\\) para um ponto \\(x\\). Um colega diz que há um bug, porque "log de probabilidade nunca é positivo". Quem tem razão?

{% solution() %}
Se \\(x\\) é contínuo, o modelo pode estar certo. O \\(p(x)\\) é uma densidade, e \\(e^{1{,}2} \\approx 3{,}32\\) é uma altura possível. Uma densidade uniforme entre 0 e 0,3 tem altura \\(1 / 0{,}3 \\approx 3{,}33\\), com logaritmo perto de 1,2.

O colega teria razão se \\(x\\) viesse de uma lista de valores, como os tokens de um vocabulário. Aí \\(p(x)\\) é uma probabilidade e não passa de 1.
{% end %}

**8.** A curva \\(e^{-x^2/2}\\) não tem linha na tabela de integrais. Calcule com fatias, no computador, a área debaixo dela entre −5 e 5, e compare com \\(\\sqrt{2\\pi}\\).

{% solution() %}
```python
import numpy as np

n = 10_000
width = 10 / n
x = -5 + width * np.arange(1, n + 1)        # right end of each slice
print(np.sum(np.exp(-x**2 / 2) * width))    # 2.5066268...
print(np.sqrt(2 * np.pi))                   # 2.5066282...
```

Os dois números concordam até a quinta casa decimal. Fora do trecho de −5 a 5 a curva está quase encostada no eixo, e o que falta de área é minúsculo.

Dividida por \\(\\sqrt{2\\pi}\\), essa curva passa a ter área 1 e vira uma densidade. É a curva do sino da aula 27.
{% end %}
