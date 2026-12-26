+++
title = "Softmax"
description = "Como transformar notas em probabilidades: a softmax construída passo a passo, o que a temperatura faz com um chatbot e a ligação com a sigmoid e a cross-entropy"
date = "2026-12-22"
weight = 6
slug = "softmax"

[taxonomies]
tags = ["matemática", "funções"]

[extra]
d3 = true
chart_script = "lesson-softmax"
math = true
toc = true
+++

# Notas que não são probabilidades

Um modelo olha a foto de um bicho e dá uma nota para cada resposta possível:

| Classe | Gato | Cachorro | Pato |
|---|---|---|---|
| Nota | 2 | 1 | −1 |

Essas notas saem da última camada da rede, que faz a conta do cupom de mercado da aula passada: multiplica, soma e devolve um número qualquer. Pode ser 2, pode ser −1, pode ser 350. Em ML, elas são chamadas de **logits**, o nome que apareceu no último exercício da aula 4.

Dá para ver que o modelo prefere gato. Mas "gato: 2" não diz muito. Você quer algo como "gato: 70%", porque com probabilidades dá para comparar, sortear e calcular a loss.

Uma lista de probabilidades obedece a duas regras:

1. nenhum número é negativo
2. a soma é 1, ou seja, 100%

O trabalho desta aula é achar uma função que receba notas quaisquer e devolva uma lista que obedeça às duas. Vou errar duas vezes antes, porque os erros mostram por que a resposta é o que é.

# Duas tentativas que falham

**Dividir pela soma.** Se três amigos põem R$ 5, R$ 3 e R$ 2 em um bolão, a parte de cada um é o que pôs dividido pelo total: 50%, 30% e 20%. A soma dá 1 sempre. Com as nossas notas, o total é \\(2 + 1 - 1 = 2\\):

\\[
\\frac{2}{2} = 1 \\qquad \\frac{1}{2} = 0{,}5 \\qquad \\frac{-1}{2} = -0{,}5
\\]

A soma é 1, mas o pato ficou com −50% de chance. Não serve. Com outras notas, o próprio total pode dar zero. E, quando todas são negativas, a conta fecha mas a ordem se inverte: −1 e −3 viram 0,25 e 0,75, e a nota pior fica com a chance maior. A divisão pelo total só é segura com entradas positivas ou zero, com pelo menos uma positiva.

**Cortar os negativos antes.** Você conhece uma função que troca negativo por zero, a ReLU. As notas viram 2, 1 e 0, o total é 3, e as probabilidades são 0,67, 0,33 e 0. As duas regras valem agora, mas apareceram outros defeitos. O pato ficou com probabilidade exatamente zero, e o \\(-\\ln(0)\\) da loss não existe. Uma nota de −1 e uma de −100 dão no mesmo. E, se todas as notas forem negativas, o total é zero, e a divisão não pode ser feita.

Falta uma função que receba qualquer número, devolva sempre algo **positivo** e respeite a ordem, com nota maior dando saída maior. Você a conheceu na aula 4: \\(e^x\\).

# A conta

São três passos. Primeiro, a exponencial de cada nota:

\\[
e^{2} \\approx 7{,}389 \\qquad e^{1} \\approx 2{,}718 \\qquad e^{-1} \\approx 0{,}368
\\]

Depois, a soma: \\(7{,}389 + 2{,}718 + 0{,}368 = 10{,}475\\). Por fim, a parte de cada um, como no bolão:

\\[
\\frac{7{,}389}{10{,}475} \\approx 0{,}705 \\qquad \\frac{2{,}718}{10{,}475} \\approx 0{,}259 \\qquad \\frac{0{,}368}{10{,}475} \\approx 0{,}035
\\]

O modelo dá 70,5% para gato, 25,9% para cachorro e 3,5% para pato. Todas são positivas e a soma é 1. (Aqui ela dá 0,999 porque arredondei cada parcela.)

{{ lesson_video(name="softmax-steps", title="Animação: três notas passam pela exponencial, são somadas e viram fatias de uma barra de tamanho 1", caption="As notas viram números positivos com a exponencial. Dividindo cada um pelo total, eles viram fatias de uma barra que vale 1.") }}

Essa função é a **softmax**. Mexa nas notas:

{{ result_chart(id="softmax", title="De notas a probabilidades", description="Figura interativa: três notas ajustáveis e as probabilidades calculadas pela softmax. Com notas 2, 1 e −1, as probabilidades são 70,5%, 25,9% e 3,5%.") }}

