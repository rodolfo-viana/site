+++
title = "Contar chances"
description = "Com dois dados, sair 7 é seis vezes mais fácil do que sair 12. Contar casos leva às distribuições que um classificador devolve."
date = "2026-12-24"
weight = 23
slug = "contar-chances"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-chances"
math = true
toc = true
+++

# Dois dados

Em vários jogos de tabuleiro você joga dois dados e anda a soma. Quem já jogou sabe que o 7 sai toda hora e o 12 quase nunca. Dá para saber quanto mais sem jogar nenhuma vez: basta escrever tudo o que pode acontecer.

O primeiro dado tem 6 resultados e, para cada um deles, o segundo tem outros 6. São \\(6 \\cdot 6 = 36\\) combinações. Na tabela, a linha é o primeiro dado, a coluna é o segundo, e cada casa traz a soma:

| | **1** | **2** | **3** | **4** | **5** | **6** |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

O 7 aparece 6 vezes, na diagonal. O 12 aparece uma vez, no canto, porque exige 6 nos dois dados. Se os dados são honestos, nenhuma das 36 casas tem motivo para sair mais do que outra. Então o 7 é seis vezes mais fácil do que o 12.

Um detalhe sustenta a conta inteira: "1 e depois 6" e "6 e depois 1" são casas diferentes, mesmo dando a mesma soma. Imagine um dado vermelho e um azul.

# Evento e probabilidade

Agora os nomes. Cada casa da tabela é um **resultado**, e o conjunto de todos os resultados é o **espaço amostral**, que aqui tem 36 elementos. Já "a soma é 7" junta 6 resultados de uma vez. Um conjunto de resultados se chama **evento**.

Quando todos os resultados têm a mesma chance, a **probabilidade** de um evento é a fração dos resultados que caem nele:

\\[
\\begin{aligned}
& P(\\text{evento}) \\\\[4pt]
& \\quad = \\frac{\\text{resultados em que o evento acontece}}{\\text{total de resultados}}
\\end{aligned}
\\]

Para os dados:

\\[
\\begin{aligned}
P(\\text{soma} = 7) &= \\frac{6}{36} = \\frac{1}{6} \\approx 0{,}167 \\\\[8pt]
P(\\text{soma} = 12) &= \\frac{1}{36} \\approx 0{,}028
\\end{aligned}
\\]

Lê-se "probabilidade de a soma ser 7". Esse número nunca sai do intervalo de 0 a 1. "A soma é 13" não acontece em nenhuma casa e tem probabilidade \\(0/36 = 0\\). "A soma é pelo menos 2" acontece em todas e tem \\(36/36 = 1\\).

Na figura, escolha o evento A e conte as casas pintadas. Deixe o B em "nenhum" por enquanto.

{{ result_chart(id="dados", title="As 36 combinações de dois dados e os eventos", description="Figura interativa: as 36 combinações de dois dados. Com A em soma 7, 6 casas ficam pintadas: 6/36, cerca de 0,167. Com A em dados iguais e B em soma pelo menos 10, há 6 casas em cada evento, 2 nos dois e 10 ao todo.") }}

## Não, ou, e

A primeira operação com eventos é o "não". Os dados saem iguais em 6 casas, as da outra diagonal, e diferentes nas \\(36 - 6 = 30\\) que sobram. Em geral, \\(P(\\text{não } A) = 1 - P(A)\\). O evento "não A" se chama **complemento** de A.

A segunda é o "ou". Chame de A o evento "os dados saem iguais" e de B o evento "a soma é pelo menos 10". Cada um tem 6 casas. Escolha os dois na figura e conte as casas marcadas: são 10, e não 12. As casas (5, 5) e (6, 6) pertencem aos dois eventos, e somar 6 + 6 conta cada uma delas duas vezes. Desconte a repetição:

\\[
\\begin{aligned}
P(A \\text{ ou } B) &= P(A) + P(B) - P(A \\text{ e } B) \\\\[4pt]
&= \\frac{6}{36} + \\frac{6}{36} - \\frac{2}{36} \\\\[4pt]
&= \\frac{10}{36} \\approx 0{,}278
\\end{aligned}
\\]

