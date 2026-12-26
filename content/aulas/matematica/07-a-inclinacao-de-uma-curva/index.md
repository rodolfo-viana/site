+++
title = "A inclinação de uma curva"
description = "O que o velocímetro mede, por que uma curva vista de perto parece uma reta e como isso vira a derivada, calculada passo a passo pela definição"
date = "2026-12-22"
weight = 7
slug = "a-inclinacao-de-uma-curva"

[taxonomies]
tags = ["matemática", "derivadas"]

[extra]
d3 = true
chart_script = "lesson-slope"
math = true
toc = true
+++

# O velocímetro

Um carro está parado no sinal. O sinal abre, ele arranca, e alguém anota a distância percorrida a cada segundo:

| Tempo \\(t\\) (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Distância \\(d\\) (m) | 0 | 1 | 4 | 9 | 16 |
| Quanto andou no último segundo (m) | | 1 | 3 | 5 | 7 |

A distância é \\(d(t) = t^2\\), uma curva da aula 3. O carro anda mais a cada segundo, porque está ganhando velocidade.

Velocidade é distância dividida por tempo. É a inclinação da aula 2, com metros em cima e segundos embaixo:

\\[
\\text{velocidade média} = \\frac{\\Delta d}{\\Delta t}
\\]

Nos 4 segundos inteiros, o carro fez \\(16 / 4 = 4\\) metros por segundo. Só que esse número é uma média. No começo ele ia mais devagar que isso, e no fim ia mais depressa.

O velocímetro responde a outra pergunta. No instante \\(t = 3\\), o ponteiro marca um número, e esse número vale para aquele instante, não para o trecho todo. Quero saber qual é.

A dificuldade é que a fórmula precisa de dois instantes. Com um só, o carro andou 0 metro em 0 segundo, e \\(0/0\\) não dá resposta nenhuma. Esta aula inteira é sobre como contornar isso.

# Encolher o intervalo

Se não dá para usar um instante, use dois instantes bem próximos. Comece com 1 segundo de intervalo, de \\(t = 3\\) até \\(t = 4\\):

\\[
\\frac{d(4) - d(3)}{4 - 3} = \\frac{16 - 9}{1} = 7 \\text{ m/s}
\\]

Durante esse segundo o carro continuou acelerando, então 7 é um pouco demais. Diminua o intervalo para um décimo de segundo. Como \\(3{,}1^2 = 9{,}61\\):

\\[
\\frac{d(3{,}1) - d(3)}{0{,}1} = \\frac{9{,}61 - 9}{0{,}1} = \\frac{0{,}61}{0{,}1} = 6{,}1 \\text{ m/s}
\\]

Continue encolhendo. O tamanho do intervalo costuma ser chamado de \\(h\\):

| \\(h\\) (s) | 1 | 0,1 | 0,01 | 0,001 |
|---|---|---|---|---|
| Velocidade média de 3 até \\(3 + h\\) (m/s) | 7 | 6,1 | 6,01 | 6,001 |

Dá para apostar no próximo número da tabela. E, se você olhar para trás em vez de para a frente, de 2,9 até 3 segundos, a média é 5,9. De 2,99 até 3, é 5,99. Os dois lados apertam o mesmo valor, **6 metros por segundo** (uns 22 km/h). É isso que o velocímetro marca.

Esse número é a **derivada** da distância no instante 3.

# No gráfico

Marque dois pontos na curva e passe uma reta por eles. A inclinação dessa reta é a velocidade média do trecho. Ela se chama **reta secante**. Agora aproxime o segundo ponto do primeiro:

{{ result_chart(id="secante", title="A secante que vira tangente", description="Figura interativa: a curva da distância, com um ponto fixo em 3 segundos e outro a h segundos dele. Com h igual a 1, a reta que passa pelos dois tem inclinação 7. Com h igual a 0,1, a inclinação é 6,1. Quanto menor o h, mais a inclinação se aproxima de 6.") }}

A reta vai girando e se acomoda em uma posição. Nessa posição ela passa pelo ponto na mesma direção em que a curva vai naquele lugar, e se chama **reta tangente**. A derivada é a inclinação da reta tangente.

{{ lesson_video(name="secant-to-tangent", title="Animação: o segundo ponto desliza até o primeiro, e a reta secante se transforma na reta tangente", caption="O segundo ponto desliza até o primeiro. A inclinação da reta sai de 7 e se aproxima de 6.") }}

## De perto, tudo parece reta

Há outro jeito de enxergar a mesma coisa. A Terra é redonda, mas o chão da sua rua parece plano, porque você vê um pedaço pequeno demais para perceber a curvatura. Com uma curva acontece igual. Amplie em volta do ponto \\((3, 9)\\):

{{ result_chart(id="lupa", title="Uma curva vista de perto", description="Figura interativa: a curva t ao quadrado ampliada em volta do ponto (3, 9). Sem ampliação a curvatura é visível. Com ampliação de 50 vezes, a curva e a reta tangente de inclinação 6 ficam uma em cima da outra.") }}

Perto o bastante, a curva e a tangente não se distinguem. Por isso a derivada é tão útil: ela troca uma curva complicada por uma reta, e com retas você já sabe trabalhar. A troca só vale nas redondezas do ponto.

# A conta sem adivinhação

A tabela *sugere* que a resposta é 6. Dá para ter certeza fazendo a conta uma vez só, com o \\(h\\) em letra em vez de número:

\\[
\\begin{aligned}
\\frac{d(3 + h) - d(3)}{h} &= \\frac{(3 + h)^2 - 9}{h} \\\\
&= \\frac{9 + 6h + h^2 - 9}{h} && \\text{quadrado de uma soma, aula 3} \\\\
&= \\frac{6h + h^2}{h} && \\text{o 9 cancelou} \\\\
&= 6 + h && \\text{dividi cada termo por } h
\\end{aligned}
\\]

Confira com a tabela: com \\(h = 0{,}1\\) dá 6,1, e com \\(h = 0{,}01\\) dá 6,01. A última linha explica a tabela inteira.

O passo delicado é dividir por \\(h\\). Ele só é permitido porque \\(h\\) não é zero. O intervalo é pequeno, mas existe. Depois da divisão, a expressão que sobrou é \\(6 + h\\), e quando \\(h\\) encolhe, ela se aproxima de 6 tanto quanto você quiser. Esse valor de chegada se chama **limite**, e se escreve assim:

\\[
\\lim\_{h \\to 0} (6 + h) = 6
\\]

Lê-se "o limite de \\(6 + h\\) quando \\(h\\) tende a zero". A flecha quer dizer "se aproxima de". O limite é o número de que a saída se aproxima. O \\(h\\) chega tão perto de zero quanto você quiser, mas não chega lá.

## Para qualquer instante

Nada na conta dependia de ser o instante 3. Refaça com \\(x\\) no lugar:

\\[
\\frac{(x + h)^2 - x^2}{h} = \\frac{x^2 + 2xh + h^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h
\\]

Quando \\(h\\) tende a zero, sobra \\(2x\\). Agora você tem a velocidade em todos os instantes: em \\(t = 1\\) são 2 m/s, em \\(t = 3\\) são 6, em \\(t = 10\\) seriam 20.

A resposta deixou de ser um número e virou uma **função**: entra um lugar da curva, sai a inclinação naquele lugar. Ela também se chama derivada.

# A definição

Para uma função \\(f\\) qualquer, a derivada é

\\[
f^{\\prime}(x) = \\lim\_{h \\to 0} \\frac{f(x + h) - f(x)}{h}
\\]

Lê-se "f linha de x". Não há nada na fórmula que você não tenha usado:

- \\(f(x)\\) é a saída no ponto que interessa
- \\(f(x + h)\\) é a saída um pouquinho adiante
- a fração é \\(\\Delta y / \\Delta x\\), a inclinação da aula 2
- o limite manda encolher o passo

A mesma derivada aparece escrita de vários jeitos, e nos papers você vai encontrar todos:

\\[
f^{\\prime}(x) \\qquad\\qquad \\frac{dy}{dx} \\qquad\\qquad \\frac{df}{dx} \\qquad\\qquad \\frac{d}{dx} f(x)
\\]

O \\(d\\) faz o papel do \\(\\Delta\\), para mudanças minúsculas. Assim como \\(\\Delta x\\), \\(dx\\) é um símbolo só, não uma multiplicação. A segunda forma se lê "dê y dê x" e guarda a lembrança da fração: quanto \\(y\\) muda, dividido por quanto \\(x\\) mudou. O \\(\\frac{d}{dx}\\) da última é uma ordem: "derive o que vem depois, em relação a \\(x\\)".

# Ler a derivada

Escolha uma função e passeie com o ponto. Em cima está a função. Embaixo, a derivada, que anota a inclinação de cada lugar:

{{ result_chart(id="derivada", title="Uma função e a derivada dela", description="Figura interativa com dois gráficos. No de cima, uma função e a reta tangente em um ponto ajustável. No de baixo, a derivada. Para x ao quadrado, em x igual a 1 a função vale 1 e a derivada vale 2. Em x igual a 0 a tangente é plana e a derivada é zero.") }}

O **sinal** diz para onde a função vai:

| Derivada | O que a função está fazendo |
|---|---|
| positiva | subindo (da esquerda para a direita) |
| negativa | descendo |
| zero | nem uma coisa nem outra: a tangente é plana |

O **tamanho** diz com que rapidez. E a **unidade** é, como na aula 2, "tanto da saída por tanto da entrada".

Preste atenção no que a derivada *não* diz. Ela não informa a altura da função. Em \\(x = -3\\), a função \\(x^2\\) vale 9, um valor alto, e a derivada é −6, porque ali ela está descendo. Um saldo bancário pode ser enorme e estar caindo.

Para a reta \\(wx + b\\), a inclinação é a mesma em todo lugar, então a derivada é \\(w\\), constante. E uma função constante, plana, tem derivada zero.

## O empurrãozinho

Esta é a leitura que você mais vai usar em ML. Se \\(f^{\\prime}(x)\\) é a inclinação, então um empurrão pequeno \\(\\Delta x\\) na entrada muda a saída em mais ou menos

\\[
\\Delta y \\approx f^{\\prime}(x) \\cdot \\Delta x
\\]

A derivada é o **multiplicador do empurrão**. No carro, em \\(t = 3\\), a derivada é 6. Em mais 0,1 segundo ele anda por volta de \\(6 \\cdot 0{,}1 = 0{,}6\\) metro. O valor exato é 0,61. Com um passo de 1 segundo, a previsão seria 6 e o certo é 7. Quanto maior o passo, pior a previsão, porque a curva vai se afastando da tangente.

Isso também explica a tabela da pizza. Na aula 3, com \\(r^2\\) partindo de 10, os aumentos eram +21, +23, +25 e +27. A derivada \\(2r\\) em \\(r = 10\\) é 20, e o aumento verdadeiro para um passo de 1 é \\(2 \\cdot 10 + 1 = 21\\).

# Quando não existe derivada

A derivada exige que os dois lados concordem. Em uma quina, eles não concordam. Pegue o valor absoluto, \\(|x|\\), no ponto zero:

- com \\(h\\) positivo, \\(\\frac{|h| - 0}{h} = \\frac{h}{h} = 1\\)
- com \\(h\\) negativo, \\(\\frac{|h| - 0}{h} = \\frac{-h}{h} = -1\\)

Um lado diz 1 e o outro diz −1, por menor que seja o \\(h\\). Não há um número único, então \\(|x|\\) não tem derivada no zero. No resto do domínio tem: é −1 à esquerda e 1 à direita. Ampliar também mostra isso. Por mais que você aproxime a lente, a quina continua sendo uma quina.

A ReLU tem o mesmo problema no zero:

\\[
\\text{ReLU}^{\\prime}(x) = \\begin{cases} 1 & \\text{se } x > 0 \\\\ 0 & \\text{se } x < 0 \\end{cases}
\\]

Em \\(x = 0\\) exato, os programas adotam um valor por convenção. O PyTorch, por exemplo, usa 0. Na prática isso quase não incomoda, porque a entrada raramente cai exatamente no zero.

Guarde a segunda linha. Quando a entrada da ReLU é negativa, a derivada é zero: um empurrãozinho na entrada não muda nada na saída. Um neurônio nessa situação não dá pista nenhuma de como melhorar.

# No computador

Você pode conferir qualquer derivada sem álgebra. Escolha um \\(h\\) pequeno e divida:

```python
def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

slope(lambda x: x**2, 3)  # 6.00000000004
```

O código anda \\(h\\) para cada lado, e a distância entre os dois pontos é \\(2h\\). Assim o erro costuma ser bem menor do que andando só para a frente. Use essa função para conferir os exercícios daqui em diante.

Não exagere na pequenez do \\(h\\). O `float` do Python guarda uns 16 algarismos de cada número, e com \\(h = 10^{-16}\\) a soma \\(3 + h\\) dá exatamente 3. A conta devolve 0, e a resposta certa é 6. Algo como \\(10^{-5}\\) funciona bem para números de tamanho comum.

Cuidado também com as quinas. Em zero, `slope` devolve 0 para \\(|x|\\) e 0,5 para a ReLU, e nenhuma das duas tem derivada ali. A conta mistura os dois lados e esconde que eles discordam. Se desconfiar de uma quina, meça cada lado em separado.

Quem escreve uma derivada à mão em um código costuma compará-la com essa conta. O procedimento se chama **gradient checking**.

# Para que ML quer isso

Volte ao vale da aula 3: o erro dos aluguéis em função da inclinação \\(w\\), com o fundo em \\(w = 28\\). Lá você via o gráfico inteiro. Um treino de verdade não vê. Ele conhece a loss no ponto em que está e precisa decidir para que lado ir.

Suponha que ele esteja em \\(w = 20\\). Dê um empurrãozinho e meça:

| \\(w\\) | 20 | 20,01 |
|---|---|---|
| MSE | 219.433 | 218.903 |

A mudança foi de −530 para um passo de 0,01, e \\(-530 / 0{,}01 = -53.000\\). A derivada é negativa. Aumentar \\(w\\) faz a loss cair, então o caminho é para a direita. Em \\(w = 36\\), a mesma medida dá uns +53.000, e o caminho é para a esquerda.

Treinar uma rede é repetir isso para cada parâmetro, muitas vezes. Falta aprender a calcular a derivada sem precisar medir, que é o assunto das próximas duas aulas.

# Onde as pessoas tropeçam

O primeiro erro é trocar \\(h\\) por zero logo de saída. A fração vira \\(0/0\\) e a conta morre. Simplifique primeiro, até o \\(h\\) de baixo sumir, e só então encolha.

O segundo é confundir o valor com a inclinação. "A loss está alta" fala de \\(f(x)\\). "A loss está caindo" fala de \\(f^{\\prime}(x)\\). Uma não diz nada sobre a outra.

O terceiro é calcular \\(f(3)\\) e depois derivar. Você obteria a derivada de uma constante, que é zero. Para achar \\(f^{\\prime}(3)\\), derive primeiro e coloque o 3 depois.

O último é usar a derivada para prever longe. Ela vale perto do ponto. Um carro a 6 m/s aos 3 segundos não estará a 6 m/s daqui a um minuto.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| reta secante | reta que passa por dois pontos da curva |
| reta tangente | posição de que a secante se aproxima quando os dois pontos se juntam |
| \\(\\lim\_{h \\to 0}\\) | o valor de que a expressão se aproxima quando \\(h\\) encolhe |
| \\(f^{\\prime}(x)\\) ou \\(\\frac{dy}{dx}\\) | derivada: inclinação da curva em \\(x\\) |
| \\(\\Delta y \\approx f^{\\prime}(x) \\cdot \\Delta x\\) | a derivada multiplica o empurrão |
| derivada de \\(x^2\\) | \\(2x\\) |
| derivada de \\(wx + b\\) | \\(w\\) |
| quina | lugar em que a derivada não existe |

# Exercícios

**1.** Um ciclista está no quilômetro 10 às 8h, no 25 às 9h e no 34 às 10h. Qual foi a velocidade média em cada hora e no passeio inteiro? Dá para saber a velocidade às 9h em ponto?

{% solution() %}
Na primeira hora, \\(25 - 10 = 15\\) km/h. Na segunda, \\(34 - 25 = 9\\) km/h. No total, \\((34 - 10) / 2 = 12\\) km/h.

A velocidade às 9h em ponto não sai desses dados. Seria preciso medir a posição em instantes bem próximos das 9h.
{% end %}

**2.** Para \\(f(x) = x^2\\), calcule \\(\\frac{f(5 + h) - f(5)}{h}\\) com \\(h = 1\\), \\(h = 0{,}1\\) e \\(h = 0{,}01\\). De que número os resultados se aproximam? Confira com a fórmula \\(2x\\).

{% solution() %}
\\[
\\begin{aligned}
h = 1: \\quad & (36 - 25) / 1 = 11 \\\\
h = 0{,}1: \\quad & (26{,}01 - 25) / 0{,}1 = 10{,}1 \\\\
h = 0{,}01: \\quad & (25{,}1001 - 25) / 0{,}01 = 10{,}01
\\end{aligned}
\\]

Eles se aproximam de 10, que é \\(2 \\cdot 5\\).
{% end %}

**3.** Use a definição para achar a derivada de \\(f(x) = 3x + 6\\), a corrida de táxi.

{% solution() %}
\\[
\\frac{3(x + h) + 6 - (3x + 6)}{h} = \\frac{3x + 3h + 6 - 3x - 6}{h} = \\frac{3h}{h} = 3
\\]

Nem sobrou \\(h\\) para encolher. A inclinação é 3 em qualquer lugar, a tarifa por quilômetro.
{% end %}

**4.** Use a definição para achar a derivada de \\(f(x) = 5x^2\\). Compare com a de \\(x^2\\).

{% solution() %}
\\[
\\frac{5(x + h)^2 - 5x^2}{h} = \\frac{5x^2 + 10xh + 5h^2 - 5x^2}{h} = 10x + 5h
\\]

Quando \\(h\\) tende a zero, sobra \\(10x\\), que é 5 vezes \\(2x\\). O 5 que multiplicava a função passou a multiplicar a derivada.
{% end %}

**5.** A temperatura de um forno, em graus, é \\(T(t)\\), com \\(t\\) em minutos. O que quer dizer \\(T(10) = 180\\)? E \\(T^{\\prime}(10) = 4\\)? Estime a temperatura no minuto 10,5.

{% solution() %}
Aos 10 minutos o forno está a 180 graus, e nesse instante ele esquenta à razão de 4 graus por minuto.

Meio minuto depois, a mudança é de cerca de \\(4 \\cdot 0{,}5 = 2\\) graus. A estimativa é 182 graus. É uma estimativa porque o ritmo pode mudar nesse meio-tempo.
{% end %}

**6.** Sem calculadora, estime \\(4{,}1^2\\) usando a derivada de \\(x^2\\) em \\(x = 4\\). Depois compare com o valor exato.

{% solution() %}
A derivada em 4 é \\(2 \\cdot 4 = 8\\). Um passo de 0,1 muda a saída em cerca de \\(8 \\cdot 0{,}1 = 0{,}8\\). A estimativa é \\(16 + 0{,}8 = 16{,}8\\).

O valor exato é 16,81. A diferença, 0,01, é o \\(h^2\\) que a tangente ignora.
{% end %}

**7.** A área de uma pizza de raio \\(r\\) é \\(A(r) = \\pi r^2\\). Calcule \\(A^{\\prime}(r)\\) pela definição. O que o resultado mede na pizza?

{% solution() %}
\\[
\\frac{\\pi(r + h)^2 - \\pi r^2}{h} = \\frac{2 \\pi r h + \\pi h^2}{h} = 2 \\pi r + \\pi h
\\]

No limite, \\(A^{\\prime}(r) = 2 \\pi r\\), que é o comprimento da borda: a volta completa em um círculo de raio \\(r\\) mede \\(2 \\pi r\\). Faz sentido: aumentar o raio um pouquinho acrescenta uma tira fina que dá a volta na pizza inteira. A área da tira é o comprimento da borda vezes a largura.
{% end %}

**8.** Em um treino, a derivada da loss em relação a um parâmetro \\(w\\) é 0,8. Para diminuir a loss, você aumenta ou diminui \\(w\\)? Se você mudar \\(w\\) em −0,01, quanto a loss deve mudar, mais ou menos?

{% solution() %}
A derivada é positiva: aumentar \\(w\\) aumenta a loss. Para diminuir a loss, diminua \\(w\\).

A mudança prevista é \\(0{,}8 \\cdot (-0{,}01) = -0{,}008\\).
{% end %}
