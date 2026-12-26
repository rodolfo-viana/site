+++
title = "O que não se vê"
description = "Dois fornos, uma balança e nenhum rótulo. O que fazer quando parte da história está escondida, e como ler a loss de um VAE."
date = "2026-12-24"
weight = 33
slug = "o-que-nao-se-ve"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-latent"
math = true
toc = true
+++

# Dois fornos e uma balança

A padaria da aula 1 cresceu e hoje tem dois fornos. O novo assa 60% dos pães franceses, e eles saem com 50 g em média. O velho assa os outros 40%. Ele esquenta menos, e o pão sai mais pesado, com 59 g em média. Em cada forno, o peso varia de um pão para outro como uma curva do sino (aula 27), com desvio padrão de 3 g. Os números são inventados.

| Forno | Fração dos pães | Peso médio | Desvio padrão |
|---|---|---|---|
| novo | 60% | 50 g | 3 g |
| velho | 40% | 59 g | 3 g |

Os pães dos dois fornos vão para o mesmo cesto, e ninguém anota de onde cada um saiu. Você pega um pão e põe na balança: 56 g. De que forno ele veio?

A balança não responde sozinha. O forno novo faz mais pães, mas 56 g fica dois desvios padrão acima da média dele. O velho faz menos, e 56 g fica a um desvio da média dele. Quem treina um modelo que gera imagens está na mesma situação: a imagem está na mesa, e o que a produziu não foi anotado.

# A variável que ninguém anotou

Cada pão do cesto nasce de dois sorteios. Primeiro sai o forno, com chances 0,6 e 0,4. Depois sai o peso, da curva do sino daquele forno. Com o til da aula 23:

\\[
z \\sim p(z) \\qquad\\qquad x \\sim p(x \\mid z)
\\]

O \\(x\\) é o peso, que você vê. O \\(z\\) é o forno, que entrou no sorteio e não ficou registrado. Uma variável assim se chama **variável latente**, e latente quer dizer escondida. A letra de praxe é \\(z\\). Ela já foi a nota de uma classe (aula 6) e a distância em desvios padrão (aula 25), e aqui não é nenhuma das duas.

Um pão de 56 g pode ter surgido por dois caminhos: forno novo e 56 g, ou forno velho e 56 g. A regra do produto da aula 24 dá a conta de cada caminho, \\(p(x, z) = p(z) \\, p(x \\mid z)\\), e os caminhos se somam:

\\[
p(x) = \\sum\_{z} p(z) \\, p(x \\mid z)
\\]

Lê-se "p de x é a soma, sobre os valores de z, de p de z vezes p de x dado z". O \\(p(x \\mid z)\\) é uma densidade (aula 26): a altura do sino do forno \\(z\\) no peso \\(x\\). Pela fórmula da aula 27, o sino do forno novo tem altura 0,01800 em 56 g, e o do velho, 0,08066. Então

\\[
\\begin{aligned}
p(56) &= 0{,}6 \\cdot 0{,}01800 + 0{,}4 \\cdot 0{,}08066 \\\\
&\\approx 0{,}01080 + 0{,}03226 = 0{,}04306
\\end{aligned}
\\]

Uma densidade montada assim, como soma ponderada de outras, é uma **mistura**. Carrego cinco casas decimais porque, adiante, interessa a diferença entre números próximos.

A pergunta do começo se responde com a regra de Bayes da aula 24. O prior é a chance de cada forno antes da balança, 0,6 e 0,4. O posterior é a chance depois dela:

\\[
p(z \\mid x) = \\frac{p(z) \\, p(x \\mid z)}{p(x)}
\\]

\\[
\\begin{aligned}
p(\\text{novo} \\mid 56) &= \\frac{0{,}01080}{0{,}04306} \\approx 0{,}251 \\\\[6pt]
p(\\text{velho} \\mid 56) &= \\frac{0{,}03226}{0{,}04306} \\approx 0{,}749
\\end{aligned}
\\]

A aposta era de 60% no forno novo. Depois da balança, é de 75% no velho.

{{ result_chart(id="fornos", title="O cesto como mistura de dois fornos", description="Figura interativa: as curvas de peso dos pães de cada forno, já multiplicadas pela fração de cada um, e a soma delas, com dois morros. Para um pão de 56 g, com 60% dos pães no forno novo, as parcelas são 0,01080 e 0,03226, a densidade da mistura é 0,04306 e a chance de o pão ter vindo do forno velho é 74,9%.") }}

Leve o peso para 54,5 g. A leitura dá a mesma altura para os dois sinos: a balança não distingue os fornos, e o posterior fica igual ao prior. Depois ponha 95% dos pães no forno novo e volte a 56 g: o mesmo pão passa a ter 81% de chance de ter saído do novo.

# O log de uma soma

Os 60%, os 50 g e os 59 g foram dados de presente. Na prática eles são parâmetros a encontrar, e o que existe é uma lista de pesos. A aula 29 disse como procurar: escolha os parâmetros que deixam a soma dos \\(\\ln p(x\_i)\\) o mais alta possível. O pão de 56 g entra nessa soma com

\\[
\\ln p(56) = \\ln(0{,}01080 + 0{,}03226) = \\ln(0{,}04306) \\approx -3{,}145
\\]

Na aula 29 o log abria tudo. O produto virava soma, a exponencial do sino sumia e sobrava uma parábola. Aqui ele para na porta: o log de um produto é a soma dos logs (aula 4), mas não existe regra para o log de uma soma. As exponenciais dos dois sinos ficam presas lá dentro.