Esse "ou" inclui o caso em que os dois acontecem. Quando os eventos não têm casa em comum, não há o que descontar: \\(P(\\text{soma 7 ou soma 12}) = 6/36 + 1/36 = 7/36\\).

A terceira é o "e", a sobreposição que acabou de aparecer. Aqui, \\(P(A \\text{ e } B) = 2/36 \\approx 0{,}056\\). Nos papers, "A e B" costuma vir escrito com vírgula, \\(P(A, B)\\).

# Contar ou observar

Contar casos só funciona quando os casos têm a mesma chance. "Amanhã chove ou não chove, então a probabilidade é 1/2" conta dois casos que ninguém garantiu que pesam igual.

Sem casos de mesma chance, o caminho é observar. Uma tachinha jogada na mesa cai de ponta para cima ou deitada, e nada na forma dela sugere metade para cada lado. Jogue 1.000 vezes e anote. Se ela cair de ponta para cima 620 vezes (número inventado), a **frequência** foi \\(620/1.000 = 0{,}62\\): as vezes em que aconteceu, divididas pelo número de tentativas.

As duas ideias se encontram no longo prazo. Repetindo muitas vezes, a frequência chega perto da probabilidade. A figura joga os dois dados por você e compara o que saiu com o que a contagem das casas previa.

{{ result_chart(id="frequencia", title="Frequência observada e probabilidade contada", description="Figura interativa: frequência de cada soma em 36, 360, 3.600 ou 36.000 jogadas simuladas, ao lado da probabilidade contada. Em 36 jogadas o 7 saiu 5 vezes. Em 36.000 saiu 6.083 vezes, frequência 0,169, perto de 6/36.") }}

Em 36 jogadas, o 7 saiu 5 vezes, o 12 nenhuma, e a soma mais frequente foi o 6. Em 36.000, o 7 saiu 6.083 vezes, frequência 0,169, perto de \\(6/36 \\approx 0{,}167\\), e o 12 saiu 1.034 vezes, frequência 0,029, perto de \\(1/36 \\approx 0{,}028\\). Aperte "Outra rodada" algumas vezes com 36 jogadas e veja as barras mudarem de formato. Com 36.000 elas quase não saem do lugar.

A probabilidade descreve o longo prazo e promete pouco sobre o curto. \\(P = 1/6\\) não diz que em 6 jogadas sai um 7. Diz que em muitas jogadas a fração de 7 fica perto de um sexto.

Em machine learning, quase toda probabilidade chega por esse segundo caminho. A acurácia de um modelo que acerta 170 de 200 exemplos de teste, \\(170/200 = 0{,}85\\), é uma frequência. O quanto confiar nela é assunto da aula 30.

# Variável aleatória e distribuição

"A soma" pega um resultado e devolve um número: do resultado (3, 4) sai 7. É uma função, no sentido da aula 1. Uma função que dá um número a cada resultado se chama **variável aleatória**, nome complicado para uma ideia simples. O costume é usar letra maiúscula, \\(X\\), para a variável, e minúscula, \\(x\\), para um valor que ela pode assumir. \\(P(X = 7)\\) lê-se "probabilidade de X valer 7".

Agora junte as casas da tabela pelo valor da soma. A animação faz isso.

{{ lesson_video(name="dois-dados", title="Animação: as 36 combinações de dois dados são empilhadas pela soma", caption="As 36 casas da tabela se empilham pela soma. A pilha do 7 tem 6 casas e a do 12 tem 1.") }}

Do 2 ao 12, as pilhas têm 1, 2, 3, 4, 5, 6, 5, 4, 3, 2 e 1 casas. Dividindo cada contagem por 36, você tem a **distribuição** de \\(X\\): a probabilidade de cada valor. Ela diz como a probabilidade total, que vale 1, se distribui entre os valores. As contagens somam 36, então as probabilidades somam \\(36/36 = 1\\). Toda distribuição soma 1, porque algum valor tem de sair. (Quando os valores não cabem em uma lista, como um tempo de espera, a soma vira área. É o assunto da aula 26.)

