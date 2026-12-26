+++
title = "Foi sorte?"
description = "O modelo novo ganhou em cinco seeds. Como saber se ele é melhor ou se a moeda caiu do lado certo."
date = "2026-12-24"
weight = 31
slug = "foi-sorte"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-luck"
math = true
toc = true
+++

# Cinco a zero

Você tem um modelo novo e quer saber se ele é melhor que o antigo. Treinou os dois com cinco seeds e avaliou todas as rodadas no mesmo teste de 10.000 exemplos. Os números do novo são os cinco da aula 30, e todos continuam inventados.

| Seed | Antigo (%) | Novo (%) | Diferença |
|---|---|---|---|
| 1 | 83,3 | 84,1 | +0,8 |
| 2 | 85,0 | 85,3 | +0,3 |
| 3 | 84,4 | 85,0 | +0,6 |
| 4 | 86,1 | 86,2 | +0,1 |
| 5 | 83,7 | 84,4 | +0,7 |
| média | 84,5 | 85,0 | +0,5 |

O novo ganhou nos cinco seeds, por meio ponto percentual em média. Cinco a zero parece goleada. Só que as vitórias são magras, uma delas de 0,1 ponto, e os seeds de um mesmo modelo se espalham por mais de dois pontos.

O novo é melhor, ou a moeda caiu cinco vezes do lado certo?

# O mundo em que não há diferença

Ninguém sabe calcular direto a chance de ter sido sorte. O que dá para calcular é quão estranho o seu resultado seria se fosse só sorte.

Faça o papel do cético. Para ele, os dois modelos se equivalem, e "novo" e "antigo" são etiquetas coladas nas rodadas. Troque as etiquetas no seed 1 e a diferença de +0,8 vira −0,8. Se as etiquetas não querem dizer nada, os dois resultados tinham a mesma chance. O tamanho, 0,8, veio do seed. O sinal veio de um cara ou coroa.

O mesmo vale para os outros quatro seeds, e um seed não sabe do outro. São cinco moedas independentes, e a aula 23 já contou as sequências: \\(2^5 = 32\\) padrões de sinais, cada um com probabilidade 1/32. O que aconteceu, + + + + +, é um deles. Outro é − + + + +, e nele a média seria

\\[
\\frac{-0{,}8 + 0{,}3 + 0{,}6 + 0{,}1 + 0{,}7}{5} = \\frac{0{,}9}{5} = 0{,}18
\\]

A animação faz essa troca com todos os padrões.

{{ lesson_video(name="trocar-os-sinais", title="Animação: os sinais de cinco diferenças são trocados de todos os 32 jeitos possíveis, e a média de cada padrão vira um quadrado em um eixo", caption="As cinco diferenças entram com os sinais que saíram, e a média delas, 0,50, vira um quadrado no eixo. Depois os sinais são trocados de todos os jeitos. Dos 32 padrões, só um chega a 0,50, e só o espelho dele fica tão longe do zero.") }}

A figura traz os 32 padrões em ordem, da menor média para a maior. Troque os sinais nos botões e veja onde cada padrão cai.

{{ result_chart(id="sinais", title="Os 32 padrões de sinais", description="Figura interativa: barras com a média das diferenças em cada um dos 32 padrões de sinais, e embaixo os sinais de cada padrão. O padrão que aconteceu, com cinco sinais de mais, tem média 0,50 e é a última barra: valor-p unilateral de 1/32, cerca de 0,031, e bilateral de 2/32 = 0,0625. Com o sinal do seed 2 trocado, a média é 0,38 e o valor-p bilateral é 6/32 = 0,1875.") }}

O que aconteceu está na ponta direita. O segundo colocado, com o sinal do seed 4 trocado, tem média 0,46. Nenhum outro chega a 0,50. Se o cético tiver razão, um resultado tão bom quanto o seu aparece em 1 de cada 32 experimentos:

\\[
\\frac{1}{32} \\approx 0{,}031
\\]

