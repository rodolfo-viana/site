+++
title = "Quando uma informação muda a conta"
description = "Um exame bom dá positivo e mesmo assim você provavelmente não tem a doença. Condicional, Bayes e a probabilidade de uma frase."
date = "2026-12-24"
weight = 24
slug = "quando-uma-informacao-muda-a-conta"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-conditional"
math = true
toc = true
+++

# O exame deu positivo

Uma doença atinge 1 em cada 100 pessoas. Existe um exame para ela, e ele é bom: detecta 90% dos doentes. Como todo exame, às vezes se engana para o outro lado e dá positivo para 9% das pessoas saudáveis. Você faz o exame sem ter sintoma nenhum, e o resultado vem positivo. Qual é a probabilidade de você estar doente?

Muita gente responde 90%. A resposta certa fica perto de 9%. Os números são inventados, mas a situação é a de qualquer exame de rastreamento.

Para ver de onde sai o 9%, troque as porcentagens por gente. Imagine 1.000 pessoas fazendo o exame:

| | Quantas | Com exame positivo |
|---|:-:|:-:|
| Doentes | 10 | 9 |
| Saudáveis | 990 | 89 |
| Total | 1.000 | 98 |

Dos 10 doentes, o exame detecta 90%, que são 9. Dos 990 saudáveis, 9% recebem um alarme falso: \\(0{,}09 \\cdot 990 = 89{,}1\\), e como não existe um décimo de pessoa, fico com 89. Ao todo, 98 pessoas recebem positivo, e você é uma delas. Só 9 dessas 98 estão doentes:

\\[
\\frac{9}{98} \\approx 0{,}092
\\]

Cerca de 9,2%. O exame continua sendo bom. Acontece que os saudáveis são tantos que 9% deles dão mais gente do que 90% dos doentes.

{{ lesson_video(name="mil-pessoas", title="Animação: mil pessoas são separadas pelo resultado do exame", caption="De 1.000 pessoas, 10 estão doentes. O exame dá positivo para 9 delas e para 89 saudáveis. Entre os 98 positivos, 9 estão doentes.") }}

A figura mostra as mesmas 1.000 pessoas, já agrupadas, e deixa você mudar os três números do problema.

{{ result_chart(id="pessoas", title="Mil pessoas e o resultado do exame", description="Figura interativa: 1.000 pessoas em uma grade, com controles para a parcela de doentes, a taxa de detecção e a taxa de alarme falso. Com 1%, 90% e 9%, há 9 doentes e 89 saudáveis entre os 98 positivos: 9/98, cerca de 0,092.") }}

Leve "Doentes" para 10%. Agora são 90 doentes e 81 saudáveis entre os 171 positivos, e \\(90/171 \\approx 0{,}526\\). O exame é o mesmo, e a resposta mudou de 9% para 53%, porque mudou o grupo de onde você veio.

# A tabela conjunta

Para tirar o arredondamento do caminho, daqui em diante o grupo tem 10.000 pessoas, e todas as contas dão número inteiro. São 100 doentes, 90 deles com positivo, e 9.900 saudáveis, 891 deles com positivo. Cada pessoa cai em uma de quatro casas:

| | Positivo | Negativo | Total |
|---|:-:|:-:|:-:|
| **Doente** | 90 | 10 | 100 |
| **Saudável** | 891 | 9.009 | 9.900 |
| **Total** | 981 | 9.019 | 10.000 |

Sorteie uma dessas 10.000 pessoas. Todas têm a mesma chance de sair, então a regra da aula passada vale: a probabilidade de a pessoa cair em uma casa é a contagem da casa dividida por 10.000.

| | Positivo | Negativo | Total |
|---|:-:|:-:|:-:|
| **Doente** | 0,009 | 0,001 | 0,01 |
| **Saudável** | 0,0891 | 0,9009 | 0,99 |
| **Total** | 0,0981 | 0,9019 | 1 |

As quatro casas do meio formam a **distribuição conjunta**: a probabilidade de cada combinação das duas coisas, saúde e exame. Na notação da aula passada, com a vírgula no lugar do "e":

\\[
P(\\text{doente}, \\text{positivo}) = \\frac{90}{10.000} = 0{,}009
\\]

As quatro somam 1, como em toda distribuição.

