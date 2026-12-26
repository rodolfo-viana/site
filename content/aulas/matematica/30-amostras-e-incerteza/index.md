+++
title = "Amostras e incerteza"
description = "Seu modelo acertou 85% de 200 exemplos. Quanto disso é do modelo e quanto é dos 200 exemplos que caíram no teste?"
date = "2026-12-24"
weight = 30
slug = "amostras-e-incerteza"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-samples"
math = true
toc = true
+++

# Cento e setenta em duzentos

Você treinou um classificador e separou 200 exemplos que ele nunca viu. Ele acertou 170. Acurácia de 85%, e o número vai para o relatório.

No dia seguinte, uma colega testa o mesmo modelo em outros 200 exemplos, colhidos do mesmo jeito, e ele acerta 166. Depois aparecem mais dois conjuntos.

| Conjunto de teste | Acertos em 200 | Acurácia |
|---|---|---|
| o seu | 170 | 85,0% |
| o da colega | 166 | 83,0% |
| terceiro | 173 | 86,5% |
| quarto | 169 | 84,5% |

O modelo é o mesmo nas quatro linhas. Mudaram os exemplos. Os números são inventados: saíram de uma simulação que você vai repetir daqui a pouco.

A aula 23 avisou que 170 em 200 é uma frequência e deixou para hoje a questão de quanto confiar nela. Quanto dos 85% é do modelo, e quanto é dos 200 exemplos que caíram no teste?

# População e amostra

O modelo vai encontrar muito mais do que 200 exemplos na vida: todas as fotos que alguém pode mandar, todos os e-mails que podem chegar. Esse conjunto enorme, que ninguém tem inteiro, é a **população**. Os 200 exemplos que você tem são uma **amostra** dela.

Se desse para testar o modelo na população inteira, sairia um número só, a fração de acertos de verdade. Vou chamá-la de \\(p\\). Um número da população, como esse, é um **parâmetro**. O que você calcula com a amostra é uma **estimativa**, e ganha o chapéu da aula 29:

\\[
\\hat{p} = \\frac{170}{200} = 0{,}85
\\]

O \\(p\\) é fixo e desconhecido. O \\(\\hat{p}\\) é conhecido e muda a cada amostra.

Cada exemplo do teste funciona como a moeda da aula 23: sorteia-se um exemplo da população, e o modelo acerta com probabilidade \\(p\\). Anote \\(x\_i = 1\\) quando ele acerta o exemplo \\(i\\) e \\(x\_i = 0\\) quando erra. A acurácia é a média dessas anotações:

\\[
\\hat{p} = \\bar{x} = \\frac{1}{n} \\sum\_{i=1}^{n} x\_i
\\]

com \\(n = 200\\). O que esta aula disser sobre médias de amostras vale para a acurácia.

Na vida real você tem uma amostra só e não conhece \\(p\\). Em uma simulação dá para trapacear: fixar \\(p = 0{,}85\\) e sortear quantos conjuntos de teste quiser.

{{ lesson_video(name="media-das-amostras", title="Animação: conjuntos de teste de 200 exemplos são sorteados um depois do outro, e a acurácia de cada um vira um tijolo em um histograma que se amontoa em volta de 0,85", caption="Cada grade é um conjunto de teste de 200 exemplos, sorteado de um modelo que acerta 85% de todos os exemplos que existem. As quatro primeiras amostras são as da tabela. Das 400, 384 ficaram entre 0,80 e 0,90.") }}

# A largura do monte

{{ result_chart(id="amostras", title="As acurácias de muitas amostras do mesmo modelo", description="Figura interativa: histograma das acurácias de amostras de 200 exemplos, sorteadas de um modelo que acerta 85% de todos os exemplos. A primeira amostra tem 170 acertos. Com a primeira amostra e mais 500, o desvio padrão das acurácias é 0,0251, contra 0,0252 da fórmula, e 93,4% delas ficam a menos de 1,96 erro padrão de 0,85. O tamanho da amostra pode ser 50, 200, 800 ou 3.200.") }}

A figura repete o vídeo com os controles na sua mão. A primeira amostra tem os seus 170 acertos, e as seguintes têm 166, 173 e 169. Sorteie 500 e depois troque o tamanho da amostra. Com \\(n = 50\\), o monte toma quase todo o eixo. Com \\(n = 3.200\\), vira uma torre fina em cima de 0,85.

