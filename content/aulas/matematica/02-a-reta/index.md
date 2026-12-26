+++
title = "A reta"
description = "Inclinação e intercepto explicados com táxi, bateria de celular e aluguel: como achar a reta que passa por dois pontos, como medir o erro de uma reta e por que isso já é um modelo de ML"
date = "2026-12-22"
weight = 2
slug = "a-reta"

[taxonomies]
tags = ["matemática", "funções"]

[extra]
d3 = true
chart_script = "lesson-lines"
math = true
toc = true
+++

# O taxímetro

Você entra no táxi e, antes de o carro andar um metro, o visor já marca R$ 6. É a bandeirada. Dali em diante, cada quilômetro soma R$ 3 (os valores são inventados, para a conta ficar redonda). O preço tem, então, dois pedaços: um fixo, que você paga só por ter entrado, e um que cresce com a distância.

{{ result_chart(id="taxi", title="Preço de uma corrida de táxi em blocos", description="Figura interativa: um bloco fixo de R$ 6 e mais um bloco de R$ 3 para cada quilômetro. Com 4 km, o preço é 3 vezes 4 mais 6, igual a R$ 18.") }}

Escrevendo isso como uma função da distância \\(x\\), em quilômetros:

\\[
c(x) = 3x + 6
\\]

Uma corrida de 4 km custa \\(c(4) = 3 \\cdot 4 + 6 = 12 + 6 = 18\\) reais. Agora faça a tabela e olhe a última linha com atenção:

| Distância (km) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Preço (R$) | 6 | 9 | 12 | 15 | 18 |
| Quanto subiu | | +3 | +3 | +3 | +3 |

O preço sobe sempre o mesmo tanto a cada quilômetro. Ir do primeiro para o segundo custa o mesmo que ir do centésimo para o centésimo primeiro. Quando isso acontece, os pontos do gráfico ficam alinhados, e a figura que passa por eles é uma **reta**:

{{ result_chart(id="corrida", title="Os pontos da tabela do táxi e a reta", description="Gráfico com os cinco pares da tabela: 0 km e R$ 6, 1 km e R$ 9, 2 km e R$ 12, 3 km e R$ 15, 4 km e R$ 18. Todos caem sobre a mesma reta, que corta o eixo vertical em R$ 6.") }}

Toda reta que não esteja em pé pode ser escrita com dois números:

\\[
f(x) = wx + b
\\]

Duas letras coladas também significam multiplicação: \\(wx\\) é \\(w \\cdot x\\). O \\(w\\) é a **inclinação**: quanto a saída muda quando a entrada aumenta 1. O \\(b\\) é o **intercepto**: a saída quando a entrada é zero. No táxi, \\(w = 3\\) e \\(b = 6\\). Na escola você deve ter visto \\(ax + b\\) ou \\(mx + n\\). É a mesma coisa, e uso \\(w\\) e \\(b\\) porque são as letras que você vai encontrar nos papers de ML.

# A inclinação

Imagine que você não sabe a tarifa, mas tem dois recibos. Uma corrida de 2 km custou R$ 12, e uma de 7 km custou R$ 27. Dá para descobrir o preço do quilômetro.

A segunda corrida teve 5 km a mais (\\(7 - 2\\)) e custou R$ 15 a mais (\\(27 - 12\\)). Se 5 km custam R$ 15, cada um custa \\(15 \\div 5 = 3\\) reais. A bandeirada nem entrou na conta: ela estava nos dois recibos e sumiu na subtração.

Foi só isso, e essa é a fórmula da inclinação. A matemática usa a letra grega \\(\\Delta\\) (delta) para "quanto mudou". Então \\(\\Delta x\\) é a mudança na entrada, e \\(\\Delta y\\) é a mudança na saída. Aqui não há multiplicação: \\(\\Delta x\\) é um símbolo só, com duas letras.

\\[
w = \\frac{\\Delta y}{\\Delta x} = \\frac{y\_2 - y\_1}{x\_2 - x\_1}
\\]

Na fórmula, \\((x\_1, y\_1)\\) é o primeiro ponto e \\((x\_2, y\_2)\\) é o segundo. Os números pequenos embaixo são etiquetas, não contas. Com os recibos:

\\[
w = \\frac{27 - 12}{7 - 2} = \\frac{15}{5} = 3
\\]