A posição do cético se chama **hipótese nula**, e se escreve \\(H\_0\\). Ela precisa ser exata o bastante para dar probabilidades. Aqui ela diz que os seeds são independentes e que, em cada um, a diferença tem a mesma chance de sair com qualquer dos dois sinais. O 0,031 é um **valor-p** (muita gente diz "p-valor"). O procedimento inteiro é um **teste de permutação**, na versão para dados em pares, que troca sinais.

# O valor-p

A definição serve para qualquer teste. O valor-p é a probabilidade, calculada supondo que a hipótese nula é verdadeira, de obter um resultado pelo menos tão extremo quanto o observado.

"Supondo que a hipótese nula é verdadeira" quer dizer que a conta inteira se passa no mundo do cético. "Pelo menos tão extremo" quer dizer que entram o resultado observado e os que impressionariam ainda mais. Sem isso não haveria o que medir, porque qualquer padrão específico tem probabilidade 1/32, até o mais sem graça.

Falta dizer o que é "extremo". Contei só os padrões com média de 0,50 ou mais. Esse é um teste **unilateral**: só vitórias do novo contam como surpresa. Mas uma derrota nos cinco seeds também teria surpreendido você. Contando os dois lados, entram + + + + + e o espelho dele, − − − − −:

\\[
p = \\frac{2}{32} = 0{,}0625
\\]

Esse é o teste **bilateral**, o padrão nos papers. O unilateral só é honesto quando a direção foi escolhida antes de ver os dados. Na figura, escolha "Bilateral" e troque sinais: o valor-p de cada padrão aparece embaixo.

Em código, a contagem cabe em poucas linhas (`itertools.product` monta as 32 combinações de sinais):

```python
import itertools

import numpy as np

# new minus old on each seed, in tenths of a point (integers: exact sums)
gaps = np.array([8, 3, 6, 1, 7])
signs = np.array(list(itertools.product([1, -1], repeat=5)))
sums = (signs * gaps).sum(axis=1)       # one sum per sign pattern
seen = gaps.sum()                       # 25 tenths: mean of 0.5 point

print(len(sums))                        # 32
print(np.mean(sums >= seen))            # 0.03125  one-sided
print(np.mean(np.abs(sums) >= seen))    # 0.0625   two-sided
```

As diferenças estão em décimos de ponto para que as somas sejam inteiras e a comparação `>=` não tropece em arredondamento.

O padrão + + + + + é o melhor resultado possível com cinco seeds, e ele dá 0,0625. Se o novo ganhasse por vinte pontos em cada seed, o padrão e o espelho continuariam sendo 2 em 32. **Com cinco seeds pareados, o valor-p bilateral deste teste nunca fica abaixo de 0,0625.** Com seis, o mínimo cai para \\(2/64 \\approx 0{,}031\\).

# O que o valor-p não diz

O valor-p não é a probabilidade de a hipótese nula ser verdadeira, nem "a chance de ter sido sorte". Ele é \\(P(\\text{dados assim} \\mid H\_0)\\), e o que você queria era \\(P(H\_0 \\mid \\text{dados})\\). A aula 24 mostrou que virar a barra muda o número: o exame detectava 90% dos doentes, e só 9% dos positivos estavam doentes. Para virar a barra é preciso um prior, e o valor-p não tem nenhum. Daqui a pouco há uma conta com isso.

Ele não mede o tamanho da diferença. O valor-p mistura o tamanho do efeito com a quantidade de dados. Com um conjunto de teste grande o bastante, uma diferença de 0,1 ponto, que não muda a vida de ninguém, sai com valor-p minúsculo.

E um valor-p alto não mostra que os modelos são iguais. Ele diz que os dados combinam com a hipótese nula. Podem combinar também com uma diferença real que o experimento não teve tamanho para enxergar.

A American Statistical Association publicou uma declaração só sobre esses pontos (Wasserstein e Lazar, 2016, "The ASA Statement on p-Values: Context, Process, and Purpose", The American Statistician).

