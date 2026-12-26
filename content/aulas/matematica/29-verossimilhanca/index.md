+++
title = "Verossimilhança"
description = "Uma moeda deu 7 caras em 10. Que moeda é essa? A mesma pergunta produz o MSE, a cross-entropy e o weight decay."
date = "2026-12-24"
weight = 29
slug = "verossimilhanca"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-likelihood"
math = true
toc = true
+++

# Sete caras em dez

Um amigo aparece com uma moeda meio empenada e jura que ela é honesta. Você joga dez vezes e anota: cara, coroa, cara, cara, coroa, cara, cara, cara, coroa, cara. Sete caras e três coroas.

Dá para desconfiar, mas uma moeda honesta também faz isso de vez em quando. Em vez de acusar, compare candidatas. Cada moeda possível é uma Bernoulli da aula 23, com um número \\(p\\) que diz a probabilidade de sair cara em cada lançamento. Como os lançamentos são independentes, a probabilidade da sequência inteira é o produto: um \\(p\\) para cada cara e um \\(1 - p\\) para cada coroa.

\\[
p \\cdot (1-p) \\cdot p \\cdot p \\cdot (1-p) \\cdot p \\cdot p \\cdot p \\cdot (1-p) \\cdot p = p^7 \\, (1-p)^3
\\]

Três candidatas:

| Moeda | Conta | Probabilidade da sua sequência |
|---|---|---|
| \\(p = 0{,}5\\) | \\(0{,}5^7 \\cdot 0{,}5^3\\) | 0,00098 |
| \\(p = 0{,}7\\) | \\(0{,}7^7 \\cdot 0{,}3^3\\) | 0,00222 |
| \\(p = 0{,}9\\) | \\(0{,}9^7 \\cdot 0{,}1^3\\) | 0,00048 |

Os três números são minúsculos, e isso é normal. Dez lançamentos têm \\(2^{10} = 1.024\\) sequências possíveis, a probabilidade total de 1 se reparte entre todas, e quase todas ficam com uma fatia minúscula. O que interessa é a comparação: a moeda de 0,7 torna os seus dados 2,3 vezes mais prováveis do que a honesta, e 4,6 vezes mais prováveis do que a de 0,9.

{{ result_chart(id="moeda", title="Qual moeda explica melhor os lançamentos", description="Figura interativa: uma fileira de dez lançamentos, com 7 caras e 3 coroas, e a curva que dá a probabilidade dessa sequência para cada valor de p. Com p igual a 0,5, a probabilidade é cerca de 0,00098. O máximo fica em p igual a 0,7, com cerca de 0,0022.") }}

Arraste \\(p\\) e veja o ponto subir e descer pela curva. Depois mude o número de caras e de coroas: o pico acompanha a proporção de caras.

# Os dados ficam, a moeda muda

Na aula 23, a moeda era conhecida e a pergunta era a probabilidade de cada resultado. Aqui a situação se inverteu. Os dados já aconteceram e estão parados na mesa, e o que varia é \\(p\\).

A expressão \\(p^7 (1-p)^3\\), lida como função de \\(p\\) com os dados fixos, se chama **verossimilhança** de \\(p\\). Em inglês, _likelihood_. Uma forma de escrever:

\\[
P(\\text{dados} \\mid p) = p^7 \\, (1-p)^3
\\]

A barra é a da aula 24 e lê-se "dado que": a probabilidade dos dados, se a moeda for a de parâmetro \\(p\\). Alguns livros trocam a barra por ponto e vírgula, \\(P(\\text{dados}; \\, p)\\), para lembrar que \\(p\\) é um botão que você gira, e não um resultado sorteado. Nos papers de ML a barra domina, com \\(\\theta\\) no lugar de \\(p\\) quando há muitos parâmetros: \\(p(x \\mid \\theta)\\), \\(p\_\\theta(x)\\) ou \\(\\mathcal{L}(\\theta)\\). O \\(\\mathcal{L}\\) cursivo também é usado para a loss, e daqui a pouco você vai ver que isso é menos confuso do que parece.

A palavra muda porque a leitura muda. A verossimilhança de 0,7 é 0,00222. Isso **não** quer dizer que a moeda tem 0,222% de chance de ser a de 0,7. O número responde "se a moeda fosse essa, qual a chance de eu ver estes dados?", e não "vendo estes dados, qual a chance de a moeda ser essa?". A aula 24 gastou um exame médico inteiro para mostrar que as duas perguntas têm respostas diferentes.

Há um teste simples. Com a moeda fixa, as probabilidades das 1.024 sequências somam 1. Com os dados fixos, a verossimilhança ao longo de todos os valores de \\(p\\) não soma 1: a área debaixo da curva da figura é \\(1/1.320 \\approx 0{,}00076\\). Quem não tem área 1 não é distribuição (aula 26).

