+++
title = "Mean and spread"
description = "Two bus lines with the same average time can be very different. How to measure spread, and how much two things vary together."
date = "2026-12-24"
weight = 25
slug = "media-e-dispersao"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-spread"
math = true
toc = true
+++

# Two bus lines

Two bus lines take you to work. One week you rode line A, the next week line B, and you wrote down how long each trip took, in minutes (made-up numbers):

| Trip | 1 | 2 | 3 | 4 | 5 | Mean |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Line A | 30 | 27 | 33 | 29 | 31 | 30 |
| Line B | 25 | 45 | 30 | 15 | 35 | 30 |

Both add up to 150 minutes in 5 trips, a mean of 30. Going by the mean, it makes no difference. But someone who has to be there in 40 minutes is never late on line A and misses the mark on 1 trip out of 5 on line B.

The mean says where the values sit. What is missing is a number that says how far they stray from it, and then a third one, which says whether two things go up and down together. Before that, the mean has to learn to deal with chances.

# Expected value

You wrote down the delays of a third line for 10 days: no delay on 6 days, 5 minutes on 3 days, 20 minutes on 1 day. The average delay is

\\[
\\frac{0 \\cdot 6 + 5 \\cdot 3 + 20 \\cdot 1}{10} = \\frac{35}{10} = 3.5
\\]

Hand the division by 10 to each term:

\\[
0 \\cdot 0.6 + 5 \\cdot 0.3 + 20 \\cdot 0.1 = 3.5
\\]

Each value went in multiplied by the fraction of the days on which it happened. It is the weighted average from lesson 5, with weights that add up to 1. Swap "fraction of the days" for "probability" and the calculation works for any random variable \\(X\\) with distribution \\(p\\):

\\[
\\mathbb{E}[X] = \\sum\_{x} x \\cdot p(x)
\\]

Read it as "the expected value of X," or "the expectation of X." The sum runs over all possible values, each one weighted by its chance. It is also written \\(\\mu\\), the Greek letter mu.

For a die, each face has a chance of 1/6:

\\[
\\mathbb{E}[X] = \\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \\frac{21}{6} = 3.5
\\]

The name is misleading. Nobody expects to see 3.5 on a die. The expected value is the number that the average of many rolls gets close to, the way the frequencies of lesson 23 got close to the probabilities.

One case will come up a lot. A Bernoulli is 1 with probability \\(p\\) and 0 with probability \\(1 - p\\), so \\(\\mathbb{E}[X] = 1 \\cdot p + 0 \\cdot (1 - p) = p\\). The mean of a column of zeros and ones is the fraction of ones. That is what accuracy is.

## Linearity

Suppose you walk 5 minutes to the bus stop. Every trip on line A gets 5 minutes longer, and so does the mean: 35. Measure in seconds and every time is multiplied by 60, and so is the mean: the 30 minutes become 1,800 seconds. For fixed numbers \\(a\\) and \\(b\\):

\\[
\\mathbb{E}[aX + b] = a \\, \\mathbb{E}[X] + b
\\]

It comes out of the definition: \\(\\sum (ax + b) \\, p(x) = a \\sum x \\, p(x) + b \\sum p(x)\\), and the last sum is 1.

With two random variables, the mean of the sum is the sum of the means:

\\[
\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y]
\\]

Going by line A and coming back by line B, the mean total time is \\(30 + 30 = 60\\). For two dice, \\(3.5 + 3.5 = 7\\), the most common sum of lesson 23.

This rule does not ask for independence. The top face and the bottom face of a die always add up to 7, so one determines the other. Even so, each has a mean of 3.5, and \\(3.5 + 3.5 = 7\\). The reason is in the table at the top: the total of the ten times is the same whether you add line by line or trip by trip.

The two rules together are the **linearity** of the expected value, and it pays off a debt from lesson 23. In dropout, the output \\(h\\) of a neuron is multiplied by a mask \\(M\\), which is 1 with probability 0.8 and 0 the rest of the time, and then divided by 0.8:

\\[
\\mathbb{E}\\left[\\frac{M h}{0.8}\\right] = \\frac{h}{0.8} \\cdot \\mathbb{E}[M] = \\frac{h}{0.8} \\cdot 0.8 = h
\\]