Os papers escrevem a distribuição com um \\(p\\) minúsculo: \\(p(x)\\) é a probabilidade de a variável valer \\(x\\). Aqui, \\(p(7) = 6/36\\). A frase "soma 1" fica assim, com o somatório da aula 5 percorrendo todos os valores:

\\[
\\sum\_{x} p(x) = 1
\\]

Tirar um valor de acordo com a distribuição se chama **sortear**, ou amostrar. O símbolo é um til: \\(x \\sim p\\) lê-se "x é sorteado de p". Jogar os dois dados e somar é sortear dessa distribuição.

# Bernoulli e categórica

Duas distribuições têm nome e aparecem em quase todo paper.

A mais simples tem só dois valores, 1 e 0, para "deu" e "não deu". Serve para um lançamento de moeda, com 1 para cara, ou para "saiu 6 no dado". Se o 1 tem probabilidade \\(p\\), o 0 fica com \\(1 - p\\), pelo complemento. É a distribuição de **Bernoulli**, e escreve-se \\(X \\sim \\text{Bernoulli}(p)\\). Para a moeda, \\(p = 0{,}5\\). Para o 6 no dado, \\(p = 1/6\\).

Com mais de dois valores, a distribuição é **categórica**: uma probabilidade por categoria, somando 1. Um dado é uma categórica com seis valores de 1/6. Você já fabricou outras na aula 6, porque é isso que a softmax devolve. As notas 2, 1 e −1 viraram 0,705 para gato, 0,259 para cachorro e 0,035 para pato (arredondados, somam 0,999). A saída de um classificador é uma categórica sobre as classes. A de um modelo de linguagem é uma categórica sobre o vocabulário inteiro, com dezenas de milhares de entradas, e gerar texto é sortear dela uma palavra por vez.

No computador, sortear é uma linha:

```python
import numpy as np

rng = np.random.default_rng(0)           # fixed seed: same draws on every run
z = np.array([2.0, 1.0, -1.0])           # scores from lesson 6
p = np.exp(z) / np.exp(z).sum()          # softmax: 0.705, 0.259, 0.035
draws = rng.choice(3, size=1000, p=p)    # 0 cat, 1 dog, 2 duck
print(np.bincount(draws) / 1000)         # [0.681 0.283 0.036]
```

Em 1.000 sorteios, gato saiu 681 vezes, cachorro 283 e pato 36: frequências perto das probabilidades, sem coincidir com elas. O 0 em `default_rng(0)` é o seed, que faz o programa sortear os mesmos números toda vez que roda.

# Independência

A aula 4 afirmou, sem explicar, que a probabilidade de várias coisas independentes acontecerem juntas é o produto das probabilidades. A tabela dos dados mostra o motivo.

Quero 6 no primeiro dado e 6 no segundo. Das 36 casas, um sexto tem 6 no primeiro dado: é a última linha, com 6 casas. Dessas 6, um sexto tem 6 no segundo: 1 casa. Um sexto de um sexto:

\\[
\\begin{aligned}
& P(\\text{6 no primeiro e 6 no segundo}) \\\\[4pt]
& \\quad = \\frac{1}{6} \\cdot \\frac{1}{6} = \\frac{1}{36}
\\end{aligned}
\\]

A conta funciona porque o segundo dado não quer saber do primeiro. Em qualquer linha da tabela, o 6 do segundo dado ocupa a mesma fração, um sexto. Dois eventos são **independentes** quando saber que um aconteceu não muda a probabilidade do outro. Para eles, e só para eles:

\\[
P(A \\text{ e } B) = P(A) \\cdot P(B)
\\]

Compare com um par que não é independente. "Dados iguais" e "soma pelo menos 10" têm probabilidade 6/36 cada. O produto daria \\(1/36\\), mas a contagem deu \\(2/36\\). A fórmula errou porque um evento informa sobre o outro: das 6 casas com soma pelo menos 10, duas têm dados iguais, um terço em vez de um sexto. A próxima aula cuida desses casos.

