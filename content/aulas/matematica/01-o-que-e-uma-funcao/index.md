+++
title = "O que é uma função"
description = "Funções explicadas com a balança da padaria: entrada e saída, a notação f(x), tabela, gráfico, funções encadeadas e o que tudo isso tem a ver com um modelo de ML"
date = "2026-12-22"
weight = 1
slug = "o-que-e-uma-funcao"

[taxonomies]
tags = ["matemática", "funções"]

[extra]
d3 = true
chart_script = "lesson-functions"
math = true
toc = true
+++

# A balança da padaria

Você pede pão francês. A pessoa do balcão enche o saquinho, põe na balança e o visor mostra o preço. Entrou um peso, saiu um valor em reais. Se o quilo custa R$ 20, a balança faz sempre a mesma conta: peso vezes 20.

| Peso (kg) | Conta | Preço (R$) |
|---|---|---|
| 0,10 | 0,10 × 20 | 2 |
| 0,25 | 0,25 × 20 | 5 |
| 0,50 | 0,50 × 20 | 10 |
| 1,00 | 1,00 × 20 | 20 |

Isso é uma função: uma regra que recebe uma entrada e devolve uma saída. A balança não se lembra de quem é você, não cobra mais caro na segunda-feira e não faz a conta de um jeito diferente se estiver de mau humor. O mesmo peso dá o mesmo preço, sempre.

Dá para pensar em qualquer função como uma máquina assim. Você não precisa abrir a tampa para usar, só precisa saber o que entra e o que sai. Experimente três delas:

{{ result_chart(id="maquina", title="Três funções vistas como máquinas", description="Figura interativa: uma entrada passa por uma máquina e vira uma saída. Com a balança da padaria, 0,35 kg vira R$ 7. Com a conversão de temperatura, 25 °C vira 77 °F. Com o quadrado, −3 vira 9.") }}

Repare na terceira máquina. Se entra 3, sai 9. Se entra −3, também sai 9, porque menos vezes menos dá mais. Duas entradas diferentes podem chegar à mesma saída sem problema nenhum.

# Uma entrada, uma saída só

Nem toda relação entre duas coisas é uma função. Para ser, cada entrada precisa ter **exatamente uma** saída.

Pense no elevador. Você aperta o 5 e ele vai para o quinto andar. Se às vezes ele fosse para o quinto e às vezes para o oitavo, você chamaria a manutenção. O elevador bom é uma função do botão para o andar.

Agora pense em um grupo de três amigos. "Em que mês a Ana nasceu?" tem uma resposta. "Quem nasceu em março?" tem duas, e "quem nasceu em outubro?" não tem nenhuma. Ir da pessoa para o mês é uma função. Ir do mês para a pessoa não é.

{{ result_chart(id="setas", title="Quando uma relação é função", description="Figura interativa com setas ligando entradas a saídas. De pessoa para mês de nascimento, cada pessoa tem uma única seta: é função. De mês para pessoa, março aponta para Ana e para Carla: não é função.") }}

O teste é olhar o lado de onde as setas saem. Duas setas podem chegar ao mesmo lugar. O que não pode é um item da esquerda soltar duas setas, ou não soltar nenhuma.

Essa exigência tem um motivo prático. Se a mesma entrada pudesse dar duas saídas, a frase "o preço de 250 gramas" não teria sentido, porque haveria mais de um. Com uma função, você pode falar *da* saída.

# Como ler f(x)

Escrever "a máquina que multiplica o peso por 20" toda vez cansa. A matemática abrevia:

\\[
p(x) = 20x
\\]

Lê-se "p de x é igual a vinte x". Cada pedaço tem um papel:

- \\(p\\) é o nome da função. Escolhi \\(p\\) de preço, mas podia ser \\(f\\), \\(g\\) ou `balanca`.
- \\(x\\) é um lugar vago, onde vai entrar um número. Pense no espaço em branco de um formulário. O nome disso é **variável**.
- \\(20x\\) é a regra, isto é, o que fazer com o número que entrar. Um número colado em uma letra significa multiplicação, então \\(20x\\) quer dizer \\(20 \\cdot x\\).

Para usar a função, troque o \\(x\\) pelo número **em todos os lugares em que ele aparece**. Para 250 gramas:

\\[
p(0{,}25) = 20 \\cdot 0{,}25 = 5
\\]

Um aviso, porque essa notação engana todo mundo no começo: \\(p(0{,}25)\\) **não** é \\(p\\) vezes 0,25. Os parênteses aqui querem dizer "aplicado a". Quando você lê `print(5)` em Python, não passa pela sua cabeça multiplicar `print` por 5. É a mesma ideia, e o código fica igualzinho:

```python
def p(x):
    return 20 * x

p(0.25)  # 5.0
```

## Um exemplo com mais passos

Pegue a função

\\[
f(x) = x^2 - 3x + 1
\\]

O \\(x^2\\) é \\(x\\) vezes \\(x\\). Vamos calcular \\(f(5)\\) sem pular nada. Primeiro, troque cada \\(x\\) por 5, com parênteses em volta:

\\[
f(5) = (5)^2 - 3 \\cdot (5) + 1
\\]

Depois faça as potências, como \\(x^2\\), então as multiplicações e, por último, as somas e subtrações, da esquerda para a direita:

\\[
\\begin{aligned}
f(5) &= 25 - 3 \\cdot 5 + 1 \\\\
     &= 25 - 15 + 1 \\\\
     &= 11
\\end{aligned}
\\]

Os parênteses parecem frescura com o 5. Com número negativo, eles salvam a conta. Veja \\(f(-2)\\):

\\[
\\begin{aligned}
f(-2) &= (-2)^2 - 3 \\cdot (-2) + 1 \\\\
      &= 4 + 6 + 1 \\\\
      &= 11
\\end{aligned}
\\]

Foram dois sinais traiçoeiros. O \\((-2)^2\\) é \\((-2) \\cdot (-2) = 4\\), positivo. E \\(-3 \\cdot (-2)\\) dá \\(+6\\). Sem os parênteses, é fácil escrever \\(-2^2\\), que vale \\(-4\\), e a conta desanda.

## Mais de uma entrada

Uma máquina pode ter duas bocas. A área de um cômodo retangular depende da largura e do comprimento:

\\[
A(l, c) = l \\cdot c
\\]

Um quarto de 3 por 4 metros tem \\(A(3, 4) = 12\\) metros quadrados. A regra continua a mesma: para cada par de entradas, uma saída só. Os modelos de ML costumam ter milhares de entradas, e a notação dá conta deles do mesmo jeito.

# A mesma função em três roupas

Até aqui você viu funções como regra (peso vezes 20) e como tabela. A terceira forma é o gráfico, e ele nasce da tabela.

Pegue \\(f(x) = x^2\\) e calcule alguns valores:

| \\(x\\) | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| \\(f(x)\\) | 4 | 1 | 0 | 1 | 4 |

Cada par da tabela vira um ponto. A entrada diz quanto andar na horizontal: para a direita se for positiva, para a esquerda se for negativa. A saída diz quanto subir, ou descer, se for negativa. O par da entrada 2 manda andar 2 para a direita e subir 4.

Esse ponto se escreve \\((2, 4)\\), primeiro a entrada e depois a saída. Como a saída costuma receber o nome \\(y\\), você vai ver muito a forma \\((x, y)\\). Cuidado com a vírgula: em \\((2, 4)\\) há um espaço depois dela, e são dois números. Em \\(2{,}4\\) não há, e é um número só. Também não confunda o ponto com uma função de duas entradas, como \\(A(3, 4)\\): na frente de \\((2, 4)\\) não há nome de função.

Se você calcular entradas cada vez mais próximas umas das outras, os pontos se juntam e aparece a curva.

{{ lesson_video(name="table-to-graph", title="Animação: os pontos da tabela de x ao quadrado viram uma curva", caption="Cada par da tabela vira um ponto. Com muitos pontos, surge a curva.") }}

O gráfico, então, é a tabela inteira de uma vez, com todas as entradas que cabem no desenho.

## Ler um gráfico

Para descobrir \\(f(2)\\) olhando o gráfico, ache o 2 no eixo horizontal, suba até encostar na curva e ande de lado até o eixo vertical. O número que estiver ali é a saída.

Treine com a temperatura ao longo de um dia. Vamos chamar de \\(T(h)\\) a temperatura às \\(h\\) horas. Os valores são inventados, mas parecidos com os de um dia de primavera:

{{ result_chart(id="temperatura", title="Temperatura ao longo de um dia", description="Figura interativa: a temperatura começa em 18 °C à meia-noite, cai a 16 °C por volta das 4h, passa por 24 °C às 10h, chega a 28,5 °C às 14h, volta a 24 °C às 18h e termina em 18 °C.") }}

Essa função tem uma novidade: ninguém escreveu uma fórmula para ela. Existe uma regra (olhe o termômetro na hora tal), existe uma saída para cada hora, e isso basta. Fórmula é um jeito cômodo de descrever uma função, mas a função não depende dela.