Os totais, nas margens da tabela, são as **marginais**: a probabilidade de uma coisa sem olhar para a outra. Somando a coluna do positivo, \\(P(\\text{positivo}) = 0{,}009 + 0{,}0891 = 0{,}0981\\). Somando a linha do doente, \\(P(\\text{doente}) = 0{,}009 + 0{,}001 = 0{,}01\\), o 1% do começo. O nome vem das margens mesmo. Nos papers, "marginalizar" uma variável é somar a conjunta sobre todos os valores dela.

# Probabilidade condicional

Quando o resultado chega positivo, a coluna do negativo deixa de ser possível. Sobram as 981 pessoas da coluna do positivo, e a pergunta passa a ser feita dentro delas: 90 das 981 estão doentes.

\\[
P(\\text{doente} \\mid \\text{positivo}) = \\frac{90}{981} \\approx 0{,}0917
\\]

A barra vertical lê-se "dado". Essa é a **probabilidade condicional**: a probabilidade de uma coisa, dado que a outra aconteceu. Dividindo em cima e embaixo por 10.000, a mesma conta sai das probabilidades da tabela:

\\[
\\begin{aligned}
& P(\\text{doente} \\mid \\text{positivo}) \\\\[4pt]
& \\quad = \\frac{P(\\text{doente}, \\text{positivo})}{P(\\text{positivo})} \\\\[4pt]
& \\quad = \\frac{0{,}009}{0{,}0981} \\approx 0{,}0917
\\end{aligned}
\\]

Em geral, para dois eventos A e B, com \\(P(B)\\) maior que zero:

\\[
P(A \\mid B) = \\frac{P(A, B)}{P(B)}
\\]

Condicionar é cortar o espaço amostral e refazer a fração dentro do que sobrou. O último exercício da aula passada fez isso com os dados: o aviso "a soma deu pelo menos 10" deixou 6 casas possíveis, 2 delas com dados iguais, e a probabilidade de dados iguais passou de 1/6 para \\(2/6\\).

Dentro do corte, as probabilidades voltam a somar 1. Entre os positivos, \\(891/981 \\approx 0{,}9083\\) estão saudáveis, e \\(0{,}0917 + 0{,}9083 = 1\\). Uma condicional é uma distribuição como as outras, só que de um mundo menor.

## A ordem importa

O 90% do começo também é uma condicional, com os termos na outra ordem. "O exame detecta 90% dos doentes" olha só para a linha dos doentes:

\\[
\\begin{aligned}
P(\\text{positivo} \\mid \\text{doente}) &= \\frac{90}{100} = 0{,}9 \\\\[8pt]
P(\\text{doente} \\mid \\text{positivo}) &= \\frac{90}{981} \\approx 0{,}0917
\\end{aligned}
\\]

O numerador é o mesmo, as 90 pessoas doentes com positivo. Muda o denominador: 100 doentes em um caso, 981 positivos no outro. Quem responde 90% à pergunta do começo trocou uma condicional pela outra.

Fora dos exames a diferença salta aos olhos. Quase todo jogador profissional de basquete é alto, e quase nenhuma pessoa alta é jogador profissional de basquete.

Na figura, o quadrado inteiro vale 1, e cada retângulo é uma casa da tabela conjunta: a largura é a parcela de doentes ou de saudáveis, e a altura pintada é a parcela com positivo dentro de cada grupo.

{{ result_chart(id="tabela", title="A tabela conjunta como áreas", description="Figura interativa: um quadrado de área 1 dividido em doentes e saudáveis, com a parte de exame positivo pintada. Com 1% de doentes, a área dos doentes com positivo vale 0,009 e a dos saudáveis com positivo vale 0,0891. Dado positivo, 0,009/0,0981, cerca de 0,092. Dado doente, 0,009/0,01 = 0,9.") }}

Com 1% de doentes, a coluna deles é um fio na borda esquerda. Escolha "Dado positivo" e sobra só a área pintada, quase toda de saudáveis. Escolha "Dado doente" e sobra só o fio, quase todo pintado. As duas condicionais dividem a mesma área, 0,009, por totais diferentes.

# A regra de Bayes

Na prática, ninguém entrega a tabela pronta. O que se conhece são três números: a parcela de doentes, \\(P(\\text{doente}) = 0{,}01\\), e as duas taxas do exame, \\(P(\\text{positivo} \\mid \\text{doente}) = 0{,}9\\) e \\(P(\\text{positivo} \\mid \\text{saudável}) = 0{,}09\\). O que se quer é a condicional na outra ordem. A tabela mostra o caminho, em três passos.

