+++
title = "Ângulos, seno e cosseno"
description = "Da altura de uma cabine de roda-gigante ao seno e ao cosseno, e daí ao modo como um transformer sabe a ordem das palavras."
date = "2026-12-24"
weight = 14
slug = "angulos-seno-e-cosseno"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-angles"
math = true
toc = true
+++

# A roda-gigante

Uma roda-gigante tem 10 metros de raio, e o eixo fica a 12 metros do chão. Ela dá uma volta por minuto, sempre no mesmo ritmo. Você liga o cronômetro quando a sua cabine passa pela altura do eixo, subindo.

| Tempo | Altura da cabine |
|---|---|
| 0 s | 12 m |
| 15 s | 22 m, o topo |
| 30 s | 12 m |
| 45 s | 2 m, o ponto mais baixo |
| 60 s | 12 m |

Em 15 segundos a cabine sobe 10 metros. Aos 5 segundos passou um terço desse tempo, e o palpite natural é um terço da subida: \\(12 + 3{,}33 = 15{,}33\\) m. A cabine está a 17 m. Ela sobe 5 m nos primeiros 5 segundos, 3,66 m nos 5 seguintes e 1,34 m nos últimos 5 antes do topo.

A conta que acerta o 17 se chama seno. Para chegar a ela é preciso medir giros, e isso paga uma dívida: a aula 13 terminou pedindo um jeito de medir a abertura entre duas setas.

# Medir um giro

A abertura entre duas direções é um **ângulo**. A medida mais conhecida reparte a volta completa em 360 partes iguais, os **graus**. Meia-volta são 180°, e o ângulo reto da aula 13, um quarto de volta, são 90°. A roda-gigante gira 360° em 60 segundos, 6° por segundo. Aos 5 segundos ela girou 30°, e aos 15, quando a cabine chega ao topo, 90°.

A letra de costume para um ângulo é o \\(\\theta\\), o mesmo teta dos parâmetros das aulas 1 e 11. As duas áreas escolheram a letra sem combinar, e o contexto diz qual é.

## Radianos

O 360 é uma convenção antiga, escolhida por ser fácil de dividir. Existe uma medida que sai do próprio círculo: o comprimento do caminho percorrido.

Desenhe um círculo de raio 1 e ande sobre a borda. Em um exercício da aula 7, a volta completa em um círculo de raio \\(r\\) media \\(2 \\pi r\\). Com raio 1, ela mede \\(2\\pi \\approx 6{,}28\\). O ângulo em **radianos** é o comprimento do pedaço de borda, o arco, que você andou nesse círculo:

| Giro | Graus | Radianos |
|---|---|---|
| volta completa | 360° | \\(2\\pi \\approx 6{,}28\\) |
| meia-volta | 180° | \\(\\pi \\approx 3{,}14\\) |
| 1/4 de volta | 90° | \\(\\pi/2 \\approx 1{,}57\\) |
| 1/6 de volta | 60° | \\(\\pi/3 \\approx 1{,}05\\) |
| 1/8 de volta | 45° | \\(\\pi/4 \\approx 0{,}79\\) |
| 1/12 de volta | 30° | \\(\\pi/6 \\approx 0{,}52\\) |

Como 180° valem \\(\\pi\\) radianos, a conversão é uma regra de três:

\\[
\\text{radianos} = \\text{graus} \\cdot \\frac{\\pi}{180}
\\]

Um radiano é um ângulo de pouco mais de 57°. Papers quase nunca escrevem a unidade: um ângulo sem o sinal de grau está em radianos, e é assim que o NumPy e o PyTorch esperam recebê-lo.

Em um círculo de raio \\(r\\), tudo estica \\(r\\) vezes, e o arco mede \\(r\\,\\theta\\), com \\(\\theta\\) em radianos. Aos 5 segundos a cabine girou \\(\\pi/6\\) e percorreu \\(10 \\cdot \\pi/6 \\approx 5{,}24\\) metros ao longo do aro.

# Seno e cosseno

Fique no círculo de raio 1, com o centro na origem. Ele se chama **círculo unitário**. Saia do ponto \\((1; \\; 0)\\), à direita do centro, e ande um ângulo \\(\\theta\\) no sentido anti-horário, o contrário do dos ponteiros de um relógio. É o sentido combinado em matemática. O ponto em que você para tem duas coordenadas, e elas são as funções desta aula:

\\[
\\text{ponto} = (\\cos\\theta; \\; \\sin\\theta)
\\]

O **cosseno** de \\(\\theta\\), escrito \\(\\cos\\theta\\), é a coordenada horizontal do ponto. O **seno**, \\(\\sin\\theta\\), é a vertical. Lê-se "cosseno de teta" e "seno de teta". Livros brasileiros escrevem sen. Os papers e o código escrevem sin, e é a forma usada aqui.