Com dois fornos, isso só atrapalha a álgebra. Você soma duas parcelas e tira o log. Agora troque o pão por uma foto e o forno por um número contínuo \\(z\\) que descreve o que há na foto. Uma rede neural de parâmetros \\(\\theta\\) recebe \\(z\\) e devolve a densidade \\(p\_\\theta(x \\mid z)\\). A soma sobre \\(z\\) vira a integral que a aula 26 avisou que ia voltar:

\\[
p\_\\theta(x) = \\int p(z) \\, p\_\\theta(x \\mid z) \\, dz
\\]

Com uma rede dentro, nenhuma fórmula resolve essa integral. Com um \\(z\\) só, daria para fatiar. Os modelos de verdade usam dezenas: com 20 números e 100 fatias em cada um, são \\(100^{20} = 10^{40}\\) combinações, e cada uma pede uma passada pela rede.

O pão fica como gabarito: nele o valor certo é conhecido, −3,145, e dá para medir o erro de qualquer aproximação. O resto da aula monta uma aproximação que continua de pé quando a soma não pode ser feita.

# A corda fica embaixo da curva

Pegue dois números, 2 e 8, e faça duas contas.

- O log da média: \\(\\ln\\left(\\frac{2 + 8}{2}\\right) = \\ln 5 \\approx 1{,}609\\).
- A média dos logs: \\(\\frac{\\ln 2 + \\ln 8}{2} \\approx \\frac{0{,}693 + 2{,}079}{2} = 1{,}386\\).

O log da média ganhou, por 0,223, e ganharia com quaisquer dois números positivos diferentes. A curva do \\(\\ln\\) é uma tigela virada (aula 10): a derivada segunda, \\(-1/x^2\\), é negativa em todo lugar. Uma curva assim se chama **côncava**. Ligue com uma reta o ponto da curva em \\(x = 2\\) ao ponto em \\(x = 8\\). Esse pedaço de reta é uma corda. A média dos logs, 1,386, é a altura do meio da corda, em \\(x = 5\\). O log da média, 1,609, é a altura da curva no mesmo \\(x\\). Em uma curva côncava, a corda passa por baixo.

{{ result_chart(id="jensen", title="O log da média e a média dos logs", description="Figura interativa: a curva do logaritmo natural e uma corda entre dois pontos dela. Com os pontos em 2 e 8 e pesos iguais, o log da média é 1,609, a média dos logs é 1,386, e a corda fica 0,223 abaixo da curva.") }}

Aproxime os dois números e a diferença encolhe, porque uma corda curta quase não se afasta da curva. Mude o peso e o ponto corre pela corda, sempre embaixo.

Uma média com pesos que somam 1 é o valor esperado da aula 25. Escrito assim, o resultado vale para qualquer quantidade de valores positivos:

\\[
\\ln \\mathbb{E}[X] \\; \\geq \\; \\mathbb{E}[\\ln X]
\\]

É a **desigualdade de Jensen**, e lê-se "o log do valor esperado é maior ou igual ao valor esperado do log". A igualdade só acontece quando \\(X\\) vale sempre o mesmo número. Ela troca o log de uma soma, que estava emperrado, por uma soma de logs, e cobra por isso: o sinal de igual vira \\(\\geq\\).

# Um palpite no lugar da resposta

O que emperrou foi \\(\\ln p(x) = \\ln \\sum\_z p(x, z)\\). Jensen pede uma média dentro do log, e \\(0{,}01080 + 0{,}03226\\) é uma soma sem pesos. A saída é fabricar os pesos. Escolha uma distribuição qualquer sobre os fornos, \\(q(z)\\), sem chance zero para nenhum deles, que eu vou chamar de palpite. Multiplique e divida cada parcela por ela:

\\[
\\begin{aligned}
\\ln p(x) &= \\ln \\sum\_z q(z) \\, \\frac{p(x, z)}{q(z)} && \\text{multiplique e divida por } q(z) \\\\
&= \\ln \\mathbb{E}\_{z \\sim q}\\left[ \\frac{p(x, z)}{q(z)} \\right] && \\text{soma com pesos } q(z) \\\\
&\\geq \\mathbb{E}\_{z \\sim q}\\left[ \\ln \\frac{p(x, z)}{q(z)} \\right] && \\text{Jensen}
\\end{aligned}
\\]

A última linha é a **ELBO**, de _evidence lower bound_. Evidência é outro nome de \\(p(x)\\). _Lower bound_ é limite inferior: um número que, com certeza, não passa de \\(\\ln p(x)\\). Um piso.

Com o palpite mais sem graça, meio a meio:

\\[
\\begin{aligned}
\\text{ELBO} &= 0{,}5 \\ln\\frac{0{,}01080}{0{,}5} + 0{,}5 \\ln\\frac{0{,}03226}{0{,}5} \\\\[4pt]
&\\approx 0{,}5 \\cdot (-3{,}835) + 0{,}5 \\cdot (-2{,}741) \\\\
&= -3{,}288
\\end{aligned}
\\]

Ficou abaixo de −3,145, como prometido, com uma folga de 0,143.

## Quanto falta

Esse 0,143 tem nome. Abra \\(p(x, z)\\) pelo outro lado da regra do produto, \\(p(x, z) = p(x) \\, p(z \\mid x)\\):

\\[
\\begin{aligned}
\\text{ELBO} &= \\sum\_z q(z) \\ln \\frac{p(x) \\, p(z \\mid x)}{q(z)} \\\\
&= \\sum\_z q(z) \\ln p(x) + \\sum\_z q(z) \\ln \\frac{p(z \\mid x)}{q(z)} && \\text{log do produto} \\\\
&= \\ln p(x) + \\sum\_z q(z) \\ln \\frac{p(z \\mid x)}{q(z)} && q \\text{ soma 1} \\\\
&= \\ln p(x) - \\sum\_z q(z) \\ln \\frac{q(z)}{p(z \\mid x)} && \\text{fração invertida, sinal trocado} \\\\
&= \\ln p(x) - D\_{\\text{KL}}(q(z) \\parallel p(z \\mid x))
\\end{aligned}
\\]