Esse monte é a distribuição de \\(\\hat{p}\\) ao longo das amostras possíveis, a **distribuição amostral**. O centro dela é \\(p\\). Falta a largura, e as regras da aula 25 dão conta. Chame de \\(\\sigma^2\\) a variância de um exemplo sozinho. A média da amostra é uma soma dividida por \\(n\\):

\\[
\\begin{aligned}
\\operatorname{Var}(x\_1 + \\dots + x\_n) &= n\\sigma^2 && \\text{sorteios independentes: as variâncias somam} \\\\
\\operatorname{Var}(\\bar{x}) &= \\frac{1}{n^2} \\cdot n\\sigma^2 = \\frac{\\sigma^2}{n} && \\text{a constante } 1/n \\text{ sai ao quadrado}
\\end{aligned}
\\]

Tirando a raiz, o desvio padrão da média é \\(\\sigma/\\sqrt{n}\\). Ele tem nome próprio: **erro padrão**, _standard error_ em inglês, abreviado SE. O \\(\\sigma\\) mede o espalhamento dos dados, e o erro padrão mede o espalhamento da média deles.

Para a acurácia, falta a variância de um exemplo que vale 0 ou 1. Pelo atalho da aula 25, ela é a média dos quadrados menos o quadrado da média. Como \\(0^2 = 0\\) e \\(1^2 = 1\\), o quadrado de \\(x\_i\\) é o próprio \\(x\_i\\), e a média dos quadrados é \\(p\\):

\\[
\\sigma^2 = p - p^2 = p(1-p) = 0{,}85 \\cdot 0{,}15 = 0{,}1275
\\]

\\[
\\text{SE} = \\sqrt{\\frac{p(1-p)}{n}} = \\sqrt{\\frac{0{,}1275}{200}} \\approx 0{,}0252
\\]

Dois pontos percentuais e meio. A figura confere: depois de 500 amostras, o desvio padrão das acurácias fica em 0,0251.

Na vida real, \\(p\\) é justamente o que falta, e quem entra no lugar dele é \\(\\hat{p}\\). É mais uma aproximação.

| Exemplos no teste | Erro padrão de uma acurácia perto de 85% |
|---|---|
| 50 | 5,0 pontos percentuais |
| 200 | 2,5 |
| 800 | 1,3 |
| 3.200 | 0,6 |
| 20.000 | 0,25 |

Até 3.200, cada linha tem quatro vezes mais exemplos que a anterior e metade do erro. É a raiz no denominador. Para cortar o erro por 10, de 2,5 para 0,25, o teste precisa crescer 100 vezes.

# O intervalo

A média é uma soma dividida por \\(n\\), e somas de muitas parcelas independentes têm formato de sino. É o teorema central do limite da aula 27. Então \\(\\hat{p}\\) se comporta, aproximadamente, como um sorteio de uma normal de média \\(p\\) e desvio padrão SE. Pela regra 68-95-99,7, em cerca de 95% das amostras ele cai a menos de 2 erros padrão de \\(p\\). O multiplicador exato para 95% é 1,96. Com 2, a área seria 95,4%.

Agora vire a frase. Se \\(\\hat{p}\\) está a menos de 1,96 erro padrão de \\(p\\), então \\(p\\) está a menos de 1,96 erro padrão de \\(\\hat{p}\\), porque distância não tem direção. Você não sabe onde está \\(p\\), mas sabe onde está \\(\\hat{p}\\), e pode marcar o trecho em volta dele:

\\[
\\hat{p} \\pm 1{,}96 \\cdot \\text{SE} = 0{,}85 \\pm 1{,}96 \\cdot 0{,}0252 = 0{,}85 \\pm 0{,}049
\\]

De 0,801 a 0,899. Esse trecho é um **intervalo de confiança de 95%** para \\(p\\): IC em português, CI (_confidence interval_) nos papers. No relatório fica "acurácia de 85,0% (IC 95%: 80,1% a 89,9%; n = 200)". São dez pontos percentuais de largura. Com 200 exemplos, 82% e 88% são ambos compatíveis com o que você viu.

# O que os 95% querem dizer