Um detalhe sobre a ordem. Se você tivesse anotado só a contagem, 7 caras em 10, a conta ganharia o fator 120 da binomial, que conta as ordens possíveis. As três linhas da tabela seriam multiplicadas por 120 e dariam 0,117, 0,267 e 0,057. A campeã seria a mesma. Um fator que não depende do parâmetro não muda o lugar do máximo, e esse fato vai ser usado várias vezes nesta aula.

# O log entra de novo

Com 10 lançamentos o produto ficou perto de 0,002. Com 2.000 ele teria mais de 500 zeros depois da vírgula, e o computador arredondaria para zero. É o problema do texto de 400 palavras da aula 4, e a saída é a mesma: tirar o log, que transforma produto em soma.

\\[
\\ell(p) = \\ln\\bigl(p^7 (1-p)^3\\bigr) = 7 \\ln(p) + 3 \\ln(1-p)
\\]

A letra \\(\\ell\\) é um L minúsculo cursivo, e \\(\\ell(p)\\) é a **log-verossimilhança**, ou _log-likelihood_. Para as três candidatas:

| \\(p\\) | \\(7 \\ln(p)\\) | \\(3 \\ln(1-p)\\) | \\(\\ell(p)\\) |
|---|---|---|---|
| 0,5 | −4,85 | −2,08 | −6,93 |
| 0,7 | −2,50 | −3,61 | −6,11 |
| 0,9 | −0,74 | −6,91 | −7,65 |

O log é crescente, então quem ganhava continua ganhando: −6,11 é o maior dos três, por ser o menos negativo. Na figura, troque a escala para o log e confira que o pico não sai do lugar.

Três candidatas é pouco. Para achar a melhor entre todas, use o método da aula 10: derive e iguale a zero. A derivada de \\(\\ln(p)\\) é \\(1/p\\) (aula 8). A de \\(\\ln(1-p)\\) pede a regra da cadeia: \\(\\frac{1}{1-p}\\) vezes a derivada de \\(1 - p\\), que é −1.

\\[
\\ell^{\\prime}(p) = \\frac{7}{p} - \\frac{3}{1-p}
\\]

Agora o zero:

\\[
\\begin{aligned}
\\frac{7}{p} - \\frac{3}{1-p} &= 0 \\\\
\\frac{7}{p} &= \\frac{3}{1-p} && \\text{passe o segundo termo para o outro lado} \\\\
7(1-p) &= 3p && \\text{multiplique os dois lados por } p(1-p) \\\\
7 - 7p &= 3p \\\\
7 &= 10p \\\\
p &= 0{,}7
\\end{aligned}
\\]

A moeda que melhor explica 7 caras em 10 é a que dá cara em 70% das vezes. O resultado é o que o bom senso diria, o que depõe a favor do método. Refazendo a conta com \\(k\\) caras em \\(n\\) lançamentos, o 7 vira \\(k\\), o 3 vira \\(n - k\\), e sai

\\[
\\hat{p} = \\frac{k}{n}
\\]

Lê-se "p chapéu". O chapéu marca um valor estimado a partir dos dados, como o \\(\\hat{y}\\) da aula 2. Esse \\(\\hat{p}\\) é a **estimativa de máxima verossimilhança**, que os papers abreviam como **MLE**, de _maximum likelihood estimation_.

Falta conferir se o ponto é um máximo. A derivada segunda é \\(-\\frac{7}{p^2} - \\frac{3}{(1-p)^2}\\), negativa para qualquer \\(p\\) entre 0 e 1. Pelo teste da aula 10, a curva tem formato de tigela virada em toda parte, e o ponto de derivada zero é o topo.

Uma última troca. Otimizadores minimizam, então o costume é virar o sinal: \\(-\\ell(p)\\) é a **negative log-likelihood**, ou **NLL**. Maximizar \\(\\ell\\) e minimizar \\(-\\ell\\) dão o mesmo \\(p\\). Para a moeda de 0,7, a NLL é 6,11 no total, ou 0,61 por lançamento. Guarde esse formato, "média de menos log da probabilidade". Ele volta daqui a duas seções com um nome que você conhece.

# Um sino em cima dos dados

Você anotou o tempo do ônibus até o trabalho em cinco manhãs: 27, 29, 30, 31 e 33 minutos. Os dados são inventados. Suponha que esses tempos venham de uma normal (aula 27). Qual delas? Agora há dois parâmetros para escolher, a média \\(\\mu\\) e o desvio padrão \\(\\sigma\\).

Um tempo exato, como 27 minutos cravados, tem probabilidade zero em uma distribuição contínua (aula 26). O que a normal oferece é a densidade \\(p(x)\\), a altura da curva em \\(x\\). A probabilidade de cair em uma janelinha de largura \\(\\Delta\\) em volta de \\(x\\) é aproximadamente \\(p(x) \\cdot \\Delta\\). A largura da janela é a mesma para todas as candidatas, então é mais um fator que não depende do parâmetro. A verossimilhança usa as alturas.