A soma que sobrou é a divergência KL da aula 32, entre o palpite e o posterior. Passando para o outro lado:

\\[
\\ln p(x) = \\text{ELBO} + D\_{\\text{KL}}(q(z) \\parallel p(z \\mid x))
\\]

Confira com o meio a meio: \\(0{,}5 \\ln\\frac{0{,}5}{0{,}251} + 0{,}5 \\ln\\frac{0{,}5}{0{,}749} \\approx 0{,}345 - 0{,}202 = 0{,}143\\).

A aula 32 mostrou que a KL nunca é negativa e só zera quando as duas tabelas são iguais. Então a ELBO é um piso, agora sem precisar de Jensen, e encosta em \\(\\ln p(x)\\) quando o palpite é o posterior. Quem sobe a ELBO mexendo em \\(q\\) está empurrando o palpite para o posterior sem nunca calcular o posterior.

A aula 32 também deixou, no exercício 8, uma pergunta sobre a ordem. O palpite vai no primeiro lugar porque a média da KL é tirada com os pesos de quem está ali, e \\(q\\) é a distribuição que você escolheu e sabe sortear. Na outra ordem, a média pediria o posterior, que é o que falta.

{{ lesson_video(name="piso-da-elbo", title="Animação: o palpite muda, a ELBO sobe e encosta em ln p(x) quando o palpite é o posterior", caption="Com 90% do palpite no forno novo, a ELBO fica em −4,094. Com meio a meio, sobe para −3,288. Em 25,1% e 74,9%, que é o posterior, ela encosta em −3,145. Passando do ponto, desce de novo.") }}

Na figura, o palpite é um número só, a chance que você dá ao forno velho:

{{ result_chart(id="elbo", title="A ELBO em função do palpite", description="Figura interativa: a ELBO do pão em função do palpite, um arco que nunca passa da linha de ln p(x). Para o pão de 56 g e o palpite meio a meio, a ELBO é −3,288, ln p(x) é −3,145 e a folga, 0,143, é a KL entre o palpite e o posterior. O arco encosta na linha em 74,9% de forno velho.") }}

Corra o palpite de uma ponta à outra: o ponto anda pelo arco e nunca passa da linha. Depois troque o peso do pão. A linha e o arco mudam, e o ponto de encontro vai para outro lugar. Cada pão pede o seu palpite.

```python
import numpy as np

prior = np.array([0.6, 0.4])             # new oven, old oven
height = np.array([0.01800, 0.08066])    # p(x | z) at x = 56 g
joint = prior * height                   # p(x, z)
evidence = joint.sum()                   # p(x)
posterior = joint / evidence

q = np.array([0.5, 0.5])                 # the guess
elbo = np.sum(q * np.log(joint / q))
gap = np.sum(q * np.log(q / posterior))  # KL from the guess to the posterior
print(np.log(evidence).round(3), elbo.round(3), gap.round(3))  # -3.145 -3.288 0.143
```

# Do pão ao VAE

Falta uma forma da ELBO que dispense o posterior. Volte ao primeiro jeito de abrir o produto, \\(p(x, z) = p(z) \\, p(x \\mid z)\\):

\\[
\\begin{aligned}
\\text{ELBO} &= \\mathbb{E}\_{z \\sim q}\\left[ \\ln \\frac{p(z) \\, p(x \\mid z)}{q(z)} \\right] \\\\
&= \\mathbb{E}\_{z \\sim q}\\left[ \\ln p(x \\mid z) \\right] + \\mathbb{E}\_{z \\sim q}\\left[ \\ln \\frac{p(z)}{q(z)} \\right] && \\text{log do produto} \\\\
&= \\mathbb{E}\_{z \\sim q}\\left[ \\ln p(x \\mid z) \\right] - D\_{\\text{KL}}(q(z) \\parallel p(z)) && \\text{fração invertida}
\\end{aligned}
\\]

A KL agora é outra: vai do palpite ao prior, e não ao posterior. No pão, os logs das duas alturas são −4,018 e −2,518. Com o palpite meio a meio, a primeira parcela é \\(0{,}5 \\cdot (-4{,}018) + 0{,}5 \\cdot (-2{,}518) = -3{,}268\\). A KL até o prior é \\(0{,}5 \\ln\\frac{0{,}5}{0{,}6} + 0{,}5 \\ln\\frac{0{,}5}{0{,}4} \\approx 0{,}020\\). E \\(-3{,}268 - 0{,}020 = -3{,}288\\), a mesma ELBO de antes.

Nada nessa forma pede \\(p(x)\\) nem o posterior. A primeira parcela pergunta se os fornos sorteados do palpite explicam bem o peso que a balança mostrou. A segunda cobra pela distância entre o palpite e o que se acreditava antes de pesar.

Um **VAE**, de _variational autoencoder_ (Kingma e Welling, 2014, "Auto-Encoding Variational Bayes", ICLR), é essa conta com três trocas. O \\(z\\) passa a ser uma lista de números contínuos, cada um com prior \\(\\mathcal{N}(0, 1)\\). O \\(p\_\\theta(x \\mid z)\\) é uma rede neural, o **decoder**. E o palpite também sai de uma rede, o **encoder**, de parâmetros \\(\\phi\\), a letra grega fi. Na figura, o palpite certo mudava com o peso do pão. O encoder aprende essa dependência: recebe \\(x\\) e devolve, para cada número de \\(z\\), uma média \\(\\mu\\) e um desvio padrão \\(\\sigma\\). O palpite é \\(q\_\\phi(z \\mid x) = \\mathcal{N}(\\mu, \\sigma^2)\\).