Os 95% pertencem à receita, e a figura mostra em que sentido.

{{ result_chart(id="intervalos", title="Cem amostras, cem intervalos", description="Figura interativa: cem intervalos de confiança de 95%, cada um calculado com uma amostra de 200 exemplos de um modelo cuja acurácia verdadeira é 85%. Na primeira rodada, 94 intervalos contêm o 85 e 6 não contêm. Dá para trocar para amostras de 5 seeds com multiplicador 1,96, em que 88 de 100 contêm o valor verdadeiro, ou com 2,78, em que 95 de 100 contêm.") }}

Cada traço é o intervalo de uma amostra de 200 exemplos, sempre do mesmo modelo, com \\(p = 0{,}85\\). Na primeira rodada, 94 dos 100 atravessam a linha e 6 não. Peça outras rodadas e o placar muda um pouco.

A definição é esta: se você repetisse o processo inteiro muitas vezes, sorteando a amostra e calculando o intervalo, cerca de 95% dos intervalos conteriam \\(p\\). Na vida real você tem um traço só e não sabe de que cor ele é.

Duas leituras erradas são tentadoras.

A primeira: "há 95% de probabilidade de \\(p\\) estar entre 0,801 e 0,899". Nesta conta, \\(p\\) é um número fixo, e quem varia de amostra para amostra é o intervalo. Depois de calculado, ele contém \\(p\\) ou não contém, como cada traço da figura. Para pôr probabilidade em cima de \\(p\\) é preciso um prior e a conta de Bayes da aula 29. O resultado dessa outra conta se chama intervalo de credibilidade e responde a outra pergunta, mesmo quando os números saem parecidos.

A segunda: "se eu testar em outros 200 exemplos, há 95% de chance de a nova acurácia cair neste intervalo". O intervalo fala de \\(p\\). A nova acurácia traz o sorteio dela por cima. Repetindo muitas vezes o sorteio de duas amostras de 200, o intervalo feito com a primeira contém a acurácia da segunda em cerca de 83% das vezes.

A receita também só entrega o que promete sob condições:

- Os exemplos foram sorteados da população que interessa, um independente do outro. Duzentos quadros tirados de quatro vídeos não são 200 exemplos independentes.
- Há acertos e erros em número suficiente para o sino valer. Uma regra de bolso pede uns 10 de cada. Com 198 acertos em 200, a fórmula dá um limite superior de 100,4%. Para esses casos existe o intervalo de Wilson (Wilson, 1927, "Probable Inference, the Law of Succession, and Statistical Inference", Journal of the American Statistical Association), que dá de 96,4% a 99,7% para 198 em 200 e de 79,4% a 89,3% para os seus 170.
- O conjunto de teste não serviu para escolher nada. Se você avaliou nele 20 checkpoints, as cópias do modelo salvas ao longo do treino, e ficou com o melhor, o 170 deixou de ser um sorteio limpo. A aula 31 volta a isso.

Mesmo com tudo em ordem, os 95% são nominais. A figura informa que, com \\(p = 0{,}85\\) e \\(n = 200\\), a receita acerta 94,4% das vezes. A normal é uma aproximação, e a acurácia de 200 exemplos anda de meio em meio ponto.

# Cinco seeds

Existe outro sorteio no seu resultado, o do treino. Os pesos iniciais, a ordem dos batches e, neste experimento, a parte dos dados que entra no treino dependem do seed, e cada seed entrega um modelo um pouco diferente. Suponha agora um teste grande e fixo, de 10.000 exemplos, e cinco treinos com cinco seeds. Números inventados:

| Seed | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Acurácia (%) | 84,1 | 85,3 | 85,0 | 86,2 | 84,4 |

A média é 85,0. A população, desta vez, são todos os treinos que você poderia rodar, e a amostra tem 5. O parâmetro \\(\\mu\\) é a acurácia média sobre todos os seeds, e \\(\\sigma\\) é o desvio padrão de um seed para outro. A fórmula \\(p(1-p)\\) não serve, porque os dados deixaram de ser zeros e uns. O \\(\\sigma\\) vai ter de sair dos cinco números.

## Por que n − 1