Experimente aumentar só a nota do pato. A probabilidade dele sobe, e as outras duas **descem**, embora as notas delas não tenham mudado. A soma tem de ser 1, então o que um ganha sai dos outros.

# A fórmula

Com a notação da aula 5, chame as notas de \\(z\_1, z\_2, \\dots, z\_K\\), em que \\(K\\) é o número de classes. A probabilidade da classe \\(i\\) é

\\[
\\text{softmax}(z)\_i = \\frac{e^{z\_i}}{\\displaystyle\\sum\_{j=1}^{K} e^{z\_j}}
\\]

Em cima está a exponencial da nota que interessa. Embaixo está a soma das exponenciais de todas. São dois índices porque são dois papéis: o \\(i\\) fica parado na classe que você escolheu, enquanto o \\(j\\) passeia por todas, inclusive por ela.

Há uma novidade no formato. A sigmoid recebe um número e devolve um número. A softmax recebe uma **lista** e devolve uma lista do mesmo tamanho. O \\(z\\) sem índice é a lista inteira, e \\(\\text{softmax}(z)\_i\\) é o item \\(i\\) da lista que saiu.

Em Python, são duas linhas:

```python
import math

def softmax(z):
    exps = [math.exp(v) for v in z]
    return [e / sum(exps) for e in exps]

softmax([2, 1, -1])  # [0.705..., 0.259..., 0.035...]
```

O nome vem de "máximo suave", mas o que ela suaviza é a escolha do vencedor. Uma escolha dura daria tudo a ele: 1, 0, 0. A softmax dá mais ao vencedor e deixa um pouco para os outros.

# Só a diferença importa

Some 100 a todas as notas. Gato fica com 102, cachorro com 101 e pato com 99. O que acontece com as probabilidades? Nada. Pela regra das potências, \\(e^{z + 100} = e^z \\cdot e^{100}\\), e o fator \\(e^{100}\\) aparece em cima e em todos os termos de baixo:

\\[
\\frac{e^{z\_i + 100}}{\\sum\_j e^{z\_j + 100}}
= \\frac{e^{100} \\cdot e^{z\_i}}{e^{100} \\cdot \\sum\_j e^{z\_j}}
= \\frac{e^{z\_i}}{\\sum\_j e^{z\_j}}
\\]

Ele saiu da soma porque não depende de \\(j\\), e então se cancelou. Uma nota sozinha não quer dizer nada. O que conta é a distância entre elas.

E quanto vale cada ponto de distância? Divida a probabilidade de uma classe pela de outra. O denominador é o mesmo nas duas e desaparece. Dividir por \\(e^{z\_2}\\) é multiplicar por \\(e^{-z\_2}\\), como na aula 3, e os expoentes se somam:

\\[
\\frac{p\_1}{p\_2} = \\frac{e^{z\_1}}{e^{z\_2}} = e^{z\_1 - z\_2}
\\]

Cada ponto de vantagem multiplica a razão por \\(e\\). Gato está 1 ponto à frente de cachorro, então é 2,72 vezes mais provável: \\(0{,}705 / 0{,}259 \\approx 2{,}72\\). Está 3 pontos à frente do pato, e \\(e^3 \\approx 20\\).

{% note(header="Um truque para a conta não estourar") %}
O maior número que um `float64` guarda é da ordem de \\(10^{308}\\), e \\(e^{710}\\) já passa disso. Uma nota de 1.000 quebraria a conta. Como somar ou subtrair um número de todas as notas não muda nada, as implementações costumam subtrair antes a maior delas. A maior exponencial vira \\(e^0 = 1\\), as outras ficam entre 0 e 1, e a conta nunca estoura.
{% end %}

# Temperatura

Somar um número às notas não muda o resultado. Multiplicar ou dividir muda, porque altera as distâncias. Isso virou um controle, a **temperatura** \\(T\\):

\\[
p\_i = \\frac{e^{z\_i / T}}{\\sum\_j e^{z\_j / T}}
\\]

| | Gato | Cachorro | Pato |
|---|---|---|---|
| \\(T = 0{,}5\\) | 0,879 | 0,119 | 0,002 |
| \\(T = 1\\) | 0,705 | 0,259 | 0,035 |
| \\(T = 2\\) | 0,547 | 0,331 | 0,122 |
| \\(T = 5\\) | 0,422 | 0,346 | 0,232 |