Comece com um chute: \\(\\mu = 28\\) e \\(\\sigma = 2\\). As alturas do sino nos cinco pontos são 0,176, 0,176, 0,121, 0,065 e 0,009. O produto, feito com as alturas antes do arredondamento, é 0,0000021, ou \\(2{,}1 \\times 10^{-6}\\), e a soma dos logs é −13,06. O dado de 33 minutos ficou na cauda, com altura 0,009, e derrubou o produto sozinho.

{{ result_chart(id="sino-nos-dados", title="Uma curva normal ajustada a cinco dados", description="Figura interativa: cinco tempos de ônibus marcados sobre um eixo e uma curva normal que muda de lugar e de largura com a média e o desvio padrão. Com média 28 e desvio 2, a soma dos logs das alturas é −13,06. O máximo, −10,56, fica em média 30 e desvio 2.") }}

Mexa nos dois controles até não conseguir melhorar. Você vai parar perto de \\(\\mu = 30\\) e \\(\\sigma = 2\\), com −10,56. Para ver de onde saem esses números, tire o log da densidade da normal:

\\[
\\begin{aligned}
p(x \\mid \\mu, \\sigma) &= \\frac{1}{\\sigma \\sqrt{2\\pi}} \\; e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\\\
\\ln p(x \\mid \\mu, \\sigma) &= -\\ln(\\sigma) - \\tfrac{1}{2} \\ln(2\\pi) - \\frac{(x-\\mu)^2}{2\\sigma^2}
\\end{aligned}
\\]

A divisão virou subtração de logs, e \\(\\ln(e^{\\text{algo}})\\) devolveu o algo. O último termo é uma parábola em \\(x\\), a que a aula 27 prometeu. Somando sobre os \\(n\\) dados:

\\[
\\ell(\\mu, \\sigma) = -n \\ln(\\sigma) - \\frac{n}{2} \\ln(2\\pi) - \\frac{1}{2\\sigma^2} \\sum\_{i=1}^{n} (x\_i - \\mu)^2
\\]

Só o último termo tem \\(\\mu\\), e ele entra com sinal de menos. Maximizar \\(\\ell\\) em \\(\\mu\\) é minimizar a soma dos quadrados das distâncias. Derive essa soma em relação a \\(\\mu\\) e iguale a zero:

\\[
\\begin{aligned}
-2 \\sum\_{i=1}^{n} (x\_i - \\mu) &= 0 \\\\
\\sum\_{i=1}^{n} x\_i - n\\mu &= 0 && \\text{a soma de } n \\text{ cópias de } \\mu \\text{ é } n\\mu \\\\
\\hat{\\mu} &= \\frac{1}{n} \\sum\_{i=1}^{n} x\_i
\\end{aligned}
\\]

É a média. A conta que você faz desde a aula 5 é a estimativa de máxima verossimilhança do centro de uma normal. Nos dados do ônibus, \\(150 / 5 = 30\\).

Para \\(\\sigma\\), chame a soma dos quadrados de \\(S\\) e derive \\(\\ell\\) em relação a \\(\\sigma\\). O termo \\(-n \\ln(\\sigma)\\) dá \\(-n/\\sigma\\). O termo \\(-\\frac{S}{2} \\sigma^{-2}\\) dá \\(S \\sigma^{-3}\\), pela regra do expoente.

\\[
\\begin{aligned}
-\\frac{n}{\\sigma} + \\frac{S}{\\sigma^3} &= 0 \\\\
\\frac{S}{\\sigma^3} &= \\frac{n}{\\sigma} \\\\
\\hat{\\sigma}^2 &= \\frac{S}{n} = \\frac{1}{n} \\sum\_{i=1}^{n} (x\_i - \\hat{\\mu})^2 && \\text{multiplique os dois lados por } \\sigma^3 / n
\\end{aligned}
\\]

É a variância da aula 25. Nos dados, as distâncias até 30 são −3, −1, 0, 1 e 3, os quadrados somam 20, e \\(20 / 5 = 4\\). Logo \\(\\hat{\\sigma} = 2\\). A divisão é por \\(n\\). Muitos programas dividem por \\(n - 1\\), e a aula 30 explica por quê.

Os dois termos com \\(\\sigma\\) puxam para lados opostos. Um sino largo demais é baixo em toda parte: com \\(\\mu = 30\\) e \\(\\sigma = 4\\), a soma cai para −12,15. Um sino estreito demais deixa dados na cauda: com \\(\\sigma = 1\\), cai para −14,59.

{{ lesson_video(name="achar-o-sino", title="Animação: um sino desliza sobre cinco dados enquanto a soma dos logs das alturas é desenhada embaixo, com o máximo na média", caption="O sino passeia por cima dos dados com a largura fixa em 2. Embaixo, a soma dos logs das alturas para cada posição do centro. A curva de baixo é uma parábola, e o topo dela fica na média dos dados.") }}

# De onde vem o MSE