Arraste os dois pontos e acompanhe a divisão:

{{ result_chart(id="inclinacao", title="Inclinação da reta que passa por dois pontos", description="Figura interativa com dois pontos que podem ser arrastados. Com A em (2, 3) e B em (6, 5), a mudança em x é 4, a mudança em y é 2 e a inclinação é 0,5.") }}

Antes de seguir, tente conseguir uma reta que desce, uma reta plana e uma reta em pé. Na reta em pé, \\(\\Delta x = 0\\), e a conta pediria uma divisão por zero. Por isso ela não tem inclinação. Ela também não é uma função: a mesma entrada teria infinitas saídas.

## Tanto faz o trecho

Na reta, você pode escolher quaisquer dois pontos. Um degrau curto sobe pouco, e um comprido sobe muito, mas a divisão dá o mesmo resultado:

{{ lesson_video(name="slope-triangles", title="Animação: degraus de tamanhos e lugares diferentes na mesma reta têm a mesma inclinação", caption="O degrau muda de lugar e de tamanho. A divisão da subida pelo avanço continua valendo 0,5.") }}

Isso só vale para retas. Em uma curva, a resposta depende do trecho que você olhar, e lidar com isso é o trabalho da derivada, que aparece no próximo módulo. Quando chegar lá, você vai usar esta mesma divisão.

## O sinal e a unidade

Ao ver uma inclinação, olhe primeiro o sinal:

| Situação | Entrada | Saída | Inclinação |
|---|---|---|---|
| Corrida de táxi | km | preço | 3 reais por km (sobe) |
| Bateria sem carregador | horas | carga | −10 pontos percentuais por hora (desce) |
| Plano de celular ilimitado | GB usados | conta do mês | 0 real por GB (não muda) |

Se a entrada aumenta e a saída também, a inclinação é positiva. Se a saída diminui, é negativa. Se a saída nem liga para a entrada, é zero.

Depois olhe a unidade. A inclinação é sempre "tanto da saída **por** tanto da entrada": reais por quilômetro, reais por GB. A velocidade do carro é uma inclinação, em quilômetros por hora. A placa de "declive 8%" na estrada também é: a pista desce 8 metros a cada 100 metros na horizontal, uma inclinação de −0,08.

# O intercepto

O \\(b\\) é o valor de partida, a saída quando \\(x = 0\\). É fácil conferir, porque o termo com \\(w\\) desaparece:

\\[
f(0) = w \\cdot 0 + b = b
\\]

No gráfico, é a altura em que a reta cruza o eixo vertical. No táxi, é a bandeirada. Na balança da aula passada, \\(b\\) valia zero, já que ninguém paga por um saquinho vazio.

Use os dois controles abaixo, um de cada vez. O degrau rosa anda 1 para a direita, então a altura dele é o próprio \\(w\\).

{{ result_chart(id="botoes", title="O que a inclinação e o intercepto fazem com a reta", description="Figura interativa com um controle para a inclinação w e outro para o intercepto b. Mudar w gira a reta em torno do ponto em que ela cruza o eixo vertical. Mudar b sobe ou desce a reta inteira.") }}

Mudar \\(w\\) gira a reta em torno do ponto \\((0, b)\\). Mudar \\(b\\) sobe ou desce a reta inteira, sem girar. Com esses dois movimentos você alcança qualquer reta que não esteja em pé.

# Achar o número que falta

Você tem R$ 30 no bolso. Até onde dá para ir de táxi? A pergunta agora vem ao contrário: a saída é conhecida, e falta a entrada. Em símbolos, queremos o \\(x\\) que faz

\\[
3x + 6 = 30
\\]

Isso é uma **equação**, e o número que falta é a **incógnita**. Pense em uma balança de dois pratos em equilíbrio. Se você tirar o mesmo peso dos dois lados, ela continua equilibrada. Com a igualdade é assim: dá para somar, subtrair, multiplicar ou dividir, desde que você faça o mesmo dos dois lados (e não divida por zero). O plano é ir limpando até o \\(x\\) ficar sozinho:

\\[
\\begin{aligned}
3x + 6 &= 30 \\\\
3x + 6 - 6 &= 30 - 6 && \\text{tirei 6 de cada lado} \\\\
3x &= 24 \\\\
x &= 8 && \\text{dividi cada lado por 3}
\\end{aligned}
\\]