Fora dos dados, independência é uma suposição sobre o mundo, e convém desconfiar dela. Duas palavras seguidas de uma frase não são independentes: depois de "bom", a palavra "dia" aparece muito mais do que no resto dos textos.

## Por que o logaritmo

Multiplicar muitas probabilidades dá números minúsculos. A chance de dez dados darem 6 é \\((1/6)^{10}\\), perto de 0,0000000165, e o texto de 400 palavras da aula 4 chegava a \\(10^{-400}\\), que o computador arredonda para zero. A saída foi o logaritmo, que transforma produto em soma. Para os dez dados, \\(10 \\cdot \\ln(1/6) \\approx 10 \\cdot (-1{,}792) = -17{,}92\\), um número de tamanho normal.

É por isso que as losses somam \\(-\\ln p\\) exemplo por exemplo, como na cross-entropy da aula 5. Por trás da soma há um produto de probabilidades e a suposição de que os exemplos são independentes. Entre as palavras de uma mesma frase o produto vale por outro motivo, sem essa suposição, e a aula 24 mostra qual.

## Pelo menos um

Qual é a probabilidade de sair pelo menos um 6 em dois dados? A tentação é somar \\(1/6 + 1/6 = 2/6\\). Com 7 dados, a mesma conta daria \\(7/6\\), mais do que 1, e aí o defeito aparece: ela não desconta a sobreposição.

O atalho é o complemento. "Pelo menos um 6" é o contrário de "nenhum 6", e "nenhum 6" é um "e" de dois eventos independentes, sem 6 no primeiro e sem 6 no segundo:

\\[
\\begin{aligned}
P(\\text{pelo menos um 6}) &= 1 - \\frac{5}{6} \\cdot \\frac{5}{6} \\\\[4pt]
&= 1 - \\frac{25}{36} \\\\[4pt]
&= \\frac{11}{36} \\approx 0{,}306
\\end{aligned}
\\]

A primeira figura confirma: com A em "1º dado 6" e B em "2º dado 6", são 11 casas. Com 4 dados já não dá para desenhar a tabela, e a conta continua a mesma: \\(1 - (5/6)^4 \\approx 0{,}518\\).

# A binomial

Jogue uma moeda 3 vezes e conte as caras. Cada lançamento tem 2 resultados, então há \\(2 \\cdot 2 \\cdot 2 = 8\\) sequências, todas com probabilidade \\(\\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{8}\\). Com C para cara e K para coroa:

| Caras | Sequências | Quantas | Probabilidade |
|:-:|:-:|:-:|:-:|
| 0 | KKK | 1 | 1/8 |
| 1 | CKK, KCK, KKC | 3 | 3/8 |
| 2 | CCK, CKC, KCC | 3 | 3/8 |
| 3 | CCC | 1 | 1/8 |

Com 5 lançamentos são \\(2^5 = 32\\) sequências, e listar cansa. Para saber quantas têm exatamente 2 caras, conte os jeitos de escolher em quais lançamentos as caras caem. A primeira cara pode ocupar qualquer uma das 5 posições, e a segunda, uma das 4 que sobram: \\(5 \\cdot 4 = 20\\). Só que "posições 1 e 3" e "posições 3 e 1" são a mesma sequência, CKCKK, contada duas vezes. Dividindo por 2, são 10.

Esse número se escreve \\(\\binom{5}{2}\\) e lê-se "5 escolhe 2": de quantas maneiras dá para escolher 2 coisas entre 5, sem ligar para a ordem. Em geral, em cima vão \\(k\\) fatores descendo a partir de \\(n\\), e embaixo, \\(k\\) fatores descendo até 1, que descontam as ordens repetidas:

\\[
\\begin{aligned}
\\binom{n}{k} &= \\frac{n \\cdot (n-1) \\cdots (n-k+1)}{k \\cdot (k-1) \\cdots 1} \\\\[8pt]
\\binom{5}{2} &= \\frac{5 \\cdot 4}{2 \\cdot 1} = 10
\\end{aligned}
\\]

A probabilidade de exatamente 2 caras em 5 lançamentos é, então, \\(10/32 = 0{,}3125\\).