Volte aos aluguéis das aulas 2 e 11: seis apartamentos de 30 a 80 m² e a reta \\(\\hat{y} = 28x + 460\\). Desde a aula 2 o erro é elevado ao quadrado, com duas justificativas práticas: erro grande pesa mais e a derivada sai fácil. Existe uma terceira, que liga o quadrado a uma suposição sobre o ruído.

Suponha que cada aluguel seja a reta mais um ruído normal, no formato da aula 28:

\\[
y\_i = w x\_i + b + \\sigma \\, \\varepsilon\_i \\qquad\\qquad \\varepsilon\_i \\sim \\mathcal{N}(0, 1)
\\]

Os ruídos são independentes entre si, e o \\(\\sigma\\) é o mesmo para todos os apartamentos. Dito de outro jeito, \\(y\_i\\) vem de um sino centrado na reta, \\(\\mathcal{N}(w x\_i + b, \\, \\sigma^2)\\). A log-verossimilhança é a da seção anterior, com \\(w x\_i + b\\) no lugar de \\(\\mu\\):

\\[
\\ell(w, b) = -n \\ln(\\sigma) - \\frac{n}{2} \\ln(2\\pi) - \\frac{1}{2\\sigma^2} \\sum\_{i=1}^{n} \\bigl(y\_i - (w x\_i + b)\\bigr)^2
\\]

Os dois primeiros termos não têm \\(w\\) nem \\(b\\). O terceiro é a soma dos erros ao quadrado, multiplicada por um número negativo. Maximizar \\(\\ell\\) em \\(w\\) e \\(b\\) é minimizar essa soma, e dividir por \\(n\\) para chegar ao MSE não muda o lugar do mínimo. **A reta de mínimos quadrados da aula 11 é a estimativa de máxima verossimilhança quando o ruído é normal.**

O \\(\\sigma\\) também sai dos dados, pela conta da seção anterior: \\(\\hat{\\sigma}^2\\) é a média dos erros ao quadrado, ou seja, o próprio MSE. Para a reta \\(28x + 460\\), \\(\\hat{\\sigma} = \\sqrt{7.167} \\approx 84{,}7\\) reais. O "erro típico de uns R$ 85" da aula 2 era o desvio padrão estimado do ruído.

```python
import numpy as np

areas = np.array([30, 40, 50, 60, 70, 80])
rents = np.array([1300, 1500, 1950, 2100, 2550, 2600])

def log_likelihood(w, b, sigma):
    errors = rents - (w * areas + b)
    return np.sum(-np.log(sigma) - 0.5 * np.log(2 * np.pi) - errors**2 / (2 * sigma**2))

print(log_likelihood(30, 400, 84.66))  # -36.6799...
print(log_likelihood(28, 460, 84.66))  # -35.1452...
print(np.sqrt(np.mean((rents - (28 * areas + 460)) ** 2)))  # 84.6561...
```

A reta de MSE menor tem log-verossimilhança maior, como a conta previa.

Isso não prova que o ruído dos aluguéis é normal, nem que o MSE é a loss correta. Mostra que, se o ruído for normal e tiver o mesmo tamanho em toda parte, minimizar o MSE é maximizar a verossimilhança.

Há outro motivo para usar o MSE, que não depende do sino: ele leva o palpite para a média. Se \\(y\\) vale 1 com chance 0,8 e 0 com chance 0,2, o palpite de menor erro quadrático esperado é 0,8. O erro esperado ali é 0,16, e em 0,7 ou em 0,9 é 0,17.

Com outliers, os pontos muito distantes dos demais, a hipótese do ruído normal é ruim. A normal dá densidade quase nula a erros enormes, e o ajuste se desdobra para evitá-los, como a média que corre atrás do milionário na aula 5. Trocando o sino pela distribuição de Laplace, com densidade proporcional a \\(e^{-\\lvert \\text{erro} \\rvert / s}\\), a mesma conta produz a soma dos erros absolutos, o MAE, que tolera melhor um ponto fora da curva.

# De onde vem a cross-entropy

Um classificador recebe três fotos. À classe certa de cada uma ele deu probabilidade 0,7, 0,4 e 0,9. Tratando as fotos como independentes, a verossimilhança dos rótulos é o produto:

\\[
0{,}7 \\cdot 0{,}4 \\cdot 0{,}9 = 0{,}252
\\]

A log-verossimilhança é \\(\\ln(0{,}7) + \\ln(0{,}4) + \\ln(0{,}9) \\approx -1{,}378\\). Vire o sinal e divida por 3: 0,459.

É a cross-entropy da aula 5, a média de menos log da probabilidade da classe certa. Lá ela foi apresentada como uma loss que pune a confiança errada. Agora ela tem origem: é a NLL por exemplo de um modelo que trata cada rótulo como sorteado de uma categórica (aula 23), com as probabilidades que saem da softmax.