Isso explica para que serve o aprendizado de máquina. Pense em fotos com um animal só em cada uma. A função que leva a foto ao nome do animal existe, já que você olha e responde. O problema é que ninguém sabe escrever a fórmula. Treinar um modelo é procurar uma função que se comporte parecido, a partir de exemplos.

E se a foto tiver dois animais? A saída pode ser a lista dos dois. A lista inteira conta como uma saída só, e continua sendo uma função.

## O que pode entrar

Toda função tem uma lista de entradas que fazem sentido, chamada **domínio**. A balança da padaria não recebe peso negativo. A função "dividir uma conta de R$ 120 por \\(n\\) pessoas", \\(r(n) = 120/n\\), não aceita \\(n = 0\\), porque não existe divisão por zero, e também não faz sentido com 2,7 pessoas.

Parece contradizer a regra de que toda entrada precisa de uma saída, mas o domínio é a lista de entradas já sem os casos que não servem. Com o zero fora da lista, cada entrada que sobrou tem a sua saída.

Em ML isso aparece como erro na tela. Uma rede treinada com imagens de 224 por 224 pixels tem um domínio, e uma imagem de outro formato pode ficar fora dele. O famoso erro de _shape mismatch_ é a máquina avisando que aquilo não cabe na boca de entrada.

# Uma máquina depois da outra

Uma loja dá 10% de desconto e cobra R$ 15 de frete. São duas funções:

- o desconto deixa 90% do preço, e 90% é 90 dividido por 100, ou 0,9: \\(d(x) = 0{,}9x\\)
- o frete soma quinze: \\(t(x) = x + 15\\) (\\(t\\) de taxa de entrega)

Quando você compra, a saída de uma vira a entrada da outra. Um produto de R$ 100 passa pelo desconto e vira R$ 90. Os R$ 90 passam pelo frete e viram R$ 105. Em símbolos:

\\[
t(d(100)) = t(90) = 90 + 15 = 105
\\]

Isso se chama **composição** de funções. A leitura vai de dentro para fora: primeiro o que está no parêntese mais interno, depois o de fora.

A ordem importa. Dar o desconto antes ou depois do frete são duas políticas possíveis para a loja, e o cliente paga valores diferentes. Troque a ordem das máquinas aqui:

{{ result_chart(id="encadeadas", title="Desconto e frete em sequência", description="Figura interativa com duas funções encadeadas. Para um produto de R$ 100, aplicar o desconto e depois o frete dá R$ 105. Aplicar o frete e depois o desconto dá R$ 103,50.") }}

Se o frete vem antes, o desconto de 10% também cai sobre ele. Dá para ver isso nas fórmulas. Com o desconto primeiro, coloque \\(0{,}9x\\) no lugar vago de \\(t\\):

\\[
t(d(x)) = 0{,}9x + 15
\\]

Com o frete primeiro, coloque \\(x + 15\\) no lugar vago de \\(d\\). 90% de uma soma são 90% de cada pedaço somado, então o 0,9 multiplica os dois:

\\[
\\begin{aligned}
d(t(x)) &= 0{,}9 \\cdot (x + 15) \\\\
        &= 0{,}9 \\cdot x + 0{,}9 \\cdot 15 \\\\
        &= 0{,}9x + 13{,}5
\\end{aligned}
\\]

A diferença é sempre R$ 1,50, não importa o preço do produto. São os 10% dos R$ 15 de frete.

Você também vai encontrar a composição escrita com uma bolinha: \\((t \\circ d)(x)\\) quer dizer \\(t(d(x))\\). A função da direita age primeiro.

# E o que um modelo tem a ver com isso

Um modelo de ML é uma função. Em um classificador de fotos, a entrada são os números que formam a imagem, e a saída é, por exemplo, a probabilidade de haver um gato nela. Uma foto colorida de 224 por 224 pixels tem três números por pixel (vermelho, verde e azul), o que dá \\(224 \\cdot 224 \\cdot 3 = 150.528\\) entradas. É a máquina da padaria com uma boca bem maior.

Uma rede neural "profunda" é uma composição. Cada camada é uma função, e a saída de uma alimenta a seguinte. Com três camadas:

\\[
\\text{rede}(x) = f\_3(f\_2(f\_1(x)))
\\]

Os números pequenos embaixo só dão nome às camadas: primeira, segunda, terceira. A profundidade é a quantidade de máquinas em fila. O backpropagation, que você verá na aula 12 e, escrito com matrizes, na aula 18, usa essa estrutura de fila, percorrida de trás para a frente.