Com \\(T\\) menor que 1, as distâncias esticam, e o primeiro colocado fica com uma fatia maior. Com \\(T\\) perto de zero, ele leva quase tudo. Com \\(T\\) maior que 1, as distâncias encolhem, e as probabilidades se aproximam umas das outras. Com \\(T\\) enorme, todas as notas divididas ficam perto de zero, e o resultado se aproxima do empate, 1/3 para cada.

A ordem nunca muda. Gato continua em primeiro em qualquer temperatura positiva.

## O chatbot e o sorteio

Na aula 1, eu disse que a rede de um chatbot devolve uma lista de probabilidades, uma para cada próximo pedaço de palavra, e que o programa em volta faz um sorteio. Agora você sabe de onde vem a lista: a rede produz uma nota para cada pedaço de palavra, e a softmax transforma as notas em probabilidades.

Imagine que o texto até aqui é "No café da manhã eu como" e que só existem quatro continuações, com notas 3, 2, 1 e 0 (inventadas). Mude a temperatura e sorteie 100 vezes:

{{ result_chart(id="sorteio", title="Temperatura e sorteio da próxima palavra", description="Figura interativa: quatro palavras com notas 3, 2, 1 e 0, a probabilidade de cada uma conforme a temperatura e o resultado de 100 sorteios. Com temperatura 1, pão tem 64,4%, fruta 23,7%, ovo 8,7% e pizza 3,2%.") }}

Com temperatura baixa, sai "pão" quase sempre: texto previsível e repetitivo. Com temperatura alta, "pizza" aparece com frequência: texto variado e, em algum momento, sem sentido. Quando a documentação de uma API de LLM fala em `temperature`, é deste \\(T\\) que se trata.

A fórmula não aceita \\(T = 0\\), porque não há divisão por zero. Quando um programa permite escrever 0, em geral ele pula o sorteio e escolhe direto a maior nota.

# A sigmoid estava aí o tempo todo

Com duas classes, a softmax tem dois termos embaixo. Divida o que está em cima e o que está embaixo por \\(e^{z\_1}\\), o que não altera a fração. O \\(e^{z\_1}\\) dividido por ele mesmo dá 1, em cima e embaixo. O \\(e^{z\_2}\\) dividido por \\(e^{z\_1}\\) dá \\(e^{z\_2 - z\_1}\\), porque dividir potências da mesma base subtrai os expoentes:

\\[
p\_1 = \\frac{e^{z\_1}}{e^{z\_1} + e^{z\_2}} = \\frac{1}{1 + e^{z\_2 - z\_1}} = \\frac{1}{1 + e^{-(z\_1 - z\_2)}} = \\sigma(z\_1 - z\_2)
\\]

É a sigmoid da diferença entre as notas. A sigmoid é a softmax de duas classes em que uma tem nota \\(x\\) e a outra tem nota 0. Isso explica quando usar cada uma:

- **Softmax**: as opções se excluem, e exatamente uma está certa. O bicho é gato, cachorro *ou* pato.
- **Sigmoid em cada classe**: as opções podem acontecer juntas, ou nenhuma delas. A foto pode ter sol, praia e pessoas ao mesmo tempo. Cada etiqueta recebe a sua probabilidade, e a soma não precisa dar 1.

# Softmax e cross-entropy

Na aula 5, a loss de um exemplo era \\(-\\ln\\) da probabilidade da classe certa. Agora essa probabilidade sai de uma softmax. Se o bicho da foto era mesmo um gato:

\\[
-\\ln(0{,}705) \\approx 0{,}35
\\]

Se era um cachorro, \\(-\\ln(0{,}259) \\approx 1{,}35\\). Se era um pato, \\(-\\ln(0{,}035) \\approx 3{,}35\\). Do gato para o cachorro a loss sobe 1, e do cachorro para o pato sobe 2. São as mesmas distâncias que havia entre as notas. Não é coincidência. Chame a classe certa de \\(c\\) e use as regras do logaritmo:

\\[
\\begin{aligned}
-\\ln(p\_c) &= -\\ln\\left(\\frac{e^{z\_c}}{\\sum\_j e^{z\_j}}\\right) \\\\
&= -\\ln(e^{z\_c}) + \\ln\\Bigl(\\sum\_j e^{z\_j}\\Bigr) && \\text{log de uma divisão} \\\\
&= -z\_c + \\ln\\Bigl(\\sum\_j e^{z\_j}\\Bigr) && \\text{ln desfaz a exponencial}
\\end{aligned}
\\]