A variância da aula 25 é a média dos quadrados das distâncias até \\(\\mu\\). Sem \\(\\mu\\), o jeito é medir até \\(\\bar{x} = 85{,}0\\). As distâncias são −0,9, 0,3, 0, 1,2 e −0,6, e os quadrados somam

\\[
0{,}81 + 0{,}09 + 0 + 1{,}44 + 0{,}36 = 2{,}70
\\]

Dividir por 5 dá 0,54, e esse número sai pequeno demais. A aula 29 mostrou que a média é o ponto que deixa a soma dos quadrados das distâncias no mínimo. O \\(\\bar{x}\\) foi calculado com esses mesmos cinco números e se ajeitou no meio deles. Medidas até o \\(\\mu\\) verdadeiro, as distâncias somariam mais.

Quanto mais? Escreva \\(x\_i - \\mu = (x\_i - \\bar{x}) + (\\bar{x} - \\mu)\\), eleve ao quadrado e some os \\(n\\) termos. O produto cruzado desaparece, porque as distâncias até a média somam zero (a gangorra da aula 5):

\\[
\\sum\_{i=1}^{n} (x\_i - \\mu)^2 = \\sum\_{i=1}^{n} (x\_i - \\bar{x})^2 + n(\\bar{x} - \\mu)^2
\\]

Em média, o lado esquerdo vale \\(n\\sigma^2\\): são \\(n\\) parcelas, cada uma com valor esperado \\(\\sigma^2\\). O último termo vale, em média, \\(n \\cdot \\sigma^2/n = \\sigma^2\\), porque o valor esperado de \\((\\bar{x} - \\mu)^2\\) é a variância da média, calculada há pouco. Para a soma do meio sobra \\(n\\sigma^2 - \\sigma^2 = (n-1)\\sigma^2\\). Ela vale, em média, \\(n - 1\\) variâncias, e é por \\(n - 1\\) que se divide:

\\[
s^2 = \\frac{1}{n-1} \\sum\_{i=1}^{n} (x\_i - \\bar{x})^2 = \\frac{2{,}70}{4} = 0{,}675 \\qquad s = \\sqrt{0{,}675} \\approx 0{,}82
\\]

O \\(s\\) é o **desvio padrão amostral**. O \\(n - 1\\) leva o nome de **graus de liberdade**: as cinco distâncias somam zero, então quem conhece quatro conhece a quinta, e só quatro estão livres. Uma estimativa que acerta em média, como \\(s^2\\), é chamada de **não viesada**.

```python
import numpy as np

rng = np.random.default_rng(0)
# 100,000 samples of 5 values each; the true variance is 1
samples = rng.normal(0.0, 1.0, size=(100_000, 5))

print(samples.var(axis=1).mean())          # 0.8024...  dividing by n
print(samples.var(axis=1, ddof=1).mean())  # 1.0030...  dividing by n - 1

runs = np.array([84.1, 85.3, 85.0, 86.2, 84.4])
print(runs.std(), runs.std(ddof=1))        # 0.7348... 0.8215...
```

Com \\(n = 5\\), dividir por \\(n\\) entrega em média 80% da variância. Cuidado com o padrão das bibliotecas: `np.std` divide por \\(n\\), a menos que você peça `ddof=1`, enquanto o `std` do pandas e o `torch.std` dividem por \\(n - 1\\).

## Por que 2,78 e não 1,96

O erro padrão da média dos cinco seeds é \\(s/\\sqrt{n} = 0{,}82/\\sqrt{5} \\approx 0{,}367\\). Com o 1,96 de antes, o intervalo seria \\(85{,}0 \\pm 0{,}72\\).

Só que o 1,96 supõe o desvio padrão conhecido, e o \\(s\\) de cinco números também é um sorteio. Às vezes ele sai pequeno demais, e o intervalo encolhe justamente quando não devia. William Gosset, que trabalhava na cervejaria Guinness e assinava "Student", atacou esse problema em 1908 ("The Probable Error of a Mean", Biometrika). Dali saiu a **distribuição t de Student**: quando os dados vêm de uma normal, o multiplicador certo depende dos graus de liberdade.

| Valores na amostra | Multiplicador para 95% |
|---|---|
| 2 | 12,71 |
| 3 | 4,30 |
| 5 | 2,78 |
| 10 | 2,26 |
| 30 | 2,05 |
| 100 | 1,98 |