Dá para andar 8 km. Confira colocando o 8 no lugar do \\(x\\): \\(3 \\cdot 8 + 6 = 30\\). Essa conferência leva cinco segundos e pega quase todo erro.

Às vezes a incógnita aparece dos dois lados. Uma loja aluga bicicleta por R$ 5 a hora. A vizinha cobra R$ 3 a hora, mais R$ 8 fixos. Em quantas horas as duas cobram o mesmo?

\\[
\\begin{aligned}
5x &= 3x + 8 \\\\
5x - 3x &= 3x - 3x + 8 && \\text{tirei } 3x \\text{ de cada lado} \\\\
2x &= 8 \\\\
x &= 4 && \\text{dividi cada lado por 2}
\\end{aligned}
\\]

O \\(5x - 3x\\) virou \\(2x\\) porque cinco pacotes iguais menos três deles são dois pacotes, seja qual for o conteúdo. Em 4 horas, as duas cobram R$ 20.

# De dois pontos para a fórmula

Às 14h seu celular tinha 80% de bateria. Às 17h, tinha 50%. Se o uso continuar igual, a que horas ele apaga?

Vamos por partes. A entrada \\(x\\) será o número de horas **desde as 14h**, para começar do zero. Os dois pontos são \\((0, 80)\\) e \\((3, 50)\\).

**Passo 1: a inclinação.** A carga caiu de 80% para 50%, ou seja, 30 pontos percentuais em 3 horas.

\\[
w = \\frac{50 - 80}{3 - 0} = \\frac{-30}{3} = -10
\\]

São 10 pontos percentuais a menos por hora.

**Passo 2: o intercepto.** Em \\(x = 0\\) a carga era 80, então \\(b = 80\\).

**Passo 3: a fórmula.**

\\[
f(x) = -10x + 80
\\]

**Passo 4: a pergunta.** O celular apaga quando a carga chega a zero, ou seja, quando \\(f(x) = 0\\). É uma equação, e a incógnita é \\(x\\):

\\[
\\begin{aligned}
-10x + 80 &= 0 \\\\
-10x + 10x + 80 &= 0 + 10x && \\text{somei } 10x \\text{ de cada lado} \\\\
80 &= 10x \\\\
8 &= x && \\text{dividi cada lado por 10}
\\end{aligned}
\\]

Oito horas depois das 14h são 22h.

Desconfie um pouco desse resultado. A conta está certa, mas ela *supõe* que a bateria continue caindo no mesmo ritmo. Se você abrir um jogo às 19h, a reta deixa de valer. Usar a reta além dos dados que você mediu se chama **extrapolar**, e modelos de ML erram muito nessa região.

## Quando nenhum dos pontos está no zero

Outro aplicativo de corrida cobrou R$ 19 por 4 km e R$ 34 por 10 km. A inclinação sai como antes:

\\[
w = \\frac{34 - 19}{10 - 4} = \\frac{15}{6} = 2{,}5
\\]

Desta vez não dá para ler o \\(b\\) direto. Mas a reta precisa passar pelo ponto \\((4, 19)\\), ou seja, com \\(x = 4\\) a saída tem de ser 19. Coloque isso na fórmula e sobra uma incógnita só:

\\[
\\begin{aligned}
19 &= 2{,}5 \\cdot 4 + b \\\\
19 &= 10 + b \\\\
9 &= b
\\end{aligned}
\\]

Portanto, \\(f(x) = 2{,}5x + 9\\). O outro recibo serve para conferir: \\(2{,}5 \\cdot 10 + 9 = 34\\). Bateu.

# Quando os pontos não obedecem

O táxi tem uma tarifa, então os pontos caem certinho na reta. Com dados medidos, isso é raro. Veja seis apartamentos do mesmo bairro (dados inventados):

| Área (m²) | 30 | 40 | 50 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|
| Aluguel (R$) | 1.300 | 1.500 | 1.950 | 2.100 | 2.550 | 2.600 |

O aluguel sobe com a área, mas não na mesma medida em todos os casos. Um tem varanda, outro fica em cima de um bar. Nenhuma reta passa pelos seis pontos. O que dá para fazer é procurar a reta que erre pouco.