\\[
\\text{NLL média} = -\\frac{1}{n} \\sum\_{i=1}^{n} \\ln p\_\\theta(y\_i \\mid x\_i)
\\]

Aqui \\(p\_\\theta(y\_i \\mid x\_i)\\) é a probabilidade que o modelo de parâmetros \\(\\theta\\) dá ao rótulo certo \\(y\_i\\) quando recebe a entrada \\(x\_i\\).

```python
import numpy as np

p_right = np.array([0.7, 0.4, 0.9])  # probability given to the right class
print(np.prod(p_right))  # 0.252
print(-np.mean(np.log(p_right)))  # 0.4594...
```

A moeda é o caso de duas classes. Escreva \\(y = 1\\) para cara e \\(y = 0\\) para coroa. A NLL de um lançamento é

\\[
-\\bigl[\\, y \\ln(p) + (1 - y) \\ln(1 - p) \\,\\bigr]
\\]

Com \\(y = 1\\) sobra \\(-\\ln(p)\\), e com \\(y = 0\\) sobra \\(-\\ln(1-p)\\). O nome dessa expressão nos frameworks é **binary cross-entropy**, e a média dela nos dez lançamentos, com \\(p = 0{,}7\\), é o 0,61 que você guardou.

Um modelo de linguagem faz a mesma coisa com tokens. Pela regra do produto da aula 24, a probabilidade de um texto é o produto das probabilidades de cada token dados os anteriores, e o log transforma isso em soma:

\\[
\\ln p\_\\theta(\\text{texto}) = \\sum\_{t} \\ln p\_\\theta(w\_t \\mid w\_1, \\ldots, w\_{t-1})
\\]

Treinar o modelo é ajustar \\(\\theta\\) para aumentar essa soma no texto de treino. Quando um paper diz "we maximize the log-likelihood of the data" ou "we minimize the negative log-likelihood", é essa a conta.

| Hipótese sobre os dados | Loss que sai da conta |
|---|---|
| ruído normal em volta da previsão | MSE |
| ruído de Laplace em volta da previsão | MAE |
| rótulo sorteado de uma Bernoulli | binary cross-entropy |
| rótulo sorteado de uma categórica | cross-entropy |

Por isso o mesmo \\(\\mathcal{L}\\) serve para "likelihood" e para "loss" sem que ninguém reclame: em boa parte dos papers, a loss é a verossimilhança com log e sinal trocado.

# Três caras em três

Outra moeda, três lançamentos, três caras. A máxima verossimilhança responde \\(\\hat{p} = 3/3 = 1\\): uma moeda que nunca dá coroa. Com \\(p = 1\\), a probabilidade dos dados é \\(1^3 = 1\\), e nenhuma outra candidata alcança esse valor. Você não apostaria o salário nessa conclusão.

O método fez o que foi pedido. Ele só enxerga os dados e, com três lançamentos, enxerga pouco. Em um modelo de linguagem feito de contagens, o mesmo defeito daria probabilidade zero a toda palavra que não apareceu no treino. Em uma rede com milhões de parâmetros, ele aparece como um modelo que decora os exemplos de treino em vez de aprender o padrão, o que se chama **overfitting**.

Falta à conta o que você já sabia antes de jogar: moedas costumam ficar perto de 0,5. A regra de Bayes da aula 24 diz como juntar as duas coisas.

\\[
p(\\theta \\mid \\text{dados}) \\; \\propto \\; p(\\text{dados} \\mid \\theta) \\cdot p(\\theta)
\\]

O símbolo \\(\\propto\\) lê-se "é proporcional a": igual, a menos de um fator que não depende de \\(\\theta\\). O fator omitido é a divisão por \\(P(\\text{dados})\\), que só acerta a área para 1. O \\(p(\\theta)\\) é o **prior**, o que você acreditava antes dos dados. O \\(p(\\theta \\mid \\text{dados})\\) é o **posterior**, e esse sim é uma distribuição sobre o parâmetro. No meio está a verossimilhança.

Para a moeda, um prior conveniente é fingir que, antes de jogar, você já tinha visto \\(a\\) caras e \\(a\\) coroas:

\\[
\\text{prior}(p) \\; \\propto \\; p^{a} \\, (1-p)^{a}
\\]

Com \\(a = 1\\) é um morro suave com o pico em 0,5, e quanto maior o \\(a\\), mais estreito o morro. Multiplique pela verossimilhança de \\(k\\) caras em \\(n\\) lançamentos:

\\[
p^{k} (1-p)^{n-k} \\cdot p^{a} (1-p)^{a} = p^{k+a} \\, (1-p)^{n-k+a}
\\]

Tem a cara da verossimilhança de uma moeda com \\(k + a\\) caras em \\(n + 2a\\) lançamentos, e o máximo dessa você já sabe achar:

\\[
\\hat{p}\_{\\text{MAP}} = \\frac{k + a}{n + 2a}
\\]