A exponencial da softmax e o logaritmo da loss se cancelam em parte, e sobra a nota da classe certa. O segundo termo é o mesmo para qualquer classe certa: aqui, \\(\\ln(10{,}475) \\approx 2{,}349\\). Confira com o gato: \\(-2 + 2{,}349 = 0{,}349\\).

Para diminuir essa loss, a nota certa precisa se afastar das outras: ou ela sobe, ou as outras descem. O treino empurra nos dois sentidos ao mesmo tempo.

Essa forma também é mais segura no computador. Com as notas 0 e −800 e a segunda classe certa, a softmax calculada devolve 0 para ela, porque \\(e^{-800}\\) é pequeno demais para o computador guardar, e o log de 0 estraga o treino (aula 4). Pela forma acima, a loss é \\(800 + \\ln(e^0 + e^{-800}) \\approx 800\\). Com notas altas, subtraia a maior antes, como no truque lá de cima. As notas 1.000 e 999 estourariam as exponenciais. Subtraindo 1.000, elas viram 0 e −1, e, com a primeira classe certa, a loss é \\(\\ln(e^0 + e^{-1}) \\approx 0{,}313\\).

Por isso a `CrossEntropyLoss` do PyTorch pede os logits e faz a softmax por dentro. Se você aplicar uma softmax antes de chamá-la, ela será aplicada duas vezes. O código roda, a loss até cai, e o modelo aprende pior sem nenhuma mensagem de erro.

# 70% de quê?

A softmax devolve números que obedecem às regras das probabilidades. Isso não garante que eles correspondam à realidade. Um modelo que diz "70%" deveria acertar cerca de 70 em cada 100 vezes que diz isso, e quando acontece dizemos que ele é **calibrado**. Muitas redes não são: Guo e colegas mostraram isso em 2017, no paper *On Calibration of Modern Neural Networks* (ICML), com redes que davam probabilidades mais altas do que a taxa real de acerto. O remédio que eles propuseram é dividir os logits por uma temperatura ajustada nos dados de validação, a mesma fórmula que você viu aqui.

A softmax também não sabe dizer "nenhuma das anteriores". Mostre a foto de uma cadeira ao modelo de gato, cachorro e pato, e ele vai repartir 100% entre os três bichos.

# Onde mais ela aparece

O mecanismo de attention, que está no centro dos transformers, usa uma softmax. Para cada palavra, o modelo dá uma nota a cada uma das palavras que ela pode consultar, passa as notas pela softmax e usa o resultado como pesos de uma média ponderada, aquela em que os pesos somam 1. A conta das notas envolve produto de matrizes, assunto de outro módulo. A parte da softmax você já conhece.

# Onde as pessoas tropeçam

O erro mais comum é tratar a softmax como se agisse em cada nota separadamente. A probabilidade de uma classe depende da nota dela e das notas de todas as outras.

O segundo é confundir os dois índices da fórmula e calcular \\(e^{z\_i} / e^{z\_j}\\) ou \\(e^{z\_i} / \\sum\_j z\_j\\). A soma embaixo é das **exponenciais**.

O terceiro é achar que dobrar a nota dobra a probabilidade. Com as notas (2, 1, −1), dobrar tudo leva o gato de 0,705 para 0,879. É a linha \\(T = 0{,}5\\) da tabela, porque dividir por 0,5 é multiplicar por 2.

O último é aplicar softmax quando você só quer saber qual é a classe vencedora. A ordem não muda, então basta olhar a maior nota. Essa operação se chama **argmax**, a posição do maior valor.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| logits, \\(z\_i\\) | notas que saem da última camada, podem ser qualquer número |
| \\(e^{z\_i} / \\sum\_j e^{z\_j}\\) | softmax: probabilidade da classe \\(i\\) |
| \\(e^{z\_1 - z\_2}\\) | quantas vezes a classe 1 é mais provável que a 2 |
| temperatura \\(T\\) | divide as notas: baixa concentra, alta espalha |
| \\(\\sigma(z\_1 - z\_2)\\) | softmax com duas classes |
| \\(-z\_c + \\ln \\sum\_j e^{z\_j}\\) | cross-entropy escrita com logits |
| argmax | posição do maior valor |
| calibrado | quando diz 70%, acerta perto de 70% das vezes |

# Exercícios