O primeiro é a casa dos doentes com positivo. Ela foi preenchida assim: 1% das pessoas, e 90% dessas.

\\[
\\begin{aligned}
& P(\\text{doente}, \\text{positivo}) \\\\
& \\quad = P(\\text{doente}) \\cdot P(\\text{positivo} \\mid \\text{doente}) \\\\
& \\quad = 0{,}01 \\cdot 0{,}9 = 0{,}009
\\end{aligned}
\\]

O segundo é o total da coluna. Há dois jeitos de receber um positivo, estando doente ou estando saudável, e um exclui o outro:

\\[
\\begin{aligned}
P(\\text{positivo}) &= 0{,}01 \\cdot 0{,}9 + 0{,}99 \\cdot 0{,}09 \\\\
&= 0{,}009 + 0{,}0891 = 0{,}0981
\\end{aligned}
\\]

O terceiro é a divisão, \\(0{,}009 / 0{,}0981 \\approx 0{,}0917\\). Os três passos em uma fórmula só, com A e B no lugar de doente e positivo:

\\[
P(A \\mid B) = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)}
\\]

É a **regra de Bayes**. Ela inverte uma condicional: entra \\(P(B \\mid A)\\), sai \\(P(A \\mid B)\\). Dá para chegar nela sem tabela. A definição da condicional, multiplicada por \\(P(B)\\) dos dois lados, diz que \\(P(A, B) = P(A \\mid B) \\cdot P(B)\\). Trocando os papéis de A e B, \\(P(A, B) = P(B \\mid A) \\cdot P(A)\\). As duas expressões valem a mesma coisa. Iguale uma à outra, divida por \\(P(B)\\), e a regra aparece.

As peças têm nome, e os papers usam os nomes em inglês. \\(P(A)\\) é o **prior**: o que você sabia antes de ver o resultado, aqui 0,01. \\(P(A \\mid B)\\) é o **posterior**: o que você sabe depois, aqui 0,0917. O positivo multiplicou a probabilidade por 9, e ela continua baixa porque partiu de muito baixo. O termo \\(P(B \\mid A)\\) volta na aula 29 com o nome de verossimilhança.

Em código, os três passos são três linhas:

```python
import numpy as np

prior = np.array([0.01, 0.99])         # ill, healthy
positive = np.array([0.90, 0.09])      # P(positive | ill), P(positive | healthy)
joint = prior * positive               # [0.009  0.0891]
posterior = joint / joint.sum()        # divide by P(positive) = 0.0981
print(posterior.round(4))              # [0.0917 0.9083]
```

## Um segundo exame

Suponha agora que todos os que deram positivo repitam o exame. O posterior do primeiro vira o prior do segundo: quem refaz o exame são as 981 pessoas da coluna do positivo. Dos 90 doentes, 90% dão positivo de novo, 81 pessoas. Dos 891 saudáveis, 9% dão positivo de novo: 80,19, outro número quebrado, que a fração aceita sem reclamar.

\\[
\\begin{aligned}
P(\\text{doente} \\mid \\text{dois positivos}) &= \\frac{81}{81 + 80{,}19} \\\\[4pt]
&\\approx 0{,}5025
\\end{aligned}
\\]

Depois de dois positivos, a chance é meio a meio. Um terceiro levaria a 0,91.

A conta supõe que, entre os doentes e também entre os saudáveis, errar no primeiro exame não muda a chance de errar no segundo. Se o alarme falso vem de alguma coisa no corpo da pessoa que confunde o exame, repetir o mesmo exame repete a confusão, e o segundo positivo vale bem menos do que a conta diz.

# Independência, de novo

A aula passada disse que dois eventos são independentes quando saber de um não muda a probabilidade do outro. Agora a frase tem notação: \\(P(A \\mid B) = P(A)\\). Nos dados, \\(P(\\text{segundo dado 6} \\mid \\text{primeiro dado 6}) = 1/6\\), o mesmo que \\(P(\\text{segundo dado 6})\\). No exame, \\(P(\\text{doente} \\mid \\text{positivo}) \\approx 0{,}0917\\) e \\(P(\\text{doente}) = 0{,}01\\). Não são independentes, e ainda bem: um exame independente da doença não serviria para nada.

A regra do produto que vale sempre é a do primeiro passo de Bayes:

\\[
P(A, B) = P(A) \\cdot P(B \\mid A)
\\]

Com independência, \\(P(B \\mid A)\\) é só \\(P(B)\\), e sobra o produto simples da aula passada. Sem ela, a condicional carrega a diferença. Tire duas cartas de um baralho de 52 sem devolver a primeira. A chance de dois ases é \\(\\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{1}{221}\\), perto de 0,0045, porque depois do primeiro ás sobram 3 ases em 51 cartas.

# A probabilidade de uma frase

Com três eventos, a regra se repete, e cada fator novo é condicionado em tudo o que veio antes:

\\[
\\begin{aligned}
& P(A, B, C) \\\\
& \\quad = P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A, B)
\\end{aligned}
\\]

É a **regra da cadeia** da probabilidade. O nome é o mesmo da aula 9, e a ideia é outra. Ela vale para qualquer número de eventos, e é assim que um modelo de linguagem dá probabilidade a uma frase. A aula 4 ficou devendo este porquê: o produto vale sem independência, já que cada fator leva em conta as palavras anteriores. O modelo não devolve um número para a frase inteira. Para cada posição, devolve uma categórica sobre o vocabulário, dadas as palavras anteriores. Em "o gato bebe leite", com números inventados:

| Palavra | Condicional | Valor |
|---|---|:-:|
| o | \\(P(\\text{o})\\) | 0,1 |
| gato | \\(P(\\text{gato} \\mid \\text{o})\\) | 0,01 |
| bebe | \\(P(\\text{bebe} \\mid \\text{o gato})\\) | 0,05 |
| leite | \\(P(\\text{leite} \\mid \\text{o gato bebe})\\) | 0,4 |

\\[
\\begin{aligned}
& P(\\text{o gato bebe leite}) \\\\
& \\quad = 0{,}1 \\cdot 0{,}01 \\cdot 0{,}05 \\cdot 0{,}4 = 0{,}00002
\\end{aligned}
\\]

Repare no 0,4. Sozinha, "leite" é uma palavra rara, mas depois de "o gato bebe" ela é a aposta óbvia. As mesmas palavras em outra ordem, "leite bebe o gato", passam por outras condicionais: \\(0{,}001 \\cdot 0{,}002 \\cdot 0{,}2 \\cdot 0{,}01 = 0{,}000000004\\), ou \\(4 \\cdot 10^{-9}\\), 5.000 vezes menos. Um detalhe: 0,00002 é a chance de o texto começar com essas quatro palavras. Para ele acabar ali, entra mais um fator, a chance do token que marca o fim.

{{ result_chart(id="frase", title="A probabilidade de uma frase, palavra por palavra", description="Figura interativa: a probabilidade condicional de cada palavra de uma frase e o produto acumulado. Para 'o gato bebe leite', 0,1 · 0,01 · 0,05 · 0,4 = 0,00002, e a soma dos logaritmos é −10,82. Para 'leite bebe o gato', o produto é 0,000000004.") }}

Os produtos encolhem depressa, e a saída é a da aula passada, o logaritmo:

\\[
\\begin{aligned}
& \\ln 0{,}1 + \\ln 0{,}01 + \\ln 0{,}05 + \\ln 0{,}4 \\\\
& \\quad \\approx -2{,}303 - 4{,}605 - 2{,}996 - 0{,}916 \\\\
& \\quad = -10{,}82
\\end{aligned}
\\]

Trocando o sinal e dividindo pelas 4 palavras, dá 2,70 por palavra. Esse número é a loss do modelo de linguagem nessa frase: a cross-entropy da aula 5, com uma condicional por palavra. Treinar o modelo é fazer subir as condicionais das frases que as pessoas de fato escreveram.

No treino a frase já está escrita, e dá para pedir as quatro previsões de uma vez. A entrada é a frase empurrada uma posição, com um token de início na frente. O alvo é a própria frase:

| Posição | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Entrada | início | o | gato | bebe |
| Alvo | o | gato | bebe | leite |

A máscara causal da aula 19 deixa cada posição ver a própria entrada e as anteriores. Na posição 3, o modelo vê "início", "o" e "gato", e o alvo é "bebe". Sem a máscara, veria também o "bebe" que entra na posição 4, e a resposta estaria na frente dele. Ao gerar texto, a frase ainda não existe. A entrada da posição 4 é a palavra escolhida na posição 3, e as previsões têm de sair uma de cada vez.