# O limiar e os dois erros

Para transformar o valor-p em decisão, o costume é fixar um limiar antes do experimento, o **nível de significância** \\(\\alpha\\), e rejeitar a hipótese nula quando \\(p \\le \\alpha\\). O resultado ganha então o selo de "estatisticamente significativo". O \\(\\alpha\\) de quase todo mundo é 0,05, um costume dos anos 1920 que o estatístico Ronald Fisher popularizou. Nenhuma conta leva a esse número, e um valor-p de 0,049 conta praticamente a mesma história que um de 0,051.

O limiar garante uma coisa: quando não há diferença, você declara uma em no máximo 5% dos experimentos. O seu resultado tem \\(p = 0{,}0625\\), acima de 0,05. Não significativo, apesar do cinco a zero.

A decisão pode errar de dois jeitos.

| | Não há diferença | Há diferença |
|---|---|---|
| O teste rejeita \\(H\_0\\) | alarme falso (erro do tipo I) | acerto |
| O teste não rejeita | acerto | diferença perdida (erro do tipo II) |

O \\(\\alpha\\) cuida da primeira coluna. A segunda tem o seu próprio número, o **poder**: a probabilidade de o teste rejeitar a hipótese nula quando a diferença existe. O poder cresce com o tamanho da diferença e com o número de seeds, e cai com o ruído.

Com cinco seeds e a troca de sinais bilateral, o poder é zero para qualquer diferença, já que 0,0625 nunca passa. No unilateral, só o padrão + + + + + passa. Suponha que o novo seja melhor de verdade, a ponto de ganhar em 80% dos seeds. A chance de ganhar nos cinco é

\\[
0{,}8^5 \\approx 0{,}33
\\]

Em dois de cada três experimentos, uma melhora real sai como "não significativa".

Agora a conta prometida. Um laboratório testa 1.000 ideias, e 100 delas funcionam (números inventados). O teste que ele usa dá alarme falso em 5% das ideias que não funcionam, o máximo que \\(\\alpha = 0{,}05\\) permite, e tem poder de 33%. Das 100 boas, 33 passam no teste. Das 900 que não funcionam, 5% passam por alarme falso, e são 45. Dos 78 resultados significativos, 45 são falsos:

\\[
\\frac{45}{33 + 45} \\approx 0{,}58
\\]

Todos os 78 têm \\(p \\le 0{,}05\\), e mais da metade é sorte. A fração depende de quantas ideias boas havia e do poder do teste, duas coisas que o valor-p desconhece. Com o teste de cinco seeds desta aula, que dá alarme falso em 1 de cada 32 vezes, seriam 28 falsos em 61, quase a metade.

# Com par e sem par

Até aqui, cada seed foi um par: novo e antigo lado a lado. O par faz sentido porque, neste experimento, o seed decide também que parte dos dados entra no treino, além dos pesos iniciais e da ordem dos batches, e os dois modelos receberam as mesmas cinco partes. Uma parte difícil atrapalha os dois. O seed 4 foi bom para ambos (86,1 e 86,2), e o seed 1 foi ruim para ambos (83,3 e 84,1).

Esqueça os pares. Sobram dois grupos de cinco números, com médias 84,5 e 85,0. A hipótese nula passa a dizer que as dez rodadas vêm da mesma distribuição e que as etiquetas foram distribuídas ao acaso, cinco de cada. O número de maneiras de escolher quais cinco rodadas levam a etiqueta "novo" é o \\(\\binom{10}{5}\\) da aula 23:

\\[
\\binom{10}{5} = \\frac{10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6}{5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1} = 252
\\]

Todas têm a mesma chance, e para cada uma se calcula a diferença entre as médias. É o teste de permutação para dois grupos.