Com amostras grandes ele encosta em 1,96. Com cinco seeds:

\\[
85{,}0 \\pm 2{,}78 \\cdot 0{,}367 = 85{,}0 \\pm 1{,}0
\\]

De 84,0 a 86,0. Volte à figura dos intervalos e escolha "5 seeds, 1,96": 12 dos 100 intervalos erram, e no longo prazo essa receita acerta 87,8% das vezes. Com "5 seeds, 2,78", as mesmas amostras produzem 5 erros.

Esse intervalo também tem condições. As rodadas precisam ser independentes, e os resultados de seed para seed precisam ter formato parecido com o de um sino, coisa que cinco números não deixam conferir. Um treino que diverge e cai para 40% quebra a conta.

E o intervalo cobre só a variação entre seeds. As cinco rodadas foram avaliadas nos mesmos 10.000 exemplos, e a sorte desse teste empurra as cinco para o mesmo lado. Essa é a incerteza do começo da aula, uns ±0,7 ponto com 10.000 exemplos, e ela fica fora do ±1,0.

# Mais ou menos o quê?

Uma tabela de paper traz "85,0 ± 0,8". Outra, "85,0 ± 0,4". Uma terceira, "85,0 ± 1,0". As três podem estar descrevendo as mesmas cinco rodadas:

| Depois do ± | Conta | Valor | O que mede |
|---|---|---|---|
| desvio padrão | \\(s\\) | 0,8 | quanto uma rodada difere da outra |
| erro padrão | \\(s/\\sqrt{n}\\) | 0,4 | quanto a média das cinco oscilaria se você repetisse tudo |
| metade do IC de 95% | \\(2{,}78 \\cdot s/\\sqrt{n}\\) | 1,0 | o trecho da receita de 95% |

Rodar mais seeds não diminui o desvio padrão, que é uma característica do treino. Diminui o erro padrão e o intervalo. Um "±" sem legenda e sem o número de seeds não dá para ler.

# Quando não há fórmula

A acurácia tem fórmula de erro padrão. A mediana (o valor do meio), a razão entre duas métricas e a diferença entre dois modelos têm fórmulas complicadas ou não têm nenhuma. Bradley Efron propôs uma saída geral, o **bootstrap** (Efron, 1979, "Bootstrap Methods: Another Look at the Jackknife", The Annals of Statistics).

O ideal seria sortear novas amostras da população, como a primeira figura fazia. Isso você não pode. Mas a amostra é o melhor retrato que você tem da população, e dela dá para sortear à vontade:

1. Sorteie 200 exemplos dentre os seus 200, com reposição: o mesmo exemplo pode sair mais de uma vez.
2. Calcule a métrica nessa reamostragem.
3. Repita umas mil vezes ou mais.
4. O desvio padrão das mil métricas estima o erro padrão. Descartando os 2,5% menores e os 2,5% maiores, o que sobra é um intervalo aproximado de 95%.

{{ result_chart(id="bootstrap", title="Reamostrar os mesmos 200 exemplos", description="Figura interativa: uma grade com os 200 exemplos do teste, 170 certos e 30 errados, e o histograma das acurácias das reamostragens. Na primeira reamostragem, 74 exemplos ficam de fora, 55 entram mais de uma vez e a acurácia é 0,855. Depois de 1.001 reamostragens, o desvio padrão das acurácias é 0,0253 e os 95% do meio vão de 0,80 a 0,895.") }}

Reamostre uma vez. Ficaram de fora 74 exemplos, 55 entraram mais de uma vez e a acurácia saiu 0,855. Ficar de fora é comum: a chance de um exemplo escapar de um sorteio é \\(199/200\\), e a de escapar dos 200 é \\((199/200)^{200} \\approx 0{,}37\\). Agora peça mais mil. O desvio padrão das acurácias dá 0,0253, colado no 0,0252 da fórmula, e os 95% do meio vão de 0,80 a 0,895. O bootstrap chegou ao mesmo lugar sem saber nada de \\(p(1-p)\\).

```python
rng = np.random.default_rng(0)
right = np.array([1] * 170 + [0] * 30)    # the 200 test results: 1 = right

means = np.array([rng.choice(right, size=200).mean() for _ in range(10_000)])
print(means.std())                        # 0.0252...
print(np.percentile(means, [2.5, 97.5]))  # [0.8 0.9]
```

