+++
title = "Muitos números de uma vez"
description = "Índices, somatório, produtório e média, com cupom de mercado, notas de prova e bar com milionário: como ler uma fórmula de paper pedaço por pedaço"
date = "2026-12-22"
weight = 5
slug = "muitos-numeros-de-uma-vez"

[taxonomies]
tags = ["matemática", "funções"]

[extra]
d3 = true
chart_script = "lesson-sums"
math = true
toc = true
+++

# O cupom do mercado

Você comprou quatro coisas. O cupom lista cada uma com preço e quantidade:

| Item \\(i\\) | Produto | Preço \\(p\_i\\) (R$) | Quantidade \\(q\_i\\) | Preço × quantidade |
|---|---|---|---|---|
| 1 | Arroz | 6 | 2 | 12 |
| 2 | Leite | 5 | 4 | 20 |
| 3 | Café | 18 | 1 | 18 |
| 4 | Banana | 4 | 3 | 12 |

O total é \\(12 + 20 + 18 + 12 = 62\\) reais. O caixa faz sempre a mesma coisa: pega um item, multiplica, soma ao que já tinha e passa para o próximo. Com 4 itens dá para escrever a conta inteira. Com os 60 mil exemplos de um dataset, não dá.

Esta aula é sobre a escrita curta para "faça isso com cada um e junte tudo". Não há conta nova aqui, só somas, multiplicações e divisões. Há muito símbolo, e é ele que faz tanta gente pular as fórmulas de um paper.

# Índices

Em vez de inventar uma letra para cada preço, a matemática usa uma letra só com um número embaixo. O preço do arroz é \\(p\_1\\), o do leite é \\(p\_2\\), e assim por diante. O número é o **índice**, e diz *qual* item, como o número de um armário. Em \\(p\_1\\), o 1 não entra em conta nenhuma.

Para falar de um item qualquer, põe-se uma letra no lugar do número: \\(p\_i\\) é "o preço do item \\(i\\)". A quantidade total de itens costuma ser \\(n\\) (ou \\(N\\)). No cupom, \\(n = 4\\) e \\(i\\) vai de 1 a 4.

Você já viu isso nas aulas passadas: \\((x\_1, y\_1)\\) na inclinação, \\(w\_1\\) e \\(w\_2\\) nos pesos do aluguel.

{% note(header="Em Python começa do zero") %}
Fórmulas quase sempre contam a partir de 1, e listas do Python contam a partir de 0. O \\(p\_1\\) da fórmula é o `p[0]` do código, e o \\(p\_n\\) é o `p[n-1]`. Muito bug em implementação de paper nasce dessa diferença.
{% end %}

# O somatório

O símbolo \\(\\Sigma\\) é a letra grega sigma maiúscula, o S de soma. O total do cupom se escreve assim:

\\[
\\sum\_{i=1}^{4} p\_i \\, q\_i
\\]

São três informações em volta dele:

- **embaixo**, \\(i = 1\\): qual letra vai mudar e onde ela começa
- **em cima**, 4: onde ela termina, incluindo o próprio 4
- **à direita**, \\(p\_i \\, q\_i\\): o que calcular para cada valor de \\(i\\)

Lê-se "soma de \\(p\_i\\) vezes \\(q\_i\\), com \\(i\\) indo de 1 a 4". Para abrir a conta, troque \\(i\\) por 1, depois por 2, até o fim, com um sinal de mais entre os pedaços:

\\[
\\begin{aligned}
\\sum\_{i=1}^{4} p\_i \\, q\_i &= p\_1 q\_1 + p\_2 q\_2 + p\_3 q\_3 + p\_4 q\_4 \\\\
&= 6 \\cdot 2 + 5 \\cdot 4 + 18 \\cdot 1 + 4 \\cdot 3 \\\\
&= 62
\\end{aligned}
\\]

Se você programa, o \\(\\Sigma\\) é um `for` com um acumulador:

```python
total = 0
for i in range(4):
    total = total + p[i] * q[i]
```

Avance o laço passo a passo:

{{ result_chart(id="somatorio", title="O somatório como um laço", description="Figura interativa: o cupom de quatro itens e o total acumulado. Depois do item 1 o total é 12, depois do 2 é 32, depois do 3 é 50 e depois do 4 é 62.") }}

A letra não importa. \\(\\sum\_{i=1}^{4} p\_i q\_i\\) e \\(\\sum\_{k=1}^{4} p\_k q\_k\\) são a mesma soma, assim como renomear a variável do `for` não muda o resultado. E o que está à direita pode ser qualquer conta com \\(i\\), até com o próprio \\(i\\), que aí deixa de ser só etiqueta e entra como número:

\\[
\\sum\_{i=1}^{4} i^2 = 1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30
\\]

Às vezes os limites não aparecem. \\(\\sum\_i p\_i\\) quer dizer "para todos os \\(i\\) que existirem", e o contexto diz quais são. Já \\(\\sum\_{i \\in B}\\) usa o símbolo \\(\\in\\), "pertence a": some só os termos cujo \\(i\\) está no grupo \\(B\\). É assim que muitos papers escrevem a soma sobre os exemplos de um batch.

## O que dá para fazer com ele

Três regras economizam trabalho, e as três são só o que você já sabe sobre somar.

**Um fator que não depende de \\(i\\) sai da soma.** Se tudo no mercado subir 10%, você não precisa recalcular item por item, basta multiplicar o total por 1,1:

\\[
\\sum\_{i=1}^{n} c \\, x\_i = c \\sum\_{i=1}^{n} x\_i
\\]

**A soma pode ser separada.** Somar preços com imposto dá o mesmo que somar os preços, somar os impostos e juntar:

\\[
\\sum\_{i=1}^{n} (x\_i + y\_i) = \\sum\_{i=1}^{n} x\_i + \\sum\_{i=1}^{n} y\_i
\\]

**Somar uma constante \\(n\\) vezes é multiplicar por \\(n\\).** Se cada uma das 4 sacolas custa R$ 0,50, são R$ 2:

\\[
\\sum\_{i=1}^{n} c = n \\cdot c
\\]

O que *não* vale é separar um produto ou um quadrado. A soma dos quadrados é uma coisa, e o quadrado da soma é outra. Com os números 1, 2 e 3:

\\[
\\sum\_{i=1}^{3} x\_i^2 = 1 + 4 + 9 = 14 \\qquad\\qquad \\Bigl(\\sum\_{i=1}^{3} x\_i\\Bigr)^2 = 6^2 = 36
\\]

# A média

Você já calcula médias: some tudo e divida pela quantidade. Agora dá para escrever:

\\[
\\bar{x} = \\frac{1}{n} \\sum\_{i=1}^{n} x\_i
\\]

O \\(\\bar{x}\\) se lê "x barra". Multiplicar por \\(\\frac{1}{n}\\) é o mesmo que dividir por \\(n\\), e os papers preferem essa forma. Quando encontrar um \\(\\frac{1}{n}\\) antes de um \\(\\Sigma\\), leia "a média de" e siga em frente.

A média é o ponto de equilíbrio dos dados. Imagine uma gangorra com um peso igual em cima de cada valor: ela fica na horizontal se você a apoiar na média. As distâncias dos que estão à esquerda compensam as dos que estão à direita.

{{ result_chart(id="media", title="A média como ponto de equilíbrio", description="Figura interativa: cinco pessoas com rendas de 2, 3, 3, 4 e uma quinta ajustável, em milhares de reais. Com a quinta em 3, a média é 3. Com a quinta em 23, a média sobe para 7, e quatro das cinco pessoas ficam abaixo dela.") }}

Aumente a renda da quinta pessoa. A média vai atrás, embora as outras quatro continuem ganhando o mesmo. É a velha história do milionário que entra no bar e deixa todo mundo rico "em média". Quando um paper informar só a média, vale perguntar se não há um milionário entre os dados.

## Nem todo mundo pesa igual

Na nota do semestre, a prova tem peso 6 e o trabalho tem peso 4. Você tirou 7 na prova e 9 no trabalho, as duas notas de 0 a 10. A média simples, 8, não serve, porque a prova pesa mais. A **média ponderada** multiplica cada valor pelo seu peso e divide pela soma dos pesos:

\\[
\\frac{\\sum\_{i} w\_i x\_i}{\\sum\_{i} w\_i} = \\frac{6 \\cdot 7 + 4 \\cdot 9}{6 + 4} = \\frac{42 + 36}{10} = 7{,}8
\\]

Se os pesos já somam 1, a divisão é por 1 e some: \\(0{,}6 \\cdot 7 + 0{,}4 \\cdot 9 = 7{,}8\\). Guarde isso. O mecanismo de attention dos transformers calcula médias ponderadas, com pesos que somam 1, e quem fabrica esses pesos é a softmax da próxima aula.

# O MSE, por extenso

Na aula 2 você calculou o erro quadrático médio em uma tabela. A fórmula que aparece nos papers é esta:

\\[
\\text{MSE} = \\frac{1}{n} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2
\\]

Leia de dentro para fora, como em uma composição de funções. Para o exemplo \\(i\\), pegue o valor verdadeiro \\(y\_i\\) e o previsto \\(\\hat{y}\_i\\). Subtraia. Eleve ao quadrado. Faça isso para todos e some. Divida por \\(n\\). Cada pedaço é uma coluna ou uma linha daquela tabela:

{{ lesson_video(name="mse-unrolled", title="Animação: a fórmula do erro quadrático médio aplicada aos seis apartamentos, pedaço por pedaço", caption="Cada pedaço da fórmula corresponde a uma etapa da tabela dos aluguéis, na reta 30x + 400.") }}

Para os seis apartamentos e a reta \\(30x + 400\\), \\(n = 6\\) e o resultado é o mesmo de antes, aproximadamente 10.833. O RMSE e o MAE da aula 3 mudam pouca coisa:

\\[
\\text{RMSE} = \\sqrt{\\frac{1}{n} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2}
\\qquad\\qquad
\\text{MAE} = \\frac{1}{n} \\sum\_{i=1}^{n} |y\_i - \\hat{y}\_i|
\\]

O neurônio também cabe em uma linha. Com \\(d\\) entradas em vez de duas:

\\[
h = \\text{ReLU}\\Bigl(\\sum\_{j=1}^{d} w\_j x\_j + b\\Bigr)
\\]

O \\(b\\) está fora da soma, porque é um só. É o cupom do mercado: as entradas são as quantidades, os pesos são os preços, e \\(b\\) é uma taxa fixa.

# O produtório

Trocando "some tudo" por "multiplique tudo", o símbolo passa a ser o pi maiúsculo, de produto:

\\[
\\prod\_{i=1}^{4} x\_i = x\_1 \\cdot x\_2 \\cdot x\_3 \\cdot x\_4
\\]

Uma entrega passa por quatro etapas independentes, e cada uma dá certo com probabilidade 0,95, 0,99, 0,9 e 0,98. O pacote só chega se todas derem certo:

\\[
\\prod\_{i=1}^{4} p\_i = 0{,}95 \\cdot 0{,}99 \\cdot 0{,}9 \\cdot 0{,}98 \\approx 0{,}83
\\]

Nenhuma etapa é ruim, e mesmo assim um em cada seis pacotes dá problema. Em um acumulador para produtos, o valor inicial é 1, e não 0. Se começasse em 0, o resultado seria sempre 0.

A regra do logaritmo da aula 4 liga os dois símbolos:

\\[
\\ln\\Bigl(\\prod\_{i=1}^{n} p\_i\\Bigr) = \\sum\_{i=1}^{n} \\ln(p\_i)
\\]

É a mesma troca que salva o modelo de linguagem com 400 palavras. Nos papers, essa linha costuma vir sem explicação, com um "tomando o log" no meio da frase.

# Dois índices

Três alunos fizeram duas provas. Uma tabela tem linhas e colunas, então cada número precisa de dois índices, primeiro a linha e depois a coluna:

| | Prova 1 | Prova 2 |
|---|---|---|
| Ana | \\(x\_{11} = 8\\) | \\(x\_{12} = 6\\) |
| Bruno | \\(x\_{21} = 5\\) | \\(x\_{22} = 9\\) |
| Carla | \\(x\_{31} = 10\\) | \\(x\_{32} = 7\\) |

