+++
title = "Math for ML, DL and AI"
description = "From the idea of a function to entropy, by way of derivatives, matrices and probability. It starts from zero and only uses what has already been explained."
sort_by = "weight"
template = "course.html"
page_template = "lesson.html"
weight = 1

[extra]
lang = "en"
title = "Math for ML, DL and AI"
subtitle = "The math that shows up in papers, explained from scratch"
date_format = "%m-%d-%Y"
back_to_top = true
toc = true
comment = false
copy = true

# Keep this syllabus in step with the Portuguese one in _index.md.
# Add `dir` (the lesson's folder) when a lesson is published, and set the page's
# `weight` to its position in this list.

[[extra.modules]]
title = "Functions"
summary = "The basic vocabulary. Every model is a function, and here you learn to read, draw and chain functions."
lessons = [
    { title = "What is a function", dir = "01-o-que-e-uma-funcao", summary = "input and output, the f(x) notation, table and graph, chained functions" },
    { title = "The straight line", dir = "02-a-reta", summary = "slope, intercept, finding the line through two points, the error of a line" },
    { title = "Curves", dir = "03-curvas", summary = "powers, roots, parabolas, absolute value and functions with a corner, such as ReLU" },
    { title = "Exponentials and logarithms", dir = "04-exponencial-e-logaritmo", summary = "what grows by multiplying, how to undo it, the sigmoid" },
    { title = "Many numbers at once", dir = "05-muitos-numeros-de-uma-vez", summary = "indices, sums, products, the mean and how to read a formula in a paper" },
    { title = "Softmax", dir = "06-softmax", summary = "turning scores into probabilities" },
]

[[extra.modules]]
title = "Derivatives"
summary = "How to measure the effect of a tiny nudge. All gradient-based training rests on this."
lessons = [
    { title = "The slope of a curve", dir = "07-a-inclinacao-de-uma-curva", summary = "speed, tangent line, the derivative from its definition" },
    { title = "Differentiation rules", dir = "08-regras-de-derivacao", summary = "power, sum, product, quotient, exponential and logarithm" },
    { title = "The chain rule", dir = "09-a-regra-da-cadeia", summary = "the derivative of chained functions, with gears and with numbers" },
    { title = "Going downhill", dir = "10-descer-o-morro", summary = "minima, learning rate, gradient descent with one variable" },
    { title = "Several inputs", dir = "11-varias-entradas", summary = "partial derivatives, gradient, contour lines and the best line for the rents without trial and error" },
    { title = "The chain rule with several paths", dir = "12-a-cadeia-com-varios-caminhos", summary = "computational graphs, adding up the effect of each path, the derivative of softmax" },
]

[[extra.modules]]
title = "Vectors and matrices"
summary = "How to do many calculations at once, and what those calculations draw in space."
lessons = [
    { title = "Vectors", dir = "13-vetores", summary = "lists of numbers, arrows, sums, length and norms" },
    { title = "Angles, sine and cosine", dir = "14-angulos-seno-e-cosseno", summary = "going around the circle, waves and positional encoding" },
    { title = "The dot product", dir = "15-produto-interno", summary = "weighted sums, angle, cosine similarity and why the gradient points uphill" },
    { title = "Matrix times vector", dir = "16-matriz-vezes-vetor", summary = "one recipe per row, mixing columns, the dense layer" },
    { title = "Matrix times matrix", dir = "17-matriz-vezes-matriz", summary = "where the row-by-column rule comes from, shapes, transpose, batches, broadcasting and the cost of the calculation" },
    { title = "The chain rule with matrices", dir = "18-a-regra-da-cadeia-com-matrizes", summary = "the Jacobian, the gradient of a weight matrix and backpropagation" },
    { title = "The attention formula", dir = "19-a-formula-da-atencao", summary = "queries, keys and values, the division by √d, masks and multiple heads" },
    { title = "Matrices that move space", dir = "20-matrizes-que-movem-o-espaco", summary = "rotating, stretching, flattening, determinant, inverse and rank" },
    { title = "Eigenvalues and eigenvectors", dir = "21-autovalores-e-autovetores", summary = "directions that do not turn, applying the same matrix many times, the Hessian and the ravine" },
    { title = "SVD and PCA", dir = "22-svd-e-pca", summary = "every matrix rotates, stretches and rotates; compression, principal components and LoRA" },
]

[[extra.modules]]
title = "Probability and information"
summary = "How to calculate with what you do not know for sure, and where loss functions come from."
lessons = [
    { title = "Counting chances", dir = "23-contar-chances", summary = "events, random variables, distributions, independence" },
    { title = "When information changes the odds", dir = "24-quando-uma-informacao-muda-a-conta", summary = "joint and conditional probability, Bayes' theorem and how a language model scores a sentence" },
    { title = "Mean and spread", dir = "25-media-e-dispersao", summary = "expected value, variance, standard deviation, covariance and correlation" },
    { title = "Probability as area", dir = "26-probabilidade-como-area", summary = "density and integrals, adding up thinner and thinner slices" },
    { title = "The bell curve", dir = "27-a-curva-do-sino", summary = "the normal distribution and why it shows up so often" },
    { title = "Adding noise", dir = "28-somar-ruido", summary = "Gaussians in several dimensions, reparameterization and the steps of a diffusion model" },
    { title = "Likelihood", dir = "29-verossimilhanca", summary = "choosing the parameters that best explain the data, and where MSE and weight decay come from" },
    { title = "Samples and uncertainty", dir = "30-amostras-e-incerteza", summary = "standard error, intervals, bootstrap, Monte Carlo" },
    { title = "Was it luck?", dir = "31-foi-sorte", summary = "comparing two models, p-values, permutation tests and the danger of testing twenty things" },
    { title = "Entropy and cross-entropy", dir = "32-entropia-e-cross-entropy", summary = "surprise, entropy, KL divergence, perplexity and the classification loss" },
    { title = "What you can't see", dir = "33-o-que-nao-se-ve", summary = "latent variables, Jensen's inequality, the ELBO and the gradient of an expected value" },
]
+++

This course is for people who use ML models at work or in research and get stuck when the formula shows up. It starts with bakery arithmetic and ends at the math of a deep learning paper. You need to know how to add, subtract, multiply and divide, including negative numbers and decimals. The rest is built here, in the order in which you need it.

Each lesson has everyday examples, calculations worked out step by step, graphs to play with and exercises with solutions. Lessons build on the earlier ones, so it is worth following the sequence.