Troque `.mean()` por outra métrica, e o roteiro é o mesmo, com dois cuidados. Se a métrica usa a resposta certa e a previsão, como a precision da aula 24, sorteie os índices dos exemplos, `i = rng.integers(0, 200, size=200)`, e calcule com `y[i]` e `pred[i]`, para cada resposta continuar ao lado da sua previsão. E, para comparar dois modelos no mesmo teste, use nos dois o mesmo `i`.

O bootstrap herda os defeitos da amostra. Com os cinco seeds ele daria de 84,4 a 85,7, mais estreito que o intervalo do t, porque cinco números mostram pouco da população de onde vieram. Com 200 acertos em 200, toda reamostragem dá 1, e o intervalo vai de 1 a 1, como se não houvesse dúvida. E se os exemplos vêm em grupos, como várias frases do mesmo documento, sorteie documentos inteiros. Sorteando frase por frase, o intervalo sai estreito demais.

# Monte Carlo e o mini-batch

A aula 26 achou uma média por sorteio, chamou isso de Monte Carlo e ficou devendo quanto confiar no resultado. A resposta é o erro padrão. Lá, a média de 100.000 tempos de entrega deu 0,6663, para um valor exato de \\(2/3\\) e um erro padrão de \\(\\sqrt{1/18}/\\sqrt{100.000} \\approx 0{,}0007\\).

O exemplo clássico é achar \\(\\pi\\) com dardos. Jogue pontos ao acaso em um quadrado de lado 1. Os que caem a menos de 1 de distância de um dos cantos estão dentro de um quarto de círculo de raio 1. A geometria diz, e eu tomo emprestado, que o círculo inteiro tem área \\(\\pi\\). A fração de dardos lá dentro estima \\(\\pi/4\\). Em uma rodada com 10.000 dardos, 7.871 caíram dentro:

\\[
\\hat{\\pi} = 4 \\cdot 0{,}7871 \\approx 3{,}148 \\qquad \\text{SE} = 4 \\cdot \\sqrt{\\frac{0{,}7871 \\cdot 0{,}2129}{10.000}} \\approx 0{,}016
\\]

Cada dardo é um acerto ou um erro, e o 4 multiplica o erro padrão junto. O \\(\\pi\\) verdadeiro, 3,1416, está a menos de meio erro padrão da estimativa. Uma casa decimal a mais custa 100 vezes mais dardos. É um jeito péssimo de calcular \\(\\pi\\) e um jeito ótimo de calcular médias sem fórmula, porque o erro \\(\\sigma/\\sqrt{n}\\) não quer saber se cada sorteio é um número ou uma imagem de um milhão de pixels.

O mini-batch da aula 10 é o mesmo assunto. O gradiente da loss no conjunto de treino inteiro é uma média sobre todos os exemplos. O gradiente de um batch de \\(B\\) exemplos sorteados é a média de uma amostra: acerta em média e erra com um erro padrão proporcional a \\(1/\\sqrt{B}\\). Passar de 64 para 256 exemplos custa quatro vezes mais contas por passo e corta o ruído pela metade.

# O que n não conserta

O erro padrão mede a sorte do sorteio e mais nada. Imagine um teste com 200.000 fotos de produtos, todas tiradas em estúdio, e 85% de acerto. O erro padrão é de 0,08 ponto percentual, e o intervalo vai de 84,8% a 85,2%. Só que os usuários fotografam na cozinha, à noite, e lá o modelo acerta 70%.

O intervalo está certo para a população de fotos de estúdio. A distância entre a população amostrada e a população que interessa é um **viés**, e ele não diminui com \\(n\\). Mais fotos de estúdio só estreitam o intervalo em volta do número errado.

# Onde as pessoas tropeçam

O erro mais comum é ler um "±" sem perguntar de quê. Com cinco seeds, o erro padrão e a metade do intervalo de 95% diferem por um fator de quase 3.

O segundo é dizer que o parâmetro tem 95% de probabilidade de estar no intervalo que você calculou. Os 95% são a taxa de acerto da receita ao longo de muitas amostras.

