+++
title = "Somar ruído"
description = "Como somar ruído do tamanho certo, por que mil passos cabem em um só e o que isso tem a ver com gerar imagens."
date = "2026-12-24"
weight = 28
slug = "somar-ruido"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-noise"
math = true
toc = true
+++

# Uma foto no escuro

Você fotografa a Lua com o celular. De dia, a foto sairia limpa. À noite ela sai granulada, com um chuvisco por cima de tudo. Chega pouca luz ao sensor, e cada pixel registra o brilho certo mais um erro que muda a cada foto.

Pegue um pixel que deveria valer 150, na escala de 0 a 255, e suponha que o erro do sensor tenha desvio padrão 3 (números inventados). O pixel pode sair 156, 147 ou 151,5.

Quem projeta câmeras trabalha para tirar esse ruído. Os modelos de difusão, que geram imagens, fazem o contrário durante o treino: somam ruído de propósito, um pouco por passo, até a foto sumir no chuvisco. Depois uma rede aprende a desfazer o estrago. Esta aula ensina a somar ruído do tamanho certo. No fim dela, você lê as equações de ida de um paper de difusão.

# Ruído com fórmula

A aula 27 mostrou como fabricar qualquer normal a partir da normal padrão: \\(X = \\mu + \\sigma Z\\). Os papers escrevem a mesma linha com outras letras:

\\[
x = \\mu + \\sigma \\, \\varepsilon \\qquad\\qquad \\varepsilon \\sim \\mathcal{N}(0, 1)
\\]

O \\(\\varepsilon\\) é a letra grega épsilon, que alguns papers desenham como \\(\\epsilon\\). Ele é o ruído puro, de média 0 e desvio padrão 1. No pixel, \\(\\mu = 150\\) e \\(\\sigma = 3\\):

| \\(\\varepsilon\\) sorteado | 2 | −1 | 0,5 |
|---|---|---|---|
| \\(x = 150 + 3\\varepsilon\\) | 156 | 147 | 151,5 |

O resultado é o mesmo de sortear direto de \\(\\mathcal{N}(150, 9)\\). O que muda é o lugar do acaso. Nesta forma ele está todo em \\(\\varepsilon\\), que não sabe nada de \\(\\mu\\) nem de \\(\\sigma\\). O resto é uma multiplicação e uma soma. Escrever um sorteio assim chama-se **reparametrização**.

{{ result_chart(id="reparam", title="O mesmo ruído, outra média e outro desvio", description="Figura interativa: em cima, onze sorteios de épsilon na normal padrão; embaixo, os mesmos sorteios levados a x igual a mi mais sigma vezes épsilon. Com média 150 e desvio padrão 3, o épsilon 2 vira x = 156. Mudar a média desloca todos os x juntos, e mudar o desvio padrão afasta cada x da média na proporção do seu épsilon.") }}

Os pontos de cima são os sorteios de \\(\\varepsilon\\), e não saem do lugar. Mude \\(\\mu\\): todos os \\(x\\) andam juntos, a mesma distância. Mude \\(\\sigma\\): cada \\(x\\) se afasta de \\(\\mu\\) ou volta para ele, e quem tem o \\(\\varepsilon\\) maior anda mais. Um ponto com \\(\\varepsilon = 0\\) ficaria parado.

## Por onde o gradiente passa

Na aula 27, um modelo devolvia \\(\\mu\\) e \\(\\sigma\\). Suponha agora que o treino sorteie um \\(x\\) com esses dois números e só depois calcule a loss, a partir de \\(x\\). Para ajustar os pesos, o backpropagation da aula 12 precisa atravessar o sorteio e chegar a \\(\\mu\\) e \\(\\sigma\\). Um sorteio comum não deixa: `rng.normal(150, 3)` devolve 156 e não diz quanto esse 156 mudaria se \\(\\mu\\) fosse 150,1.

A forma reparametrizada diz. Com \\(\\varepsilon\\) parado, \\(x = \\mu + \\sigma\\varepsilon\\) é uma função comum de \\(\\mu\\) e \\(\\sigma\\), com as derivadas parciais da aula 11:

\\[
\\frac{\\partial x}{\\partial \\mu} = 1 \\qquad\\qquad \\frac{\\partial x}{\\partial \\sigma} = \\varepsilon
\\]

Um exemplo. O alvo é 160 e a loss é \\(L = (x - 160)^2\\). O sorteio deu \\(\\varepsilon = 2\\), então \\(x = 156\\) e \\(L = (-4)^2 = 16\\). A derivada da loss em relação a \\(x\\) é \\(2(x - 160) = -8\\). A regra da cadeia da aula 9 leva esse −8 para trás:

\\[
\\frac{\\partial L}{\\partial \\mu} = -8 \\cdot 1 = -8 \\qquad\\qquad \\frac{\\partial L}{\\partial \\sigma} = -8 \\cdot 2 = -16
\\]

Confira com um empurrãozinho. Com \\(\\mu = 150{,}1\\), o \\(x\\) vira 156,1 e a loss vira \\(3{,}9^2 = 15{,}21\\): caiu 0,79, perto de \\(8 \\cdot 0{,}1\\). Com \\(\\sigma = 3{,}1\\), o \\(x\\) vira 156,2 e a loss vira \\(3{,}8^2 = 14{,}44\\): caiu 1,56, perto de \\(16 \\cdot 0{,}1\\).

A ideia ficou conhecida com Kingma e Welling (2014, "Auto-Encoding Variational Bayes", ICLR). O modelo para o qual ela foi criada aparece na aula 33.

# Dois ruídos seguidos

A foto granulada vai para um aplicativo de mensagens, que a comprime. A compressão erra cada pixel mais um pouco. É um segundo ruído, independente do primeiro, com desvio padrão 4 (inventado também). O pixel chega assim:

\\[
x = 150 + 3\\varepsilon\_1 + 4\\varepsilon\_2
\\]

Os dois épsilons são sorteios independentes da normal padrão. Qual é o desvio padrão do erro total?

Pela aula 25, multiplicar uma variável por 3 multiplica a variância por 9. Então \\(3\\varepsilon\_1\\) tem variância 9 e \\(4\\varepsilon\_2\\) tem variância 16. Pela aula 27, a soma de duas normais independentes é normal, e as variâncias somam: \\(9 + 16 = 25\\). O desvio padrão é \\(\\sqrt{25} = 5\\), e não 7.

É a conta de Pitágoras da aula 13, em que o vetor \\((3; \\; 4)\\) media 5. Para o erro total chegar a 7, os dois ruídos teriam de errar sempre para o mesmo lado. Como são independentes, muitas vezes um desfaz parte do outro.

Dois sorteios podem então ser trocados por um:

\\[
3\\varepsilon\_1 + 4\\varepsilon\_2 \\quad \\text{tem a mesma distribuição que} \\quad 5\\varepsilon
\\]

Em geral, \\(a\\varepsilon\_1 + b\\varepsilon\_2\\) tem a mesma distribuição que \\(\\sqrt{a^2 + b^2} \\; \\varepsilon\\). Guarde isso. A conta da difusão, mais adiante, é essa troca feita mil vezes.

# Ruído em duas dimensões

Uma imagem tem muitos pixels, e o ruído dela é um vetor, com um número por pixel. Comece com dois pixels.

## A nuvem redonda

Sorteie \\(\\varepsilon\_1\\) e \\(\\varepsilon\_2\\), independentes, e junte os dois no vetor \\(\\boldsymbol{\\varepsilon} = (\\varepsilon\_1; \\; \\varepsilon\_2)\\). Cada sorteio é um ponto no plano, e muitos sorteios formam uma nuvem redonda, mais densa no meio. Escreve-se

\\[
\\boldsymbol{\\varepsilon} \\sim \\mathcal{N}(\\mathbf{0}, I)
\\]

O \\(\\mathbf{0}\\) é o vetor das médias, \\((0; \\; 0)\\). O \\(I\\) é a matriz identidade da aula 16, que aqui trabalha como matriz de covariância: na diagonal ficam as variâncias, 1 e 1, e fora dela as covariâncias, 0 e 0. A aula 25 chamou essa matriz de \\(\\Sigma\\), o sigma maiúsculo. É a letra do somatório, usada como nome de matriz.

## A nuvem inclinada

Em uma foto de verdade, pixels vizinhos se parecem: se um é claro, o outro tende a ser claro. Suponha dois pixels vizinhos, já padronizados, cada um com variância 1, e com correlação 0,6 (inventada). A matriz de covariância é

\\[
\\Sigma = \\begin{bmatrix} 1 & 0{,}6 \\\\ 0{,}6 & 1 \\end{bmatrix}
\\]

Para fabricar essa nuvem a partir do ruído puro, o \\(\\sigma\\) da reparametrização vira uma matriz \\(L\\):

\\[
\\mathbf{x} = \\boldsymbol{\\mu} + L\\boldsymbol{\\varepsilon} \\qquad\\qquad L = \\begin{bmatrix} 1 & 0 \\\\ 0{,}6 & 0{,}8 \\end{bmatrix}
\\]

Com \\(\\boldsymbol{\\mu} = \\mathbf{0}\\) e linha por linha, \\(x\_1 = \\varepsilon\_1\\) e \\(x\_2 = 0{,}6\\,\\varepsilon\_1 + 0{,}8\\,\\varepsilon\_2\\). O primeiro pixel é ruído puro. O segundo copia 0,6 do primeiro e completa com ruído novo. A variância de \\(x\_2\\) sai pela conta da seção anterior: \\(0{,}6^2 + 0{,}8^2 = 0{,}36 + 0{,}64 = 1\\). É o triângulo de lados 3, 4 e 5 dividido por 5. A covariância entre os dois pixels vem do pedaço que eles têm em comum, \\(1 \\cdot 0{,}6 = 0{,}6\\).

A regra geral é \\(\\Sigma = LL^{\\top}\\). Conferindo, com o produto de matrizes da aula 17:

\\[
LL^{\\top} = \\begin{bmatrix} 1 & 0 \\\\ 0{,}6 & 0{,}8 \\end{bmatrix} \\begin{bmatrix} 1 & 0{,}6 \\\\ 0 & 0{,}8 \\end{bmatrix} = \\begin{bmatrix} 1 & 0{,}6 \\\\ 0{,}6 & 0{,}36 + 0{,}64 \\end{bmatrix} = \\begin{bmatrix} 1 & 0{,}6 \\\\ 0{,}6 & 1 \\end{bmatrix}
\\]

No caminho contrário, de \\(\\Sigma\\) para \\(L\\), as bibliotecas usam a decomposição de Cholesky (`np.linalg.cholesky`), que devolve uma \\(L\\) triangular como essa.

{{ result_chart(id="nuvem", title="A nuvem de uma normal em duas dimensões", description="Figura interativa: 300 pontos sorteados de uma normal em duas dimensões, com duas elipses: a cheia marca 1 desvio padrão em cada direção, e a tracejada, 2. Com desvios padrão 1 e 1 e correlação 0,6, a nuvem é uma elipse inclinada. Os eixos dela apontam para (1; 1) e (1; −1), com desvios padrão 1,26 e 0,63.") }}

Leve a correlação a 0: a nuvem fica redonda. Mude só um desvio padrão: ela estica ao longo de um eixo do desenho. A correlação é o que a inclina. Os pontos são sempre os mesmos 300 sorteios de \\(\\boldsymbol{\\varepsilon}\\), passados por uma \\(L\\) diferente.