Quatro valores saem sem conta, porque o ponto para em cima de um eixo:

| \\(\\theta\\) | Ponto | \\(\\cos\\theta\\) | \\(\\sin\\theta\\) |
|---|---|---|---|
| 0° | \\((1; \\; 0)\\) | 1 | 0 |
| 90° | \\((0; \\; 1)\\) | 0 | 1 |
| 180° | \\((-1; \\; 0)\\) | −1 | 0 |
| 270° | \\((0; \\; -1)\\) | 0 | −1 |

A roda-gigante é esse círculo esticado 10 vezes e erguido 12 metros. A altura da cabine, em metros, é

\\[
h = 12 + 10 \\sin\\theta
\\]

Na figura, mexa no ângulo ou ponha a roda para girar:

{{ result_chart(id="roda", title="O seno e o cosseno no círculo unitário", description="Figura interativa: um ponto no círculo de raio 1, no ângulo de 30°. O segmento horizontal mede cos 30° ≈ 0,87 e o vertical mede sin 30° = 0,5. Ao lado, as curvas do seno e do cosseno em função do ângulo, com os mesmos dois valores marcados. A cabine da roda-gigante está a 12 + 10 · 0,5 = 17 m.") }}

No círculo, o segmento horizontal é o cosseno, e o vertical, o seno. No gráfico, o ângulo vai no eixo horizontal, e cada curva registra uma das duas medidas. As duas ficam sempre entre −1 e 1, porque o ponto nunca sai do círculo.

## No triângulo retângulo

Enquanto o ângulo está entre 0° e 90°, o centro, o ponto e a sombra do ponto no eixo horizontal formam um triângulo retângulo. A hipotenusa é o raio, que mede 1. O cateto encostado no ângulo, chamado de adjacente, mede \\(\\cos\\theta\\). O cateto de frente para o ângulo, o oposto, mede \\(\\sin\\theta\\).

Multiplique os três lados pelo mesmo número, e o triângulo cresce sem mudar de ângulos, do jeito que um vetor multiplicado por um escalar não muda de direção. Com hipotenusa \\(c\\), os catetos medem \\(c \\cos\\theta\\) e \\(c \\sin\\theta\\). Daí sai a definição que se aprende na escola:

\\[
\\cos\\theta = \\frac{\\text{cateto adjacente}}{\\text{hipotenusa}} \\qquad\\qquad \\sin\\theta = \\frac{\\text{cateto oposto}}{\\text{hipotenusa}}
\\]

No trajeto \\((3; \\; 4)\\) do entregador da aula 13, a hipotenusa mede 5. Para o ângulo entre o trajeto e a direção leste, \\(\\cos\\theta = 3/5 = 0{,}6\\) e \\(\\sin\\theta = 4/5 = 0{,}8\\).

Esse par é o vetor unitário \\((0{,}6; \\; 0{,}8)\\) da aula 13. Todo vetor unitário é um ponto do círculo unitário, e a separação de um vetor em tamanho e direção agora tem um ângulo dentro:

\\[
\\mathbf{v} = \\lVert \\mathbf{v} \\rVert \\, (\\cos\\theta; \\; \\sin\\theta)
\\]

## Três ângulos de cabeça

Três ângulos aparecem o tempo todo, e o teorema de Pitágoras calcula os três. A figura acompanha as contas, com um botão para cada ângulo.

{{ result_chart(id="triangulos", title="De onde vêm os valores de 45°, 60° e 30°", description="Figura interativa: um quarto do círculo unitário com o triângulo de cada ângulo. Em 45°, os dois catetos são iguais e medem 0,707. Em 60°, o ponto fica em cima do meio de um triângulo de três lados iguais a 1: o cosseno é 0,5 e o seno, 0,866. Em 30°, os dois valores trocam de lugar.") }}

**45°.** É metade do ângulo reto, e o ponto fica na diagonal, à mesma distância dos dois eixos. As duas coordenadas são o mesmo número, que vou chamar de \\(s\\). A hipotenusa mede 1:

\\[
s^2 + s^2 = 1^2 \\qquad \\text{então} \\qquad s^2 = \\frac{1}{2} \\qquad \\text{e} \\qquad s = \\sqrt{\\frac{1}{2}} \\approx 0{,}707
\\]

**60°.** Pegue um triângulo com os três lados medindo 1. Os três cantos são iguais, porque nada distingue um lado do outro. E os cantos de qualquer triângulo somam 180°: contorne um triângulo a pé, e em cada canto você vira 180° menos o ângulo do canto. Depois das três viradas você olha de novo para onde começou, um giro de 360°. Então \\(3 \\cdot 180° - 360° = 180°\\) é a soma dos cantos, e cada canto deste triângulo mede 60°.