Para isso é preciso medir o erro. Chame de \\(y\\) o aluguel verdadeiro e de \\(\\hat{y}\\) (lê-se "y chapéu") o que a reta diz. O chapéu é o jeito usual de marcar um valor previsto. O erro de um ponto é a diferença:

\\[
\\text{erro} = y - \\hat{y}
\\]

Vamos testar a reta \\(\\hat{y} = 30x + 400\\):

| Área | Aluguel \\(y\\) | Previsto \\(\\hat{y}\\) | Erro | Erro ao quadrado |
|---|---|---|---|---|
| 30 | 1.300 | 1.300 | 0 | 0 |
| 40 | 1.500 | 1.600 | −100 | 10.000 |
| 50 | 1.950 | 1.900 | 50 | 2.500 |
| 60 | 2.100 | 2.200 | −100 | 10.000 |
| 70 | 2.550 | 2.500 | 50 | 2.500 |
| 80 | 2.600 | 2.800 | −200 | 40.000 |

Somar os erros direto não funciona, porque os positivos cancelam os negativos. Uma reta que erra 100 para cima em um apartamento e 100 para baixo em outro pareceria perfeita. Elevar ao quadrado resolve, já que todo quadrado é zero ou positivo. De quebra, erros grandes passam a pesar mais: um erro de 200 vale 40.000, quatro vezes o de 100. Jogar fora o sinal também funcionaria, e essa medida existe (chama-se MAE). Um dos motivos de o quadrado ser mais comum é que ele facilita a derivada, que você verá no próximo módulo.

A média da última coluna (some tudo e divida pela quantidade) resume o desempenho da reta em um número:

\\[
\\frac{0 + 10.000 + 2.500 + 10.000 + 2.500 + 40.000}{6} = \\frac{65.000}{6} \\approx 10.833
\\]

O sinal \\(\\approx\\) quer dizer "aproximadamente igual a". Esse número se chama **erro quadrático médio**, ou MSE (de _mean squared error_). Quanto menor, melhor a reta. A unidade é esquisita, reais ao quadrado. A raiz quadrada, assunto da próxima aula, desfaz o quadrado e dá um erro típico de uns R$ 104.

Agora é sua vez de tentar bater os 10.833:

{{ result_chart(id="ajuste", title="Ajuste de uma reta aos aluguéis", description="Figura interativa: seis apartamentos e uma reta com inclinação e intercepto ajustáveis. As linhas tracejadas mostram os erros. A melhor reta tem inclinação 28 e intercepto 460, com média dos erros ao quadrado igual a 7.167.") }}

Se você brincou de verdade, acabou de treinar um modelo à mão. Você mexeu em um parâmetro, viu se o erro caiu, manteve ou desfez a mudança e repetiu. A melhor reta possível é \\(\\hat{y} = 28x + 460\\), com MSE de aproximadamente 7.167 (um erro típico de uns R$ 85). Nenhuma outra chega abaixo disso com esses seis apartamentos. Um sétimo poderia mudar a melhor reta. No curso você vai aprender a encontrá-la sem tentativa e erro.

# A reta em ML

O que você acabou de ajustar tem nome: **regressão linear**. Os papéis são os mesmos da aula passada. A entrada \\(x\\) é a área, a saída é o aluguel previsto e os parâmetros são \\(\\theta = (w, b)\\). Em ML, \\(w\\) é chamado de **peso** (_weight_) e \\(b\\) de **viés** (_bias_). A medida do erro é a **loss**.

O aluguel depende de mais coisas além da área. Com o número de quartos como segunda entrada, basta um segundo peso:

\\[
\\hat{y} = w\_1 x\_1 + w\_2 x\_2 + b
\\]

Suponha \\(w\_1 = 25\\) reais por metro quadrado, \\(w\_2 = 300\\) reais por quarto e \\(b = 200\\). Um apartamento de 60 m² com 2 quartos sai por

\\[
\\hat{y} = 25 \\cdot 60 + 300 \\cdot 2 + 200 = 1.500 + 600 + 200 = 2.300
\\]

Cada peso diz quanto a previsão muda quando aquela entrada aumenta 1 e as outras ficam paradas. É a inclinação de novo, uma para cada entrada.