As duas linhas retas são os autovetores de \\(\\Sigma\\) (aula 21). A matriz é simétrica, então eles são perpendiculares, e são os eixos da elipse. No exemplo, apontam para \\((1; \\; 1)\\) e \\((1; \\; -1)\\). Confira o primeiro: \\(\\Sigma\\) vezes \\((1; \\; 1)\\) dá \\((1{,}6; \\; 1{,}6)\\), o mesmo vetor multiplicado por 1,6. O outro autovalor é 0,4. Cada autovalor é a variância da nuvem ao longo do seu autovetor: desvio padrão \\(\\sqrt{1{,}6} \\approx 1{,}26\\) no comprimento da elipse e \\(\\sqrt{0{,}4} \\approx 0{,}63\\) na largura.

A elipse cheia é o círculo de raio 1 do ruído puro depois de passar por \\(L\\), e a tracejada é o de raio 2. Em duas dimensões elas guardam cerca de 39% e 86% dos pontos, e não os 68% e 95% da aula 27.

## A fórmula da densidade

Nos papers, a densidade dessa nuvem aparece assim, para \\(d\\) dimensões:

\\[
p(\\mathbf{x}) = \\frac{1}{\\sqrt{(2\\pi)^d \\det \\Sigma}} \\, \\exp\\left(-\\frac{1}{2} (\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})\\right)
\\]

Não vou deduzir. Dá para ler, com a fórmula da aula 27 ao lado:

- \\(\\mathbf{x} - \\boldsymbol{\\mu}\\) é a seta que vai do centro até o ponto.
- \\(\\Sigma^{-1}\\) é a inversa da matriz de covariância (aula 20). Na aula 27, a distância ao quadrado era dividida por \\(\\sigma^2\\). Matriz não divide, e multiplicar pela inversa faz esse papel.
- \\((\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})\\) é um número só: o quadrado da distância até o centro, contada em desvios padrão ao longo dos eixos da elipse. É o \\(z^2\\) da aula 27.
- \\(\\det \\Sigma\\) é o determinante, o fator de área da aula 20. A raiz dele ocupa o lugar do \\(\\sigma\\) que dividia a altura: nuvem mais espalhada, densidade mais baixa.

No exemplo, \\(\\det \\Sigma = 1 \\cdot 1 - 0{,}6 \\cdot 0{,}6 = 0{,}64\\), e a fórmula da inversa de uma matriz 2 por 2 dá

\\[
\\Sigma^{-1} = \\frac{1}{0{,}64} \\begin{bmatrix} 1 & -0{,}6 \\\\ -0{,}6 & 1 \\end{bmatrix}
\\]

Compare dois pontos à mesma distância do centro, \\((1; \\; 1)\\) e \\((1; \\; -1)\\). No primeiro, \\(\\Sigma^{-1}\\) vezes \\((1; \\; 1)\\) dá \\((0{,}4; \\; 0{,}4)/0{,}64 = (0{,}625; \\; 0{,}625)\\), e o produto interno com \\((1; \\; 1)\\) dá 1,25. No segundo, \\(\\Sigma^{-1}\\) vezes \\((1; \\; -1)\\) dá \\((1{,}6; \\; -1{,}6)/0{,}64 = (2{,}5; \\; -2{,}5)\\), e o produto interno com \\((1; \\; -1)\\) dá 5.

O ponto \\((1; \\; 1)\\) fica ao longo da nuvem, a \\(\\sqrt{1{,}25} \\approx 1{,}1\\) desvio do centro. O ponto \\((1; \\; -1)\\) fica atravessado, a \\(\\sqrt{5} \\approx 2{,}2\\) desvios. Na régua eles estão igualmente longe do centro, e a densidade no primeiro é \\(e^{(5 - 1{,}25)/2} = e^{1{,}875} \\approx 6{,}5\\) vezes maior.

Quando \\(\\Sigma = I\\), a inversa é \\(I\\), o determinante é 1 e o expoente vira \\(-\\frac{1}{2}(\\varepsilon\_1^2 + \\varepsilon\_2^2)\\). A densidade é o produto de duas normais padrão, uma por eixo, como a independência manda (aula 24).

## Muitas dimensões

Uma imagem de 64 por 64 pixels, com três cores, tem 12.288 números. O ruído \\(\\boldsymbol{\\varepsilon}\\) dela tem 12.288 componentes independentes. Essa nuvem não cabe em um desenho, mas dá para medir o comprimento de \\(\\boldsymbol{\\varepsilon}\\).

O quadrado da norma é a soma dos quadrados dos componentes (aula 13). Cada \\(\\varepsilon\_i^2\\) tem média 1: pelo atalho da aula 25, a média do quadrado é a variância mais o quadrado da média, \\(1 + 0\\). Com \\(d\\) componentes, a soma dos quadrados tem média \\(d\\), e o comprimento fica perto de \\(\\sqrt{d}\\).

Em duas dimensões os comprimentos variam muito, de quase 0 a mais de 3. Em 1.000 dimensões, \\(\\sqrt{1000} \\approx 31{,}6\\), e em 10.000 sorteios 99% dos comprimentos ficaram entre 29,7 e 33,4. Em alta dimensão a nuvem é uma casca fina. O centro continua sendo o ponto de maior densidade, e quase nenhum sorteio cai perto dele, porque há muito mais espaço longe do centro do que perto. A raiz de \\(d\\) das aulas 19 e 25 reaparece, por outro caminho. Lá ela media o quanto uma soma de \\(d\\) parcelas independentes oscila em torno de zero. Aqui as parcelas são quadrados de média 1, a soma fica perto de \\(d\\), e a norma tira a raiz. A independência das parcelas é o que deixa a casca fina.

# Um passo de difusão