O terceiro é contar como independentes exemplos que não são. Mil frases tiradas de dez documentos valem menos do que mil frases de mil documentos, e a fórmula com \\(n = 1.000\\) promete uma precisão que não existe.

O último é a dupla `np.std` sem `ddof=1` e 1,96 com poucos seeds. Nos cinco seeds desta aula, os dois descuidos juntos dão ±0,64 no lugar de ±1,0, um intervalo 37% mais estreito do que devia.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| população, amostra | tudo o que poderia ser observado; a parte que você observou |
| parâmetro: \\(p\\), \\(\\mu\\), \\(\\sigma\\) | número fixo e desconhecido da população |
| estimativa: \\(\\hat{p}\\), \\(\\bar{x}\\), \\(s\\) | número calculado com a amostra; muda de uma amostra para outra |
| distribuição amostral | distribuição da estimativa ao longo das amostras possíveis |
| erro padrão, SE | desvio padrão da estimativa: \\(\\sigma/\\sqrt{n}\\) para uma média, \\(\\sqrt{\\hat{p}(1-\\hat{p})/n}\\) para uma acurácia |
| intervalo de confiança de 95% | saída de uma receita que, repetida em muitas amostras, contém o parâmetro em 95% delas |
| \\(s^2\\), \\(s\\) | variância e desvio padrão amostrais, com divisão por \\(n - 1\\), os graus de liberdade |
| t de Student | de onde sai o multiplicador para amostras pequenas; 2,78 com 5 valores |
| bootstrap | reamostrar a própria amostra, com reposição, para estimar erro padrão e intervalo |
| viés | distância entre o que a estimativa dá em média e o valor que interessa; o de uma população trocada não diminui quando \\(n\\) cresce |

# Exercícios

**1.** Um modelo acerta 450 de 500 exemplos de teste. Calcule a acurácia, o erro padrão e o intervalo de confiança de 95%.

{% solution() %}
\\(\\hat{p} = 450/500 = 0{,}90\\).

\\[
\\text{SE} = \\sqrt{\\frac{0{,}9 \\cdot 0{,}1}{500}} = \\sqrt{0{,}00018} \\approx 0{,}0134
\\]

A meia largura é \\(1{,}96 \\cdot 0{,}0134 \\approx 0{,}026\\), e o intervalo vai de 87,4% a 92,6%. Com 450 acertos e 50 erros, o sino serve.
{% end %}

**2.** A aula 29 deixou uma pergunta: 7 caras em 10 lançamentos e 700 caras em 1.000 dão o mesmo \\(\\hat{p} = 0{,}7\\). O que muda? Calcule os dois intervalos de 95% e diga se a moeda honesta, com \\(p = 0{,}5\\), cabe em cada um.

{% solution() %}
Com 10 lançamentos, \\(\\text{SE} = \\sqrt{0{,}7 \\cdot 0{,}3/10} \\approx 0{,}145\\), e o intervalo é \\(0{,}7 \\pm 0{,}284\\): de 0,416 a 0,984. A moeda honesta cabe com folga.

Com 1.000 lançamentos, \\(\\text{SE} = \\sqrt{0{,}21/1.000} \\approx 0{,}0145\\), e o intervalo é \\(0{,}7 \\pm 0{,}028\\): de 0,672 a 0,728. O 0,5 fica a uns 14 erros padrão de distância.

A estimativa é a mesma, e a largura caiu 10 vezes com 100 vezes mais dados. Com só 3 coroas, o primeiro intervalo não cumpre a regra de bolso dos 10. O de Wilson dá de 0,40 a 0,89, e a moeda honesta continua cabendo.
{% end %}

**3.** Quantos exemplos de teste são necessários para que o intervalo de 95% de uma acurácia perto de 85% tenha meia largura de 1 ponto percentual? E de meio ponto?

{% solution() %}
A meia largura é \\(1{,}96 \\cdot \\sqrt{0{,}1275/n}\\), e você quer que ela valha 0,01:

\\[
\\begin{aligned}
\\sqrt{\\frac{0{,}1275}{n}} &= \\frac{0{,}01}{1{,}96} \\approx 0{,}0051 \\\\
\\frac{0{,}1275}{n} &\\approx 0{,}000026 && \\text{eleve os dois lados ao quadrado} \\\\
n &\\approx 4.900
\\end{aligned}
\\]