Quando os dois lados não têm a mesma chance, as sequências deixam de ser igualmente prováveis, e contar casos não basta. A independência resolve. Imagine um modelo que acerta cada pergunta com probabilidade 0,8, e 5 perguntas independentes. Uma sequência específica com 4 acertos e 1 erro, como "acerta, acerta, erra, acerta, acerta", tem probabilidade \\(0{,}8^4 \\cdot 0{,}2 = 0{,}08192\\). Há \\(\\binom{5}{4} = 5\\) sequências desse tipo, uma para cada posição do erro. Duas delas nunca acontecem juntas, então as probabilidades se somam:

\\[
P(\\text{4 acertos em 5}) = 5 \\cdot 0{,}8^4 \\cdot 0{,}2 = 0{,}4096
\\]

A forma geral é a distribuição **binomial**: o número de sucessos em \\(n\\) tentativas independentes, cada uma com probabilidade \\(p\\) de dar certo.

\\[
P(X = k) = \\binom{n}{k} \\, p^k \\, (1 - p)^{n - k}
\\]

Leia da direita para a esquerda: \\((1 - p)^{n - k}\\) é a probabilidade das \\(n - k\\) falhas, \\(p^k\\) é a dos \\(k\\) sucessos, e \\(\\binom{n}{k}\\) conta em quantas ordens isso pode acontecer. Uma Bernoulli é uma binomial com \\(n = 1\\).

{{ result_chart(id="binomial", title="A distribuição binomial", description="Figura interativa: probabilidade de cada número de sucessos, com controles para n, p e k. Com n = 5, p = 0,5 e k = 2, há 10 sequências, cada uma com probabilidade 0,03125, e a barra vale 0,3125. Com p = 0,8 e k = 5, vale cerca de 0,328.") }}

Com \\(p = 0{,}5\\) as barras são simétricas. Leve \\(p\\) para 0,8 e o monte anda para a direita. Ponha \\(k\\) em 5: acertar tudo tem probabilidade \\(0{,}8^5 \\approx 0{,}328\\). Um modelo de 80% gabarita uma prova de 5 perguntas uma vez em cada três. Provas curtas dizem pouco.

# Onde isso aparece em machine learning

A saída de um modelo você já viu: uma categórica, de onde o texto sai por sorteios seguidos. Outro lugar é o **dropout**. Durante o treino, ele desliga neurônios ao acaso para que a rede não dependa demais de nenhum. Para cada neurônio sorteia-se uma Bernoulli: 1 mantém, 0 zera. A lista de zeros e uns é a máscara.

```python
import numpy as np

rng = np.random.default_rng(0)
h = np.array([2.0, 0.5, 1.0, 3.0, 1.5, 0.0, 2.5, 1.0])   # outputs of 8 neurons
mask = rng.random(8) < 0.8        # eight Bernoulli(0.8) draws
print(mask.astype(int))           # [1 1 1 1 0 0 1 1]
print(h * mask / 0.8)             # [2.5 0.625 1.25 3.75 0. 0. 3.125 1.25]
```

`rng.random(8)` sorteia 8 números entre 0 e 1, e cada um fica abaixo de 0,8 com probabilidade 0,8. Desta vez, 6 dos 8 neurônios ficaram ligados. O número de sobreviventes segue uma binomial com \\(n = 8\\) e \\(p = 0{,}8\\). A divisão por 0,8 compensa os que saíram, e a conta que a justifica usa a média da aula 25.

O dropout vem de Srivastava, Hinton, Krizhevsky, Sutskever e Salakhutdinov, 2014, "Dropout: A Simple Way to Prevent Neural Networks from Overfitting", Journal of Machine Learning Research. Dois avisos de leitura. No paper, \\(p\\) é a probabilidade de manter o neurônio, e no PyTorch o \\(p\\) de `Dropout(p)` é a probabilidade de zerar. E o paper não divide no treino: multiplica os pesos por \\(p\\) na hora do uso. As bibliotecas fazem como o código acima, dividem no treino e não mexem em nada no uso.

# Onde as pessoas tropeçam