## Como os papers escrevem

A barra das condicionais está em todo paper de classificação. \\(p(y \\mid x)\\) é a distribuição da classe \\(y\\) dada a entrada \\(x\\). As três probabilidades que a softmax devolveu na aula 6 eram \\(p(y \\mid x)\\) para uma imagem \\(x\\) específica. Outra imagem, outra distribuição. Quando os parâmetros do modelo entram na notação, ela vira \\(p\_\\theta(y \\mid x)\\). Em modelos de linguagem, \\(p(w\_t \\mid w\_1, \\dots, w\_{t-1})\\) é a distribuição da palavra na posição \\(t\\) dadas as anteriores, às vezes abreviada para \\(p(w\_t \\mid w\_{\\lt t})\\).

# Um filtro de spam

Bayes também serve para classificar. Em 100 e-mails antigos, 40 eram spam e 60 eram normais. A palavra "grátis" aparecia em 24 dos 40 spams e em 3 dos 60 normais (números inventados). Chega um e-mail com "grátis". Dos \\(24 + 3 = 27\\) e-mails antigos com a palavra, 24 eram spam:

\\[
P(\\text{spam} \\mid \\text{grátis}) = \\frac{24}{27} \\approx 0{,}889
\\]

Uma palavra só é pouca evidência. Outra palavra, "reunião", aparecia em 2 dos 40 spams e em 18 dos 60 normais. Para julgar um e-mail com as duas, seria preciso contar em quantos spams elas aparecem juntas. Com milhares de palavras, não há e-mail antigo que chegue para contar todas as combinações. O atalho é supor que, dentro de cada classe, as palavras são independentes, e multiplicar:

| | Spam | Normal |
|---|:-:|:-:|
| Prior | 0,4 | 0,6 |
| \\(P(\\text{grátis} \\mid \\text{classe})\\) | 0,6 | 0,05 |
| \\(P(\\text{reunião} \\mid \\text{classe})\\) | 0,05 | 0,3 |
| Produto | 0,012 | 0,009 |

Os dois produtos são casas de uma conjunta, e o resto é o terceiro passo de Bayes:

\\[
\\begin{aligned}
& P(\\text{spam} \\mid \\text{grátis}, \\text{reunião}) \\\\[4pt]
& \\quad = \\frac{0{,}012}{0{,}012 + 0{,}009} = \\frac{0{,}012}{0{,}021} \\approx 0{,}571
\\end{aligned}
\\]

A palavra "reunião" puxou a probabilidade de 0,889 para 0,571. Esse classificador se chama **naive Bayes**, o Bayes ingênuo. A ingenuidade está na suposição de independência: "grátis" e "promoção" andam juntas, e multiplicar as duas conta a mesma evidência duas vezes. Mesmo assim ele costuma acertar a classe, e segue sendo um baseline comum em classificação de texto.

```python
import numpy as np

prior = np.array([0.4, 0.6])           # spam, normal
free = np.array([0.60, 0.05])          # P("grátis" | class)
meeting = np.array([0.05, 0.30])       # P("reunião" | class)
joint = prior * free * meeting         # [0.012 0.009]
print((joint / joint.sum()).round(3))  # [0.571 0.429]
```

# Onde isso aparece em machine learning

Os modelos de linguagem e o \\(p(y \\mid x)\\) já apareceram. Falta o caso do começo, visto por quem treina um classificador. Troque "exame" por "modelo" e "doença" por "fraude": é um detector de uma classe rara.

A acurácia engana nesse cenário. Um modelo que responde "saudável" para todo mundo acerta 9.900 de 10.000, ou 99%, e não encontra nenhum doente. Com classes desbalanceadas, as medidas úteis são duas condicionais. O **recall** pergunta: dos que são da classe, quantos o modelo apontou? É \\(P(\\text{positivo} \\mid \\text{doente}) = 0{,}9\\). A **precision** pergunta: dos que o modelo apontou, quantos são mesmo da classe? É \\(P(\\text{doente} \\mid \\text{positivo}) \\approx 0{,}092\\).

São as duas ordens da seção "A ordem importa". Um detector com recall de 90% e precision de 9% acha quase todos os casos, e nove em cada dez alarmes dele são falsos. Além disso, a precision depende do prior. O mesmo modelo, levado para um lugar onde a classe é mais comum, tem precision maior sem que nenhum peso mude. Uma precision medida em um conjunto de teste com metade de exemplos positivos não vale para um mundo em que eles são 1%.