Deite um lado no eixo horizontal, com uma ponta na origem. A ponta de cima fica a distância 1 da origem, com 60° de abertura: é o ponto do círculo unitário para 60°. Ela está à mesma distância das duas pontas da base, e por isso fica bem em cima do meio da base, em \\(1/2\\). Esse é o cosseno. O seno sai de Pitágoras:

\\[
\\cos 60° = \\frac{1}{2} \\qquad\\qquad \\sin 60° = \\sqrt{1 - \\frac{1}{4}} = \\sqrt{\\frac{3}{4}} \\approx 0{,}866
\\]

**30°.** Uma seta a 60° do eixo horizontal está a 30° do vertical, porque os dois ângulos completam 90°. Troque os papéis dos eixos, e o triângulo de 60° vira o de 30°, com as medidas trocadas: \\(\\cos 30° \\approx 0{,}866\\) e \\(\\sin 30° = 0{,}5\\).

| \\(\\theta\\) | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| \\(\\cos\\theta\\) | 1 | 0,866 | 0,707 | 0,5 | 0 |
| \\(\\sin\\theta\\) | 0 | 0,5 | 0,707 | 0,866 | 1 |

Os livros escrevem 0,707 como \\(\\sqrt{2}/2\\) e 0,866 como \\(\\sqrt{3}/2\\).

O 17 da abertura está na tabela. Aos 5 segundos a roda girou 30°, e \\(12 + 10 \\cdot 0{,}5 = 17\\) m. Aos 10 segundos, com 60°, a cabine está em \\(12 + 10 \\cdot 0{,}866 = 20{,}66\\) m.

## Uma conta que sempre fecha

O ponto \\((\\cos\\theta; \\; \\sin\\theta)\\) fica a distância 1 da origem, qualquer que seja o ângulo. Pela norma da aula 13:

\\[
\\sin^2\\theta + \\cos^2\\theta = 1
\\]

O \\(\\sin^2\\theta\\) é um jeito de escrever \\((\\sin\\theta)^2\\) com menos parênteses. Confira com 60°: \\(0{,}75 + 0{,}25 = 1\\).

## Além do primeiro quarto

A definição pelo círculo não depende de triângulo e serve para qualquer ângulo. O ponto de 120° é o espelho do ponto de 60°, do outro lado do eixo vertical: \\((-0{,}5; \\; 0{,}866)\\). O cosseno ficou negativo porque o ponto está à esquerda do centro.

Um ângulo negativo é um giro no sentido horário. O ponto de −30° é o espelho do ponto de 30°, do outro lado do eixo horizontal: \\((0{,}866; \\; -0{,}5)\\). O cosseno fica igual, e o seno troca de sinal:

\\[
\\cos(-\\theta) = \\cos\\theta \\qquad\\qquad \\sin(-\\theta) = -\\sin\\theta
\\]

Um ângulo maior que 360° passa da volta completa e continua. O de 390° para no mesmo ponto que o de 30°, porque \\(390 = 360 + 30\\). Somar uma volta não muda nada:

\\[
\\sin(\\theta + 2\\pi) = \\sin\\theta \\qquad\\qquad \\cos(\\theta + 2\\pi) = \\cos\\theta
\\]

Uma função que se repete assim é **periódica**, e o tamanho do trecho que se repete é o **período**. O do seno e o do cosseno é \\(2\\pi\\).

# Ondas

No gráfico da figura da roda, a curva do seno sobe até 1, desce até −1 e recomeça a cada \\(2\\pi\\). É uma onda, e o vídeo mostra de onde ela sai:

{{ lesson_video(name="roda-gigante", title="Animação: um ponto dá a volta em um círculo e a altura dele desenha uma onda", caption="A altura do ponto, anotada a cada instante da volta, forma a curva do seno. Uma volta no círculo é um período da onda.") }}

Com o tempo \\(t\\) no lugar do ângulo, a forma geral de uma onda é

\\[
y = A \\sin(\\omega t + \\varphi)
\\]

A **amplitude** \\(A\\) é a altura máxima, contada a partir do meio. Na roda-gigante é o raio, 10 m. O \\(\\omega\\), a letra grega ômega, é a velocidade do giro em radianos por unidade de tempo. A roda faz \\(2\\pi\\) radianos em 60 segundos, então \\(\\omega = 2\\pi/60 \\approx 0{,}105\\) radiano por segundo. A **fase** \\(\\varphi\\), a letra fi, é o ângulo em que o giro começa. Com o cronômetro ligado na altura do eixo, \\(\\varphi = 0\\). Ligado no ponto mais baixo, um quarto de volta antes, \\(\\varphi = -\\pi/2\\).