## Os botões da máquina

Falta uma peça. A balança da padaria está regulada para pão francês, a R$ 20 o quilo. Para pão integral, a R$ 32, alguém entra no menu e troca o preço. A conta continua sendo "peso vezes alguma coisa", só muda essa coisa:

\\[
p\_w(x) = w \\cdot x
\\]

O \\(w\\) é um **parâmetro**: um número que fica dentro da máquina e define como ela se comporta. O \\(x\\) muda a cada cliente. O \\(w\\) fica parado enquanto a balança está em uso e só muda quando alguém a regula.

| Produto | \\(w\\) | Função | Preço de 0,5 kg |
|---|---|---|---|
| Pão francês | 20 | \\(p\_{20}(x) = 20x\\) | R$ 10 |
| Pão integral | 32 | \\(p\_{32}(x) = 32x\\) | R$ 16 |

Agora você consegue ler um símbolo que aparece em muitos papers de deep learning:

\\[
f\_\\theta(x)
\\]

O \\(\\theta\\) (a letra grega teta) representa todos os parâmetros de uma vez. Pode ser um número só, como na balança, ou bilhões, como em um modelo de linguagem grande. Lê-se "a função \\(f\\), regulada com os parâmetros \\(\\theta\\), aplicada à entrada \\(x\\)". Treinar é ajustar \\(\\theta\\). Usar o modelo pronto é deixar \\(\\theta\\) parado e mudar \\(x\\).

## Mas o chatbot responde diferente a cada vez

Você faz a mesma pergunta duas vezes e recebe dois textos. Parece quebrar a regra de uma saída para cada entrada, mas não quebra. A rede recebe o texto e devolve uma lista de probabilidades, uma para cada próximo pedaço de palavra possível. Com os parâmetros parados, a mesma entrada leva à mesma lista (a menos de diferenças minúsculas de arredondamento no hardware). O programa em volta faz um sorteio usando essa lista, e é o sorteio que varia.

# Onde as pessoas tropeçam

O tropeço mais comum é ler \\(f(x)\\) como uma multiplicação. Se bater a dúvida, leia em voz alta: "f **de** x".

O segundo é trocar só um dos \\(x\\). Em \\(f(x) = x^2 - 3x + 1\\), o \\(x\\) aparece duas vezes, e o número entra nos dois lugares.

O terceiro é achar que \\(f(a + b)\\) é sempre igual a \\(f(a) + f(b)\\). Isso vale quando a função só multiplica a entrada por um número, como a da balança. Nas outras, não conte com isso. Com \\(f(x) = x^2\\), temos \\(f(1 + 2) = f(3) = 9\\), enquanto \\(f(1) + f(2) = 1 + 4 = 5\\). Resolva o que está dentro dos parênteses e só então aplique a função.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(f(x)\\) | a saída da função \\(f\\) quando entra \\(x\\) |
| função | regra em que cada entrada tem exatamente uma saída |
| domínio | as entradas que a função aceita |
| gráfico | todos os pares (entrada, saída) desenhados como pontos |
| \\(g(f(x))\\) ou \\((g \\circ f)(x)\\) | primeiro \\(f\\), depois \\(g\\) |
| parâmetro | número interno que regula a função |
| \\(f\_\\theta(x)\\) | função com parâmetros \\(\\theta\\) aplicada à entrada \\(x\\) |

# Exercícios

Tente resolver no papel antes de abrir a solução.

**1.** Uma lavanderia cobra R$ 12 por quilo de roupa. Escreva a função do preço e calcule quanto custa lavar 2,5 kg.

{% solution() %}
A entrada é o peso \\(x\\), em quilos, e a regra é multiplicar por 12:

\\[
L(x) = 12x
\\]

Para 2,5 kg, \\(L(2{,}5) = 12 \\cdot 2{,}5 = 30\\). Custa R$ 30.
{% end %}

**2.** Dada \\(f(x) = 3x - 5\\), calcule \\(f(4)\\), \\(f(0)\\) e \\(f(-2)\\).

{% solution() %}
Troque o \\(x\\) por cada número, com parênteses:

\\[
\\begin{aligned}
f(4) &= 3 \\cdot (4) - 5 = 12 - 5 = 7 \\\\
f(0) &= 3 \\cdot (0) - 5 = 0 - 5 = -5 \\\\
f(-2) &= 3 \\cdot (-2) - 5 = -6 - 5 = -11
\\end{aligned}
\\]
{% end %}

**3.** Com \\(g(x) = x^2\\), quanto é \\(g(-4)\\)? E por que uma calculadora pode responder −16 se você digitar `-4^2`?