# Onde as pessoas tropeçam

O erro mais comum é trocar \\(P(A \\mid B)\\) por \\(P(B \\mid A)\\). Antes de usar uma condicional, diga qual é o grupo que está embaixo da fração: "entre os doentes" ou "entre os positivos".

O segundo é esquecer o prior e julgar o resultado só pela qualidade do exame. Os mesmos 90% e 9% deram 0,092 com 1% de doentes e 0,526 com 10%.

O terceiro é concluir que o exame não presta. Ele levou a probabilidade de 1% para 9%, o que justifica investigar, e o resultado negativo quase encerra o assunto, como mostra o exercício 1.

O último é multiplicar evidências como se fossem independentes quando elas têm a mesma origem. Vale para o exame repetido, para as palavras do naive Bayes e para duas notícias que copiaram a mesma fonte: parecem duas confirmações e são uma só.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| conjunta \\(P(A, B)\\) | probabilidade de A e B juntos; uma casa da tabela |
| marginal \\(P(B)\\) | total de uma linha ou coluna: a conjunta somada sobre a outra variável |
| \\(P(A \\mid B)\\) | probabilidade de A dado B: \\(P(A, B) / P(B)\\) |
| regra de Bayes | \\(P(A \\mid B) = P(B \\mid A) \\cdot P(A) / P(B)\\) |
| prior e posterior | \\(P(A)\\), antes da evidência, e \\(P(A \\mid B)\\), depois dela |
| independência | \\(P(A \\mid B) = P(A)\\) |
| regra do produto | \\(P(A, B) = P(A) \\cdot P(B \\mid A)\\), sempre |
| regra da cadeia | \\(P(A, B, C) = P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A, B)\\) |
| \\(p(y \\mid x)\\) | distribuição da saída \\(y\\) dada a entrada \\(x\\) |
| naive Bayes | Bayes supondo independência dentro de cada classe |
| recall | \\(P(\\text{apontado} \\mid \\text{é da classe})\\) |
| precision | \\(P(\\text{é da classe} \\mid \\text{apontado})\\) |

# Exercícios

**1.** Use a tabela das 10.000 pessoas. Seu exame deu negativo. Qual é a probabilidade de você estar doente mesmo assim?

{% solution() %}
Dado negativo, sobra a coluna do negativo, com 9.019 pessoas. Dessas, 10 estão doentes:

\\[
\\begin{aligned}
P(\\text{doente} \\mid \\text{negativo}) &= \\frac{10}{9.019} \\\\[4pt]
&\\approx 0{,}0011
\\end{aligned}
\\]

Cerca de 0,11%. O negativo derruba a probabilidade de 1% para perto de um décimo disso.
{% end %}

**2.** Com os dois dados da aula passada, calcule \\(P(\\text{soma 8} \\mid \\text{primeiro dado 3})\\) e \\(P(\\text{primeiro dado 3} \\mid \\text{soma 8})\\).

{% solution() %}
Dado que o primeiro dado deu 3, sobram as 6 casas da linha 3. A soma é 8 em uma delas, a (3, 5): \\(P(\\text{soma 8} \\mid \\text{primeiro dado 3}) = 1/6\\).

Dado que a soma deu 8, sobram 5 casas: (2, 6), (3, 5), (4, 4), (5, 3) e (6, 2). O primeiro dado é 3 em uma delas: \\(P(\\text{primeiro dado 3} \\mid \\text{soma 8}) = 1/5\\).

O numerador é o mesmo, 1 casa, e os denominadores são diferentes.
{% end %}

**3.** O mesmo exame é aplicado só a pessoas com sintomas, e nesse grupo 10% têm a doença. Monte a conta com 10.000 pessoas e calcule \\(P(\\text{doente} \\mid \\text{positivo})\\).

{% solution() %}
São 1.000 doentes e 9.000 saudáveis. Positivos entre os doentes: \\(0{,}9 \\cdot 1.000 = 900\\). Positivos entre os saudáveis: \\(0{,}09 \\cdot 9.000 = 810\\).

\\[
\\begin{aligned}
P(\\text{doente} \\mid \\text{positivo}) &= \\frac{900}{900 + 810} \\\\[4pt]
&= \\frac{900}{1.710} \\approx 0{,}526
\\end{aligned}
\\]
{% end %}