A loss é a ELBO com o sinal trocado, porque loss se minimiza:

\\[
\\begin{aligned}
L(\\theta, \\phi; x) = {} & -\\mathbb{E}\_{z \\sim q\_\\phi(z \\mid x)}\\left[ \\ln p\_\\theta(x \\mid z) \\right] \\\\
& + D\_{\\text{KL}}(q\_\\phi(z \\mid x) \\parallel p(z))
\\end{aligned}
\\]

A primeira parcela é a **reconstrução**: codifique \\(x\\), sorteie um \\(z\\), decodifique e veja se \\(x\\) voltou. Se o decoder devolve a média de uma normal de desvio fixo, a aula 29 transforma essa parcela em erro quadrático. A segunda tem fórmula fechada. Com densidades, a soma da KL vira integral, e entre duas normais a integral se resolve:

\\[
D\_{\\text{KL}}(\\mathcal{N}(\\mu, \\sigma^2) \\parallel \\mathcal{N}(0, 1)) = \\tfrac{1}{2} \\left( \\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1 \\right)
\\]

O exercício 6 chega a ela. Alguns valores:

| \\(\\mu\\) | \\(\\sigma\\) | KL |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 0,5 |
| 0 | 0,5 | 0,318 |
| 0 | 2 | 0,807 |

Com \\(\\mu = 0\\) e \\(\\sigma = 1\\), o palpite é o próprio prior, e a KL é zero. Afastar a média custa. Estreitar ou alargar o sino também. Quando \\(z\\) tem vários números, independentes uns dos outros no prior e no palpite, como no VAE do paper, soma-se uma KL dessas por número.

# O gradiente de uma média sorteada

O gradient descent (aula 10) precisa da derivada da loss em relação a \\(\\theta\\) e a \\(\\phi\\). A reconstrução é um valor esperado, e ninguém calcula essa média de verdade: sorteia-se um \\(z\\) e usa-se o valor dele, o Monte Carlo da aula 26. Com \\(\\theta\\) não há problema, porque ele está dentro do colchete. Já \\(\\phi\\) está no sorteio. Mexer em \\(\\mu\\) muda quais \\(z\\) saem, e um número sorteado não traz derivada.

Um exemplo de resposta conhecida: sorteie \\(z \\sim \\mathcal{N}(\\mu, 1)\\) e calcule \\(f(z) = z^2\\). Pela aula 25, \\(\\mathbb{E}[z^2]\\) é a variância mais o quadrado da média, \\(1 + \\mu^2\\). A derivada em relação a \\(\\mu\\) é \\(2\\mu\\), e em \\(\\mu = 1{,}5\\) vale 3. Agora finja que não sabe e tente chegar a 3 só com sorteios.

O primeiro caminho é a reparametrização da aula 28. Escreva \\(z = \\mu + \\varepsilon\\), com \\(\\varepsilon \\sim \\mathcal{N}(0, 1)\\). O sorteio passa a ser o de \\(\\varepsilon\\), que não depende de \\(\\mu\\), e \\(\\mu\\) entra por uma soma comum. Então \\(f = (\\mu + \\varepsilon)^2\\), e a regra da cadeia dá

\\[
\\frac{\\partial f}{\\partial \\mu} = 2(\\mu + \\varepsilon) = 2z
\\]

Cada sorteio rende a estimativa \\(2z\\).

O segundo caminho deriva a densidade. Escreva o valor esperado como integral e derive dentro dela. Em uma soma, isso é a regra da aula 8. Em uma integral, a densidade precisa variar suavemente com \\(\\mu\\), e o trecho em que ela não é zero não pode se mover. A normal cumpre as duas coisas:

\\[
\\frac{\\partial}{\\partial \\mu} \\, \\mathbb{E}[f(z)] = \\frac{\\partial}{\\partial \\mu} \\int p\_\\mu(z) \\, f(z) \\, dz = \\int \\frac{\\partial p\_\\mu(z)}{\\partial \\mu} \\, f(z) \\, dz
\\]

O resultado deixou de ser um valor esperado, porque a densidade sumiu da frente, e sem ela não há o que sortear. O conserto vem da derivada do log (aula 8) com a regra da cadeia:

\\[
\\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu} = \\frac{1}{p\_\\mu(z)} \\cdot \\frac{\\partial p\_\\mu(z)}{\\partial \\mu}
\\qquad \\text{logo} \\qquad
\\frac{\\partial p\_\\mu(z)}{\\partial \\mu} = p\_\\mu(z) \\cdot \\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu}
\\]

Troque na integral, e a densidade reaparece:

\\[
\\frac{\\partial}{\\partial \\mu} \\, \\mathbb{E}[f(z)] = \\int p\_\\mu(z) \\, f(z) \\, \\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu} \\, dz = \\mathbb{E}\\left[ f(z) \\, \\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu} \\right]
\\]

É o **log-derivative trick**. No exemplo, \\(\\ln p\_\\mu(z) = -\\frac{(z - \\mu)^2}{2}\\) mais uma constante (aula 27), e a derivada em \\(\\mu\\) é \\(z - \\mu\\). Cada sorteio rende \\(z^2 (z - \\mu)\\).