Para meio ponto, a largura cai pela metade e o teste precisa de quatro vezes mais exemplos: uns 19.600.
{% end %}

**4.** Cinco seeds de outro modelo deram 71,2, 70,4, 72,0, 71,0 e 70,9. Calcule a média, \\(s\\), o erro padrão e o intervalo de 95%.

{% solution() %}
A soma é 355,5, e a média é 71,1. As distâncias até a média são 0,1, −0,7, 0,9, −0,1 e −0,2. Os quadrados somam

\\[
0{,}01 + 0{,}49 + 0{,}81 + 0{,}01 + 0{,}04 = 1{,}36
\\]

Então \\(s^2 = 1{,}36/4 = 0{,}34\\) e \\(s \\approx 0{,}583\\). O erro padrão é \\(0{,}583/\\sqrt{5} \\approx 0{,}26\\). Com cinco valores o multiplicador é 2,78, e a meia largura é \\(2{,}78 \\cdot 0{,}26 \\approx 0{,}72\\). O intervalo vai de 70,4 a 71,8.
{% end %}

**5.** Uma tabela informa "92,3 ± 0,4 (desvio padrão, 3 seeds)". Qual é o intervalo de 95% para a média?

{% solution() %}
O erro padrão é \\(0{,}4/\\sqrt{3} \\approx 0{,}23\\). Com três valores, o multiplicador da tabela é 4,30, e a meia largura é \\(4{,}30 \\cdot 0{,}23 \\approx 0{,}99\\). O intervalo vai de 91,3 a 93,3.

A meia largura é duas vezes e meia o "±" impresso.
{% end %}

**6.** Uma amostra tem três valores: 2, 4 e 9. Contando a ordem, quantas reamostragens de bootstrap existem? Em quantas o 9 fica de fora? Compare com os 37% do texto.

{% solution() %}
Cada um dos três sorteios tem três resultados possíveis: \\(3 \\cdot 3 \\cdot 3 = 27\\) reamostragens.

O 9 fica de fora quando os três sorteios caem em 2 ou 4: \\(2 \\cdot 2 \\cdot 2 = 8\\) casos, e \\(8/27 \\approx 0{,}296\\). É a conta do texto com \\(n = 3\\), \\((2/3)^3\\). Com \\(n = 200\\) ela deu 0,367, e para \\(n\\) grande encosta em \\(e^{-1} \\approx 0{,}368\\), com o \\(e\\) da aula 4.
{% end %}

**7.** Você troca um batch de 32 exemplos por um de 512. Por quanto cai o ruído do gradiente? Por quanto sobe o custo de cada passo?

{% solution() %}
O batch cresce \\(512/32 = 16\\) vezes. O ruído vai com \\(1/\\sqrt{B}\\) e cai \\(\\sqrt{16} = 4\\) vezes. O custo de cada passo sobe 16 vezes.
{% end %}

**8.** Dois modelos foram avaliados nos mesmos 200 exemplos. O modelo A acertou 170 (85%) e o B acertou 174 (87%). Calcule o intervalo de 95% do B e compare com o do A. Dá para concluir que os modelos empatam? E que o B é melhor?

{% solution() %}
Para o B, \\(\\text{SE} = \\sqrt{0{,}87 \\cdot 0{,}13/200} \\approx 0{,}0238\\), e a meia largura é \\(1{,}96 \\cdot 0{,}0238 \\approx 0{,}047\\). O intervalo vai de 82,3% a 91,7%. O do A ia de 80,1% a 89,9%. Os dois se sobrepõem quase inteiros.

Nenhuma das duas conclusões sai daí. Cada intervalo responde "onde está a acurácia deste modelo?", e a pergunta agora é "qual é a diferença entre os dois?". Além disso, os modelos viram os mesmos exemplos, e essa informação ficou de fora. Se o B acerta tudo o que o A acerta e mais 4 exemplos, a história é uma. Se eles discordam em 40 exemplos, 22 a favor do B e 18 a favor do A, é outra, e as duas dão 170 contra 174.

A conta certa olha para as diferenças, exemplo a exemplo ou seed a seed, e pergunta se elas poderiam ser obra do sorteio. É o assunto da aula 31.
{% end %}