**4.** Uma fábrica tem duas máquinas. A máquina A faz 70% das peças, e 2% das peças dela saem com defeito. A máquina B faz 30%, com 5% de defeito. Uma peça com defeito foi encontrada. Qual é a probabilidade de ela ter vindo da máquina B?

{% solution() %}
Pela regra de Bayes. As duas casas com defeito:

\\[
\\begin{aligned}
P(B, \\text{defeito}) &= 0{,}3 \\cdot 0{,}05 = 0{,}015 \\\\[8pt]
P(A, \\text{defeito}) &= 0{,}7 \\cdot 0{,}02 = 0{,}014
\\end{aligned}
\\]

\\[
\\begin{aligned}
P(B \\mid \\text{defeito}) &= \\frac{0{,}015}{0{,}015 + 0{,}014} \\\\[4pt]
&= \\frac{0{,}015}{0{,}029} \\approx 0{,}517
\\end{aligned}
\\]

A máquina B faz menos peças e mesmo assim é a origem mais provável do defeito.
{% end %}

**5.** Calcule a soma dos logaritmos para "leite bebe o gato", com as condicionais 0,001; 0,002; 0,2 e 0,01. Qual é a loss média por palavra?

{% solution() %}
\\[
\\begin{aligned}
& \\ln 0{,}001 + \\ln 0{,}002 + \\ln 0{,}2 + \\ln 0{,}01 \\\\
& \\quad \\approx -6{,}908 - 6{,}215 - 1{,}609 - 4{,}605 \\\\
& \\quad = -19{,}34
\\end{aligned}
\\]

Trocando o sinal e dividindo por 4, a loss média é 4,83 por palavra, contra 2,70 da frase na ordem natural. Loss maior quer dizer frase menos provável para o modelo.
{% end %}

**6.** Você tira duas cartas de um baralho de 52, sem devolver a primeira. Qual é a probabilidade de as duas serem de copas? E se devolvesse a primeira antes de tirar a segunda?

{% solution() %}
Sem devolver, pela regra do produto. O baralho tem 13 cartas de copas:

\\[
\\begin{aligned}
P(\\text{duas copas}) &= \\frac{13}{52} \\cdot \\frac{12}{51} = \\frac{156}{2.652} \\\\[4pt]
&= \\frac{1}{17} \\approx 0{,}059
\\end{aligned}
\\]

Devolvendo, as duas tiradas são independentes: \\(\\frac{13}{52} \\cdot \\frac{13}{52} = \\frac{1}{16} = 0{,}0625\\).
{% end %}

**7.** Um detector de fraude analisa 1.000 transações, das quais 20 são fraudes. Ele aponta 50 transações, e 15 delas são fraudes de verdade. Calcule a precision, o recall e a acurácia. Compare a acurácia com a de um modelo que nunca aponta nada.

{% solution() %}
Precision: \\(P(\\text{fraude} \\mid \\text{apontada}) = 15/50 = 0{,}3\\). Recall: \\(P(\\text{apontada} \\mid \\text{fraude}) = 15/20 = 0{,}75\\).

Para a acurácia, faltam os acertos entre as transações normais. O detector apontou \\(50 - 15 = 35\\) normais por engano, então acertou \\(980 - 35 = 945\\) delas. A acurácia é \\((15 + 945)/1.000 = 0{,}96\\).

O modelo que nunca aponta nada acerta as 980 normais: acurácia 0,98, maior que a do detector, com recall zero.
{% end %}

**8.** Em um programa de rastreamento, o primeiro exame custa R$ 20 por pessoa, e cada positivo leva a um segundo exame de R$ 200. Com a tabela das 10.000 pessoas, qual é o custo médio por pessoa?

{% solution() %}
Todos fazem o primeiro exame: \\(10.000 \\cdot 20 = 200.000\\). Os 981 positivos fazem o segundo: \\(981 \\cdot 200 = 196.200\\). O total é 396.200 reais, e a média é \\(396.200 / 10.000 = 39{,}62\\) reais por pessoa.

A mesma conta sai das probabilidades: \\(20 + 0{,}0981 \\cdot 200 = 39{,}62\\). Cada custo entrou multiplicado pela probabilidade de acontecer. Essa média pesada pelas probabilidades é o assunto da próxima aula.
{% end %}