Agora o ruído entra de propósito. Em "Denoising Diffusion Probabilistic Models" (Ho, Jain e Abbeel, 2020, NeurIPS), a imagem original chama-se \\(\\mathbf{x}\_0\\), e os pixels são reescalados para ficar entre −1 e 1. Cada passo fabrica uma imagem um pouco mais ruidosa que a anterior:

\\[
\\mathbf{x}\_t = \\sqrt{1 - \\beta\_t} \\; \\mathbf{x}\_{t-1} + \\sqrt{\\beta\_t} \\; \\boldsymbol{\\varepsilon}\_t \\qquad\\qquad \\boldsymbol{\\varepsilon}\_t \\sim \\mathcal{N}(\\mathbf{0}, I)
\\]

- \\(t\\) conta os passos, de 1 até \\(T\\). No paper, \\(T = 1000\\).
- \\(\\mathbf{x}\_{t-1}\\) é a imagem antes do passo, e \\(\\mathbf{x}\_t\\) a de depois. São vetores com um número por pixel.
- \\(\\beta\_t\\), a letra grega beta, é um número pequeno entre 0 e 1, escolhido antes do treino. É a variância do ruído do passo \\(t\\). No paper, ele sobe em linha reta de 0,0001, no passo 1, até 0,02, no passo 1.000. Essa lista é o *noise schedule*.
- \\(\\boldsymbol{\\varepsilon}\_t\\) é ruído novo a cada passo, independente de tudo o que veio antes.
- \\(\\sqrt{1 - \\beta\_t}\\) encolhe um pouco a imagem antes de o ruído entrar.

Um pixel no último passo, em que \\(\\beta = 0{,}02\\): os dois coeficientes são \\(\\sqrt{0{,}98} \\approx 0{,}990\\) e \\(\\sqrt{0{,}02} \\approx 0{,}1414\\). Se o pixel valia 0,5 e o sorteio deu \\(\\varepsilon = -1{,}2\\), ele passa a valer \\(0{,}990 \\cdot 0{,}5 + 0{,}1414 \\cdot (-1{,}2) \\approx 0{,}495 - 0{,}170 = 0{,}325\\).

Os papers escrevem o mesmo passo como uma distribuição:

\\[
q(\\mathbf{x}\_t \\mid \\mathbf{x}\_{t-1}) = \\mathcal{N}\\left(\\mathbf{x}\_t; \\; \\sqrt{1 - \\beta\_t} \\, \\mathbf{x}\_{t-1}, \\; \\beta\_t I\\right)
\\]

Lê-se "dado x t menos 1, x t segue uma normal de média raiz de 1 menos beta t vezes x t menos 1 e covariância beta t vezes I". O \\(q\\) é o nome da distribuição que soma ruído, porque o \\(p\\) fica guardado para o modelo. Antes do ponto e vírgula vem a variável sorteada, e depois dele a média e a matriz de covariância. O \\(\\beta\_t I\\) diz que cada pixel recebe ruído de variância \\(\\beta\_t\\), independente do ruído dos outros. É a linha \\(x = \\mu + \\sigma\\varepsilon\\) com \\(\\mu = \\sqrt{1 - \\beta\_t} \\, \\mathbf{x}\_{t-1}\\) e \\(\\sigma = \\sqrt{\\beta\_t}\\).

## Por que encolher

Suponha que os pixels de \\(\\mathbf{x}\_{t-1}\\) tenham variância 1. Depois do passo, a variância é

\\[
(1 - \\beta\_t) \\cdot 1 + \\beta\_t \\cdot 1 = 1
\\]

A primeira parcela é a imagem encolhida: multiplicar por \\(\\sqrt{1 - \\beta\_t}\\) multiplica a variância por \\(1 - \\beta\_t\\). A segunda é o ruído. Os dois são independentes, então as variâncias somam. Os coeficientes foram escolhidos para os quadrados deles somarem 1. Com um \\(\\beta\\) exagerado de 0,64, eles seriam 0,6 e 0,8: o triângulo 3, 4, 5 de novo.

Sem o encolhimento, cada passo somaria \\(\\beta\_t\\) à variância. Com a lista do paper, ela iria de 1 a 11 em mil passos. Com o encolhimento, a rede recebe números do mesmo tamanho em todos os passos.

# Mil passos em um

Para treinar, é preciso ter a imagem no passo 300, no 700, em qualquer \\(t\\). Dar 700 passos para cada exemplo sairia caro. A troca de dois ruídos por um resolve isso.

Para encurtar a escrita, o paper define \\(\\alpha\_t = 1 - \\beta\_t\\), com a letra grega alfa. Os dois primeiros passos são

\\[
\\begin{aligned}
\\mathbf{x}\_1 &= \\sqrt{\\alpha\_1} \\; \\mathbf{x}\_0 + \\sqrt{1 - \\alpha\_1} \\; \\boldsymbol{\\varepsilon}\_1 \\\\
\\mathbf{x}\_2 &= \\sqrt{\\alpha\_2} \\; \\mathbf{x}\_1 + \\sqrt{1 - \\alpha\_2} \\; \\boldsymbol{\\varepsilon}\_2
\\end{aligned}
\\]

Ponha a primeira linha dentro da segunda e distribua o \\(\\sqrt{\\alpha\_2}\\):

\\[
\\mathbf{x}\_2 = \\sqrt{\\alpha\_1 \\alpha\_2} \\; \\mathbf{x}\_0 + \\underbrace{\\sqrt{\\alpha\_2 (1 - \\alpha\_1)} \\; \\boldsymbol{\\varepsilon}\_1 + \\sqrt{1 - \\alpha\_2} \\; \\boldsymbol{\\varepsilon}\_2}\_{\\text{dois ruídos independentes}}
\\]

Dois ruídos independentes viram um, e as variâncias somam:

\\[
\\alpha\_2 (1 - \\alpha\_1) + (1 - \\alpha\_2) = \\alpha\_2 - \\alpha\_1 \\alpha\_2 + 1 - \\alpha\_2 = 1 - \\alpha\_1 \\alpha\_2
\\]