On average, the next layer receives the same as it would without dropout. Without the division, it would receive \\(0.8h\\) in training and \\(h\\) in use.

## The expected value of a function

Sometimes what matters is the mean of a calculation done with \\(X\\). Do the calculation on each value and weight it by the same chance: \\(\\mathbb{E}[g(X)] = \\sum\_{x} g(x) \\cdot p(x)\\). For the square of the face of the die:

\\[
\\begin{aligned}
\\mathbb{E}[X^2] &= \\frac{1 + 4 + 9 + 16 + 25 + 36}{6} \\\\[4pt]
&= \\frac{91}{6} \\approx 15.17
\\end{aligned}
\\]

The square of the mean is \\(3.5^2 = 12.25\\). The mean of the squares is not the square of the mean, and the difference between the two numbers gets a name in a moment. The loss of a model is an expected value of this kind: \\(g\\) is the loss on one example, and the mean is over the examples.

# Variance and standard deviation

Back to the buses. To measure the spread, the natural thing is to look at the distance from each time to the mean:

| Trip | 1 | 2 | 3 | 4 | 5 |
|---|:-:|:-:|:-:|:-:|:-:|
| Line A, distance to 30 | 0 | −3 | 3 | −1 | 1 |
| Line B, distance to 30 | −5 | 15 | 0 | −15 | 5 |

The first idea is to average the distances. It doesn't work: \\(0 - 3 + 3 - 1 + 1 = 0\\), and line B gives zero too. It always does, because \\(\\mathbb{E}[X - \\mu] = \\mathbb{E}[X] - \\mu = 0\\). The distances above cancel the distances below.

The sign has to go. One way out is the absolute value: the average distance is \\((0 + 3 + 3 + 1 + 1)/5 = 1.6\\) minutes on line A and \\(40/5 = 8\\) minutes on line B. It works, and some people use it. The other way out is to square:

\\[
\\begin{aligned}
\\text{A:}\\; & \\frac{0 + 9 + 9 + 1 + 1}{5} = \\frac{20}{5} = 4 \\\\[4pt]
\\text{B:}\\; & \\frac{25 + 225 + 0 + 225 + 25}{5} = \\frac{500}{5} = 100
\\end{aligned}
\\]

This is the **variance**: the mean of the squared distances to the mean.

\\[
\\operatorname{Var}(X) = \\mathbb{E}\\left[(X - \\mu)^2\\right]
\\]

Read it as "the variance of X." Its unit is the square minute, which nobody knows how to read. The square root gives the unit back: \\(\\sqrt{4} = 2\\) minutes on line A and \\(\\sqrt{100} = 10\\) minutes on line B. This is the **standard deviation**, written \\(\\sigma\\), the Greek letter sigma. The variance is \\(\\sigma^2\\). Read the standard deviation as the typical distance to the mean: line A tends to land some 2 minutes from the 30, and line B, some 10.

{{ lesson_video(name="distancias-ao-quadrado-en", title="Animation: a square on each distance to the mean", caption="The five times of line A. The distances to the mean add up to zero. The squared distances add up to 20, their mean is 4 and the square root is 2.") }}

Why the square, if the absolute value is simpler? The square has a derivative at every point, and the absolute value has a corner at zero (lesson 7). The square gives more weight to large distances: the 15-minute deviation counts 225, as much as 225 deviations of 1 minute. And the variances of independent things add up, as you will see in this lesson. Absolute deviations have no rule like that.

{{ result_chart(id="espalhamento", title="A square on each distance to the mean", description="Interactive figure: five trip times on a line, with a square on the distance from each one to the mean. With the times of line A, the squares add up to 9 + 1 + 0 + 1 + 9 = 20, the variance is 4 and the standard deviation is 2. Stretching the distances 2 times takes the variance to 16.") }}

## Changing the scale

In the figure, take "Stretch" to 2. Each distance doubles, each square gets 4 times larger, and the variance goes from 4 to 16. Line B is line A stretched 5 times: the distances −15, −5, 0, 5 and 15 are 5 times −3, −1, 0, 1 and 3. The squares get 25 times larger, and the variance goes from 4 to 100. Now move "Shift." The dots travel together, the mean travels with them, and the distances do not change.