{% solution() %}
\\(g(-4) = (-4)^2 = (-4) \\cdot (-4) = 16\\).

Ao ler `-4^2`, muitas calculadoras e linguagens fazem a potência primeiro e o sinal depois: \\(-(4^2) = -16\\). O número que entrou na função foi −4 inteiro, com sinal e tudo, e por isso ele precisa dos parênteses: `(-4)^2`. Em Python acontece o mesmo: `-4**2` dá `-16`.
{% end %}

**4.** Quais destas relações são funções?

a) placa do carro → carro  
b) nome de um contato → número de telefone dele  
c) pessoa → idade dela hoje  
d) idade → pessoa com essa idade

{% solution() %}
a) É função. Cada placa em uso identifica um único carro.

b) Em geral, não. Um contato pode ter celular e telefone do trabalho, e aí a entrada teria duas saídas.

c) É função. Hoje, cada pessoa tem uma idade só. Várias pessoas podem ter a mesma idade, e isso é permitido.

d) Não é. Muita gente tem 30 anos, então o 30 soltaria muitas setas.
{% end %}

**5.** Volte ao gráfico da temperatura e use o controle. Quanto vale \\(T(6)\\)? Em que horas o termômetro marcou 24 °C? A relação "temperatura → hora" é uma função?

{% solution() %}
\\(T(6) = 16{,}5\\): às 6h fazia 16,5 °C.

A marca de 24 °C aparece duas vezes, às 10h e às 18h.

Por isso, "temperatura → hora" não é função. A entrada 24 teria duas saídas. Já "hora → temperatura" é função, porque em cada instante o termômetro marca um valor só.
{% end %}

**6.** Sejam \\(f(x) = 2x\\) (dobrar) e \\(g(x) = x + 3\\) (somar três). Calcule \\(g(f(4))\\) e \\(f(g(4))\\). Depois escreva a fórmula das duas composições.

{% solution() %}
De dentro para fora:

\\[
\\begin{aligned}
g(f(4)) &= g(8) = 8 + 3 = 11 \\\\
f(g(4)) &= f(7) = 2 \\cdot 7 = 14
\\end{aligned}
\\]

Para as fórmulas, coloque a função de dentro no lugar vago da função de fora:

\\[
\\begin{aligned}
g(f(x)) &= 2x + 3 \\\\
f(g(x)) &= 2 \\cdot (x + 3) = 2x + 6
\\end{aligned}
\\]

Confira com \\(x = 4\\): \\(2 \\cdot 4 + 3 = 11\\) e \\(2 \\cdot 4 + 6 = 14\\).
{% end %}

**7.** Uma conta de R$ 120 é dividida igualmente entre \\(n\\) pessoas: \\(r(n) = 120/n\\). Calcule \\(r(4)\\) e \\(r(5)\\). Quais valores de \\(n\\) fazem sentido?

{% solution() %}
\\(r(4) = 120/4 = 30\\) e \\(r(5) = 120/5 = 24\\). Quanto mais gente, menos cada um paga.

Fazem sentido os números inteiros a partir de 1. O zero fica fora porque não há divisão por zero (e porque alguém precisa pagar). Os negativos e os quebrados ficam fora porque não existem −3 nem 2,7 pessoas. A fórmula aceitaria 2,7, mas a situação não aceita, e quem define o domínio é o problema que você está resolvendo.
{% end %}

**8.** Um modelo tem dois parâmetros, \\(w\\) e \\(b\\), e faz a conta \\(f\_\\theta(x) = w \\cdot x + b\\). Calcule \\(f\_\\theta(3)\\) com \\(\\theta = (2, 1)\\), ou seja, \\(w = 2\\) e \\(b = 1\\). Depois calcule com \\(\\theta = (-1, 4)\\). O que mudou de uma conta para a outra, e o que ficou igual?

{% solution() %}
\\[
\\begin{aligned}
\\theta = (2, 1): \\quad f\_\\theta(3) &= 2 \\cdot 3 + 1 = 7 \\\\
\\theta = (-1, 4): \\quad f\_\\theta(3) &= (-1) \\cdot 3 + 4 = 1
\\end{aligned}
\\]

A entrada (3) e o formato da conta ficaram iguais. Mudaram os parâmetros, e com eles a saída. É isso que acontece durante um treino: os dados são os mesmos, e o que se mexe é \\(\\theta\\), até as saídas ficarem perto do que se queria.

Essa conta, \\(w \\cdot x + b\\), é o assunto da próxima aula.
{% end %}