Com \\(\\alpha\_1 = 0{,}9\\) e \\(\\alpha\_2 = 0{,}8\\), as variâncias são \\(0{,}8 \\cdot 0{,}1 = 0{,}08\\) e 0,2. A soma é 0,28, que é \\(1 - 0{,}72\\). Então

\\[
\\mathbf{x}\_2 = \\sqrt{\\alpha\_1 \\alpha\_2} \\; \\mathbf{x}\_0 + \\sqrt{1 - \\alpha\_1 \\alpha\_2} \\; \\boldsymbol{\\varepsilon} \\qquad\\qquad \\boldsymbol{\\varepsilon} \\sim \\mathcal{N}(\\mathbf{0}, I)
\\]

Saiu no formato de um passo só, com o produto \\(\\alpha\_1 \\alpha\_2\\) no lugar de um alfa. Repetir a conta com o terceiro passo põe \\(\\alpha\_3\\) no produto, e assim por diante. O produto dos alfas até o passo \\(t\\) ganha nome próprio:

\\[
\\bar{\\alpha}\_t = \\prod\_{s=1}^{t} \\alpha\_s = \\prod\_{s=1}^{t} (1 - \\beta\_s)
\\]

Lê-se "alfa barra t", e o \\(\\prod\\) é o produtório da aula 5. O resultado é a equação mais usada dos papers de difusão:

\\[
\\mathbf{x}\_t = \\sqrt{\\bar{\\alpha}\_t} \\; \\mathbf{x}\_0 + \\sqrt{1 - \\bar{\\alpha}\_t} \\; \\boldsymbol{\\varepsilon}
\\]

A imagem no passo \\(t\\) é a original multiplicada por \\(\\sqrt{\\bar{\\alpha}\_t}\\), o sinal, mais um único ruído multiplicado por \\(\\sqrt{1 - \\bar{\\alpha}\_t}\\). Os quadrados dos dois coeficientes somam 1. Como distribuição, \\(q(\\mathbf{x}\_t \\mid \\mathbf{x}\_0) = \\mathcal{N}\\left(\\mathbf{x}\_t; \\; \\sqrt{\\bar{\\alpha}\_t} \\, \\mathbf{x}\_0, \\; (1 - \\bar{\\alpha}\_t) I\\right)\\). Com a lista de betas do paper:

| Passo \\(t\\) | 1 | 100 | 250 | 500 | 1.000 |
|---|---|---|---|---|---|
| \\(\\bar{\\alpha}\_t\\) | 0,9999 | 0,897 | 0,524 | 0,079 | 0,00004 |
| sinal, \\(\\sqrt{\\bar{\\alpha}\_t}\\) | 1,000 | 0,947 | 0,724 | 0,280 | 0,006 |
| ruído, \\(\\sqrt{1 - \\bar{\\alpha}\_t}\\) | 0,010 | 0,321 | 0,690 | 0,960 | 1,000 |

No passo 1.000 cada pixel da imagem entra multiplicado por 0,006, debaixo de ruído de desvio padrão 1. Seja qual for a foto, \\(\\mathbf{x}\_{1000}\\) é na prática um sorteio de \\(\\mathcal{N}(\\mathbf{0}, I)\\).

{{ result_chart(id="difusao", title="Uma imagem pequena ao longo dos passos", description="Figura interativa: um desenho da Lua com 16 por 16 pixels recebe ruído conforme o passo t. No passo 250 de 1.000, o sinal vale 0,724 e o ruído 0,69, e a Lua ainda se adivinha. Um pixel marcado, que valia 1 e recebeu épsilon −0,5, vale 0,38. No passo 1.000 só há ruído.") }}

A figura usa a fórmula do salto e mantém o \\(\\varepsilon\\) de cada pixel em todos os passos, para você poder comparar. Indo de um passo ao outro, entraria ruído novo a cada vez. O pixel marcado valia 1 e recebeu \\(\\varepsilon = -0{,}5\\). No passo 250, ele vale \\(0{,}724 \\cdot 1 + 0{,}690 \\cdot (-0{,}5) \\approx 0{,}38\\). Ande com o controle: no 100 a Lua está quase inteira, no 250 ainda se adivinha, perto do 500 só a vê quem sabe onde ela estava, e no fim não sobra nada. Para pintar, a figura corta os valores em −1 e 1, como se faz ao salvar uma imagem.

{{ lesson_video(name="dado-vira-ruido", title="Animação: pontos que desenham uma lua crescente viram uma nuvem redonda de ruído enquanto o passo vai de 0 a 1.000", caption="Cada ponto é um dado de dois números, e todos andam pela fórmula do salto. A barra do sinal encolhe, a do ruído cresce, e os quadrados das duas somam sempre 1. O círculo tracejado tem raio 2. No fim, a nuvem é a de N(0, I), e a forma do começo não deixou rastro.") }}

# O que a rede aprende

Na ida não há nada para aprender, porque ela é uma fórmula. O que se treina é uma rede que olha a imagem ruidosa e adivinha o ruído que foi somado. A loss que o paper usa no treino, e que ele chama de \\(L\_{\\text{simple}}\\), é

\\[
L(\\theta) = \\mathbb{E}\_{t, \\, \\mathbf{x}\_0, \\, \\boldsymbol{\\varepsilon}} \\left[ \\, \\left\\lVert \\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}\_\\theta\\left(\\sqrt{\\bar{\\alpha}\_t} \\, \\mathbf{x}\_0 + \\sqrt{1 - \\bar{\\alpha}\_t} \\, \\boldsymbol{\\varepsilon}, \\; t\\right) \\right\\rVert^2 \\, \\right]
\\]