\\[
\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)
\\]

The \\(b\\) disappears, and the \\(a\\) comes out squared. In the standard deviation the root undoes the square: that of \\(aX + b\\) is \\(|a|\\) times that of \\(X\\).

## A shortcut

Expanding the square in the definition leads to a shorter formula. The second line uses linearity, and the third uses \\(\\mathbb{E}[X] = \\mu\\):

\\[
\\begin{aligned}
\\mathbb{E}\\left[(X - \\mu)^2\\right] &= \\mathbb{E}\\left[X^2 - 2\\mu X + \\mu^2\\right] \\\\
&= \\mathbb{E}[X^2] - 2\\mu \\, \\mathbb{E}[X] + \\mu^2 \\\\
&= \\mathbb{E}[X^2] - 2\\mu^2 + \\mu^2 \\\\
&= \\mathbb{E}[X^2] - \\mu^2
\\end{aligned}
\\]

\\[
\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2
\\]

The variance is the mean of the squares minus the square of the mean, the two numbers that were different for the die: \\(91/6 - 12.25 = 35/12 \\approx 2.92\\). For a Bernoulli, \\(X^2 = X\\), because \\(0^2 = 0\\) and \\(1^2 = 1\\). So \\(\\mathbb{E}[X^2] = p\\), and the variance is \\(p - p^2 = p(1 - p)\\).

Read backward, the shortcut gives the mean of the squares: \\(\\mathbb{E}[X^2] = \\sigma^2 + \\mu^2\\). This form comes back in lessons 28 and 33.

## Standardizing

A time of 33 minutes on line A and one of 45 on line B are delays of the same size, each on its own scale:

\\[
\\frac{33 - 30}{2} = 1.5 \\qquad\\qquad \\frac{45 - 30}{10} = 1.5
\\]

Both are 1.5 standard deviations above the mean. The calculation \\(z = \\frac{x - \\mu}{\\sigma}\\) is called **standardizing**, and the result is the z-score. By the scale rules, standardized values have mean 0 and variance \\(\\sigma^2/\\sigma^2 = 1\\), whatever the original unit. This is how the columns of a table, one in square meters and another in dollars, are put on the same scale.

```python
import numpy as np

a = np.array([30, 27, 33, 29, 31])     # line A, minutes
b = np.array([25, 45, 30, 15, 35])     # line B
print(a.mean(), a.var(), a.std())      # 30.0 4.0 2.0
print(b.mean(), b.var(), b.std())      # 30.0 100.0 10.0
print((a - a.mean()) / a.std())        # [ 0.  -1.5  1.5 -0.5  0.5]
```

It is the normalization from lesson 11, the one that rounded out the ravine. The "measure of how spread out the data are" that went unnamed there is the standard deviation. Normalization layers do the same inside the network: batch norm measures the mean and the standard deviation of each neuron on the batch, and layer norm those of one layer for a single example. After that, both multiply by a gain and add a shift, both learned.

# The variance of a sum

One die has variance \\(35/12 \\approx 2.92\\). What about the sum of two dice? The distribution from lesson 23 answers. The mean is 7. The sums 2 and 12 are 5 away and have 1 cell each, the sums 3 and 11 are 4 away and have 2 cells each, and so on. The squared distances, times the number of cells:

\\[
\\begin{aligned}
& 2 \\cdot (25 \\cdot 1 + 16 \\cdot 2 + 9 \\cdot 3 + 4 \\cdot 4 + 1 \\cdot 5) \\\\
& \\quad = 2 \\cdot 105 = 210
\\end{aligned}
\\]

There are 36 cells, so the variance is \\(210/36 = 35/6 \\approx 5.83\\). That is exactly \\(35/12 + 35/12\\). The variances added up. The standard deviations did not: each die has \\(\\sqrt{2.92} \\approx 1.71\\), and the sum has \\(\\sqrt{5.83} \\approx 2.42\\), less than \\(1.71 + 1.71 = 3.42\\). When one die comes up high, the other sometimes comes up low, and part of the spread cancels.

This depends on the dice being independent. Add a die to itself: \\(2X\\) has variance \\(4 \\cdot 35/12 \\approx 11.67\\), twice 5.83. Add the top face to the bottom face: it always gives 7, and the variance is zero. The terms have the same variance in all three sums, and there are three different results.