A sigla vem de _maximum a posteriori_: o ponto mais alto do posterior. Para 3 caras em 3 com \\(a = 1\\), sai \\((3+1)/(3+2) = 0{,}8\\). A conta continua desconfiada da moeda, mas parou de jurar que ela nunca dá coroa. Somar 1 a cada contagem é o que os modelos de linguagem por contagem chamam de _add-one smoothing_.

{{ result_chart(id="prior", title="O prior segura a estimativa quando os dados são poucos", description="Figura interativa: três curvas sobre os valores de p, a verossimilhança, o prior e o posterior, cada uma desenhada em relação ao próprio pico. Com 3 caras em 3 e um prior que vale 1 cara e 1 coroa imaginárias, a máxima verossimilhança fica em p igual a 1 e a MAP em 0,8.") }}

Troque os dados na figura. Com 7 caras em 10, a MAP é \\(8/12 \\approx 0{,}667\\). Com 70 em 100, é \\(71/102 \\approx 0{,}696\\), quase o 0,7 da máxima verossimilhança. O prior pesa quando os dados são poucos e some quando são muitos.

# De onde vem o weight decay

Troque a moeda pelos pesos de uma rede. Um prior comum diz que, antes de ver os dados, cada peso \\(w\_j\\) vem de uma normal centrada em zero, \\(\\mathcal{N}(0, \\tau^2)\\), independente dos outros. A letra \\(\\tau\\) é o tau grego. Pesos pequenos são plausíveis e pesos enormes precisam de justificativa. Pelo log da densidade normal, o log do prior é

\\[
\\ln p(w) = -\\frac{1}{2\\tau^2} \\sum\_{j} w\_j^2 + \\text{constante}
\\]

Some com a log-verossimilhança da regressão com ruído normal, com \\(\\sigma\\) e \\(\\tau\\) fixos. O log do posterior fica

\\[
-\\frac{1}{2\\sigma^2} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2 \\; - \\; \\frac{1}{2\\tau^2} \\sum\_{j} w\_j^2 \\; + \\; \\text{constante}
\\]

Maximizar isso é minimizar a mesma expressão com os sinais trocados. Multiplique tudo por \\(2\\sigma^2 / n\\), que é positivo e não muda o lugar do mínimo:

\\[
\\underbrace{\\frac{1}{n} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2}\_{\\text{MSE}} \\; + \\; \\lambda \\sum\_{j} w\_j^2 \\qquad \\text{com} \\qquad \\lambda = \\frac{\\sigma^2}{n \\tau^2}
\\]

É a regularização L2 do exercício 8 da aula 5, que lá apareceu sem explicação. O \\(\\lambda\\) agora tem leitura. Um prior estreito, de \\(\\tau\\) pequeno, dá \\(\\lambda\\) grande e puxa os pesos com força para zero. Mais dados, \\(n\\) grande, dão \\(\\lambda\\) pequeno, como na moeda.

A derivada da penalidade em relação a um peso \\(w\\) é \\(2\\lambda w\\). Um passo de gradient descent fica:

\\[
\\begin{aligned}
w\_{\\text{novo}} &= w - \\eta \\Bigl( \\frac{\\partial \\, \\text{MSE}}{\\partial w} + 2\\lambda w \\Bigr) \\\\
&= (1 - 2\\eta\\lambda) \\, w - \\eta \\, \\frac{\\partial \\, \\text{MSE}}{\\partial w} && \\text{junte os dois termos com } w
\\end{aligned}
\\]

Antes do passo de sempre, o peso é multiplicado por um número um pouco menor que 1. Daí o nome **weight decay**: a cada passo, os pesos decaem um pouco.

No SGD, penalidade L2 e weight decay são a mesma conta, como acabou de aparecer. No Adam, não. Ele ajusta o passo de cada parâmetro com um histórico das derivadas (aula 10), e o termo \\(2\\lambda w\\), por estar dentro da derivada, passa pelo mesmo ajuste. O resultado é que pesos com histórico de gradientes grandes encolhem menos do que os outros. Loshchilov e Hutter (2019, "Decoupled Weight Decay Regularization", ICLR) propõem aplicar o encolhimento direto no peso, fora desse ajuste. O otimizador que faz isso é o AdamW. Por isso `weight_decay=0.01` tem efeitos diferentes no `Adam` e no `AdamW` do PyTorch. Nos dois, o número que se passa em `weight_decay` corresponde ao \\(2\\lambda\\) desta aula, porque a biblioteca multiplica `weight_decay` por \\(w\\) sem o 2.

# Onde as pessoas tropeçam

O erro mais comum é ler a verossimilhança como probabilidade do parâmetro. \\(P(\\text{dados} \\mid p)\\) diz o quanto cada moeda explica os dados, e a curva não tem área 1. A probabilidade de cada valor do parâmetro é o posterior, que só existe depois que alguém escolhe um prior.