- \\(\\boldsymbol{\\varepsilon}\\) é o ruído sorteado. Ele é o gabarito.
- \\(\\boldsymbol{\\varepsilon}\_\\theta\\) é a rede, e \\(\\theta\\) é a lista de todos os pesos dela (aula 1). O nome parecido é de propósito: a rede devolve um palpite de \\(\\boldsymbol{\\varepsilon}\\), com o mesmo formato da imagem.
- A rede recebe duas coisas. A primeira é a imagem ruidosa, o \\(\\mathbf{x}\_t\\) da fórmula do salto, escrito por extenso. A segunda é o número do passo, \\(t\\).
- \\(\\lVert \\cdot \\rVert^2\\) é a norma ao quadrado da aula 13: a soma dos quadrados das diferenças, pixel por pixel. É o erro quadrático da aula 2.
- O \\(\\mathbb{E}\\) com três nomes embaixo é a média sobre três sorteios: um passo \\(t\\) de 1 a \\(T\\), todos com a mesma chance, uma imagem \\(\\mathbf{x}\_0\\) do conjunto de treino e um ruído \\(\\boldsymbol{\\varepsilon}\\).

Um passo de treino fica assim: pegue uma foto, sorteie \\(t\\), sorteie \\(\\boldsymbol{\\varepsilon}\\), monte \\(\\mathbf{x}\_t\\) com a fórmula do salto, peça o palpite à rede, calcule o erro quadrático e desça o gradiente (aula 11). Em uma imagem de dois pixels, se o ruído foi \\((1; \\; -2)\\) e o palpite foi \\((0{,}5; \\; -1)\\), a diferença é \\((0{,}5; \\; -1)\\) e a loss desse exemplo é \\(0{,}25 + 1 = 1{,}25\\).

O palpite não tem como acertar sempre. Fotos diferentes, cada uma com o seu ruído, podem dar a mesma imagem ruidosa, e a rede só vê o resultado. Com o erro quadrático, o melhor palpite é a média dos ruídos possíveis para aquele \\(\\mathbf{x}\_t\\), pesados pela chance de cada um. Por isso a loss não chega a zero nem com uma rede perfeita.

## A volta

Gerar uma imagem é andar ao contrário. Sorteie \\(\\mathbf{x}\_T\\) de \\(\\mathcal{N}(\\mathbf{0}, I)\\), ruído puro. Em cada passo, de \\(T\\) até 1, a rede aponta o ruído que enxerga em \\(\\mathbf{x}\_t\\), uma parte dele é retirada e um pouco de ruído novo é somado, menos no último passo. Mil passos depois sai uma imagem nova, que em geral não é cópia de nenhuma do conjunto de treino.

A conta de cada passo de volta está no paper, e não cabe aqui. O motivo de a loss ser essa passa por uma ideia da aula 33.

# No computador

A soma de dois ruídos e a nuvem inclinada, com 100.000 sorteios:

```python
import numpy as np

rng = np.random.default_rng(0)
e1 = rng.standard_normal(100_000)
e2 = rng.standard_normal(100_000)
print((3 * e1 + 4 * e2).std())                  # 5.0117..., not 7

L = np.array([[1.0, 0.0], [0.6, 0.8]])
x = rng.standard_normal((100_000, 2)) @ L.T     # each row is L times one eps
print(np.cov(x.T).round(2))                     # [[1.  0.6]
                                                #  [0.6 1. ]]
```

Cada linha da tabela de sorteios é um \\(\\boldsymbol{\\varepsilon}\\) deitado, e por isso a \\(L\\) entra transposta, pela direita.

Agora a difusão em um pixel que vale 0,8, copiado 100.000 vezes. Primeiro 500 passos pequenos, depois um salto só:

```python
T = 1000
betas = np.linspace(0.0001, 0.02, T)            # the schedule of the paper
alpha_bar = np.cumprod(1 - betas)               # running product of the alphas
print(alpha_bar[[99, 249, 499]].round(3))       # steps 100, 250, 500: [0.897 0.524 0.079]

rng = np.random.default_rng(0)
x = np.full(100_000, 0.8)
for t in range(500):
    x = np.sqrt(1 - betas[t]) * x + np.sqrt(betas[t]) * rng.standard_normal(100_000)
print(x.mean(), x.std())                        # 0.2274... 0.9637...

signal, noise = np.sqrt(alpha_bar[499]), np.sqrt(1 - alpha_bar[499])
jump = signal * 0.8 + noise * rng.standard_normal(100_000)
print(jump.mean(), jump.std())                  # 0.2256... 0.9537...
```

A fórmula previa média \\(0{,}280 \\cdot 0{,}8 = 0{,}224\\) e desvio padrão 0,960. Os dois caminhos chegam lá, e o salto custa um sorteio no lugar de 500. As diferenças na terceira casa são o acaso de 100.000 sorteios, assunto da aula 30.

# Onde isso aparece em ML

No código de um VAE, o modelo da aula 33, a reparametrização é uma linha: `z = mu + np.exp(0.5 * logvar) * eps`. O `logvar` é o \\(\\ln \\sigma^2\\) da aula 27, e \\(e\\) elevado à metade dele devolve \\(\\sigma\\).

No treino de um modelo de difusão, a fórmula do salto também é uma linha, parecida com a do `jump` acima, e o `eps` sorteado vai direto para a loss, como gabarito. Boa parte dos geradores de imagem atuais é de modelos de difusão. Os papers mudam a lista de betas, a rede e o que ela tenta adivinhar, e mantêm a mesma conta: sinal vezes \\(\\mathbf{x}\_0\\) mais ruído vezes \\(\\boldsymbol{\\varepsilon}\\). As letras mudam de um paper para outro, e em alguns o \\(\\alpha\_t\\) sem barra já é o produto.

# Onde as pessoas tropeçam