Essa conta (multiplicar cada entrada por um peso, somar tudo, somar um viés) é também a primeira metade do que faz um neurônio artificial. A segunda metade é passar o resultado por uma função que não seja uma reta, assunto das próximas aulas. Uma camada de rede neural faz essa conta muitas vezes em paralelo, com pesos diferentes.

{% note(header="Uma questão de vocabulário") %}
Em álgebra linear, "função linear" é só aquela em que \\(b = 0\\), como a da balança. Com \\(b\\) diferente de zero, o nome exato é **função afim**. Em ML quase todo mundo chama as duas de "linear", e a camada `Linear` do PyTorch inclui o viés por padrão.
{% end %}

# Onde as pessoas tropeçam

Inverter a fração é o erro mais comum. A inclinação é a mudança da saída dividida pela mudança da entrada. A unidade ajuda a conferir: se você queria reais por quilômetro, os reais ficam em cima.

Outro erro é misturar a ordem dos pontos, fazendo \\(y\_2 - y\_1\\) em cima e \\(x\_1 - x\_2\\) embaixo. O resultado sai com o sinal trocado. Você pode começar por qualquer ponto, desde que seja o mesmo em cima e embaixo.

O terceiro engana até gente experiente: ler o intercepto na borda do gráfico. O eixo horizontal do gráfico dos aluguéis começa em 20, não em 0. A altura da reta na borda esquerda é \\(f(20)\\), não \\(b\\).

Por fim, nem todo intercepto tem sentido no mundo real. Na melhor reta, um apartamento de 0 m² custaria R$ 460 por mês. O 460 está ali para a reta passar bem perto dos pontos entre 30 e 80 m², e só nessa faixa ela merece alguma confiança.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(f(x) = wx + b\\) | uma reta |
| \\(w\\), inclinação ou peso | quanto a saída muda quando a entrada aumenta 1 |
| \\(b\\), intercepto ou viés | a saída quando a entrada é 0 |
| \\(\\Delta y / \\Delta x\\) | mudança da saída dividida pela mudança da entrada |
| \\(\\hat{y}\\) | valor previsto pela função |
| erro quadrático médio (MSE) | média de \\((y - \\hat{y})^2\\) em todos os pontos |
| extrapolar | usar a função fora da faixa dos dados |

# Exercícios

**1.** Uma academia cobra R$ 90 de matrícula e R$ 70 por mês. Escreva o total pago depois de \\(x\\) meses. Quanto você terá gastado em 6 meses? Quais são a inclinação e o intercepto, com as unidades?

{% solution() %}
A matrícula é o valor de partida, e cada mês soma 70:

\\[
f(x) = 70x + 90
\\]

Em 6 meses, \\(f(6) = 70 \\cdot 6 + 90 = 420 + 90 = 510\\) reais. A inclinação é 70 reais por mês, e o intercepto é 90 reais.
{% end %}

**2.** Calcule a inclinação da reta que passa por cada par de pontos e diga se ela sobe, desce ou é plana.

a) \\((1, 4)\\) e \\((5, 12)\\)  
b) \\((2, 7)\\) e \\((6, -1)\\)  
c) \\((3, 5)\\) e \\((9, 5)\\)

{% solution() %}
\\[
\\begin{aligned}
\\text{a)}\\quad w &= \\frac{12 - 4}{5 - 1} = \\frac{8}{4} = 2 && \\text{sobe} \\\\[4pt]
\\text{b)}\\quad w &= \\frac{-1 - 7}{6 - 2} = \\frac{-8}{4} = -2 && \\text{desce} \\\\[4pt]
\\text{c)}\\quad w &= \\frac{5 - 5}{9 - 3} = \\frac{0}{6} = 0 && \\text{plana}
\\end{aligned}
\\]
{% end %}

**3.** Escreva a fórmula da reta do item (a) do exercício 2 e calcule \\(f(10)\\).

{% solution() %}
Já temos \\(w = 2\\). A reta passa por \\((1, 4)\\), então

\\[
\\begin{aligned}
4 &= 2 \\cdot 1 + b \\\\
2 &= b
\\end{aligned}
\\]

A reta é \\(f(x) = 2x + 2\\). Conferindo com o outro ponto, \\(f(5) = 2 \\cdot 5 + 2 = 12\\). E \\(f(10) = 2 \\cdot 10 + 2 = 22\\).
{% end %}

