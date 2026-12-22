+++
title = "Matemática para ML, DL e IA"
description = "Da ideia de função até entropia, passando por derivadas, matrizes e probabilidade. Começa do zero e só usa o que já foi explicado."
sort_by = "weight"
template = "course.html"
page_template = "lesson.html"
weight = 1

[extra]
lang = "pt"
title = "Matemática para ML, DL e IA"
subtitle = "A matemática que aparece nos papers, explicada do zero"
date_format = "%d-%m-%Y"
back_to_top = true
toc = true
comment = false
copy = true

# Course syllabus. The lesson template reads the module and the total from here.
# Add `dir` (the lesson's folder) when a lesson is published, and set the page's
# `weight` to its position in this list.

[[extra.modules]]
title = "Funções"
summary = "O vocabulário básico. Todo modelo é uma função, e aqui você aprende a ler, desenhar e encadear funções."
lessons = [
    { title = "O que é uma função", dir = "01-o-que-e-uma-funcao", summary = "entrada e saída, a notação f(x), tabela e gráfico, funções encadeadas" },
    { title = "A reta", dir = "02-a-reta", summary = "inclinação, intercepto, achar a reta que passa por dois pontos, o erro de uma reta" },
    { title = "Curvas", dir = "03-curvas", summary = "potências, raízes, parábolas, valor absoluto e funções com quina, como a ReLU" },
    { title = "Exponencial e logaritmo", dir = "04-exponencial-e-logaritmo", summary = "o que cresce multiplicando, como desfazer isso, a sigmoid" },
    { title = "Muitos números de uma vez", dir = "05-muitos-numeros-de-uma-vez", summary = "índices, somatório, produtório, média e como ler uma fórmula de paper" },
    { title = "Softmax", dir = "06-softmax", summary = "transformar notas em probabilidades" },
]

[[extra.modules]]
title = "Derivadas"
summary = "Como medir o efeito de um empurrãozinho. É a base de todo treino por gradiente."
lessons = [
    { title = "A inclinação de uma curva", dir = "07-a-inclinacao-de-uma-curva", summary = "velocidade, reta tangente, a derivada pela definição" },
    { title = "Regras de derivação", dir = "08-regras-de-derivacao", summary = "potência, soma, produto, quociente, exponencial e logaritmo" },
    { title = "A regra da cadeia", dir = "09-a-regra-da-cadeia", summary = "derivada de funções encadeadas, com engrenagens e com números" },
    { title = "Descer o morro", dir = "10-descer-o-morro", summary = "mínimos, passo de aprendizado, gradient descent com uma variável" },
    { title = "Várias entradas", dir = "11-varias-entradas", summary = "derivada parcial, gradiente, curvas de nível e a melhor reta dos aluguéis sem tentativa e erro" },
    { title = "A cadeia com vários caminhos", dir = "12-a-cadeia-com-varios-caminhos", summary = "grafo de contas, somar os efeitos de cada caminho, a derivada da softmax" },
]

[[extra.modules]]
title = "Vetores e matrizes"
summary = "Como fazer muitas contas de uma vez e o que essas contas desenham no espaço."
lessons = [
    { title = "Vetores", summary = "listas de números, setas, soma e tamanho" },
    { title = "Ângulos, seno e cosseno", summary = "voltas no círculo, ondas e a codificação de posição" },
    { title = "Produto interno", summary = "somas ponderadas, ângulo, similaridade de cosseno" },
    { title = "Matriz vezes vetor", summary = "uma receita por linha, a camada densa" },
    { title = "Matriz vezes matriz", summary = "de onde vem a regra linha por coluna, formatos, transposta, batches e broadcasting" },
    { title = "A regra da cadeia com matrizes", summary = "jacobiana, gradiente de uma matriz de pesos e o backpropagation" },
    { title = "A fórmula da atenção", summary = "produto interno, matrizes e softmax na mesma conta" },
    { title = "Matrizes que movem o espaço", summary = "girar, esticar, achatar, determinante, inversa e posto" },
    { title = "Autovalores e SVD", summary = "direções que não giram, decomposição, compressão" },
]

[[extra.modules]]
title = "Probabilidade e informação"
summary = "Como fazer conta com o que não se sabe ao certo, e de onde saem as funções de loss."
lessons = [
    { title = "Contar chances", summary = "eventos, variáveis aleatórias, distribuições, independência" },
    { title = "Quando uma informação muda a conta", summary = "probabilidade conjunta, condicional e teorema de Bayes" },
    { title = "Média e dispersão", summary = "esperança, variância, desvio padrão, covariância" },
    { title = "Probabilidade como área", summary = "densidade e integral, somando fatias cada vez mais finas" },
    { title = "A curva do sino", summary = "a distribuição normal e por que ela aparece tanto" },
    { title = "Somar ruído", summary = "gaussianas em várias dimensões, reparametrização e os passos de um modelo de difusão" },
    { title = "Verossimilhança", summary = "escolher os parâmetros que melhor explicam os dados" },
    { title = "Amostras e incerteza", summary = "erro padrão, intervalos, bootstrap, Monte Carlo" },
    { title = "Entropia e cross-entropy", summary = "surpresa, entropia, divergência KL, a loss de classificação" },
]
+++

Este curso é para quem usa modelos de ML no trabalho ou na pesquisa e trava quando a fórmula aparece. Ele parte de contas de padaria e chega à matemática de um artigo de deep learning. Você precisa saber somar, subtrair, multiplicar e dividir, inclusive com números negativos e com vírgula. O resto é construído aqui, na ordem em que faz falta.

Cada aula tem exemplos do dia a dia, contas feitas passo a passo, gráficos para mexer e exercícios com solução. As aulas se apoiam nas anteriores, então vale seguir a sequência.