The general calculation shows where the difference comes from. Call the means \\(\\mu\_X\\) and \\(\\mu\_Y\\), and the distances to them \\(D\_X = X - \\mu\_X\\) and \\(D\_Y = Y - \\mu\_Y\\). The sum has mean \\(\\mu\_X + \\mu\_Y\\), so its distance to its own mean is \\(D\_X + D\_Y\\). The square of a sum has three terms, and linearity splits the mean into three:

\\[
\\begin{aligned}
& \\operatorname{Var}(X + Y) \\\\
& \\quad = \\mathbb{E}\\left[(D\_X + D\_Y)^2\\right] \\\\
& \\quad = \\mathbb{E}\\left[D\_X^2 + 2 D\_X D\_Y + D\_Y^2\\right] \\\\
& \\quad = \\mathbb{E}[D\_X^2] + 2 \\, \\mathbb{E}[D\_X D\_Y] + \\mathbb{E}[D\_Y^2] \\\\
& \\quad = \\operatorname{Var}(X) + 2 \\operatorname{Cov}(X, Y) + \\operatorname{Var}(Y)
\\end{aligned}
\\]

The middle term is new. It is the mean of the product of the two distances, the **covariance**:

\\[
\\operatorname{Cov}(X, Y) = \\mathbb{E}\\left[(X - \\mu\_X)(Y - \\mu\_Y)\\right]
\\]

For two independent dice it is zero, and you can see it in the table of 36 cells. In each row, the distance of the first die is fixed, and that of the second runs through −2.5, −1.5, −0.5, 0.5, 1.5 and 2.5, which add up to zero. Each row of products adds up to zero, and so does the whole table. The same argument works for any independent variables: knowing the value of the first does not change the chances of the second, and the distances of the second, weighted by their chances, always add up to zero. For them, the sum loses the middle term:

\\[
\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)
\\]

Notice that the calculation only needs zero covariance. Independence guarantees that, but it is not the only way: further on there is a pair with zero covariance that is not independent.

For the die added to itself, the covariance is the variance itself, \\(35/12\\), and the three terms add up to \\(4 \\cdot 35/12\\). With the bottom face, it is \\(-35/12\\), and everything cancels.

For \\(n\\) independent terms of variance \\(\\sigma^2\\), the sum has variance \\(n\\sigma^2\\) and standard deviation \\(\\sigma\\sqrt{n}\\). The spread of a sum grows with the square root of the number of terms. Hold on to that square root.

# Covariance and correlation

The covariance measures whether two things vary together. The six apartments from lessons 2 and 11 make a good example. The mean area is 55, the mean rent is 2,000, and lesson 11 already built the table of distances:

| Area − 55 | Rent − 2,000 | Product |
|:-:|:-:|:-:|
| −25 | −700 | 17,500 |
| −15 | −500 | 7,500 |
| −5 | −50 | 250 |
| 5 | 100 | 500 |
| 15 | 550 | 8,250 |
| 25 | 600 | 15,000 |
| | **Sum** | **49,000** |

All the products are positive. An apartment smaller than average pays less than average, and a minus times a minus is a plus. The covariance is \\(49{,}000/6 \\approx 8{,}166.67\\). If the large ones were the cheap ones, the products would be negative, and so would the covariance. With no relation at all, positives and negatives would cancel.

The sign is easy to read, the size is not. The unit of 8,166.67 is square meter times dollar, and measuring the rent in thousands of dollars divides the number by a thousand without changing anything about the apartments. The way out is to standardize. The standard deviations are \\(\\sigma\_X = \\sqrt{1{,}750/6} \\approx 17.08\\) and \\(\\sigma\_Y = \\sqrt{1{,}415{,}000/6} \\approx 485.63\\), and

\\[
\\rho = \\frac{\\operatorname{Cov}(X, Y)}{\\sigma\_X \\, \\sigma\_Y} = \\frac{8{,}166.67}{17.08 \\cdot 485.63} \\approx 0.985
\\]