O erro mais comum é somar desvios padrão. Ruídos de 3 e 4 dão 5. Pelo mesmo motivo, os coeficientes \\(\\sqrt{1 - \\beta}\\) e \\(\\sqrt{\\beta}\\) não somam 1: \\(0{,}6 + 0{,}8 = 1{,}4\\). O que soma 1 são os quadrados.

O segundo é ler \\(\\beta\_t\\) como desvio padrão. Em \\(\\mathcal{N}(\\mathbf{x}\_t; \\; \\ldots, \\; \\beta\_t I)\\), o último lugar é o da variância, como na aula 27. O desvio padrão do ruído do passo é \\(\\sqrt{\\beta\_t}\\).

O terceiro é achar que o salto devolve a mesma imagem que os \\(t\\) passos devolveriam. Ele devolve um sorteio da mesma distribuição. O \\(\\boldsymbol{\\varepsilon}\\) do salto é um ruído novo, e não a soma dos ruídos de cada passo.

O último é imaginar o ruído de uma imagem como pontos amontoados perto do zero. O zero é o ponto de maior densidade, e mesmo assim um \\(\\boldsymbol{\\varepsilon}\\) de 12.288 componentes tem comprimento perto de \\(\\sqrt{12288} \\approx 110{,}9\\), com folga de uma ou duas unidades.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(x = \\mu + \\sigma\\varepsilon\\), com \\(\\varepsilon \\sim \\mathcal{N}(0, 1)\\) | reparametrização: o acaso fica em \\(\\varepsilon\\), e \\(\\mu\\) e \\(\\sigma\\) entram em uma conta comum |
| \\(\\frac{\\partial x}{\\partial \\mu} = 1\\), \\(\\frac{\\partial x}{\\partial \\sigma} = \\varepsilon\\) | o que deixa o gradiente atravessar o sorteio |
| \\(\\sqrt{a^2 + b^2}\\) | desvio padrão da soma de dois ruídos independentes de desvios \\(a\\) e \\(b\\) |
| \\(\\mathcal{N}(\\boldsymbol{\\mu}, \\Sigma)\\) | normal de várias dimensões, com vetor de médias \\(\\boldsymbol{\\mu}\\) e matriz de covariância \\(\\Sigma\\) |
| \\(\\mathbf{x} = \\boldsymbol{\\mu} + L\\boldsymbol{\\varepsilon}\\) | como fabricar essa normal a partir de ruído puro, com \\(\\Sigma = LL^{\\top}\\) |
| \\((\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})\\) | quadrado da distância ao centro, em desvios padrão |
| \\(\\beta\_t\\) | variância do ruído somado no passo \\(t\\) |
| \\(\\alpha\_t\\), \\(\\bar{\\alpha}\_t\\) | \\(1 - \\beta\_t\\), e o produto dos alfas do passo 1 ao \\(t\\) |
| \\(q(\\mathbf{x}\_t \\mid \\mathbf{x}\_{t-1})\\) | distribuição de um passo: \\(\\mathbf{x}\_t = \\sqrt{1 - \\beta\_t} \\, \\mathbf{x}\_{t-1} + \\sqrt{\\beta\_t} \\, \\boldsymbol{\\varepsilon}\_t\\) |
| \\(\\mathbf{x}\_t = \\sqrt{\\bar{\\alpha}\_t} \\, \\mathbf{x}\_0 + \\sqrt{1 - \\bar{\\alpha}\_t} \\, \\boldsymbol{\\varepsilon}\\) | o salto direto da imagem original ao passo \\(t\\) |
| \\(\\lVert \\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}\_\\theta(\\mathbf{x}\_t, t) \\rVert^2\\) | loss: erro quadrático entre o ruído sorteado e o palpite da rede |

# Exercícios

**1.** Com \\(\\mu = 2\\) e \\(\\sigma = 0{,}5\\), que valor de \\(x\\) sai de \\(\\varepsilon = -1{,}2\\)? Que \\(\\varepsilon\\) foi sorteado se saiu \\(x = 3\\)?

{% solution() %}
\\(x = 2 + 0{,}5 \\cdot (-1{,}2) = 2 - 0{,}6 = 1{,}4\\).

Para \\(x = 3\\), resolva \\(3 = 2 + 0{,}5\\,\\varepsilon\\): \\(\\varepsilon = (3 - 2)/0{,}5 = 2\\). É a padronização da aula 27.
{% end %}

**2.** Um sinal recebe dois ruídos independentes, de desvios padrão 6 e 8. Qual é o desvio padrão do erro total? E com três ruídos independentes, de desvios 1, 2 e 2?

{% solution() %}
As variâncias somam: \\(36 + 64 = 100\\), e o desvio padrão é \\(\\sqrt{100} = 10\\). É o triângulo 3, 4, 5 em dobro.

Com três ruídos, \\(1 + 4 + 4 = 9\\), e o desvio padrão é 3. Somando os desvios daria 5.
{% end %}

**3.** No exemplo do pixel, \\(\\mu = 150\\), \\(\\sigma = 3\\) e \\(L = (x - 160)^2\\). Agora o sorteio deu \\(\\varepsilon = -1\\). Calcule \\(x\\), \\(\\frac{\\partial L}{\\partial \\mu}\\) e \\(\\frac{\\partial L}{\\partial \\sigma}\\). Para este sorteio, aumentar \\(\\sigma\\) ajuda ou atrapalha?

{% solution() %}
\\(x = 150 + 3 \\cdot (-1) = 147\\). A derivada da loss em relação a \\(x\\) é \\(2(147 - 160) = -26\\).

\\(\\frac{\\partial L}{\\partial \\mu} = -26 \\cdot 1 = -26\\) e \\(\\frac{\\partial L}{\\partial \\sigma} = -26 \\cdot (-1) = 26\\).