**1.** Calcule a softmax de (0, 0) e a de (5, 5, 5, 5). Não precisa de calculadora.

{% solution() %}
Notas iguais dão exponenciais iguais, e cada classe fica com a mesma fatia. São (0,5; 0,5) e (0,25; 0,25; 0,25; 0,25). O valor 5 não interfere, porque só a diferença importa, e ela é zero.
{% end %}

**2.** Calcule a softmax das notas (1, 0, 1). Use \\(e \\approx 2{,}72\\).

{% solution() %}
As exponenciais são 2,72, 1 e 2,72. A soma é 6,44.

\\[
\\frac{2{,}72}{6{,}44} \\approx 0{,}422 \\qquad \\frac{1}{6{,}44} \\approx 0{,}155 \\qquad \\frac{2{,}72}{6{,}44} \\approx 0{,}422
\\]

A soma dá 0,999 por causa do arredondamento.
{% end %}

**3.** Sem calcular tudo de novo, diga a softmax de (12, 11, 9).

{% solution() %}
São as notas da aula, (2, 1, −1), com 10 a mais em cada uma. O resultado é o mesmo: aproximadamente (0,705; 0,259; 0,035).
{% end %}

**4.** Em um classificador, a classe A tem nota 4 e a classe B tem nota 1. Quantas vezes A é mais provável que B? Isso depende das notas das outras classes?

{% solution() %}
\\[
\\frac{p\_A}{p\_B} = e^{4 - 1} = e^3 \\approx 20
\\]

A razão não depende das outras classes, porque o denominador se cancela. As probabilidades de A e de B dependem: se aparecer uma classe C com nota 10, as duas ficam minúsculas, mas A continua 20 vezes mais provável que B.
{% end %}

**5.** Para as notas (2, 0), calcule a probabilidade da primeira classe com \\(T = 1\\), \\(T = 2\\) e \\(T = 0{,}5\\). Use a sigmoid e a tabela da aula 4.

{% solution() %}
Com duas classes, \\(p\_1 = \\sigma\\left(\\frac{z\_1 - z\_2}{T}\\right)\\):

\\[
\\begin{aligned}
T = 1: \\quad & \\sigma(2) \\approx 0{,}881 \\\\
T = 2: \\quad & \\sigma(1) \\approx 0{,}731 \\\\
T = 0{,}5: \\quad & \\sigma(4) \\approx 0{,}982
\\end{aligned}
\\]

O \\(\\sigma(1)\\) foi calculado no exercício 7 da aula 4. Quanto menor a temperatura, mais perto de 1 fica o primeiro colocado.
{% end %}

**6.** Um modelo dá as notas (3, 1, 0), e a classe certa é a segunda. Calcule a loss de dois jeitos: passando pela softmax e pela fórmula com logits.

{% solution() %}
As exponenciais são 20,09, 2,72 e 1, com soma 23,81.

Pela softmax: \\(p\_2 = 2{,}72 / 23{,}81 \\approx 0{,}114\\), e \\(-\\ln(0{,}114) \\approx 2{,}17\\).

Pelos logits: \\(-1 + \\ln(23{,}81) \\approx -1 + 3{,}17 = 2{,}17\\).

Os dois caminhos concordam.
{% end %}

**7.** Softmax ou sigmoid em cada classe? a) Identificar o idioma de uma frase. b) Marcar os gêneros de um filme. c) Reconhecer o dígito escrito em uma imagem, de 0 a 9.

{% solution() %}
a) Softmax, supondo que cada frase esteja em um idioma só.

b) Sigmoid. Um filme pode ser comédia e romance ao mesmo tempo, e as probabilidades não precisam somar 1.

c) Softmax. Cada imagem tem um dígito, e as dez opções se excluem.
{% end %}

**8.** Mostre que a soma das saídas da softmax é sempre 1.

{% solution() %}
Chame o denominador de \\(S = \\sum\_j e^{z\_j}\\). Ele é o mesmo para todas as classes, então \\(\\frac{1}{S}\\) sai da soma:

\\[
\\sum\_{i=1}^{K} \\frac{e^{z\_i}}{S} = \\frac{1}{S} \\sum\_{i=1}^{K} e^{z\_i} = \\frac{1}{S} \\cdot S = 1
\\]

A soma das exponenciais nunca é zero, porque cada uma é positiva. Por isso a divisão é sempre possível, ao contrário do que acontecia com a ReLU.
{% end %}