```python
import numpy as np

rng = np.random.default_rng(0)
mu = 1.5
eps = rng.standard_normal(100_000)
z = mu + eps                          # z ~ N(mu, 1)

path = 2 * z                          # reparameterization
score = z**2 * (z - mu)               # log-derivative trick
print(path.mean().round(2), path.std().round(2))    # 3.0 2.0
print(score.mean().round(2), score.std().round(2))  # 2.99 7.21
```

Os dois acertam na média. O segundo espalha 3,6 vezes mais. Como o erro de uma média cai com \\(\\sqrt{n}\\) (aula 30), ele precisa de \\(3{,}6^2 \\approx 13\\) vezes mais sorteios para chegar à mesma precisão.

{{ result_chart(id="dois-gradientes", title="Duas estimativas do mesmo gradiente", description="Figura interativa: estimativas da derivada pelos dois caminhos, com z sorteado de uma normal de média 1,5 e f(z) = z². As duas nuvens de pontos têm o centro perto de 3, o valor certo. A da reparametrização tem desvio padrão perto de 2, e a do log-derivative trick, perto de 7.") }}

Ponha 10 sorteios e sorteie de novo algumas vezes: a média de cima se afasta pouco de 3, e a de baixo pula de um lado para o outro. O primeiro caminho usa a derivada de \\(f\\) e sabe para que lado ela sobe em cada \\(z\\). O segundo só enxerga o valor de \\(f\\).

Por isso o VAE sorteia \\(z = \\mu + \\sigma \\varepsilon\\), e não `rng.normal(mu, sigma)`. O segundo caminho fica para quando o primeiro não existe: um \\(z\\) discreto, que não se escreve como \\(\\mu + \\varepsilon\\), ou uma \\(f\\) sem derivada. Em reinforcement learning, em que um programa aprende a agir por tentativa e recompensa, \\(z\\) é a ação escolhida e \\(f\\) é a recompensa, que o ambiente entrega sem derivada. O **policy gradient** é a fórmula acima: recompensa vezes o gradiente do log da probabilidade da ação (Williams, 1992, "Simple statistical gradient-following algorithms for connectionist reinforcement learning", Machine Learning).

O segundo caminho tinha uma condição: o trecho em que a densidade não é zero não pode se mover. Veja o que acontece sem ela. Sorteie \\(z\\) de uma uniforme entre 0 e \\(a\\), com \\(f(z) = z\\). A média é \\(a/2\\), e a derivada dela em \\(a\\) é \\(1/2\\). A densidade é \\(1/a\\), o log dela é \\(-\\ln(a)\\), e a derivada do log é \\(-1/a\\). O segundo caminho daria \\(\\mathbb{E}[z \\cdot (-1/a)] = -\\frac{a/2}{a} = -\\frac{1}{2}\\), com o sinal trocado. Aumentar \\(a\\) empurra a borda para a direita, e a conta feita dentro da integral não vê a borda andar. O primeiro caminho acerta: com \\(z = a u\\) e \\(u\\) uniforme entre 0 e 1, a derivada de \\(z\\) em \\(a\\) é \\(u\\), que tem média \\(1/2\\).

O modelo de difusão da aula 28 é um parente do VAE com mil variáveis latentes em fila, as versões cada vez mais ruidosas da imagem, e com um palpite que não se aprende: é o próprio processo de somar ruído. A loss \\(\\lVert \\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}\_\\theta(\\mathbf{x}\_t, t) \\rVert^2\\) lida lá é uma versão simplificada da ELBO desse modelo, com o sinal trocado e sem os pesos que a conta dá a cada passo (Ho, Jain e Abbeel, 2020, "Denoising Diffusion Probabilistic Models", NeurIPS).

# Uma equação de verdade

Esta é a equação (3) do paper do VAE:

\\[
\\begin{aligned}
\\mathcal{L}(\\boldsymbol{\\theta}, \\boldsymbol{\\phi}; \\mathbf{x}^{(i)}) = {} & -D\_{\\text{KL}}\\big(q\_{\\boldsymbol{\\phi}}(\\mathbf{z} \\mid \\mathbf{x}^{(i)}) \\parallel p\_{\\boldsymbol{\\theta}}(\\mathbf{z})\\big) \\\\
& + \\mathbb{E}\_{q\_{\\boldsymbol{\\phi}}(\\mathbf{z} \\mid \\mathbf{x}^{(i)})}\\big[ \\log p\_{\\boldsymbol{\\theta}}(\\mathbf{x}^{(i)} \\mid \\mathbf{z}) \\big]
\\end{aligned}
\\]

Da esquerda para a direita:

- \\(\\mathcal{L}\\) é o L cursivo que, segundo a aula 29, serve para mais de uma coisa. Aqui é a ELBO, que o paper maximiza. O código minimiza \\(-\\mathcal{L}\\).
- \\(\\boldsymbol{\\theta}\\) e \\(\\boldsymbol{\\phi}\\) são os pesos do decoder e do encoder, em negrito por serem listas (aula 13). O ponto e vírgula separa esses botões do dado, na ordem inversa da aula 29.
- \\(\\mathbf{x}^{(i)}\\) é o exemplo de número \\(i\\), com parênteses para avisar que não é potência (aula 5).
- \\(D\_{\\text{KL}}\\) é a divergência da aula 32, com o palpite no primeiro lugar. Entre normais, é a fórmula fechada de há pouco. O sinal de menos está ali porque \\(\\mathcal{L}\\) é para subir.
- \\(q\_{\\boldsymbol{\\phi}}(\\mathbf{z} \\mid \\mathbf{x}^{(i)})\\) é o palpite do encoder sobre a variável latente \\(\\mathbf{z}\\). A barra lê-se "dado que" (aula 24). É uma normal (aula 27) cuja média e cujo desvio saem de matrizes multiplicando vetores (aula 16).
- \\(p\_{\\boldsymbol{\\theta}}(\\mathbf{z})\\) é o prior (aula 24), no paper uma normal padrão em cada coordenada. O \\(\\boldsymbol{\\theta}\\) ali é enfeite: essa normal não tem o que ajustar.
- \\(\\mathbb{E}\\) com o palpite embaixo é o valor esperado (aula 25) sobre os \\(\\mathbf{z}\\) que o palpite sorteia. Na prática é um sorteio só (aula 30), feito como \\(\\boldsymbol{\\mu} + \\boldsymbol{\\sigma} \\odot \\boldsymbol{\\varepsilon}\\) para o gradiente passar (aulas 17 e 28).
- \\(\\log\\), sem base, é o logaritmo natural (aula 4).
- \\(p\_{\\boldsymbol{\\theta}}(\\mathbf{x}^{(i)} \\mid \\mathbf{z})\\) é a verossimilhança do decoder (aula 29). Com saída normal de desvio fixo, subir o log dela é baixar um erro quadrático. Com saída de zeros e uns, é baixar a cross-entropy da aula 32.

A linha não mostra o treino: o gradiente de \\(\\mathcal{L}\\) em relação a \\(\\boldsymbol{\\theta}\\) e \\(\\boldsymbol{\\phi}\\) (aula 11), calculado por backpropagation (aulas 12 e 18) e usado pelo gradient descent, um mini-batch de cada vez (aula 10).

A aula 1 começou nesta padaria, com uma balança que transformava peso em preço: uma função. A linha acima usa quase tudo o que veio depois, e você acabou de ler cada pedaço dela.

O curso termina aqui. Pegue um paper que você largou na segunda página e tente de novo, com papel e lápis. Quando um símbolo travar, a tabela de resumo da aula em que ele apareceu costuma resolver. Quando o texto disser "é fácil ver que", faça a conta. Quase nunca é fácil, mas agora dá para fazer.

# Onde as pessoas tropeçam

O erro mais comum é confundir as duas KLs. A que mede a folga vai do palpite ao posterior, e em um modelo de verdade ninguém consegue calculá-la. A que aparece na loss vai do palpite ao prior e tem fórmula fechada. No pão, com o palpite meio a meio, elas valem 0,143 e 0,020.

O segundo é ler a ELBO como se fosse \\(\\ln p(x)\\). Uma ELBO mais alta pode vir de um modelo melhor ou só de um palpite mais justo. Comparar dois modelos pela ELBO é comparar dois pisos, cada um com a sua folga. E o piso é a média. Com um único sorteio, a estimativa pode passar de \\(\\ln p(x)\\): no pão de 56 g, com o palpite meio a meio, o forno velho sozinho dá \\(\\ln(0{,}03226/0{,}5) \\approx -2{,}741\\), acima de −3,145.

O último é passar \\(\\sigma\\) onde a fórmula pede \\(\\sigma^2\\), o tropeço da aula 27 de novo. O encoder costuma devolver o `logvar` daquela aula, \\(\\ln \\sigma^2\\). Na KL, o \\(\\sigma^2\\) é `exp(logvar)` e o \\(\\ln \\sigma^2\\) é o próprio `logvar`.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| variável latente, \\(z\\) | entra no sorteio dos dados e não é observada |
| mistura | \\(p(x) = \\sum\_z p(z) \\, p(x \\mid z)\\) |
| côncava | curva em tigela virada; toda corda passa por baixo |
| desigualdade de Jensen | \\(\\ln \\mathbb{E}[X] \\geq \\mathbb{E}[\\ln X]\\) |
| \\(q(z)\\) | o palpite: uma distribuição sobre \\(z\\) escolhida por você |
| ELBO | \\(\\mathbb{E}\_{z \\sim q}[\\ln p(x, z) - \\ln q(z)]\\), um piso para \\(\\ln p(x)\\) |
| folga | \\(\\ln p(x) - \\text{ELBO} = D\_{\\text{KL}}(q(z) \\parallel p(z \\mid x))\\) |
| encoder, decoder | as redes que dão \\(q\_\\phi(z \\mid x)\\) e \\(p\_\\theta(x \\mid z)\\) |
| loss do VAE | reconstrução mais KL até o prior; é a ELBO com o sinal trocado |
| KL até \\(\\mathcal{N}(0, 1)\\) | \\(\\tfrac{1}{2}(\\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1)\\) por número de \\(z\\) |
| reparametrização | \\(z = \\mu + \\sigma \\varepsilon\\); a derivada passa pela conta |
| log-derivative trick | \\(\\frac{\\partial p}{\\partial \\mu} = p \\, \\frac{\\partial \\ln p}{\\partial \\mu}\\); só precisa do valor de \\(f\\) |

# Exercícios

**1.** Outro pão do cesto pesa 53 g. (a) A quantos desvios padrão ele fica da média de cada forno? (b) Calcule as duas alturas com a fórmula da aula 27. (c) Calcule \\(p(53)\\) e o posterior.

{% solution() %}
(a) Um desvio acima da média do novo e dois abaixo da do velho.

(b) O pico de cada sino vale \\(1/(3\\sqrt{2\\pi}) \\approx 0{,}13298\\). No novo, \\(0{,}13298 \\cdot e^{-1/2} \\approx 0{,}13298 \\cdot 0{,}60653 \\approx 0{,}08066\\). No velho, \\(0{,}13298 \\cdot e^{-2} \\approx 0{,}13298 \\cdot 0{,}13534 \\approx 0{,}01800\\). São as alturas do pão de 56 g com os fornos trocados.