This is the **correlation**, written \\(\\rho\\), the Greek letter rho. It has no unit and always lies between −1 and 1. The reason is in lesson 15. The divisions by 6 cancel, and what is left is \\(49{,}000 / (\\sqrt{1{,}750} \\cdot \\sqrt{1{,}415{,}000})\\): the dot product of the two vectors of distances divided by their lengths. The correlation is the cosine of the angle between those vectors. It is 1 when the points fall on a rising line, −1 on a falling line, and close to 0 when no line fits. If one of the variables never varies, the division is by zero, and the correlation does not exist.

{{ result_chart(id="correlacao", title="A cloud of points and its correlation", description="Interactive figure: 200 points drawn with the correlation chosen on the control, with the two means marked. With 0.8, most of the points are on the same side of both means and the cloud rises. With 0 the cloud is round, and with −1 it is a falling line.") }}

The figure starts with correlation 0.8. Of the 200 points, 161 are on the same side of both means, where the product of the distances is positive, and the cloud rises. Take the control to 0 and the cloud turns round. At −1 it becomes a falling line.

The slope of the least-squares line comes out of the same pieces. With both sums divided by 6, the formula from lesson 11 is

\\[
w = \\frac{\\operatorname{Cov}(X, Y)}{\\operatorname{Var}(X)} = \\frac{49{,}000}{1{,}750} = 28
\\]

## The covariance matrix

With several variables, the covariances of all the pairs go into a table, the **covariance matrix**, written \\(\\Sigma\\), the capital sigma. In lesson 22 the same letter was the matrix of singular values; here it is something else. With two variables:

\\[
\\Sigma = \\begin{bmatrix} \\operatorname{Var}(X) & \\operatorname{Cov}(X, Y) \\\\ \\operatorname{Cov}(X, Y) & \\operatorname{Var}(Y) \\end{bmatrix}
\\]

For area and rent:

\\[
\\Sigma \\approx \\begin{bmatrix} 291.67 & 8{,}166.67 \\\\ 8{,}166.67 & 235{,}833.33 \\end{bmatrix}
\\]

The variances sit on the diagonal, because \\(\\operatorname{Cov}(X, X) = \\operatorname{Var}(X)\\). The matrix is symmetric, because the order of the two factors in the product does not matter.

Lesson 22 already used this matrix without naming it. There, \\(X\\) was the table with the mean of each column subtracted. Each entry of \\(X^{\\top}X\\) is the dot product of two columns of \\(X\\), the sum of the products of the distances. Divided by the number of rows, \\(X^{\\top}X\\) is the covariance matrix: for the table in that lesson, \\(X^{\\top}X/5\\) has 4 on the diagonal and 2.4 off it. The principal components of PCA are its eigenvectors. It comes back in lesson 28.

## What correlation does not say

A high correlation does not say what causes what. In the months when more ice cream is sold there are more drownings, and nobody drowns because of ice cream: the heat raises both. A model learns correlations without making that distinction. If the cow is on grass in every training photo, grass becomes evidence of a cow.

And zero correlation does not mean independence. Draw \\(X\\) from −2, −1, 0, 1 and 2, with equal chances, and set \\(Y = X^2\\). The mean of \\(X\\) is 0, and that of \\(Y\\) is 2. The products of the distances are −4, 1, 0, −1 and 4, which add up to zero. The correlation is 0, and yet \\(X\\) determines \\(Y\\) completely. Correlation only sees straight-line relations. Independence makes the covariance zero, and the way back does not hold.

Even so, the variances of this pair add up. That of \\(X\\) is 2 and that of \\(Y\\) is 2.8. The sum \\(X + Y\\) comes out as 2, 0, 0, 2 or 6, with mean 2 and variance \\((0 + 4 + 4 + 0 + 16)/5 = 4.8\\), which is \\(2 + 2.8\\). To add variances, zero covariance is enough.

# Where this shows up in machine learning

Dropout, normalization and least squares have already come up. Two calculations are left, and both use the square root you held on to.

## The square root in the attention formula

Lesson 19 divided the dot products by \\(\\sqrt{d\_k}\\) and left the explanation for this lesson. The dot product of a query with a key is a sum of \\(d\\) terms, \\(q\_1 k\_1 + \\dots + q\_d k\_d\\). Assume, as the paper "Attention Is All You Need" (Vaswani et al., 2017, NeurIPS) does in a footnote, that the components are independent, with mean 0 and variance 1. Each term \\(q\_i k\_i\\) also has mean 0 and variance 1 (exercise 7 does that calculation). The sum of \\(d\\) independent terms has variance \\(d\\) and standard deviation \\(\\sqrt{d}\\).