O segundo é comparar log-verossimilhanças de conjuntos de tamanhos diferentes. A mesma moeda de 0,7 tem \\(\\ell = -6{,}11\\) em 10 lançamentos e −61,1 em 100, sem ter piorado. Divida pelo número de exemplos antes de comparar. E não estranhe um valor positivo quando houver densidades na conta: densidade pode passar de 1 (aula 26), e o log dela fica acima de zero.

O terceiro é o sinal. Log-verossimilhança se maximiza, NLL se minimiza. Uma tabela de paper que relata "log-likelihood" quer números maiores, e uma que relata "NLL" quer menores. Confira o cabeçalho antes de decidir quem ganhou.

O último é esquecer que o prior é uma escolha. Mexa no \\(a\\) da última figura e a resposta muda. Além disso, a máxima verossimilhança e a MAP devolvem um ponto só, sem dizer o quanto confiar nele: 7 caras em 10 e 700 em 1.000 dão o mesmo \\(\\hat{p} = 0{,}7\\). Medir essa diferença é o assunto da aula 30.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| verossimilhança (_likelihood_) | probabilidade, ou densidade, dos dados, lida como função do parâmetro |
| \\(P(\\text{dados} \\mid \\theta)\\), \\(p\_\\theta(x)\\), \\(\\mathcal{L}(\\theta)\\) | formas de escrever a verossimilhança |
| \\(\\ell(\\theta)\\) | log-verossimilhança: a soma dos logs |
| \\(\\hat{p}\\), \\(\\hat{\\mu}\\), \\(\\hat{\\sigma}\\) | chapéu: valor estimado a partir dos dados |
| MLE | estimativa de máxima verossimilhança: o parâmetro que torna os dados mais prováveis |
| \\(\\hat{p} = k/n\\) | MLE da moeda com \\(k\\) caras em \\(n\\) lançamentos |
| \\(\\hat{\\mu} = \\bar{x}\\) e \\(\\hat{\\sigma}^2 = \\frac{1}{n} \\sum\_i (x\_i - \\bar{x})^2\\) | MLE da normal: a média e a variância dos dados |
| NLL | negative log-likelihood, \\(-\\ell\\): a loss que se minimiza |
| ruído normal → MSE | mínimos quadrados é máxima verossimilhança com ruído normal |
| categórica → cross-entropy | a cross-entropy é a NLL média de um classificador |
| \\(\\propto\\) | proporcional a: igual, a menos de um fator constante |
| prior \\(p(\\theta)\\) | o que se supõe sobre o parâmetro antes dos dados |
| posterior \\(p(\\theta \\mid \\text{dados})\\) | distribuição do parâmetro depois dos dados: verossimilhança vezes prior, com a área acertada para 1 |
| MAP | o ponto mais alto do posterior |
| \\(\\lambda \\sum\_j w\_j^2\\) | regularização L2: o que sobra de um prior normal nos pesos, com \\(\\lambda = \\sigma^2 / (n\\tau^2)\\) |
| weight decay | multiplicar cada peso por \\(1 - 2\\eta\\lambda\\) a cada passo |

# Exercícios

**1.** Uma moeda deu 2 caras em 5 lançamentos. Calcule a probabilidade da sequência para \\(p = 0{,}2\\), \\(p = 0{,}4\\) e \\(p = 0{,}6\\). Qual candidata ganha?

{% solution() %}
A expressão é \\(p^2 (1-p)^3\\).

- \\(p = 0{,}2\\): \\(0{,}04 \\cdot 0{,}512 = 0{,}02048\\)
- \\(p = 0{,}4\\): \\(0{,}16 \\cdot 0{,}216 = 0{,}03456\\)
- \\(p = 0{,}6\\): \\(0{,}36 \\cdot 0{,}064 = 0{,}02304\\)

Ganha a de 0,4, que é a proporção de caras, \\(2/5\\).
{% end %}

**2.** Para os dados do exercício 1, escreva a log-verossimilhança, derive e ache \\(\\hat{p}\\) sem usar a fórmula pronta.

{% solution() %}
\\[
\\begin{aligned}
\\ell(p) &= 2 \\ln(p) + 3 \\ln(1-p) \\\\
\\ell^{\\prime}(p) &= \\frac{2}{p} - \\frac{3}{1-p} = 0 \\\\
2(1-p) &= 3p \\\\
2 &= 5p \\\\
\\hat{p} &= 0{,}4
\\end{aligned}
\\]
{% end %}

**3.** Quatro medidas: 4, 6, 8 e 10. Supondo uma normal, ache \\(\\hat{\\mu}\\) e \\(\\hat{\\sigma}\\) de máxima verossimilhança.

{% solution() %}
A média é \\((4 + 6 + 8 + 10)/4 = 7\\), então \\(\\hat{\\mu} = 7\\).

As distâncias até 7 são −3, −1, 1 e 3. Os quadrados somam \\(9 + 1 + 1 + 9 = 20\\), e \\(\\hat{\\sigma}^2 = 20/4 = 5\\). Logo \\(\\hat{\\sigma} = \\sqrt{5} \\approx 2{,}24\\).
{% end %}

