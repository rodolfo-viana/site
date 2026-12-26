+++
title = "Várias entradas"
description = "Derivada parcial e gradiente explicados com um chuveiro de duas torneiras e um mapa de trilha, até encontrar a melhor reta dos aluguéis sem tentativa e erro"
date = "2026-12-22"
weight = 11
slug = "varias-entradas"

[taxonomies]
tags = ["matemática", "derivadas"]

[extra]
d3 = true
chart_script = "lesson-gradient"
math = true
toc = true
+++

# O chuveiro de duas torneiras

Um chuveiro mistura água quente, a 60 graus, com água fria, a 20. Você abre a quente em \\(q\\) litros por minuto e a fria em \\(f\\). A temperatura da mistura é uma média ponderada, como na aula 5:

\\[
T(q, f) = \\frac{60q + 20f}{q + f}
\\]

Com 2 litros de cada, sai a 40 graus. São duas entradas, e a pergunta "quanto a saída muda se eu mexer na entrada?" ficou incompleta. Falta dizer em **qual** torneira.

O jeito é o que você já usa no banho: mexa em uma torneira de cada vez e deixe a outra parada.

{{ result_chart(id="chuveiro", title="Temperatura do chuveiro com duas torneiras", description="Figura interativa: vazão de água quente e de água fria ajustáveis. Com 2 litros por minuto de cada, a temperatura é 40 graus. A derivada em relação à quente é 5 graus por litro por minuto, e em relação à fria é −5.") }}

# Derivada parcial

A derivada em relação a uma entrada, com as outras congeladas, se chama **derivada parcial**. O símbolo é um d arredondado:

\\[
\\frac{\\partial T}{\\partial q} \\qquad\\qquad \\frac{\\partial T}{\\partial f}
\\]

O \\(\\partial\\) avisa que há outras variáveis, e que elas estão paradas. Não há regra nova. Trate as outras letras como números e derive do jeito de sempre.

Pratique com uma função mais simples, \\(g(x, y) = x^2 y + 3y\\):

- em relação a \\(x\\), o \\(y\\) é um número. O termo \\(x^2 y\\) é "um número vezes \\(x^2\\)", e a derivada é \\(2xy\\). O termo \\(3y\\) não tem \\(x\\), então é uma constante, e a derivada é zero. Resultado: \\(\\frac{\\partial g}{\\partial x} = 2xy\\).
- em relação a \\(y\\), o \\(x\\) é um número. O termo \\(x^2 y\\) é "um número vezes \\(y\\)", e a derivada é \\(x^2\\). O outro dá 3. Resultado: \\(\\frac{\\partial g}{\\partial y} = x^2 + 3\\).

Se travar, troque a letra parada por um número qualquer, derive, e depois ponha a letra de volta.

O chuveiro pede a regra do quociente. Em relação a \\(q\\), a derivada de cima é 60 e a de baixo é 1:

\\[
\\frac{\\partial T}{\\partial q} = \\frac{60(q + f) - (60q + 20f) \\cdot 1}{(q + f)^2} = \\frac{40f}{(q + f)^2}
\\]

Com \\(q = 2\\) e \\(f = 2\\), são \\(80 / 16 = 5\\) graus para cada litro por minuto a mais de água quente. A mesma conta para a fria dá \\(-\\frac{40q}{(q + f)^2} = -5\\). Repare que a resposta depende das duas torneiras. Com tudo aberto no máximo, um quarto de volta quase não muda a temperatura. Com pouca água, a mesma volta escalda.

## O desenho

Com uma entrada, o gráfico é uma curva. Com duas, é uma superfície, um relevo com latitude, longitude e altura. Congelar uma entrada é cortar o relevo com uma faca reta. Na borda do corte aparece uma curva comum, e a derivada parcial é a inclinação dela:

{{ lesson_video(name="partial-slices", title="Animação: uma superfície é cortada por um plano, e o corte mostra uma curva com a sua reta tangente", caption="Com y parado, o corte na superfície é uma curva que só depende de x. A derivada parcial é a inclinação da tangente a essa curva.") }}

# O gradiente