**4.** Uma vela de 20 cm está com 14 cm depois de 3 horas acesa. Supondo que ela queime sempre no mesmo ritmo, quando acaba?

{% solution() %}
Os pontos são \\((0, 20)\\) e \\((3, 14)\\).

\\[
w = \\frac{14 - 20}{3 - 0} = \\frac{-6}{3} = -2
\\]

A vela perde 2 cm por hora, e \\(f(x) = -2x + 20\\). Ela acaba quando \\(f(x) = 0\\):

\\[
\\begin{aligned}
-2x + 20 &= 0 \\\\
20 &= 2x && \\text{somei } 2x \\text{ de cada lado} \\\\
10 &= x && \\text{dividi cada lado por 2}
\\end{aligned}
\\]

Dura 10 horas no total, ou seja, mais 7 a partir da segunda medida.
{% end %}

**5.** O aplicativo A cobra \\(3x + 6\\) reais por \\(x\\) quilômetros. O B cobra \\(2x + 10\\). Para que distância os dois custam o mesmo? Qual compensa em uma corrida de 2 km? E em uma de 10 km?

{% solution() %}
Custam o mesmo quando as duas saídas são iguais:

\\[
\\begin{aligned}
3x + 6 &= 2x + 10 \\\\
x + 6 &= 10 && \\text{subtraí } 2x \\text{ dos dois lados} \\\\
x &= 4 && \\text{subtraí 6 dos dois lados}
\\end{aligned}
\\]

Em 4 km os dois cobram R$ 18. Em 2 km, A custa 12 e B custa 14, então A compensa. Em 10 km, A custa 36 e B custa 30, e B compensa. O B começa mais caro (intercepto maior) e sobe mais devagar (inclinação menor). No gráfico, as retas se cruzam em \\((4, 18)\\).
{% end %}

**6.** Considere os pontos \\((1, 3)\\), \\((2, 5)\\) e \\((3, 6)\\). Calcule o erro quadrático médio das retas \\(\\hat{y} = 2x + 1\\) e \\(\\hat{y} = x + 3\\). Qual é a melhor?

{% solution() %}
| \\(x\\) | \\(y\\) | \\(2x + 1\\) | erro² | \\(x + 3\\) | erro² |
|---|---|---|---|---|---|
| 1 | 3 | 3 | 0 | 4 | 1 |
| 2 | 5 | 5 | 0 | 5 | 0 |
| 3 | 6 | 7 | 1 | 6 | 0 |

As duas têm erro quadrático médio de \\(1/3 \\approx 0{,}33\\), então empatam. Cada uma acerta dois pontos e erra o outro por 1.

Existe uma reta melhor que ambas: \\(\\hat{y} = 1{,}5x + 1{,}67\\), com MSE de aproximadamente 0,06. Ela não acerta ponto nenhum em cheio, mas erra pouco em todos. É esse tipo de acordo que o erro quadrático favorece.
{% end %}

**7.** A água congela a 0 °C, que são 32 °F, e ferve a 100 °C, que são 212 °F (ao nível do mar). A conversão é uma reta. Ache a fórmula.

{% solution() %}
Os pontos são \\((0, 32)\\) e \\((100, 212)\\).

\\[
w = \\frac{212 - 32}{100 - 0} = \\frac{180}{100} = 1{,}8
\\]

Em \\(x = 0\\) a saída é 32, então \\(b = 32\\) e \\(f(x) = 1{,}8x + 32\\). É a segunda máquina da aula passada, que agora você sabe construir.
{% end %}

**8.** Um neurônio recebe duas entradas e calcula \\(w\_1 x\_1 + w\_2 x\_2 + b\\), com \\(w\_1 = 0{,}5\\), \\(w\_2 = -1\\) e \\(b = 2\\). Qual é o resultado para \\(x\_1 = 4\\) e \\(x\_2 = 3\\)? O que acontece com ele se \\(x\_2\\) aumentar 1?

{% solution() %}
\\[
0{,}5 \\cdot 4 + (-1) \\cdot 3 + 2 = 2 - 3 + 2 = 1
\\]

Se \\(x\_2\\) passar de 3 para 4, o resultado cai 1 e vai para 0, porque o peso de \\(x\_2\\) é −1. Nem é preciso refazer a conta inteira: o peso já diz o tamanho e o sentido da mudança.
{% end %}