O período \\(T\\) é o tempo de uma volta, \\(T = 2\\pi/\\omega\\), e na roda são 60 segundos. A **frequência** \\(f\\) conta as voltas por unidade de tempo, \\(f = 1/T\\). A da roda é 1/60 de volta por segundo. Como cada volta vale \\(2\\pi\\) radianos, \\(\\omega = 2\\pi f\\). Uma volta por segundo é 1 hertz (Hz), a unidade em que se mede a frequência, por exemplo a de um som.

A altura da cabine, agora com o tempo dentro:

\\[
h(t) = 12 + 10 \\sin\\left(\\frac{2\\pi}{60}\\,t\\right)
\\]

{{ result_chart(id="onda", title="Amplitude, frequência e fase de uma onda", description="Figura interativa: a onda y = A sin(2π f t + φ), com três controles. No início A = 1, f = 1 volta por segundo e φ = 0: a onda vai de −1 a 1 e se repete a cada 1 segundo. A amplitude estica a onda para cima e para baixo, a frequência aperta as repetições, e a fase desloca a onda para os lados.") }}

Ponha a fase em 90°. A onda passa a começar no topo e fica igual à curva do cosseno da primeira figura: \\(\\sin(\\theta + \\pi/2) = \\cos\\theta\\). O cosseno é um seno adiantado de um quarto de volta.

## A inclinação da onda

Qual é a derivada do seno? Meça com a função `slope` da aula 7:

```python
import numpy as np

def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

round(slope(np.sin, 0), 6)           # 1.0
round(slope(np.sin, np.pi / 3), 6)   # 0.5
round(slope(np.sin, np.pi / 2), 6)   # 0.0
```

Os três resultados são conhecidos: 1, 0,5 e 0 são os cossenos de 0°, 60° e 90°. A inclinação do seno parece ser o cosseno, e o círculo mostra por quê.

Quando o ângulo cresce 1 radiano, o ponto anda 1 de arco, porque no círculo unitário o arco e o ângulo são o mesmo número. A velocidade do ponto, então, é uma seta de tamanho 1. Ela aponta ao longo da borda, em ângulo reto com o raio: o ponto nunca chega mais perto nem mais longe do centro, então nenhuma parte do movimento vai na direção do raio. E o raio tem a direção \\((\\cos\\theta; \\; \\sin\\theta)\\).

Girar uma seta um quarto de volta no sentido anti-horário leva \\((1; \\; 0)\\) a \\((0; \\; 1)\\), e \\((0; \\; 1)\\) a \\((-1; \\; 0)\\). O que apontava para a direita passa a apontar para cima, e o que apontava para cima, para a esquerda: \\((x; \\; y)\\) vira \\((-y; \\; x)\\). A velocidade é o raio girado assim:

\\[
\\text{velocidade} = (-\\sin\\theta; \\; \\cos\\theta)
\\]

A componente vertical diz com que rapidez a altura muda, e a horizontal faz o mesmo para a posição lateral:

\\[
\\frac{d}{d\\theta} \\sin\\theta = \\cos\\theta \\qquad\\qquad \\frac{d}{d\\theta} \\cos\\theta = -\\sin\\theta
\\]

Na figura da roda, escolha "velocidade" para ver a seta e a inclinação juntas. A abertura da aula fica explicada: ao passar pelo eixo, o cosseno vale 1, e a cabine sobe o mais rápido que pode. No topo o cosseno é 0, e por um instante ela só anda para o lado.

As duas fórmulas só valem com o ângulo em radianos. Em graus, a inclinação do seno em 0 seria \\(\\pi/180 \\approx 0{,}017\\), e esse fator apareceria em toda derivada. É por isso que o código e os papers medem ângulos em radianos.

Com a regra da cadeia da aula 9, a derivada de \\(\\sin(\\omega t)\\) em relação a \\(t\\) é \\(\\omega \\cos(\\omega t)\\). Ao passar pelo eixo, a cabine sobe a \\(10 \\cdot 0{,}105 \\cdot 1 \\approx 1{,}05\\) metro por segundo.

## Do cosseno de volta ao ângulo

A aula 15 vai entregar o cosseno de um ângulo e perguntar qual é o ângulo. A função que desfaz o cosseno é o **arco cosseno**, escrito \\(\\arccos\\). Para o trajeto do entregador, \\(\\cos\\theta = 0{,}6\\), e

\\[
\\theta = \\arccos(0{,}6) \\approx 0{,}927 \\text{ radiano} \\approx 53{,}13°
\\]