Junte as derivadas parciais em uma lista, na ordem das entradas. Essa lista é o **gradiente**, e o símbolo é um triângulo de ponta-cabeça, chamado nabla:

\\[
\\nabla g = \\left( \\frac{\\partial g}{\\partial x}; \\; \\frac{\\partial g}{\\partial y} \\right)
\\]

Até aqui, um ponto se escrevia com vírgula, como \\((2, 4)\\). As listas desta aula em diante terão números com casas decimais, e a vírgula confundiria. Por isso passo a separar os itens com ponto e vírgula: \\((2; 4)\\) é o mesmo ponto. Os parênteses de uma função, como \\(g(x, y)\\), continuam com vírgula.

Para \\(g(x, y) = x^2 y + 3y\\) no ponto \\((2; 1)\\), é \\((2 \\cdot 2 \\cdot 1; \\; 2^2 + 3) = (4; \\; 7)\\).

O gradiente tem um item para cada entrada. Quando um modelo tem 7 bilhões de parâmetros, o gradiente da loss tem 7 bilhões de números, um para cada um deles. É por isso que ele ocupa tanta memória quanto o próprio modelo.

Mexendo pouco nas duas entradas ao mesmo tempo, os efeitos se somam:

\\[
\\Delta g \\approx \\frac{\\partial g}{\\partial x} \\cdot \\Delta x + \\frac{\\partial g}{\\partial y} \\cdot \\Delta y
\\]

É o empurrãozinho da aula 7, um para cada entrada. Partindo de \\((2; 1)\\), aumente \\(x\\) em 0,01 e \\(y\\) em 0,02. A previsão é \\(4 \\cdot 0{,}01 + 7 \\cdot 0{,}02 = 0{,}18\\). A conta exata dá 0,1809.

## Para onde ele aponta

Um mapa de trilha mostra o relevo com **curvas de nível**. Cada linha liga pontos da mesma altitude, e de uma linha para a seguinte a altitude muda sempre a mesma quantidade. Por isso, onde as linhas estão apertadas, a subida é íngreme. Andando em cima de uma linha, você não sobe nem desce.

O gradiente é uma lista de dois números, e dá para desenhá-lo no mapa como uma flecha: tanto para o lado, tanto para cima. O mapa abaixo é o de outra função, \\(x^2 + 3y^2\\), de gradiente \\((2x; \\; 6y)\\). Arraste o ponto:

{{ result_chart(id="mapa", title="Curvas de nível e o gradiente", description="Figura interativa: curvas de nível da função x ao quadrado mais 3 y ao quadrado, com um ponto que pode ser arrastado. A flecha do gradiente cruza as curvas de nível em ângulo reto. No ponto (2; 1), o gradiente é (4; 6).") }}

A flecha cheia é o gradiente, e a tracejada aponta para o lado contrário. Você deve ter percebido duas coisas. A flecha cruza as linhas em ângulo reto. E ela é comprida onde as linhas estão apertadas.

**O gradiente aponta para onde a função sobe mais depressa.** Dá para conferir com números. Suponha que, em um ponto, o gradiente seja \\((3; 4)\\), e que você vá dar um passo de comprimento 1. O passo é \\((\\Delta x; \\; \\Delta y)\\): um tanto para o lado e um tanto para cima. Esses dois trechos e o próprio passo formam um triângulo com um canto reto, e o teorema de Pitágoras diz que o quadrado do lado comprido é a soma dos quadrados dos outros dois (a aula 13 mostra por quê). Para o passo ter comprimento 1, \\(\\Delta x^2 + \\Delta y^2\\) tem de dar 1, como em \\(0{,}6^2 + 0{,}8^2 = 0{,}36 + 0{,}64 = 1\\). Compare algumas direções:

| Passo de comprimento 1 | Subida prevista |
|---|---|
| \\((1; 0)\\), só para a direita | \\(3 \\cdot 1 + 4 \\cdot 0 = 3\\) |
| \\((0; 1)\\), só para cima | \\(3 \\cdot 0 + 4 \\cdot 1 = 4\\) |
| \\((0{,}8; \\; 0{,}6)\\) | \\(2{,}4 + 2{,}4 = 4{,}8\\) |
| \\((0{,}6; \\; 0{,}8)\\), na direção do gradiente | \\(1{,}8 + 3{,}2 = 5\\) |
| \\((0{,}8; \\; -0{,}6)\\), em ângulo reto com ele: a linha de cima com os números trocados e um sinal invertido | \\(2{,}4 - 2{,}4 = 0\\) |