{{ result_chart(id="permutacao", title="Embaralhar as etiquetas, sem par e com par", description="Figura interativa: as dez rodadas, duas por seed, com as etiquetas novo e antigo embaralhadas, e o histograma da diferença das médias. Embaralhando as dez livremente, as diferenças vão de −1,5 a +1,5, e 118 das 252 divisões possíveis, 46,8%, ficam a 0,5 ou mais do zero. Trocando só dentro de cada seed, as diferenças não passam de 0,5 em módulo, e só 2 dos 32 padrões, 6,25%, chegam lá.") }}

Embaralhe 1.000 vezes. As diferenças se espalham de −1,5 a +1,5, e quase metade fica a 0,5 ou mais do zero. O histograma tem dentes porque as divisões possíveis são poucas. A contagem exata:

\\[
p = \\frac{118}{252} \\approx 0{,}47
\\]

Agora escolha "Com par" e embaralhe de novo. As trocas acontecem só dentro de cada seed, as diferenças não passam de ±0,5, e o que aconteceu fica na ponta. É o teste dos 32 padrões visto de outro jeito.

Os mesmos dez números dão 0,47 em um teste e 0,0625 no outro. Sem os pares, a diferença de 0,5 compete com a variação de um seed para outro, que tem desvio padrão perto de 1 ponto. Com os pares, a parte comum sai na subtração e sobra a variação das cinco diferenças, com desvio padrão de 0,29. As rodadas vieram em pares, então o teste deste experimento é o segundo. O 0,47 só mostra o que se perde ao ignorar os pares.

Isso só funciona quando há algo em comum. Se o seed sorteasse apenas os pesos iniciais de duas arquiteturas diferentes, cada modelo teria a própria sorte, as rodadas de mesmo seed não andariam juntas, e parear não ajudaria. E os pares têm de estar definidos antes de você olhar os resultados.

Com mais rodadas, as divisões são numerosas demais para listar, e o jeito é sortear milhares, como a figura faz. A última linha usa a SciPy, uma biblioteca de computação científica feita em cima do NumPy:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(0)
new = np.array([841, 853, 850, 862, 844])    # accuracies in tenths
old = np.array([833, 850, 844, 861, 837])
pool = np.concatenate([new, old])
seen = new.sum() - old.sum()                 # 25

far = 0
for _ in range(10_000):
    mixed = rng.permutation(pool)            # labels shuffled
    far += abs(mixed[:5].sum() - mixed[5:].sum()) >= seen
print(far / 10_000)                          # 0.4623