With \\(d = 64\\), the scores typically land 8 away from zero, enough for the softmax to put almost all the weight on a single token. Dividing by \\(\\sqrt{d}\\) divides the variance by \\(d\\), by the scale rule, and it goes back to 1 for any \\(d\\).

{{ result_chart(id="soma-dos-termos", title="The dot product of two drawn vectors", description="Interactive figure: histogram of 4,000 dot products of vectors with d components drawn with mean 0 and variance 1. With d = 16, the measured standard deviation is close to 4, the square root of 16. Dividing by the square root of d, it stays close to 1 for any d.") }}

The figure starts with \\(d = 16\\): the 4,000 drawn dot products have a standard deviation close to 4. Take \\(d\\) to 64 and it gets close to 8. On the "Divided by √d" button, it stays close to 1 for any \\(d\\).

## The initial weights

The same calculation decides how to draw the initial weights of a network. A neuron with \\(n\\) inputs computes \\(z = w\_1 x\_1 + \\dots + w\_n x\_n\\). If the inputs have mean 0 and variance 1, and the weights are drawn with mean 0 and variance \\(\\sigma\_w^2\\), independently of each other and of the inputs, each term has variance \\(\\sigma\_w^2\\) (the same calculation as exercise 7), and \\(\\operatorname{Var}(z) = n\\sigma\_w^2\\). With 512 inputs and \\(\\sigma\_w = 1\\), each layer multiplies the standard deviation by \\(\\sqrt{512} \\approx 22.6\\). With \\(\\sigma\_w^2 = 1/n\\), the variance stays at 1 from layer to layer.

```python
import numpy as np

rng = np.random.default_rng(0)
n = 512
for scale in (1.0, 1 / np.sqrt(n)):
    h = rng.standard_normal(n)
    for layer in range(5):
        W = rng.standard_normal((n, n)) * scale
        h = W @ h
    print(round(float(h.std()), 2))    # 6099547.69, then 1.0
```

In five layers the values went past 6 million, close to \\(22.6^5 \\approx 5.9\\) million. With values like these, or with values that shrink at the same speed, training goes nowhere.

The two most used recipes refine the \\(1/n\\). The one from Glorot and Bengio, 2010, "Understanding the difficulty of training deep feedforward neural networks," AISTATS, uses variance \\(2/(n\_{\\text{in}} + n\_{\\text{out}})\\), with the number of inputs and the number of outputs of the layer: a middle ground that also keeps the size of the gradients in check on the way back. The one from He, Zhang, Ren and Sun, 2015, "Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification," ICCV, uses \\(2/n\_{\\text{in}}\\). With values symmetric around zero, the ReLU erases half of the mean of the squares, and the 2 makes up for it.

# Where people stumble

The most common mistake is adding standard deviations. Going by line A and coming back by line B, with independent times, the total does not have standard deviation \\(2 + 10 = 12\\). The variances are what add, \\(4 + 100 = 104\\), and the standard deviation is \\(\\sqrt{104} \\approx 10.2\\).

The second is moving a calculation inside the expected value. \\(\\mathbb{E}[X^2]\\) is not \\(\\mathbb{E}[X]^2\\), and in general \\(\\mathbb{E}[g(X)]\\) is not \\(g(\\mathbb{E}[X])\\). Only calculations of the form \\(aX + b\\) pass through.

The third is reading correlation as cause, or zero correlation as no relation.