A soma dos efeitos vale para mexidas pequenas, e um passo de comprimento 1 pode não ser pequeno. Pense em todos os passos da tabela encolhidos cem vezes: as subidas encolhem junto, e a comparação entre as direções não muda.

A quarta linha ganha. O passo \\((0{,}6; \\; 0{,}8)\\) é o próprio \\((3; 4)\\) dividido por 5, então aponta para o mesmo lado. A última linha segue a curva de nível: em ângulo reto com o gradiente, a subida prevista é zero. Em um passo grande sobra uma diferença, porque a curva entorta e o passo vai reto. A demonstração para qualquer direção usa o produto interno, que é assunto do próximo módulo.

# Descer com dois parâmetros

Se o gradiente aponta para a subida mais forte, o contrário dele aponta para a descida mais forte. A regra da aula passada vale para cada parâmetro:

\\[
\\begin{aligned}
w\_{\\text{novo}} &= w - \\eta \\cdot \\frac{\\partial L}{\\partial w} \\\\
b\_{\\text{novo}} &= b - \\eta \\cdot \\frac{\\partial L}{\\partial b}
\\end{aligned}
\\]

Calcule as duas derivadas parciais **antes** de atualizar qualquer parâmetro. Se você atualizar \\(w\\) primeiro e usar o \\(w\\) novo na derivada de \\(b\\), já não está no mesmo ponto do relevo.

Os papers juntam todos os parâmetros em \\(\\theta\\) e escrevem tudo de uma vez:

\\[
\\theta\_{\\text{novo}} = \\theta - \\eta \\, \\nabla\_\\theta L
\\]

O \\(\\theta\\) pequeno embaixo do nabla diz em relação a que se deriva. São os parâmetros, e não os dados.

# A melhor reta, sem tentativa e erro

Na aula 2 eu disse que a melhor reta dos aluguéis era \\(28x + 460\\) e prometi mostrar de onde isso saiu. Agora dá. A loss depende de dois parâmetros:

\\[
L(w, b) = \\frac{1}{n} \\sum\_{i=1}^{n} (w x\_i + b - y\_i)^2
\\]

As derivadas parciais saem da regra da cadeia. A de \\(w\\) você já calculou, com 460 no lugar do \\(b\\). A de \\(b\\) é igual, com 1 no lugar do \\(x\_i\\):

\\[
\\frac{\\partial L}{\\partial w} = \\frac{2}{n} \\sum\_{i=1}^{n} (w x\_i + b - y\_i) \\, x\_i
\\qquad\\qquad
\\frac{\\partial L}{\\partial b} = \\frac{2}{n} \\sum\_{i=1}^{n} (w x\_i + b - y\_i)
\\]

No fundo do vale, o chão é plano nas duas direções, e as duas valem zero. Na aula passada você viu que chão plano nem sempre é fundo de vale. Aqui é. Cada erro, \\(w x\_i + b - y\_i\\), é uma reta em \\(w\\) e em \\(b\\), e a soma dos quadrados de retas assim é uma tigela sem morros, em que o único lugar plano é o fundo. Em uma rede neural isso se perde: a loss também soma quadrados, mas os erros deixam de ser retas nos pesos.

Comece pela segunda. Ela diz que a soma dos erros é zero, e a média também. Separe a média em pedaços:

\\[
w \\bar{x} + b - \\bar{y} = 0 \\quad \\Rightarrow \\quad b = \\bar{y} - w \\bar{x}
\\]

A melhor reta passa pelo ponto médio dos dados, \\((\\bar{x}; \\; \\bar{y})\\). Aqui, a área média é 55 e o aluguel médio é 2.000.

Agora troque \\(b\\) por \\(\\bar{y} - w\\bar{x}\\) no erro de cada apartamento. Ele vira