O erro mais comum é contar casos que não têm a mesma chance. A soma de dois dados tem 11 valores, de 2 a 12, e o 7 não tem probabilidade 1/11. O conserto é descer até casos de mesma chance, as 36 casas, lembrando que (1, 6) e (6, 1) são casas diferentes.

O segundo é somar probabilidades no "ou" sem descontar a sobreposição. Um teste rápido: se a soma passou de 1, alguma coisa foi contada duas vezes.

O terceiro é multiplicar sem independência. \\(P(A) \\cdot P(B)\\) deu 1/36 para "dados iguais e soma pelo menos 10", e a resposta certa era 2/36. Dois eventos possíveis que nunca acontecem juntos também não são independentes: para "soma 7" e "soma 12", o produto dá \\(6/36 \\cdot 1/36\\), e a chance de os dois saírem é zero.

O último é achar que a moeda tem memória. Depois de 5 caras seguidas, muita gente sente que a sexta jogada "deve" uma coroa. As sequências CCCCCC e CCCCCK têm a mesma probabilidade, \\(0{,}5^6 = 1/64\\), e a sexta jogada continua meio a meio. É a falácia do apostador. O longo prazo se cumpre por diluição, sem compensar nada: se as 1.000 jogadas seguintes derem 500 caras, o total fica em 505 em 1.005, frequência 0,5025. As 5 caras de vantagem continuam lá, pequenas perto do resto.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| espaço amostral | todos os resultados possíveis (36 para dois dados) |
| evento | um conjunto de resultados, como "a soma é 7" |
| \\(P(A)\\) | probabilidade de A, de 0 a 1; com casos de mesma chance, casos de A ÷ total |
| \\(1 - P(A)\\) | probabilidade de "não A", o complemento |
| \\(P(A \\text{ ou } B)\\) | \\(P(A) + P(B) - P(A \\text{ e } B)\\) |
| \\(P(A \\text{ e } B)\\) ou \\(P(A, B)\\) | os dois acontecem; vale \\(P(A) \\cdot P(B)\\) só com independência |
| frequência | vezes em que aconteceu ÷ tentativas |
| variável aleatória \\(X\\) | função que dá um número a cada resultado |
| distribuição \\(p(x)\\) | a probabilidade de cada valor; soma 1 |
| \\(x \\sim p\\) | x é sorteado da distribuição p |
| Bernoulli(\\(p\\)) | 1 com probabilidade \\(p\\), 0 com \\(1 - p\\) |
| categórica | uma probabilidade por categoria; a saída da softmax |
| \\(\\binom{n}{k}\\) | maneiras de escolher \\(k\\) entre \\(n\\), sem ordem |
| binomial | sucessos em \\(n\\) tentativas independentes: \\(\\binom{n}{k} p^k (1 - p)^{n - k}\\) |

# Exercícios

**1.** Com dois dados, calcule a probabilidade de a soma ser: a) igual a 5, b) no máximo 4.

{% solution() %}
a) As casas com soma 5 são (1, 4), (2, 3), (3, 2) e (4, 1). São 4, então \\(P = 4/36 \\approx 0{,}111\\).

b) Soma 2 tem 1 casa, soma 3 tem 2 e soma 4 tem 3. Esses eventos não se sobrepõem, então somo: \\(1 + 2 + 3 = 6\\) casas, e \\(P = 6/36 \\approx 0{,}167\\).
{% end %}

**2.** Com dois dados, qual é a probabilidade de sair pelo menos um número par?

{% solution() %}
Pelo complemento. "Nenhum par" quer dizer ímpar no primeiro e ímpar no segundo, e os dados são independentes:

\\[
\\begin{aligned}
P(\\text{nenhum par}) &= \\frac{3}{6} \\cdot \\frac{3}{6} = \\frac{9}{36} \\\\[8pt]
P(\\text{pelo menos um par}) &= 1 - \\frac{9}{36} \\\\[4pt]
&= \\frac{27}{36} = 0{,}75
\\end{aligned}
\\]
{% end %}

**3.** A é "a soma é par" e B é "a soma é pelo menos 10". Conte as casas de A, de B e de "A e B". Depois calcule \\(P(A \\text{ ou } B)\\).