A derivada em relação a \\(\\sigma\\) é positiva: aumentar \\(\\sigma\\) aumenta a loss. Com \\(\\varepsilon\\) negativo, um \\(\\sigma\\) maior joga \\(x\\) mais para baixo, para longe do alvo. No exemplo do texto, com \\(\\varepsilon = 2\\), era o contrário. Aumentar \\(\\mu\\) ajuda nos dois casos.
{% end %}

**4.** Com \\(\\boldsymbol{\\mu} = \\mathbf{0}\\) e a matriz \\(L\\) de linhas \\((2; \\; 0)\\) e \\((1; \\; 1)\\), escreva \\(x\_1\\) e \\(x\_2\\) em função de \\(\\varepsilon\_1\\) e \\(\\varepsilon\_2\\). Calcule \\(\\Sigma = LL^{\\top}\\) e a correlação entre \\(x\_1\\) e \\(x\_2\\).

{% solution() %}
\\(x\_1 = 2\\varepsilon\_1\\) e \\(x\_2 = \\varepsilon\_1 + \\varepsilon\_2\\).

\\(L^{\\top}\\) tem linhas \\((2; \\; 1)\\) e \\((0; \\; 1)\\). Linha por coluna, \\(\\Sigma\\) tem as entradas \\(4 + 0 = 4\\), \\(2 + 0 = 2\\), \\(2 + 0 = 2\\) e \\(1 + 1 = 2\\): linhas \\((4; \\; 2)\\) e \\((2; \\; 2)\\).

As variâncias são 4 e 2, e a covariância é 2. A correlação é a covariância dividida pelos dois desvios padrão: \\(2 / (2 \\cdot \\sqrt{2}) \\approx 0{,}71\\).
{% end %}

**5.** Um passo de difusão com \\(\\beta = 0{,}36\\) parte de um pixel que vale 0,5, e o sorteio dá \\(\\varepsilon = -1\\). Quanto vale o pixel depois do passo? Em outro processo, sem o encolhimento, cada passo só soma ruído de variância 0,02. Se a variância começa em 1, quanto ela vale depois de 100 passos?

{% solution() %}
Os coeficientes são \\(\\sqrt{0{,}64} = 0{,}8\\) e \\(\\sqrt{0{,}36} = 0{,}6\\). O pixel vai para \\(0{,}8 \\cdot 0{,}5 + 0{,}6 \\cdot (-1) = 0{,}4 - 0{,}6 = -0{,}2\\).

Sem encolher, as variâncias só somam: \\(1 + 100 \\cdot 0{,}02 = 3\\). O desvio padrão vai de 1 a \\(\\sqrt{3} \\approx 1{,}73\\), e continua crescendo.
{% end %}

**6.** Três passos têm \\(\\alpha\_1 = 0{,}9\\), \\(\\alpha\_2 = 0{,}8\\) e \\(\\alpha\_3 = 0{,}5\\). Calcule \\(\\bar{\\alpha}\_3\\) e escreva \\(\\mathbf{x}\_3\\) em função de \\(\\mathbf{x}\_0\\) e de um único \\(\\boldsymbol{\\varepsilon}\\).

{% solution() %}
\\(\\bar{\\alpha}\_3 = 0{,}9 \\cdot 0{,}8 \\cdot 0{,}5 = 0{,}36\\).

O sinal é \\(\\sqrt{0{,}36} = 0{,}6\\) e o ruído é \\(\\sqrt{1 - 0{,}36} = \\sqrt{0{,}64} = 0{,}8\\):

\\[
\\mathbf{x}\_3 = 0{,}6 \\, \\mathbf{x}\_0 + 0{,}8 \\, \\boldsymbol{\\varepsilon}
\\]
{% end %}

**7.** Uma imagem tem dois pixels. O ruído sorteado foi \\(\\boldsymbol{\\varepsilon} = (0{,}3; \\; -1{,}1)\\), e uma rede preguiçosa responde sempre \\((0; \\; 0)\\). Quanto vale a loss desse exemplo? Na média de muitos sorteios, quanto vale a loss dessa rede? E em uma imagem de 12.288 números?

{% solution() %}
A diferença é o próprio ruído, e a loss é \\(0{,}3^2 + (-1{,}1)^2 = 0{,}09 + 1{,}21 = 1{,}3\\).

Na média, a loss é a média de \\(\\varepsilon\_1^2 + \\varepsilon\_2^2\\). Cada quadrado tem média 1, então a loss média é 2. Com 12.288 números, é 12.288. É o quadrado do comprimento típico do ruído, \\(\\sqrt{d}\\). Uma rede que aprendeu alguma coisa precisa ficar abaixo disso.
{% end %}

**8.** Todos os passos de um processo usam \\(\\beta = 0{,}01\\). Em que passo o sinal \\(\\sqrt{\\bar{\\alpha}\_t}\\) cai para a metade? No computador, confira com 100.000 cópias de um pixel que vale 1.

{% solution() %}
Com betas iguais, \\(\\bar{\\alpha}\_t = 0{,}99^t\\). Sinal pela metade quer dizer \\(\\sqrt{\\bar{\\alpha}\_t} = 0{,}5\\), ou \\(0{,}99^t = 0{,}25\\). Tirando o logaritmo dos dois lados (aula 4), \\(t \\cdot \\ln 0{,}99 = \\ln 0{,}25\\), e \\(t = \\ln 0{,}25 / \\ln 0{,}99 \\approx 137{,}9\\). No passo 138.

```python
import numpy as np

rng = np.random.default_rng(0)
x = np.full(100_000, 1.0)
for _ in range(138):
    x = np.sqrt(0.99) * x + np.sqrt(0.01) * rng.standard_normal(100_000)

print(x.mean(), x.std())     # 0.4970... 0.8675...
```

A média caiu para perto de 0,5, e o desvio padrão ficou perto de \\(\\sqrt{1 - 0{,}25} \\approx 0{,}866\\).
{% end %}