O \\(x\_{31}\\) se lê "x três um", linha 3 e coluna 1. Não é o número trinta e um. Um índice fica parado e o outro anda, e isso decide se você soma uma linha ou uma coluna:

{{ result_chart(id="tabela", title="Somar por linha, por coluna ou tudo", description="Figura interativa com a tabela de notas. A soma da linha 1 é 14, da linha 2 é 14 e da linha 3 é 17. A soma da coluna 1 é 23 e da coluna 2 é 22. A soma de tudo é 45.") }}

A soma da linha de Bruno é \\(\\sum\_{j=1}^{2} x\_{2j}\\): a linha está travada em 2, e \\(j\\) percorre as colunas. Para somar a tabela inteira, usam-se dois sinais:

\\[
\\sum\_{i=1}^{3} \\sum\_{j=1}^{2} x\_{ij}
\\]

É um `for` dentro de outro. Para cada \\(i\\), percorra todos os \\(j\\). Aqui a ordem não faz diferença: somar as três linhas (14, 14 e 17) ou as duas colunas (23 e 22) dá 45.

## Quando o número de cima não é potência

O lugar do expoente às vezes é usado para mais um índice. Alguns papers escrevem \\(x^{(3)}\\) para "o terceiro exemplo" e \\(W^{(2)}\\) para "os pesos da camada 2", com parênteses para avisar que não é uma potência. Assim, \\(x\_j^{(i)}\\) é a entrada \\(j\\) do exemplo \\(i\\). Outros escrevem sem parênteses, e aí só a seção de notação do paper resolve.

# Como ler uma fórmula de paper

Esta é a **cross-entropy** para classificação, uma das losses mais comuns em deep learning:

\\[
L = -\\frac{1}{n} \\sum\_{i=1}^{n} \\sum\_{k=1}^{K} y\_{ik} \\, \\ln(\\hat{y}\_{ik})
\\]

Não tente entender tudo de uma vez. Siga uma ordem.

**1. Descubra o que cada letra é.** O texto em volta costuma dizer. Aqui, \\(n\\) é o número de exemplos e \\(K\\) é o número de classes. O \\(y\_{ik}\\) vale 1 se a classe certa do exemplo \\(i\\) é \\(k\\), e 0 se não é. O \\(\\hat{y}\_{ik}\\) é a probabilidade que o modelo deu a essa classe.

**2. Descubra o que cada índice percorre.** O \\(i\\) percorre os exemplos, e o \\(k\\), as classes.

**3. Comece pelo pedaço mais de dentro.** \\(y\_{ik} \\ln(\\hat{y}\_{ik})\\) é um 0 ou um 1 multiplicando um logaritmo.

**4. Troque por números pequenos.** Duas fotos, com as classes gato, cachorro e pato. A primeira é de um cachorro, e o modelo respondeu 0,2, 0,7 e 0,1. A segunda é de um pato, e ele respondeu 0,1, 0,3 e 0,6:

| Foto \\(i\\) | Classe \\(k\\) | \\(y\_{ik}\\) | \\(\\hat{y}\_{ik}\\) | \\(y\_{ik} \\ln(\\hat{y}\_{ik})\\) |
|---|---|---|---|---|
| 1 | 1, gato | 0 | 0,2 | 0 |
| 1 | 2, cachorro | 1 | 0,7 | −0,357 |
| 1 | 3, pato | 0 | 0,1 | 0 |
| 2 | 1, gato | 0 | 0,1 | 0 |
| 2 | 2, cachorro | 0 | 0,3 | 0 |
| 2 | 3, pato | 1 | 0,6 | −0,511 |

O somatório de dentro percorre as classes de uma foto. Dá −0,357 na primeira e −0,511 na segunda. Os zeros apagaram as classes erradas, e sobrou só o logaritmo da probabilidade da resposta certa.

O somatório de fora junta as fotos, e o \\(-\\frac{1}{n}\\) troca o sinal e tira a média: \\(L = (0{,}357 + 0{,}511)/2 = 0{,}434\\).