\\[
w x\_i + \\bar{y} - w \\bar{x} - y\_i = w(x\_i - \\bar{x}) - (y\_i - \\bar{y})
\\]

Só entram as distâncias até a média. Falta fazer o mesmo com o \\(x\_i\\) que multiplica o erro na primeira equação. As duas equações, sem o \\(2/n\\), que não muda onde dá zero, dizem

\\[
\\sum\_i \\text{erro}\_i \\, x\_i = 0 \\qquad\\qquad \\sum\_i \\text{erro}\_i = 0
\\]

Multiplique a segunda por \\(\\bar{x}\\), que é o mesmo número em todas as parcelas. Ela continua valendo zero, e tirar zero da primeira não a altera:

\\[
\\sum\_i \\text{erro}\_i \\, x\_i - \\sum\_i \\text{erro}\_i \\, \\bar{x} = \\sum\_i \\text{erro}\_i \\, (x\_i - \\bar{x}) = 0
\\]

Agora escreva o erro por extenso. Na segunda linha, abri o parêntese, separei em duas somas e tirei o \\(w\\) da soma, porque ele é igual em todas as parcelas:

\\[
\\begin{aligned}
\\sum\_i \\bigl( w(x\_i - \\bar{x}) - (y\_i - \\bar{y}) \\bigr) (x\_i - \\bar{x}) &= 0 \\\\
w \\sum\_i (x\_i - \\bar{x})^2 - \\sum\_i (x\_i - \\bar{x})(y\_i - \\bar{y}) &= 0 \\\\
w \\sum\_i (x\_i - \\bar{x})^2 &= \\sum\_i (x\_i - \\bar{x})(y\_i - \\bar{y}) \\\\
w &= \\frac{\\sum\_i (x\_i - \\bar{x})(y\_i - \\bar{y})}{\\sum\_i (x\_i - \\bar{x})^2}
\\end{aligned}
\\]

Preencha a tabela:

| \\(x\_i - 55\\) | \\(y\_i - 2.000\\) | Produto | \\((x\_i - 55)^2\\) |
|---|---|---|---|
| −25 | −700 | 17.500 | 625 |
| −15 | −500 | 7.500 | 225 |
| −5 | −50 | 250 | 25 |
| 5 | 100 | 500 | 25 |
| 15 | 550 | 8.250 | 225 |
| 25 | 600 | 15.000 | 625 |
| | **Soma** | **49.000** | **1.750** |

\\[
w = \\frac{49.000}{1.750} = 28 \\qquad\\qquad b = 2.000 - 28 \\cdot 55 = 460
\\]

É a reta da aula 2, exata, em uma conta só. Isso se chama método dos **mínimos quadrados**. Funciona para a regressão linear porque as equações são simples. Só pede que os \\(x\_i\\) não sejam todos iguais. Se os seis apartamentos tivessem 55 m², a soma de baixo seria zero, e os dados não diriam nada sobre a inclinação: toda reta que passasse pela média dos aluguéis em 55 teria o mesmo MSE. Para uma rede neural não há uma fórmula assim, e o que resta é descer passo a passo.

# Ravinas

Com um parâmetro, o treino dos aluguéis chegava ao fundo em oito passos. Com os dois soltos, partindo de \\(w = 0\\) e \\(b = 0\\), a história é outra. Com a mesma learning rate de 0,0001, depois de 100 mil passos o treino está em \\(w \\approx 29{,}3\\) e \\(b \\approx 381\\). O certo é 28 e 460.

O relevo é o culpado. Mexer 1 em \\(w\\) muda a previsão em uns 55 reais, porque multiplica a área. Mexer 1 em \\(b\\) muda em 1 real. O vale vira uma ravina: paredes muito íngremes na direção de \\(w\\), e um fundo comprido e quase plano. A parede obriga a learning rate a ser minúscula, e com ela o avanço pelo fundo não acaba nunca.