Os ângulos de 60° e de 300° têm o mesmo cosseno, 0,5, e a função precisa escolher um. Ela responde sempre o ângulo entre 0 e \\(\\pi\\), isto é, entre 0° e 180°: \\(\\arccos(0{,}5) = 60°\\) e \\(\\arccos(-0{,}5) = 120°\\). Para a abertura entre duas setas essa faixa basta, porque a maior abertura possível é a de duas setas opostas, 180°. Como o cosseno fica entre −1 e 1, \\(\\arccos(2)\\) não existe. Alguns textos escrevem \\(\\cos^{-1}\\) para a mesma função, e aquele −1 não é um expoente.

## O cosseno de uma diferença

Falta uma fórmula, que vai trabalhar bastante nas próximas aulas:

\\[
\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b
\\]

Confira com \\(a = 90°\\) e \\(b = 30°\\). À esquerda, \\(\\cos 60° = 0{,}5\\). À direita, \\(0 \\cdot 0{,}866 + 1 \\cdot 0{,}5 = 0{,}5\\). Com \\(a = 80°\\) e \\(b = 20°\\) a diferença é a mesma, e a direita dá \\(0{,}1736 \\cdot 0{,}9397 + 0{,}9848 \\cdot 0{,}3420 \\approx 0{,}1631 + 0{,}3368 = 0{,}4999\\), que só não é 0,5 por causa do arredondamento dos quatro números.

Duas conferências não são uma demonstração. Por ora, repare no formato do lado direito: os pontos \\((\\cos a; \\; \\sin a)\\) e \\((\\cos b; \\; \\sin b)\\) têm as componentes multiplicadas aos pares, e os produtos são somados. Essa conta entre dois vetores é o produto interno, e a aula 15 parte dela para mostrar de onde vem a igualdade.

# No computador

```python
np.sin(np.pi / 6)            # 0.49999999999999994
np.cos(np.radians(60))       # 0.5000000000000001
np.degrees(np.arccos(0.6))   # 53.13010235415599
np.arctan2(4, 3)             # 0.9272952180016122
```

As duas primeiras linhas erram o 0,5 na última casa, porque o computador guarda \\(\\pi\\) com um número finito de dígitos. O `np.radians` converte graus em radianos, e o `np.degrees` desfaz a conversão. O `np.arctan2(y, x)` devolve o ângulo da seta \\((x; \\; y)\\), entre \\(-\\pi\\) e \\(\\pi\\), olhando o sinal das duas componentes.

# Em ML: a posição das palavras

O mecanismo de attention, que a aula 19 monta peça por peça, olha para todas as palavras de uma frase ao mesmo tempo. Sozinho, ele não sabe qual veio antes: "o cachorro mordeu o homem" e "o homem mordeu o cachorro" são, para ele, o mesmo saco de palavras. A posição tem de ser informada à parte.

O jeito ingênuo é usar o próprio número da posição: 0, 1, 2, 3 e assim por diante. Em um texto de 500 palavras, a última receberia um número muito maior do que qualquer componente de um embedding, e a posição falaria mais alto do que a palavra. Dividir pelo comprimento do texto não conserta, porque o passo de uma palavra valeria 0,1 em uma frase de 10 palavras e 0,001 em um texto de mil.

Um seno resolve o tamanho, porque fica entre −1 e 1. Só que ele se repete: \\(\\sin(0) = 0\\) e \\(\\sin(22) \\approx -0{,}009\\), porque 22 radianos são quase exatamente três voltas e meia.

A saída do paper que apresentou o transformer (Vaswani e outros, 2017, "Attention Is All You Need", NeurIPS) lembra um relógio. O ponteiro dos segundos se repete a cada minuto, e mesmo assim cada instante do dia tem uma combinação própria de ponteiros, porque os outros andam mais devagar. O paper usa vários ponteiros, cada um mais lento que o anterior, e anota o seno e o cosseno de cada um. Com os dois números se sabe onde o ponteiro está. Só com o seno não daria: \\(\\sin 30° = \\sin 150° = 0{,}5\\).

\\[
\\begin{aligned}
PE(pos, 2i) &= \\sin\\left(\\frac{pos}{10000^{2i/d}}\\right) \\\\
PE(pos, 2i + 1) &= \\cos\\left(\\frac{pos}{10000^{2i/d}}\\right)
\\end{aligned}
\\]

O \\(PE\\) vem de positional encoding, e o resultado é um vetor para cada posição. O \\(pos\\) é a posição da palavra na frase, contada a partir do 0. O \\(d\\) é a dimensão do embedding. O \\(i\\) numera os ponteiros, também a partir do 0. O segundo argumento do \\(PE\\) diz qual componente do vetor está sendo calculada, e aqui as componentes são contadas a partir do 0, como no Python, e não a partir do 1, como o \\(v\_1\\) da aula 13. O ponteiro \\(i\\) preenche a componente \\(2i\\) com o seno e a componente \\(2i + 1\\) com o cosseno. O denominador é a lentidão do ponteiro.