print(stats.ttest_rel(new, old).pvalue)      # 0.0185...
```

## O teste t

A última linha do código é o **teste t pareado**, o que mais aparece em papers. Ele usa as ferramentas da aula 30. As cinco diferenças têm média 0,5 e desvio padrão amostral \\(s \\approx 0{,}29\\), e o erro padrão da média é \\(0{,}29/\\sqrt{5} \\approx 0{,}13\\). A média está a

\\[
t = \\frac{0{,}5}{0{,}13} \\approx 3{,}8
\\]

erros padrão do zero. Se as diferenças vêm de uma normal de média zero, esse número segue a t de Student com 4 graus de liberdade, na qual só 5% dos valores passam de 2,78 em módulo. O 3,8 passa, e o valor-p é 0,019.

São três testes e três valores-p para os mesmos dados.

| Teste | p | O que supõe |
|---|---|---|
| troca de sinais | 0,0625 | seeds independentes; sem diferença, cada sinal é uma moeda |
| t pareado | 0,019 | seeds independentes; diferenças com formato de sino |
| permutação de dois grupos | 0,47 | dez rodadas independentes; sem diferença, qualquer divisão em dois grupos tem a mesma chance |

O teste t chega a um valor-p menor porque supõe mais: ele usa o formato de sino, que cinco números não deixam conferir. A troca de sinais supõe menos e paga com degraus de 1/32. Escolha o teste antes de ver os dados e diga no paper qual foi.

# Tamanho do efeito

Quem lê o seu paper quer saber quanto o modelo melhorou, e o valor-p não diz. O número que diz é o **tamanho do efeito**, aqui 0,5 ponto percentual. A incerteza dele sai do intervalo da aula 30, aplicado às diferenças:

\\[
0{,}5 \\pm 2{,}78 \\cdot 0{,}13 = 0{,}5 \\pm 0{,}36
\\]

De 0,14 a 0,86 ponto. O intervalo já carrega o teste t: um intervalo de 95% que deixa o zero de fora corresponde a \\(p < 0{,}05\\). E diz o que o valor-p esconde: a melhora pode ser quase nula ou chegar perto de um ponto. Você decide se isso paga o custo do modelo novo.

Uma linha de resultado completa fica assim: "diferença média de 0,5 ponto (IC 95%: 0,14 a 0,86; teste t pareado, 5 seeds, p = 0,019)".

Então, foi sorte? Os dados combinam mal com "nenhuma diferença" e bem com uma melhora pequena. Com cinco seeds não dá para afirmar mais do que isso sem apoiar o peso na suposição do sino. Rodar mais seeds, em número decidido de antemão, estreita o intervalo e dá mais padrões à troca de sinais: com dez, são 1.024.

# Vinte testes

O limiar de 0,05 aceita um alarme falso a cada 20 testes em que não há nada para achar. Quem faz 20 testes deve contar com um. Imagine um modelo novo idêntico ao antigo, comparado com ele em 20 datasets independentes. A chance de nenhum teste dar alarme falso é \\(0{,}95^{20}\\), pela regra do produto da aula 23. A de pelo menos um dar é o complemento:

\\[
1 - 0{,}95^{20} \\approx 0{,}64
\\]

{{ result_chart(id="alarmes-falsos", title="Vinte testes sem diferença nenhuma", description="Figura interativa: vinte valores-p de comparações entre modelos idênticos, com os que ficam abaixo do limiar em destaque, e uma barra com a fração de rodadas que tiveram pelo menos um alarme falso. Na primeira rodada, dois valores-p ficam abaixo de 0,05: 0,028 e 0,015. Em 1.001 rodadas, 642 têm pelo menos um alarme falso, 64,1%, contra 64,2% da conta. Com o limiar de Bonferroni, 0,0025, são 48 rodadas, 4,8%.") }}

Na primeira rodada, dois dos vinte valores-p ficaram abaixo de 0,05, e a tabela do paper ganharia dois asteriscos. Rode 1.000 rodadas: perto de 64% têm pelo menos um.

É o problema das **comparações múltiplas**. Em ML ele mora em todo lugar: várias métricas em vários datasets, e mais as ablações, as versões do modelo com uma peça retirada para ver quanto ela pesa.

O remédio mais simples é a **correção de Bonferroni**: com \\(m\\) testes, exigir \\(p \\le \\alpha/m\\) de cada um. Com 20 testes, o limiar vira \\(0{,}05/20 = 0{,}0025\\), e a chance de algum alarme falso volta a ficar abaixo de 5%. Escolha "Bonferroni" na figura e confira. O preço é poder: uma diferença real passa a precisar de um valor-p bem menor para ser notada.

Com centenas de testes, Bonferroni fica severo demais. A alternativa é controlar a **taxa de falsas descobertas** (FDR, de false discovery rate). Em vez de evitar qualquer alarme falso, aceita-se que uma fração pequena dos resultados declarados significativos, 5% em média por exemplo, seja falsa. O procedimento usual é o de Benjamini e Hochberg (1995, "Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing", Journal of the Royal Statistical Society: Series B).

Toda essa conta supõe testes que dão alarme falso 5% das vezes. A troca de sinais bilateral com cinco seeds nunca chega a 0,05. Com ela, a chance de alarme falso nos vinte datasets é zero. A de notar uma melhora de verdade também é: um teste que nunca acusa nada não serve de garantia.

# O melhor seed e o melhor checkpoint

Comparações múltiplas também acontecem sem nenhum teste no papel.

Reportar o melhor de cinco seeds é uma delas. Em uma normal, o maior de cinco sorteios fica, em média, 1,16 desvio padrão acima da média verdadeira. Com a média 85,0 e o \\(s = 0{,}82\\) do modelo novo:

\\[
85{,}0 + 1{,}16 \\cdot 0{,}82 \\approx 86{,}0
\\]

É quase um ponto de vantagem que o modelo não tem.

Escolher o checkpoint, os hiperparâmetros ou a hora de parar o treino olhando para o conjunto de teste faz o mesmo estrago, e era essa a pendência da aula 30. Cada olhada é um sorteio a mais, e ficar com o maior é ficar com a sorte. Os intervalos da aula 30 e os testes desta supõem um conjunto de teste usado uma vez, no fim. As escolhas se fazem em um conjunto de validação, separado do treino e do teste.

E há o que nenhum teste enxerga. Mesmo quando não é alarme falso, um resultado significativo só diz que os dois procedimentos, do jeito que foram executados, produzem números diferentes. Ele não diz por quê. Se o modelo novo passou por 50 rodadas de ajuste de hiperparâmetros e o antigo rodou com os valores de fábrica, a diferença pode ser do ajuste. Se exemplos do teste vazaram para o treino de um dos dois, é do vazamento. Explicações rivais como essas são os **confundidores**. Eles produzem um erro do mesmo tipo do viés da aula 30: mais seeds não o removem.

Henderson e colegas (2018, "Deep Reinforcement Learning that Matters", AAAI) rodaram dez seeds de um mesmo algoritmo, com os mesmos hiperparâmetros, e separaram as rodadas em dois grupos de cinco. As curvas médias dos dois grupos pareciam de algoritmos diferentes.

# Onde as pessoas tropeçam

O erro mais comum é ler o valor-p como a probabilidade de a hipótese nula ser verdadeira. "p = 0,03" não quer dizer "3% de chance de ter sido sorte". Quer dizer que, em um mundo sem diferença, um resultado pelo menos tão extremo apareceria em 3% dos experimentos.

O segundo é tratar "não significativo" como "igual". Olhe o intervalo: se ele vai de −0,1 a 0,9, o experimento não distinguiu "nada" de "quase um ponto".

O terceiro é testar até dar certo. Rodar mais seeds porque o valor-p parou em 0,07, trocar de métrica, trocar de teste e reportar a combinação que passou são comparações múltiplas feitas em silêncio.

O último é errar a unidade. Com cinco seeds e 10.000 exemplos de teste, é tentador dizer que \\(n = 50.000\\). Os 50.000 acertos e erros vêm de cinco treinos e dos mesmos 10.000 exemplos, e estão longe de ser independentes. Se a afirmação é sobre o método de treino, a unidade é a rodada, e \\(n = 5\\).

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| hipótese nula, \\(H\_0\\) | a posição do cético: não há diferença |
| valor-p | probabilidade, supondo \\(H\_0\\), de um resultado pelo menos tão extremo quanto o observado |
| unilateral, bilateral | "extremo" contado para um lado só ou para os dois |
| teste de permutação | valor-p contado nas trocas de etiquetas, ou de sinais quando há pares |
| nível de significância, \\(\\alpha\\) | limiar fixado antes; \\(p \\le \\alpha\\) rejeita \\(H\_0\\); 0,05 por costume |
| erros do tipo I e do tipo II | alarme falso; diferença real que passou despercebida |
| poder | probabilidade de rejeitar \\(H\_0\\) quando a diferença existe |
| teste t pareado | média das diferenças dividida pelo erro padrão, comparada com a t de Student |
| tamanho do efeito | quanto mudou, na unidade do problema, acompanhado de intervalo |
| comparações múltiplas | com 20 testes independentes, a 5% cada, e nenhum efeito, 64% de chance de algum alarme falso |
| Bonferroni, FDR | exigir \\(p \\le \\alpha/m\\); ou limitar a fração de falsos entre os significativos |
| confundidor | outra explicação para a diferença, como mais ajuste ou vazamento |

# Exercícios

**1.** Suponha que o seed 2 tivesse dado −0,3 no lugar de +0,3, com as outras diferenças iguais. Calcule a média das diferenças e os valores-p unilateral e bilateral do teste de troca de sinais.

{% solution() %}
A média é \\((0{,}8 - 0{,}3 + 0{,}6 + 0{,}1 + 0{,}7)/5 = 1{,}9/5 = 0{,}38\\).

Os tamanhos continuam sendo 0,8, 0,3, 0,6, 0,1 e 0,7, então os 32 padrões são os mesmos da figura. Somas de 1,9 ou mais só aparecem em três: todos positivos (2,5), o 0,1 negativo (2,3) e o 0,3 negativo (1,9). O próximo, com o 0,1 e o 0,3 negativos, soma 1,7.

Unilateral: \\(3/32 \\approx 0{,}094\\). Bilateral: os três e os espelhos deles, \\(6/32 = 0{,}1875\\). Uma única derrota pequena triplicou o valor-p.
{% end %}

**2.** Quantos seeds pareados são necessários para que o teste bilateral de troca de sinais consiga chegar a \\(p < 0{,}05\\)? E a \\(p < 0{,}01\\)?

{% solution() %}
Com \\(n\\) seeds há \\(2^n\\) padrões, e o menor valor-p bilateral é \\(2/2^n\\), quando todas as diferenças têm o mesmo sinal.

Para ficar abaixo de 0,05 é preciso \\(2^n > 40\\): \\(n = 6\\), com \\(2/64 \\approx 0{,}031\\). Para ficar abaixo de 0,01 é preciso \\(2^n > 200\\): \\(n = 8\\), com \\(2/256 \\approx 0{,}008\\).
{% end %}

**3.** Um paper relata \\(p = 0{,}03\\) na comparação entre dois modelos. Diga se cada frase está certa.

a) Há 3% de probabilidade de os modelos serem iguais.

b) Se os modelos fossem equivalentes, um resultado pelo menos tão extremo apareceria em 3% dos experimentos.

c) Repetindo o experimento, há 97% de chance de o modelo novo ganhar de novo.

d) A diferença entre os modelos é grande.

{% solution() %}
Só a frase b está certa: ela é a definição.

A frase a vira a barra, de \\(P(\\text{dados} \\mid H\_0)\\) para \\(P(H\_0 \\mid \\text{dados})\\), e isso exigiria um prior. A frase c fala de replicação, que depende do tamanho real do efeito e do poder do experimento. A frase d confunde significância com tamanho: com muitos dados, uma diferença minúscula dá \\(p = 0{,}03\\).
{% end %}

**4.** A aula 30 deixou uma comparação em aberto. Nos mesmos 200 exemplos, o modelo A acertou 170 e o B, 174. Eles discordam em 40 exemplos: o B acerta sozinho 22, e o A acerta sozinho 18. Sob a hipótese nula, cada exemplo de discordância é uma moeda honesta. O resultado 22 a 18 é surpreendente?

{% solution() %}
Os 160 exemplos em que os dois concordam não dizem nada sobre qual é melhor. Nos 40 restantes, sob \\(H\_0\\), o número de vitórias do B é uma binomial com \\(n = 40\\) e \\(p = 0{,}5\\). A média é 20, e o desvio padrão é \\(\\sqrt{40 \\cdot 0{,}5 \\cdot 0{,}5} \\approx 3{,}16\\).

O 22 está a \\(2/3{,}16 \\approx 0{,}63\\) desvio da média, bem menos que 1. A conta exata da binomial, feita com `scipy.stats.binomtest(22, 40).pvalue`, dá um valor-p bilateral de 0,64.

Nada surpreendente. Esse teste se chama teste de McNemar.
{% end %}

**5.** Três rodadas do método A deram 74, 76 e 77. Três do método B deram 70, 72 e 73. As rodadas não são pareadas. Quantas divisões em dois grupos de três existem? Qual é o valor-p bilateral do teste de permutação?

{% solution() %}
São \\(\\binom{6}{3} = \\frac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = 20\\) divisões.

As médias são 75,67 e 71,67, diferença de 4,0. Os três maiores números estão no grupo A, então nenhuma outra divisão dá diferença tão grande. Só o espelho, com os grupos trocados, dá −4,0.

O valor-p bilateral é \\(2/20 = 0{,}10\\). Com três rodadas de cada lado, é o menor possível, mesmo para grupos que nem se encostam.
{% end %}

**6.** Um modelo novo é melhor de verdade e ganha do antigo em 70% dos seeds. Com cinco seeds e o teste unilateral de troca de sinais, que só rejeita \\(H\_0\\) quando as cinco diferenças são positivas, qual é o poder? E se ele ganhasse em 90% dos seeds?

{% solution() %}
Os seeds são independentes, então a chance de cinco vitórias é o produto.

Com 70%: \\(0{,}7^5 \\approx 0{,}17\\). Em 83 de cada 100 experimentos, a melhora real passa despercebida.

Com 90%: \\(0{,}9^5 \\approx 0{,}59\\). Mesmo assim, o teste falha em 4 de cada 10 experimentos.
{% end %}

**7.** Outro par de modelos deu as diferenças 0,2, −0,1, 0,4, 0,3 e 0,2, em cinco seeds pareados. Calcule a média, o desvio padrão amostral, o erro padrão e o intervalo de 95% (multiplicador 2,78). O que dá para concluir?

{% solution() %}
A média é \\(1{,}0/5 = 0{,}2\\). As distâncias até ela são 0, −0,3, 0,2, 0,1 e 0, com quadrados somando \\(0{,}09 + 0{,}04 + 0{,}01 = 0{,}14\\).

\\[
s = \\sqrt{\\frac{0{,}14}{4}} \\approx 0{,}187 \\qquad \\text{SE} = \\frac{0{,}187}{\\sqrt{5}} \\approx 0{,}084
\\]

O intervalo é \\(0{,}2 \\pm 2{,}78 \\cdot 0{,}084 = 0{,}2 \\pm 0{,}23\\), de −0,03 a 0,43.

O zero está dentro, por pouco, e o teste t não rejeita a hipótese nula. Mas 0,4 também está dentro. O experimento não mostrou que os modelos empatam. Ele não conseguiu separar "nenhuma diferença" de "quase meio ponto".
{% end %}

**8.** Um paper compara um modelo novo com um baseline, o modelo de referência, em 12 datasets e destaca três vitórias com \\(p < 0{,}05\\): os valores-p são 0,04, 0,03 e 0,001. O checkpoint do modelo novo foi escolhido pela acurácia no teste, e os números do baseline foram copiados do paper original. Aponte os problemas e diga quais vitórias sobrevivem a Bonferroni.

{% solution() %}
Comparações múltiplas: com 12 testes independentes, a 5% cada, e nenhuma diferença real, a chance de pelo menos um \\(p < 0{,}05\\) é \\(1 - 0{,}95^{12} \\approx 0{,}46\\). O limiar de Bonferroni é \\(0{,}05/12 \\approx 0{,}0042\\), e só a vitória com \\(p = 0{,}001\\) sobrevive.

Seleção no teste: o checkpoint escolhido pelo teste carrega a sorte do teste, o que infla os números do modelo novo. Os valores-p saem desses números, então nem o 0,001 é confiável, embora passe na conta de Bonferroni.

Confundidores: os números do baseline vêm de outro experimento, talvez com outro pré-processamento e outro orçamento de ajuste. A comparação justa roda os dois modelos no mesmo código, com os mesmos seeds e o mesmo esforço de ajuste.
{% end %}