(c) \\(p(53) \\approx 0{,}6 \\cdot 0{,}08066 + 0{,}4 \\cdot 0{,}01800 \\approx 0{,}0484 + 0{,}0072 = 0{,}0556\\). O posterior do forno novo é \\(0{,}0484 / 0{,}0556 \\approx 0{,}87\\), e o do velho, 0,13.
{% end %}

**2.** (a) Para os valores 1, 4 e 16, com pesos iguais, calcule o log da média e a média dos logs. (b) Repita com 5, 5 e 5. (c) A parábola \\(x^2\\) é uma tigela de boca para cima, uma curva **convexa**, e nela a desigualdade inverte: \\(\\mathbb{E}[X^2] \\geq (\\mathbb{E}[X])^2\\). Confira com 1, 4 e 16. Que nome a aula 25 deu à diferença?

{% solution() %}
(a) A média é 7, e \\(\\ln 7 \\approx 1{,}946\\). A média dos logs é \\((0 + 1{,}386 + 2{,}773)/3 \\approx 1{,}386\\).

(b) As duas contas dão \\(\\ln 5 \\approx 1{,}609\\). Sem variação, não há corda.

(c) \\(\\mathbb{E}[X^2] = (1 + 16 + 256)/3 = 91\\) e \\((\\mathbb{E}[X])^2 = 49\\). A diferença, 42, é a variância.
{% end %}

**3.** Para o pão de 56 g, calcule a ELBO e a folga com dois palpites. (a) \\(q(\\text{novo}) = 0{,}2\\) e \\(q(\\text{velho}) = 0{,}8\\). (b) \\(q(\\text{novo}) = 1\\), sem dúvida nenhuma. Uma parcela com \\(q(z) = 0\\) vale zero, como na aula 32. Compare a folga com \\(-\\ln p(\\text{novo} \\mid 56)\\).

{% solution() %}
(a) \\(0{,}2 \\ln\\frac{0{,}01080}{0{,}2} + 0{,}8 \\ln\\frac{0{,}03226}{0{,}8} \\approx 0{,}2 \\cdot (-2{,}9188) + 0{,}8 \\cdot (-3{,}2108) \\approx -3{,}152\\). A folga é \\(-3{,}145 + 3{,}152 = 0{,}007\\): o palpite está quase no posterior.

(b) Só sobra uma parcela: \\(1 \\cdot \\ln\\frac{0{,}01080}{1} \\approx -4{,}528\\). A folga é \\(-3{,}145 + 4{,}528 = 1{,}383\\), e \\(-\\ln(0{,}2508) \\approx 1{,}383\\). Quem aposta tudo em um forno paga a surpresa que o posterior dá a esse forno. O programa da aula devolve `nan` com esse palpite, porque para o NumPy zero vezes infinito não é zero. Some só as parcelas com `q > 0`. O `q[keep]` fica com as posições em que `keep` é verdadeiro:

```python
q = np.array([1.0, 0.0])
keep = q > 0                                               # [True, False]
elbo = np.sum(q[keep] * np.log(joint[keep] / q[keep]))
gap = np.sum(q[keep] * np.log(q[keep] / posterior[keep]))
print(elbo.round(3), gap.round(3))                         # -4.528 1.383
```
{% end %}

**4.** Refaça a ELBO do exercício 3(a) pela outra forma. (a) Calcule a reconstrução, com os logs das alturas, −4,0176 e −2,5176. (b) Calcule a KL do palpite ao prior e confira o total. (c) Que palpite zera essa KL, e que ELBO ele dá?

{% solution() %}
(a) \\(0{,}2 \\cdot (-4{,}0176) + 0{,}8 \\cdot (-2{,}5176) \\approx -2{,}8176\\).

(b) \\(0{,}2 \\ln\\frac{0{,}2}{0{,}6} + 0{,}8 \\ln\\frac{0{,}8}{0{,}4} \\approx 0{,}2 \\cdot (-1{,}0986) + 0{,}8 \\cdot 0{,}6931 \\approx 0{,}3348\\). O total é \\(-2{,}8176 - 0{,}3348 \\approx -3{,}152\\), como antes.

(c) O próprio prior, 0,6 e 0,4. A ELBO é \\(0{,}6 \\cdot (-4{,}0176) + 0{,}4 \\cdot (-2{,}5176) \\approx -3{,}418\\), pior que a do meio a meio. O treino sobe a soma das duas parcelas, e zerar uma delas pode custar caro na outra.
{% end %}

**5.** (a) Calcule a KL de \\(\\mathcal{N}(2; \\; 0{,}25)\\) até \\(\\mathcal{N}(0, 1)\\). Atenção ao segundo número. (b) Um encoder devolve, para um \\(z\\) de dois números, `mu = (0.5, -1)` e `logvar = (0, -2)`. Quanto vale a KL da loss?

{% solution() %}
(a) O 0,25 é a variância, \\(\\sigma^2\\). Então \\(\\tfrac{1}{2}(4 + 0{,}25 - \\ln 0{,}25 - 1) \\approx \\tfrac{1}{2}(4 + 0{,}25 + 1{,}386 - 1) = 2{,}318\\).

(b) No primeiro número, \\(\\sigma^2 = e^0 = 1\\) e a KL é \\(\\tfrac{1}{2}(0{,}25 + 1 - 0 - 1) = 0{,}125\\). No segundo, \\(\\sigma^2 = e^{-2} \\approx 0{,}1353\\) e a KL é \\(\\tfrac{1}{2}(1 + 0{,}1353 + 2 - 1) \\approx 1{,}068\\). A soma é 1,193.
{% end %}