{{ result_chart(id="ravina", title="Gradient descent em um vale redondo e em uma ravina", description="Figura interativa: 30 passos de gradient descent nas curvas de nível de uma loss com duas entradas. Com alongamento 1 as curvas são círculos, e o caminho vai direto ao centro. Com alongamento 20, mesmo com a melhor learning rate fixa, o caminho ziguezagueia, e depois de 30 passos ainda falta 5% da distância.") }}

O remédio é mudar a escala dos dados. Troque a área por \\(u = \\frac{x - 55}{10}\\), que conta quantas dezenas de metros quadrados o apartamento tem acima da média. Os valores de \\(u\\) vão de −2,5 a 2,5. O relevo fica bem mais redondo, a learning rate pode subir para 0,1, e em uns 40 passos o treino chega ao fundo. A reta obtida é a mesma, escrita de outro jeito.

Isso é a **normalização** das entradas. Em geral, subtrai-se a média e divide-se por uma medida do espalhamento dos dados. As camadas de normalização dentro das redes, como a batch norm e a layer norm, fazem algo parecido com os valores intermediários.

{% note(header="O que é um ponto de sela") %}
Com duas entradas, aparece um tipo novo de lugar plano: mínimo em uma direção e máximo na outra, como a sela de um cavalo ou uma batata Pringles. O gradiente é zero, mas há por onde descer. Em redes com muitos parâmetros, acredita-se que pontos assim sejam bem mais comuns que mínimos locais ruins, porque para ser um mínimo o relevo tem de subir em **todas** as direções ao mesmo tempo.
{% end %}

# Onde as pessoas tropeçam

O erro mais comum é derivar a letra que devia estar parada. Em \\(\\frac{\\partial}{\\partial x}(x^2 y)\\), o \\(y\\) sai intacto, como o 5 em \\(5x^2\\).

O segundo é apagar um termo que multiplica. Uma constante **somada** some, uma constante **multiplicando** fica. No \\(3y\\), derivando em relação a \\(x\\), some tudo. No \\(x^2 y\\), fica o \\(y\\).

O terceiro é achar que o gradiente aponta para o fundo do vale. Ele aponta para a subida mais forte *naquele ponto*. O contrário dele é a melhor direção para um passo pequeno, e em uma ravina quase não olha para o fundo.

O último é imaginar o gradiente como uma flecha no relevo, subindo a encosta. Ele mora no mapa, e tem uma coordenada por entrada. A altura não entra.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\frac{\\partial f}{\\partial x}\\) | derivada parcial: só \\(x\\) varia, o resto fica parado |
| \\(\\nabla f\\) | gradiente: a lista das derivadas parciais |
| \\(\\Delta f \\approx \\frac{\\partial f}{\\partial x} \\Delta x + \\frac{\\partial f}{\\partial y} \\Delta y\\) | os efeitos dos empurrões se somam |
| curva de nível | pontos com a mesma saída, em ângulo reto com o gradiente |
| \\(\\theta - \\eta \\, \\nabla\_\\theta L\\) | gradient descent com todos os parâmetros |
| mínimos quadrados | a melhor reta, resolvendo gradiente igual a zero |
| normalização | pôr as entradas em escala parecida para arredondar o vale |
| ponto de sela | gradiente zero, mínimo em uma direção e máximo em outra |

# Exercícios

**1.** Calcule as derivadas parciais: a) \\(f(x, y) = 3x + 5y\\), b) \\(f(x, y) = x y^2\\), c) \\(f(x, y) = x^2 + y^2 - 4x\\).

{% solution() %}
a) \\(\\frac{\\partial f}{\\partial x} = 3\\) e \\(\\frac{\\partial f}{\\partial y} = 5\\)

b) \\(\\frac{\\partial f}{\\partial x} = y^2\\) e \\(\\frac{\\partial f}{\\partial y} = 2xy\\)

c) \\(\\frac{\\partial f}{\\partial x} = 2x - 4\\) e \\(\\frac{\\partial f}{\\partial y} = 2y\\)
{% end %}

**2.** O aluguel previsto era \\(\\hat{y} = 25 x\_1 + 300 x\_2 + 200\\), com \\(x\_1\\) em metros quadrados e \\(x\_2\\) em quartos. Quais são as derivadas parciais em relação a \\(x\_1\\) e a \\(x\_2\\)? E em relação ao peso \\(w\_1\\), para um apartamento de 60 m² e 2 quartos?