**5. Diga em português.** Com o sinal de menos e a média da frente, a fórmula inteira quer dizer: "a média, entre os exemplos, de menos o log da probabilidade dada à classe certa". É o \\(-\\ln(p)\\) da aula 4, com uma média na frente.

A soma dupla assustava, mas quase tudo nela era zero. Isso é comum: muita fórmula de paper é uma ideia simples escrita de um jeito que cobre todos os casos.

# Onde as pessoas tropeçam

O erro mais comum é parar um antes ou um depois. O limite de cima entra na soma. De 3 a 7 são cinco termos, \\(7 - 3 + 1\\), e não quatro.

O segundo é não saber onde a soma termina. Em \\(\\sum\_i x\_i + 5\\), o 5 está fora e é somado uma vez só. Em \\(\\sum\_i (x\_i + 5)\\), está dentro e é somado a cada volta. Com três números, a diferença é de 10. Sem parênteses, a convenção mais comum é que os produtos ficam dentro, e o que vem depois de um mais ou de um menos fica fora.

O terceiro é tirar da soma algo que depende do índice. Um \\(c\\) pode sair. Um \\(w\_i\\) não pode, porque muda a cada termo.

O último é ler \\(\\sum\_i x\_i y\_i\\) como \\(\\sum\_i x\_i \\cdot \\sum\_i y\_i\\). No cupom, a segunda conta daria \\((6 + 5 + 18 + 4) \\cdot (2 + 4 + 1 + 3) = 33 \\cdot 10 = 330\\) reais, em vez de 62.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(x\_i\\) | o item de número \\(i\\) |
| \\(\\sum\_{i=1}^{n} x\_i\\) | some os itens de 1 a \\(n\\) |
| \\(\\sum\_{i \\in B} x\_i\\) | some só os itens do grupo \\(B\\) |
| \\(\\prod\_{i=1}^{n} x\_i\\) | multiplique os itens de 1 a \\(n\\) |
| \\(\\bar{x}\\) ou \\(\\frac{1}{n}\\sum\_i x\_i\\) | a média |
| média ponderada | cada valor vezes o seu peso, dividido pela soma dos pesos |
| \\(x\_{ij}\\) | linha \\(i\\), coluna \\(j\\) |
| \\(x^{(i)}\\) | exemplo ou camada \\(i\\), não é potência |
| cross-entropy | média de \\(-\\ln\\) da probabilidade da classe certa |

# Exercícios

**1.** Abra e calcule: a) \\(\\sum\_{i=1}^{5} i\\), b) \\(\\sum\_{i=2}^{4} (3i - 1)\\), c) \\(\\prod\_{i=1}^{4} i\\).

{% solution() %}
\\[
\\begin{aligned}
\\text{a)}\\quad & 1 + 2 + 3 + 4 + 5 = 15 \\\\
\\text{b)}\\quad & (3 \\cdot 2 - 1) + (3 \\cdot 3 - 1) + (3 \\cdot 4 - 1) = 5 + 8 + 11 = 24 \\\\
\\text{c)}\\quad & 1 \\cdot 2 \\cdot 3 \\cdot 4 = 24
\\end{aligned}
\\]
{% end %}

**2.** Escreva com \\(\\Sigma\\): a) \\(x\_1 + x\_2 + \\dots + x\_{50}\\), b) \\(3^2 + 4^2 + 5^2 + 6^2\\), c) \\(2x\_1 + 2x\_2 + 2x\_3\\).

{% solution() %}
\\[
\\text{a)}\\; \\sum\_{i=1}^{50} x\_i \\qquad\\quad
\\text{b)}\\; \\sum\_{i=3}^{6} i^2 \\qquad\\quad
\\text{c)}\\; 2 \\sum\_{i=1}^{3} x\_i
\\]

No item (c), \\(\\sum\_{i=1}^{3} 2 x\_i\\) também está certo.
{% end %}

**3.** Para \\(x = (4, 1, 7)\\), calcule \\(\\sum\_i x\_i + 2\\) e \\(\\sum\_i (x\_i + 2)\\).

{% solution() %}
No primeiro, o 2 está fora da soma: \\((4 + 1 + 7) + 2 = 14\\).