The last is the division. This lesson divides by \\(n\\), and so does `np.var`. `np.cov`, `torch.var` and the pandas `var` divide by \\(n - 1\\) unless you say otherwise, and with little data the difference shows. Lesson 30 explains where the \\(n - 1\\) comes from.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\mathbb{E}[X]\\) or \\(\\mu\\) | expected value: each value times its chance, all added up |
| linearity | \\(\\mathbb{E}[aX + b] = a\\mathbb{E}[X] + b\\) and \\(\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y]\\), always |
| \\(\\mathbb{E}[g(X)]\\) | \\(\\sum g(x) \\, p(x)\\); in general different from \\(g(\\mathbb{E}[X])\\) |
| \\(\\operatorname{Var}(X)\\) or \\(\\sigma^2\\) | variance: mean of the squared distances to the mean |
| \\(\\sigma\\) | standard deviation: square root of the variance, in the unit of the data |
| \\(\\operatorname{Var}(aX + b)\\) | \\(a^2 \\operatorname{Var}(X)\\) |
| shortcut | \\(\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2\\) |
| \\(z = (x - \\mu)/\\sigma\\) | standardizing: the distance to the mean, in standard deviations |
| \\(\\operatorname{Cov}(X, Y)\\) | covariance: mean of the product of the two distances |
| \\(\\operatorname{Var}(X + Y)\\) | \\(\\operatorname{Var}(X) + \\operatorname{Var}(Y) + 2\\operatorname{Cov}(X, Y)\\); the last term vanishes when the covariance is zero, as under independence |
| \\(\\rho\\) | correlation: covariance divided by the two standard deviations, between −1 and 1 |
| \\(\\Sigma\\) | covariance matrix: variances on the diagonal, covariances off it |

# Exercises

**1.** A game costs $2 a round. It pays $10 with probability 0.1, $2 with probability 0.3 and nothing with probability 0.6. What is the expected value of the prize? Is it worth playing many times?

{% solution() %}
\\[
\\begin{aligned}
\\mathbb{E}[X] &= 10 \\cdot 0.1 + 2 \\cdot 0.3 + 0 \\cdot 0.6 \\\\
&= 1 + 0.6 + 0 = 1.6
\\end{aligned}
\\]

The average prize is $1.60, and each round costs $2. Over many rounds, you lose 40 cents a round, on average.
{% end %}

**2.** A line C made five trips in 26, 28, 30, 32 and 34 minutes. Compute the mean, the variance and the standard deviation. Is it more or less regular than line A?

{% solution() %}
The mean is \\(150/5 = 30\\). The distances are −4, −2, 0, 2 and 4, and the squares, 16, 4, 0, 4 and 16.

\\[
\\begin{aligned}
\\operatorname{Var}(X) &= \\frac{16 + 4 + 0 + 4 + 16}{5} \\\\[4pt]
&= \\frac{40}{5} = 8 \\\\[4pt]
\\sigma &= \\sqrt{8} \\approx 2.83
\\end{aligned}
\\]

It is a little less regular than line A, which has standard deviation 2.
{% end %}

**3.** In a city, the temperature at noon has mean 20 °C and standard deviation 5 °C. The conversion to Fahrenheit is \\(F = 1.8C + 32\\). What are the mean, the standard deviation and the variance in Fahrenheit?

{% solution() %}
Mean: \\(1.8 \\cdot 20 + 32 = 68\\) °F, by linearity.

Standard deviation: the 32 does not change the spread, and the 1.8 multiplies it: \\(1.8 \\cdot 5 = 9\\) °F.

Variance: \\(9^2 = 81\\). It is the variance in Celsius, 25, times \\(1.8^2 = 3.24\\).
{% end %}

**4.** Use the shortcut to compute the variance and the standard deviation of the dropout mask, a Bernoulli with \\(p = 0.8\\). Then find the \\(p\\) that gives the largest variance.

{% solution() %}
\\(\\mathbb{E}[M^2] = \\mathbb{E}[M] = 0.8\\), so \\(\\operatorname{Var}(M) = 0.8 - 0.8^2 = 0.8 - 0.64 = 0.16\\), and \\(\\sigma = 0.4\\).

In general the variance is \\(p - p^2\\). The derivative with respect to \\(p\\) is \\(1 - 2p\\): positive before \\(p = 0.5\\), zero there and negative after. The variance climbs to 0.25 and then comes down: the fair coin is the most uncertain Bernoulli.
{% end %}

**5.** The trip times are independent. a) You go by line A and come back by line B. What are the mean and the standard deviation of the total time? b) You make four trips on line B. What is the standard deviation of the total? And that of the mean of the four?

{% solution() %}
a) The mean is \\(30 + 30 = 60\\). The variances add: \\(4 + 100 = 104\\), and \\(\\sigma = \\sqrt{104} \\approx 10.2\\) minutes.