**4.** Um classificador deu à classe certa de quatro exemplos as probabilidades 0,9, 0,6, 0,5 e 0,2. Calcule a verossimilhança, a NLL total e a NLL média. Qual exemplo mais pesa na loss?

{% solution() %}
A verossimilhança é \\(0{,}9 \\cdot 0{,}6 \\cdot 0{,}5 \\cdot 0{,}2 = 0{,}054\\).

Os valores de \\(-\\ln\\) são 0,105, 0,511, 0,693 e 1,609. A NLL total é cerca de 2,919, e a média é \\(2{,}919 / 4 \\approx 0{,}730\\).

O exemplo de probabilidade 0,2 responde por 1,609, mais da metade do total. A loss gasta a maior parte da atenção no exemplo em que o modelo mais errou.
{% end %}

**5.** Uma moeda deu 9 caras em 10. Ache a estimativa de máxima verossimilhança e a MAP com \\(a = 1\\) e com \\(a = 5\\). Depois faça o mesmo para uma moeda que deu 0 caras em 2, só com \\(a = 1\\).

{% solution() %}
Para 9 em 10: a MLE é \\(9/10 = 0{,}9\\). Com \\(a = 1\\), a MAP é \\(10/12 \\approx 0{,}833\\). Com \\(a = 5\\), é \\(14/20 = 0{,}7\\). Quanto mais forte o prior, mais a estimativa é puxada para 0,5.

Para 0 em 2: a MLE é 0, uma moeda que nunca dá cara. A MAP é \\((0 + 1)/(2 + 2) = 0{,}25\\).
{% end %}

**6.** Um modelo de um peso só, \\(\\hat{y} = wx\\), e dois pontos: \\((1, 2)\\) e \\((2, 5)\\). Minimize \\(\\sum\_i (y\_i - w x\_i)^2 + \\lambda w^2\\) derivando em relação a \\(w\\). A soma aqui não está dividida por \\(n\\). Com o MSE no lugar dela, o mesmo \\(\\lambda\\) pesaria \\(n\\) vezes mais. Calcule \\(w\\) para \\(\\lambda = 0\\), \\(\\lambda = 1\\) e \\(\\lambda = 5\\).

{% solution() %}
\\[
\\begin{aligned}
-2 \\sum\_i x\_i (y\_i - w x\_i) + 2\\lambda w &= 0 \\\\
w \\Bigl( \\sum\_i x\_i^2 + \\lambda \\Bigr) &= \\sum\_i x\_i y\_i \\\\
w &= \\frac{\\sum\_i x\_i y\_i}{\\sum\_i x\_i^2 + \\lambda}
\\end{aligned}
\\]

Aqui \\(\\sum x\_i y\_i = 2 + 10 = 12\\) e \\(\\sum x\_i^2 = 1 + 4 = 5\\).

- \\(\\lambda = 0\\): \\(12/5 = 2{,}4\\)
- \\(\\lambda = 1\\): \\(12/6 = 2\\)
- \\(\\lambda = 5\\): \\(12/10 = 1{,}2\\)

O \\(\\lambda\\) entra no denominador e encolhe o peso em direção a zero.
{% end %}

**7.** Com \\(\\eta = 0{,}1\\) e \\(\\lambda = 0{,}01\\), por quanto o weight decay multiplica um peso a cada passo? Se a derivada do MSE fosse sempre zero, quanto sobraria do peso depois de 1.000 passos?

{% solution() %}
O fator é \\(1 - 2 \\cdot 0{,}1 \\cdot 0{,}01 = 0{,}998\\).

Depois de 1.000 passos sobra \\(0{,}998^{1.000} \\approx 0{,}135\\) do valor inicial, uns 13,5%. Um peso que os dados não defendem some aos poucos.
{% end %}

**8.** Duas moedas: uma deu 7 caras em 10, e a outra, 700 em 1.000. As duas têm \\(\\hat{p} = 0{,}7\\). Calcule \\(\\ell(0{,}7) - \\ell(0{,}5)\\) para cada uma. O que essa diferença diz que \\(\\hat{p}\\) não diz?

{% solution() %}
Para 7 em 10, pela tabela da aula: \\(-6{,}11 - (-6{,}93) = 0{,}82\\). Os dados são \\(e^{0{,}82} \\approx 2{,}3\\) vezes mais prováveis com a moeda de 0,7 do que com a honesta.

Para 700 em 1.000, todos os termos são multiplicados por 100, e a diferença é cerca de 82,3. A razão é \\(e^{82{,}3}\\), um número de 36 algarismos.

Com 10 lançamentos, a moeda honesta continua sendo uma explicação aceitável. Com 1.000, ela está descartada. A estimativa é a mesma, mas a curva de verossimilhança ficou muito mais estreita em volta dela. A aula 30 mede essa largura.
{% end %}