**6.** Chegue à fórmula fechada da KL. (a) Com o log do sino da aula 27, escreva \\(\\ln q(z) - \\ln p(z)\\) para \\(q = \\mathcal{N}(\\mu, \\sigma^2)\\) e \\(p = \\mathcal{N}(0, 1)\\). (b) Tire o valor esperado com \\(z \\sim q\\). Você vai precisar de \\(\\mathbb{E}[(z - \\mu)^2] = \\sigma^2\\) e de \\(\\mathbb{E}[z^2] = \\sigma^2 + \\mu^2\\), os dois da aula 25.

{% solution() %}
(a) Os dois logs têm o mesmo \\(-\\tfrac{1}{2}\\ln(2\\pi)\\), que se cancela:

\\[
\\ln q(z) - \\ln p(z) = -\\ln \\sigma - \\frac{(z - \\mu)^2}{2\\sigma^2} + \\frac{z^2}{2}
\\]

(b) Pela linearidade, o valor esperado entra em cada parcela:

\\[
\\begin{aligned}
D\_{\\text{KL}} &= -\\ln \\sigma - \\frac{\\sigma^2}{2\\sigma^2} + \\frac{\\sigma^2 + \\mu^2}{2} \\\\
&= \\tfrac{1}{2}\\left( \\mu^2 + \\sigma^2 - 2\\ln \\sigma - 1 \\right) \\\\
&= \\tfrac{1}{2}\\left( \\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1 \\right) && \\text{o expoente desceu (aula 4)}
\\end{aligned}
\\]
{% end %}

**7.** Uma moeda dá cara, \\(z = 1\\), com chance \\(p\\), e coroa, \\(z = 0\\), com chance \\(1 - p\\). O prêmio é \\(f(1) = 5\\) e \\(f(0) = 1\\). (a) Calcule \\(\\mathbb{E}[f(z)]\\) e a derivada dele em relação a \\(p\\). (b) Não dá para escrever a moeda como \\(p + \\varepsilon\\). Calcule a derivada de \\(\\ln P(z)\\) em relação a \\(p\\) para cada um dos dois resultados. (c) Com \\(p = 0{,}25\\), confira que o valor esperado de \\(f(z)\\) vezes essa derivada é a resposta de (a).

{% solution() %}
(a) \\(5p + 1 \\cdot (1 - p) = 1 + 4p\\). A derivada é 4.

(b) Para cara, \\(\\ln P = \\ln p\\), e a derivada é \\(1/p\\). Para coroa, \\(\\ln P = \\ln(1 - p)\\), e a derivada é \\(-1/(1 - p)\\).

(c) Cara rende \\(5 \\cdot 4 = 20\\), com chance 0,25. Coroa rende \\(1 \\cdot (-1{,}333) = -1{,}333\\), com chance 0,75. A média é \\(0{,}25 \\cdot 20 + 0{,}75 \\cdot (-1{,}333) = 5 - 1 = 4\\). O prêmio nunca foi derivado.
{% end %}

**8.** A versão da ELBO que vai para o código é a equação (10) do paper do VAE, aqui sem o índice do exemplo:

\\[
\\begin{aligned}
\\mathcal{L} \\simeq {} & \\frac{1}{2} \\sum\_{j=1}^{J} \\left( 1 + \\log \\sigma\_j^2 - \\mu\_j^2 - \\sigma\_j^2 \\right) \\\\
& + \\frac{1}{L} \\sum\_{l=1}^{L} \\log p\_{\\boldsymbol{\\theta}}(\\mathbf{x} \\mid \\mathbf{z}^{(l)})
\\end{aligned}
\\]

com \\(\\mathbf{z}^{(l)} = \\boldsymbol{\\mu} + \\boldsymbol{\\sigma} \\odot \\boldsymbol{\\varepsilon}^{(l)}\\) e \\(\\boldsymbol{\\varepsilon}^{(l)} \\sim \\mathcal{N}(\\mathbf{0}, I)\\). (a) O que contam \\(j\\) e \\(l\\)? (b) A primeira soma é que parcela da loss desta aula, e por que os sinais estão ao contrário? (c) O que fazem o \\(\\odot\\) e o \\(\\boldsymbol{\\varepsilon}^{(l)}\\)? (d) O paper usa \\(L = 1\\), com mini-batches de 100 exemplos. Que aula explica por que um sorteio só já serve, e o que o \\(\\simeq\\) está admitindo?

{% solution() %}
(a) O \\(j\\) percorre os \\(J\\) números de \\(\\mathbf{z}\\). O \\(l\\) percorre os \\(L\\) sorteios de \\(\\mathbf{z}\\).

(b) É a KL até o prior com o sinal trocado: \\(\\tfrac{1}{2}(1 + \\ln \\sigma^2 - \\mu^2 - \\sigma^2) = -\\tfrac{1}{2}(\\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1)\\). O paper maximiza a ELBO, e a loss é a ELBO com sinal de menos.

(c) O \\(\\odot\\) multiplica número por número (aula 17). O \\(\\boldsymbol{\\varepsilon}^{(l)}\\) é um sorteio da normal padrão para cada número de \\(\\mathbf{z}\\), e o \\(I\\) é a identidade da aula 16 no papel de matriz de covariância (aula 28). É a reparametrização.

(d) A aula 30. O treino tira a média sobre um mini-batch em cada passo, e os passos são milhares: estimativas ruidosas que acertam na média bastam. O \\(\\simeq\\) admite que o valor esperado foi trocado por uma média de sorteios.
{% end %}