b) The total has variance \\(4 \\cdot 100 = 400\\) and standard deviation 20. The mean of the four is the total divided by 4, and dividing by 4 divides the standard deviation by 4: \\(20/4 = 5\\) minutes.

One trip has standard deviation 10, and the mean of four has 5. With four times as many trips, the standard deviation of the mean drops by half. Lesson 30 starts from here.
{% end %}

**6.** Five students studied for 1, 2, 3, 4 and 5 hours and got the grades 2, 4, 5, 4 and 5. Compute the covariance, the correlation and the slope of the least-squares line.

{% solution() %}
The means are 3 hours and a grade of 4. The distances of the hours are −2, −1, 0, 1 and 2, and those of the grades, −2, 0, 1, 0 and 1. The products are 4, 0, 0, 0 and 2, which add up to 6.

\\[
\\begin{aligned}
\\operatorname{Cov}(X, Y) &= \\frac{6}{5} = 1.2 \\\\[4pt]
\\operatorname{Var}(X) &= \\frac{4 + 1 + 0 + 1 + 4}{5} = 2 \\\\[4pt]
\\operatorname{Var}(Y) &= \\frac{4 + 0 + 1 + 0 + 1}{5} = 1.2
\\end{aligned}
\\]

\\[
\\begin{aligned}
\\rho &= \\frac{1.2}{\\sqrt{2} \\cdot \\sqrt{1.2}} \\approx \\frac{1.2}{1.414 \\cdot 1.095} \\\\[4pt]
&\\approx 0.775 \\\\[4pt]
w &= \\frac{1.2}{2} = 0.6
\\end{aligned}
\\]

Each extra hour of study goes with 0.6 more points on the grade, on average. The calculation does not say that the studying caused the grade.
{% end %}

**7.** Expanding the product in the definition, the covariance can also be written \\(\\mathbb{E}[XY] - \\mu\_X \\mu\_Y\\). Since it is zero for independent variables, for them the mean of a product is the product of the means: \\(\\mathbb{E}[XY] = \\mathbb{E}[X] \\cdot \\mathbb{E}[Y]\\). Let \\(q\\) and \\(k\\) be independent, each with mean 0 and variance 1. a) Find the mean and the variance of \\(qk\\). b) What is the standard deviation of the dot product of two such vectors with 256 components?

{% solution() %}
a) The mean is \\(\\mathbb{E}[qk] = \\mathbb{E}[q] \\cdot \\mathbb{E}[k] = 0 \\cdot 0 = 0\\). By the shortcut read backward, \\(\\mathbb{E}[q^2] = \\sigma^2 + \\mu^2 = 1 + 0 = 1\\), and the same goes for \\(k\\). Since \\(q^2\\) and \\(k^2\\) are independent too, \\(\\mathbb{E}[(qk)^2] = \\mathbb{E}[q^2] \\cdot \\mathbb{E}[k^2] = 1\\). By the shortcut, \\(\\operatorname{Var}(qk) = 1 - 0^2 = 1\\).

b) There are 256 independent terms of variance 1. The sum has variance 256 and standard deviation \\(\\sqrt{256} = 16\\). With \\(d\_k = 256\\), attention divides by 16.
{% end %}

**8.** The bus comes every 10 minutes and you get to the stop at a random moment. a) If the wait is measured in whole minutes, from 0 to 9, all equally likely, what is the chance of each value and what is the mean wait? b) Do it again measuring in half minutes: 0, 0.5, 1, and so on up to 9.5. c) What happens to the two numbers if the measurement is in seconds?

{% solution() %}
a) There are 10 values, each with a chance of 1/10. The mean is \\((0 + 1 + \\dots + 9)/10 = 45/10 = 4.5\\) minutes.

b) There are 20 values, each with a chance of 1/20. They add up to 95, and the mean is \\(95/20 = 4.75\\) minutes.

c) There are 600 values, each with a chance of 1/600, and the mean comes to about 4.99 minutes.

The mean gets close to 5. The chance of each exact value gets close to zero, and adding up "value times chance" gets stranger and stranger. The next lesson solves this by trading the sum for an area.
{% end %}