No segundo, entra em cada termo: \\(6 + 3 + 9 = 18\\). A diferença é de 4, porque o 2 foi somado três vezes em vez de uma.
{% end %}

**4.** Suas notas foram 6, 8 e 10, com pesos 2, 3 e 5. Calcule a média simples e a ponderada.

{% solution() %}
\\[
\\begin{aligned}
\\text{simples:}\\quad & \\frac{6 + 8 + 10}{3} = 8 \\\\[4pt]
\\text{ponderada:}\\quad & \\frac{2 \\cdot 6 + 3 \\cdot 8 + 5 \\cdot 10}{2 + 3 + 5} = \\frac{12 + 24 + 50}{10} = 8{,}6
\\end{aligned}
\\]

A ponderada é maior porque a sua melhor nota tinha o maior peso.
{% end %}

**5.** Verifique com os números 2, 3 e 10 que \\(\\sum\_i (x\_i - \\bar{x}) = 0\\). Depois mostre, com as regras do somatório, que isso vale para quaisquer números.

{% solution() %}
A média é \\(15/3 = 5\\), e \\((2 - 5) + (3 - 5) + (10 - 5) = -3 - 2 + 5 = 0\\).

No caso geral, separe a soma. O \\(\\bar{x}\\) não depende de \\(i\\), então somá-lo \\(n\\) vezes dá \\(n\\bar{x}\\):

\\[
\\sum\_{i=1}^{n} (x\_i - \\bar{x}) = \\sum\_{i=1}^{n} x\_i - n\\bar{x}
\\]

Como \\(\\bar{x} = \\frac{1}{n}\\sum\_i x\_i\\), temos \\(n\\bar{x} = \\sum\_i x\_i\\), e a diferença é zero. É a gangorra equilibrada.
{% end %}

**6.** Com a tabela de notas da aula, calcule \\(\\sum\_{i=1}^{3} x\_{i1}\\), \\(\\sum\_{j=1}^{2} x\_{3j}\\) e \\(\\frac{1}{3} \\sum\_{i=1}^{3} x\_{i2}\\). Diga o que cada um significa.

{% solution() %}
- \\(\\sum\_i x\_{i1} = 8 + 5 + 10 = 23\\), a soma das notas da prova 1.
- \\(\\sum\_j x\_{3j} = 10 + 7 = 17\\), a soma das notas de Carla.
- \\(\\frac{1}{3} \\sum\_i x\_{i2} = \\frac{6 + 9 + 7}{3} = \\frac{22}{3} \\approx 7{,}33\\), a média da turma na prova 2.
{% end %}

**7.** Um classificador de três classes viu dois exemplos. No primeiro, a classe certa era a 1 e ele respondeu (0,7; 0,2; 0,1). No segundo, a certa era a 3 e ele respondeu (0,3; 0,3; 0,4). Calcule a cross-entropy.

{% solution() %}
Em cada exemplo sobra só a probabilidade da classe certa: 0,7 no primeiro e 0,4 no segundo.

\\[
L = -\\frac{1}{2} \\bigl( \\ln(0{,}7) + \\ln(0{,}4) \\bigr) \\approx -\\frac{1}{2} (-0{,}357 - 0{,}916) \\approx 0{,}64
\\]
{% end %}

**8.** Muitos papers somam à loss um termo de regularização. Leia a fórmula em voz alta e calcule o valor para MSE igual a 2, \\(\\lambda = 0{,}1\\) e pesos \\(w = (3, -1, 2)\\):

\\[
L = \\text{MSE} + \\lambda \\sum\_{j=1}^{d} w\_j^2
\\]

{% solution() %}
"A loss é o MSE mais lambda (\\(\\lambda\\)) vezes a soma dos quadrados dos pesos."

\\[
L = 2 + 0{,}1 \\cdot (9 + 1 + 4) = 2 + 0{,}1 \\cdot 14 = 3{,}4
\\]

O segundo termo cresce quando os pesos crescem, então o treino passa a preferir pesos pequenos. O \\(\\lambda\\) regula a força dessa preferência. Ele é escolhido antes do treino, e por isso é chamado de hiperparâmetro. Esse termo é conhecido como regularização L2.
{% end %}