{% solution() %}
Em relação às entradas, 25 reais por metro quadrado e 300 reais por quarto. São os pesos.

Em relação a \\(w\_1\\), o termo que importa é \\(w\_1 x\_1\\), e a derivada é \\(x\_1 = 60\\). Aumentar o peso em 1 aumenta a previsão desse apartamento em 60 reais.
{% end %}

**3.** Para \\(f(x, y) = x^2 + 3y^2\\), calcule o gradiente em \\((2; 1)\\) e dê um passo de gradient descent com \\(\\eta = 0{,}1\\). A função diminuiu?

{% solution() %}
\\[
\\nabla f = (2x; \\; 6y) = (4; \\; 6)
\\]

O novo ponto é \\((2 - 0{,}4; \\; 1 - 0{,}6) = (1{,}6; \\; 0{,}4)\\). A função valia \\(4 + 3 = 7\\) e passou a \\(2{,}56 + 0{,}48 = 3{,}04\\). Diminuiu.
{% end %}

**4.** Em um ponto, o gradiente de uma função é \\((0{,}5; \\; -2)\\). Estime a mudança na saída se a primeira entrada aumentar 0,1 e a segunda aumentar 0,05.

{% solution() %}
\\[
0{,}5 \\cdot 0{,}1 + (-2) \\cdot 0{,}05 = 0{,}05 - 0{,}1 = -0{,}05
\\]
{% end %}

**5.** Ache o ponto em que o gradiente de \\(f(x, y) = x^2 + y^2 - 4x + 2y\\) é zero.

{% solution() %}
\\[
\\begin{aligned}
2x - 4 &= 0 \\quad \\Rightarrow \\quad x = 2 \\\\
2y + 2 &= 0 \\quad \\Rightarrow \\quad y = -1
\\end{aligned}
\\]

O ponto é \\((2; -1)\\), com \\(f = 4 + 1 - 8 - 2 = -5\\). É um mínimo, porque a função é uma parábola aberta para cima em cada uma das duas entradas, sem termo que misture as duas.
{% end %}

**6.** Ache a melhor reta para os pontos \\((1; 2)\\), \\((2; 3)\\) e \\((3; 7)\\) com as fórmulas dos mínimos quadrados.

{% solution() %}
As médias são \\(\\bar{x} = 2\\) e \\(\\bar{y} = 4\\). As distâncias são \\((-1; 0; 1)\\) em \\(x\\) e \\((-2; -1; 3)\\) em \\(y\\).

\\[
w = \\frac{(-1)(-2) + 0 \\cdot (-1) + 1 \\cdot 3}{1 + 0 + 1} = \\frac{5}{2} = 2{,}5
\\qquad\\qquad
b = 4 - 2{,}5 \\cdot 2 = -1
\\]

A reta é \\(\\hat{y} = 2{,}5x - 1\\).
{% end %}

**7.** Para \\(f(x, y) = x^2 - y^2\\), mostre que o gradiente é zero em \\((0; 0)\\). É um mínimo?

{% solution() %}
O gradiente é \\((2x; \\; -2y)\\), que em \\((0; 0)\\) é \\((0; 0)\\).

Não é um mínimo. Andando só em \\(x\\), a função sobe: \\(f(0{,}1; \\; 0) = 0{,}01\\). Andando só em \\(y\\), ela desce: \\(f(0; \\; 0{,}1) = -0{,}01\\). É um ponto de sela.
{% end %}

**8.** Um modelo recebe a idade (de 0 a 100) e a renda em reais (de 0 a 50.000). Qual das duas entradas vai mandar no tamanho da learning rate, se nada for feito? O que você faria?

{% solution() %}
A renda. A derivada em relação ao peso dela é multiplicada por números de até 50.000, então a parede do vale nessa direção é muito mais íngreme. A learning rate teria de ser minúscula, e o peso da idade quase não se mexeria.

O remédio é normalizar: subtrair a média e dividir por uma medida do espalhamento, nas duas entradas.
{% end %}