Com \\(d = 4\\) há dois ponteiros. Para \\(i = 0\\), o denominador é \\(10000^{0} = 1\\). Para \\(i = 1\\), é \\(10000^{2/4} = 10000^{1/2} = \\sqrt{10000} = 100\\), pelo expoente \\(1/2\\) da aula 3. O primeiro ponteiro gira 1 radiano por posição, e o segundo, um centésimo de radiano:

| \\(pos\\) | \\(\\sin(pos)\\) | \\(\\cos(pos)\\) | \\(\\sin(pos/100)\\) | \\(\\cos(pos/100)\\) |
|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 |
| 1 | 0,841 | 0,540 | 0,010 | 1,000 |
| 2 | 0,909 | −0,416 | 0,020 | 1,000 |
| 3 | 0,141 | −0,990 | 0,030 | 1,000 |
| 100 | −0,506 | 0,862 | 0,841 | 0,540 |

Cada linha é o vetor de uma posição. O ponteiro rápido dá uma volta a cada \\(2\\pi \\approx 6{,}28\\) posições e separa bem as vizinhas. O lento leva 628 posições por volta. Entre uma palavra e a seguinte ele quase não se mexe, e serve para dizer em que região do texto você está. Na posição 100 ele chegou aonde o rápido estava na posição 1.

{{ result_chart(id="posicao", title="Positional encoding com ponteiros", description="Figura interativa: dois mostradores com ponteiros para a posição 1. O ponteiro rápido girou 1 radiano e dá sin = 0,841 e cos = 0,540; o lento girou 0,01 radiano e dá sin = 0,010 e cos = 1,000. Os quatro números formam o vetor da posição. Um controle muda a posição e outro passa para d = 8, com quatro ponteiros.") }}

Esse vetor é somado ao embedding da palavra. Com o embedding inventado \\((0{,}2; \\; -0{,}5; \\; 0{,}1; \\; 0{,}3)\\) na posição 1, o que entra no modelo é \\((1{,}041; \\; 0{,}040; \\; 0{,}110; \\; 1{,}300)\\). No paper, \\(d = 512\\): são 256 ponteiros, e o mais lento leva cerca de 60 mil posições para completar uma volta.

O paper dá um motivo para escolher senos e cossenos: o vetor da posição \\(pos + k\\) sai do vetor da posição \\(pos\\) por uma conta que só depende de \\(k\\), o que deveria facilitar a atenção a posições relativas, do tipo "três palavras antes". O exercício 8 dá uma amostra disso. No mesmo paper, vetores de posição aprendidos pelo treino deram resultados quase iguais, e modelos mais novos usam variações, como o RoPE da aula 20, que continuam feitas de senos e cossenos.

# Onde as pessoas tropeçam

O erro mais comum é entregar graus a uma função que espera radianos. `np.sin(30)` devolve −0,988, e não 0,5, porque 30 radianos são quatro voltas e mais uns 279°, e o ponto para perto do fundo do círculo. Escreva `np.sin(np.radians(30))` ou `np.sin(np.pi / 6)`.

O segundo é tratar o seno como uma multiplicação. \\(\\sin(2\\theta)\\) não é \\(2 \\sin\\theta\\): \\(\\sin 60° \\approx 0{,}866\\), e \\(2 \\sin 30° = 1\\). Pelo mesmo motivo, \\(\\sin(a + b)\\) não é \\(\\sin a + \\sin b\\).