{% solution() %}
Somas pares: 2, 4, 6, 8, 10 e 12, com \\(1 + 3 + 5 + 5 + 3 + 1 = 18\\) casas. Soma pelo menos 10: \\(3 + 2 + 1 = 6\\) casas. Nos dois eventos ficam as somas 10 e 12, com \\(3 + 1 = 4\\) casas.

\\[
\\begin{aligned}
P(A \\text{ ou } B) &= \\frac{18}{36} + \\frac{6}{36} - \\frac{4}{36} \\\\[4pt]
&= \\frac{20}{36} \\approx 0{,}556
\\end{aligned}
\\]
{% end %}

**4.** Use a tabela para decidir se os eventos são independentes: a) "a soma é 7" e "o segundo dado é 6", b) "a soma é 12" e "o segundo dado é 6".

{% solution() %}
a) Cada evento tem probabilidade \\(6/36\\), e o produto é \\(1/36\\). Os dois acontecem juntos só na casa (1, 6), com probabilidade \\(1/36\\). Igual ao produto: são independentes.

b) As probabilidades são \\(1/36\\) e \\(6/36\\), e o produto é \\(1/216\\). Os dois acontecem juntos na casa (6, 6), com probabilidade \\(1/36\\). Diferente do produto: não são independentes. Saber que o segundo dado deu 6 deixa a soma 12 bem mais provável.
{% end %}

**5.** Uma moeda honesta é jogada 4 vezes. Calcule a probabilidade de: a) exatamente 2 caras, b) pelo menos 1 cara.

{% solution() %}
a) São \\(2^4 = 16\\) sequências de mesma chance. As que têm 2 caras são \\(\\binom{4}{2} = \\frac{4 \\cdot 3}{2 \\cdot 1} = 6\\): CCKK, CKCK, CKKC, KCCK, KCKC e KKCC. Então \\(P = 6/16 = 0{,}375\\).

b) Pelo complemento. Só KKKK não tem cara: \\(P = 1 - 1/16 = 15/16 = 0{,}9375\\).
{% end %}

**6.** Um classificador devolve 0,705 para gato, 0,259 para cachorro e 0,035 para pato. Qual é a probabilidade de não sair nenhum pato em 10 sorteios independentes dessa distribuição?

{% solution() %}
Cada sorteio escapa do pato com probabilidade \\(1 - 0{,}035 = 0{,}965\\). Dez seguidos: \\(0{,}965^{10} \\approx 0{,}70\\). Em 70% das vezes, 10 sorteios não mostram a classe rara.
{% end %}

**7.** Um agente executa uma tarefa de 100 passos e acerta cada passo com probabilidade 0,99. Supondo passos independentes, qual é a probabilidade de acertar todos? Faça a conta também com logaritmo.

{% solution() %}
Direto: \\(0{,}99^{100} \\approx 0{,}366\\). Com logaritmo: \\(100 \\cdot \\ln(0{,}99) \\approx 100 \\cdot (-0{,}01005) = -1{,}005\\), e \\(e^{-1{,}005} \\approx 0{,}366\\). Com 99% de acerto por passo, a tarefa termina sem erro em pouco mais de um terço das vezes. A independência é duvidosa, porque um erro no começo costuma bagunçar os passos seguintes.
{% end %}

**8.** Você joga os dois dados sem olhar, e alguém avisa: "a soma deu pelo menos 10". Quantas casas continuam possíveis? Em quantas delas os dados são iguais? Compare com a probabilidade de dados iguais antes do aviso.

{% solution() %}
Sobram as 6 casas com soma pelo menos 10: (4, 6), (5, 5), (5, 6), (6, 4), (6, 5) e (6, 6). Os dados são iguais em 2 delas, e a probabilidade de dados iguais passa a ser \\(2/6 = 1/3\\).

Antes do aviso era \\(6/36 = 1/6\\). A informação cortou o espaço amostral de 36 para 6 casas, e a probabilidade dobrou. É a probabilidade condicional, assunto da próxima aula.
{% end %}