O último é esquecer que o arco cosseno joga fora o lado. As setas \\((3; \\; 4)\\) e \\((3; \\; -4)\\) têm o mesmo cosseno, 0,6, e as duas recebem 53,13°. Para saber de que lado do eixo a seta está, olhe o sinal do seno ou use o `np.arctan2(-4, 3)`, que responde −0,927 radiano, isto é, −53,13°, para a segunda.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| radiano | ângulo medido pelo arco no círculo de raio 1; \\(180° = \\pi\\); em raio \\(r\\), o arco mede \\(r\\,\\theta\\) |
| \\(\\cos\\theta\\) e \\(\\sin\\theta\\) | coordenadas horizontal e vertical do ponto do círculo unitário no ângulo \\(\\theta\\) |
| adjacente/hipotenusa, oposto/hipotenusa | o cosseno e o seno lidos em um triângulo retângulo |
| \\(\\mathbf{v} = \\lVert \\mathbf{v} \\rVert \\, (\\cos\\theta; \\; \\sin\\theta)\\) | um vetor separado em tamanho e direção |
| \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) | Pitágoras no círculo unitário |
| \\(\\sin(\\theta + 2\\pi) = \\sin\\theta\\) | o seno é periódico, com período \\(2\\pi\\); o cosseno também |
| \\(A \\sin(\\omega t + \\varphi)\\) | onda de amplitude \\(A\\), velocidade de giro \\(\\omega\\) e fase \\(\\varphi\\) |
| \\(T = 2\\pi/\\omega\\) e \\(f = 1/T\\) | período e frequência |
| \\(\\frac{d}{d\\theta} \\sin\\theta = \\cos\\theta\\), \\(\\frac{d}{d\\theta} \\cos\\theta = -\\sin\\theta\\) | derivadas, com \\(\\theta\\) em radianos |
| \\(\\arccos\\) ou \\(\\cos^{-1}\\) | do cosseno de volta ao ângulo, entre 0 e \\(\\pi\\) |
| \\(\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b\\) | cosseno de uma diferença |
| \\(PE(pos, 2i)\\) e \\(PE(pos, 2i + 1)\\) | positional encoding: seno e cosseno do ponteiro \\(i\\) na posição \\(pos\\) |

# Exercícios

**1.** Converta 30°, 45° e 270° para radianos, e \\(\\pi/3\\) e 2 radianos para graus. Quantos metros de aro a cabine da roda-gigante percorre enquanto a roda gira 2 radianos?

{% solution() %}
Multiplicando por \\(\\pi/180\\): \\(30° = \\pi/6 \\approx 0{,}524\\), \\(45° = \\pi/4 \\approx 0{,}785\\) e \\(270° = 3\\pi/2 \\approx 4{,}712\\).

No outro sentido, multiplica-se por \\(180/\\pi\\): \\(\\pi/3\\) são 60°, e 2 radianos são \\(2 \\cdot 180/\\pi \\approx 114{,}59°\\).

O arco mede \\(r\\,\\theta = 10 \\cdot 2 = 20\\) metros.
{% end %}

**2.** Calcule a altura da cabine da abertura aos 20, aos 50 e aos 75 segundos.

{% solution() %}
A roda gira 6° por segundo, e \\(h = 12 + 10 \\sin\\theta\\).

Aos 20 s, \\(\\theta = 120°\\). O ponto é o espelho do de 60°, com o mesmo seno: \\(h = 12 + 10 \\cdot 0{,}866 = 20{,}66\\) m.

Aos 50 s, \\(\\theta = 300°\\), que para no mesmo ponto que −60°. O seno é \\(-0{,}866\\), e \\(h = 12 - 8{,}66 = 3{,}34\\) m.

Aos 75 s, \\(\\theta = 450° = 360° + 90°\\). O seno é 1, e \\(h = 22\\) m. A cabine está no topo pela segunda vez.
{% end %}

**3.** Escreva as componentes do vetor de norma 2 que faz 135° com o eixo horizontal, e as do vetor de norma 10 que faz 300°. Confira a norma do segundo.

{% solution() %}
Use \\(\\mathbf{v} = \\lVert \\mathbf{v} \\rVert \\, (\\cos\\theta; \\; \\sin\\theta)\\).

O ponto de 135° é o espelho do de 45°, do outro lado do eixo vertical: \\((-0{,}707; \\; 0{,}707)\\). O vetor é \\(2 \\cdot (-0{,}707; \\; 0{,}707) = (-1{,}414; \\; 1{,}414)\\).

O ponto de 300° é o de −60°: \\((0{,}5; \\; -0{,}866)\\). O vetor é \\((5; \\; -8{,}66)\\), e a norma é \\(\\sqrt{25 + 75} = 10\\).
{% end %}

**4.** Um ângulo \\(\\theta\\) entre 90° e 180° tem \\(\\sin\\theta = 0{,}6\\). Quanto vale \\(\\cos\\theta\\)? Qual é o ângulo?

{% solution() %}
De \\(\\sin^2\\theta + \\cos^2\\theta = 1\\), \\(\\cos^2\\theta = 1 - 0{,}36 = 0{,}64\\), e o cosseno é \\(0{,}8\\) ou \\(-0{,}8\\). Entre 90° e 180° o ponto está à esquerda do centro, então \\(\\cos\\theta = -0{,}8\\).

O ângulo é \\(\\arccos(-0{,}8) \\approx 143{,}13°\\). O outro candidato, \\(\\arccos(0{,}8) \\approx 36{,}87°\\), tem o mesmo seno e fica fora da faixa pedida. Os dois são espelhos um do outro: \\(180° - 36{,}87° = 143{,}13°\\).
{% end %}

**5.** Para a onda \\(y = 3 \\sin(4\\pi t + \\pi/2)\\), com \\(t\\) em segundos, diga a amplitude, o período, a frequência e o valor em \\(t = 0\\). Depois escreva a altura da cabine de outra roda-gigante: raio de 8 m, eixo a 10 m do chão, uma volta a cada 40 segundos, com o cronômetro ligado no ponto mais baixo.

{% solution() %}
A amplitude é 3. A velocidade do giro é \\(\\omega = 4\\pi\\), o período é \\(T = 2\\pi/4\\pi = 0{,}5\\) s, e a frequência é \\(f = 1/0{,}5 = 2\\) voltas por segundo. Em \\(t = 0\\), \\(y = 3 \\sin(\\pi/2) = 3\\): a onda começa no topo.

Para a outra roda, a amplitude é 8, o meio fica em 10, \\(\\omega = 2\\pi/40\\), e a fase é \\(-\\pi/2\\), porque o ponto mais baixo fica um quarto de volta antes da altura do eixo:

\\[
h(t) = 10 + 8 \\sin\\left(\\frac{2\\pi}{40}\\,t - \\frac{\\pi}{2}\\right)
\\]

Conferindo: \\(h(0) = 10 + 8 \\cdot (-1) = 2\\), \\(h(10) = 10 + 8 \\sin 0 = 10\\) e \\(h(20) = 10 + 8 \\sin(\\pi/2) = 18\\).
{% end %}

**6.** Derive \\(g(t) = 3 \\sin(2t)\\) e calcule \\(g^{\\prime}(0)\\). Depois derive \\(\\sin^2\\theta + \\cos^2\\theta\\) com a regra da cadeia. O resultado faz sentido?

{% solution() %}
Pela regra da cadeia, a derivada de \\(\\sin(2t)\\) é \\(\\cos(2t) \\cdot 2\\). Então \\(g^{\\prime}(t) = 6 \\cos(2t)\\), e \\(g^{\\prime}(0) = 6\\). A função `slope` confirma: `slope(lambda t: 3 * np.sin(2 * t), 0)` devolve 6, a menos do arredondamento.

Na segunda, cada parcela é um quadrado com uma função dentro:

\\[
\\frac{d}{d\\theta} \\left( \\sin^2\\theta + \\cos^2\\theta \\right) = 2 \\sin\\theta \\cos\\theta + 2 \\cos\\theta \\cdot (-\\sin\\theta) = 0
\\]

Faz sentido. A soma vale 1 para qualquer ângulo, e uma função que não muda tem derivada zero.
{% end %}

**7.** Com \\(d = 4\\), calcule o positional encoding da posição 44, com três casas decimais. Compare com o da posição 0. Qual ponteiro separa melhor as duas?

{% solution() %}
\\[
PE(44) = (\\sin 44; \\; \\cos 44; \\; \\sin 0{,}44; \\; \\cos 0{,}44) \\approx (0{,}018; \\; 1{,}000; \\; 0{,}426; \\; 0{,}905)
\\]

O da posição 0 é \\((0; \\; 1; \\; 0; \\; 1)\\). As duas primeiras componentes quase coincidem, porque \\(44 \\approx 7 \\cdot 2\\pi = 43{,}98\\): o ponteiro rápido deu sete voltas e parou quase onde tinha começado. Quem separa bem as posições é o ponteiro lento, que girou 0,44 radiano.
{% end %}

**8.** Considere só o ponteiro rápido, que dá o par \\((\\sin p; \\; \\cos p)\\) para a posição \\(p\\). Calcule \\(\\sin p \\sin q + \\cos p \\cos q\\) para as posições 5 e 3, e depois para 12 e 10. O que a fórmula do cosseno de uma diferença diz sobre os dois resultados?

{% solution() %}
Para 5 e 3: \\(\\sin 5 \\sin 3 + \\cos 5 \\cos 3 \\approx (-0{,}959)(0{,}141) + (0{,}284)(-0{,}990) \\approx -0{,}135 - 0{,}281 = -0{,}416\\).

Para 12 e 10: \\(\\sin 12 \\sin 10 + \\cos 12 \\cos 10 \\approx (-0{,}537)(-0{,}544) + (0{,}844)(-0{,}839) \\approx 0{,}292 - 0{,}708 = -0{,}416\\).

Pela fórmula, as duas contas são \\(\\cos(p - q) = \\cos 2 \\approx -0{,}416\\). Os pares são diferentes, e a distância é 2 nos dois casos: essa soma de produtos só enxerga a distância entre as posições. A próxima aula dá nome a ela: produto interno.
{% end %}
