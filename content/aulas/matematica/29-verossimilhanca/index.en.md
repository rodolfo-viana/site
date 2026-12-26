+++
title = "Likelihood"
description = "A coin came up heads 7 times out of 10. What coin is it? The same question produces MSE, cross-entropy and weight decay."
date = "2026-12-24"
weight = 29
slug = "verossimilhanca"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-likelihood"
math = true
toc = true
+++

# Seven heads in ten

A friend shows up with a slightly bent coin and swears it is fair. You toss it ten times and write down: heads, tails, heads, heads, tails, heads, heads, heads, tails, heads. Seven heads and three tails.

That is enough to raise an eyebrow, but a fair coin does this now and then too. So hold the accusation and compare candidates. Each possible coin is a Bernoulli from lesson 23, with a number \\(p\\) that gives the probability of heads on each toss. The tosses are independent, so the probability of the whole sequence is a product: one \\(p\\) for each heads and one \\(1 - p\\) for each tails.

\\[
p \\cdot (1-p) \\cdot p \\cdot p \\cdot (1-p) \\cdot p \\cdot p \\cdot p \\cdot (1-p) \\cdot p = p^7 \\, (1-p)^3
\\]

Three candidates:

| Coin | Calculation | Probability of your sequence |
|---|---|---|
| \\(p = 0.5\\) | \\(0.5^7 \\cdot 0.5^3\\) | 0.00098 |
| \\(p = 0.7\\) | \\(0.7^7 \\cdot 0.3^3\\) | 0.00222 |
| \\(p = 0.9\\) | \\(0.9^7 \\cdot 0.1^3\\) | 0.00048 |

All three numbers are tiny, and that is normal. Ten tosses have \\(2^{10} = 1{,}024\\) possible sequences, the total probability of 1 is split among all of them, and almost all get a tiny slice. What matters is the comparison: the 0.7 coin makes your data 2.3 times more probable than the fair coin does, and 4.6 times more probable than the 0.9 coin does.

{{ result_chart(id="moeda", title="Which coin explains the tosses best", description="Interactive figure: a row of ten tosses, 7 heads and 3 tails, and the curve that gives the probability of that sequence for each value of p. With p equal to 0.5, the probability is about 0.00098. The maximum is at p equal to 0.7, with about 0.0022.") }}

Drag \\(p\\) and watch the point ride up and down the curve. Then change the number of heads and tails: the peak follows the proportion of heads.

# The data stay, the coin changes

In lesson 23 the coin was known, and the question was the probability of each outcome. Here the situation is reversed. The data have already happened and are sitting on the table, and the thing that varies is \\(p\\).

The expression \\(p^7 (1-p)^3\\), read as a function of \\(p\\) with the data held fixed, is called the **likelihood** of \\(p\\). One way to write it:

\\[
P(\\text{data} \\mid p) = p^7 \\, (1-p)^3
\\]

The bar is the one from lesson 24 and is read "given": the probability of the data if the coin is the one with parameter \\(p\\). Some books replace the bar with a semicolon, \\(P(\\text{data}; \\, p)\\), as a reminder that \\(p\\) is a knob you turn and not an outcome that was drawn. In ML papers the bar dominates, with \\(\\theta\\) in place of \\(p\\) when there are many parameters: \\(p(x \\mid \\theta)\\), \\(p\_\\theta(x)\\) or \\(\\mathcal{L}(\\theta)\\). The script \\(\\mathcal{L}\\) is also used for the loss, and in a few sections you will see that this is less confusing than it sounds.

The word changes because the reading changes. The likelihood of 0.7 is 0.00222. That does **not** mean the coin has a 0.222% chance of being the 0.7 one. The number answers "if this were the coin, what would be the chance of seeing these data?", and not "having seen these data, what is the chance that this is the coin?". Lesson 24 spent a whole medical test showing that these two questions have different answers.

There is a simple check. With the coin fixed, the probabilities of the 1,024 sequences add up to 1. With the data fixed, the likelihood across all values of \\(p\\) does not: the area under the curve in the figure is \\(1/1{,}320 \\approx 0.00076\\). Something without area 1 is not a distribution (lesson 26).

One detail about order. If you had written down only the count, 7 heads in 10, the calculation would gain the factor 120 from the binomial, which counts the possible orders. The three rows of the table would be multiplied by 120 and give 0.117, 0.267 and 0.057. The winner would be the same. A factor that does not depend on the parameter does not move the maximum, and this lesson will use that fact several times.

# The log comes back

With 10 tosses the product was close to 0.002. With 2,000 it would have more than 500 zeros after the decimal point, and the computer would round it to zero. It is the problem of the 400-word text from lesson 4, and the way out is the same: take the log, which turns a product into a sum.

\\[
\\ell(p) = \\ln\\bigl(p^7 (1-p)^3\\bigr) = 7 \\ln(p) + 3 \\ln(1-p)
\\]

The letter \\(\\ell\\) is a script lowercase L, and \\(\\ell(p)\\) is the **log-likelihood**. For the three candidates:

| \\(p\\) | \\(7 \\ln(p)\\) | \\(3 \\ln(1-p)\\) | \\(\\ell(p)\\) |
|---|---|---|---|
| 0.5 | −4.85 | −2.08 | −6.93 |
| 0.7 | −2.50 | −3.61 | −6.11 |
| 0.9 | −0.74 | −6.91 | −7.65 |

The log is increasing, so whoever was winning keeps winning: −6.11 is the largest of the three, being the least negative. In the figure, switch the scale to the log and check that the peak does not move.

Three candidates is not much. To find the best of all, use the method from lesson 10: differentiate and set to zero. The derivative of \\(\\ln(p)\\) is \\(1/p\\) (lesson 8). The derivative of \\(\\ln(1-p)\\) needs the chain rule: \\(\\frac{1}{1-p}\\) times the derivative of \\(1 - p\\), which is −1.

\\[
\\ell^{\\prime}(p) = \\frac{7}{p} - \\frac{3}{1-p}
\\]

Now the zero:

\\[
\\begin{aligned}
\\frac{7}{p} - \\frac{3}{1-p} &= 0 \\\\
\\frac{7}{p} &= \\frac{3}{1-p} && \\text{move the second term to the other side} \\\\
7(1-p) &= 3p && \\text{multiply both sides by } p(1-p) \\\\
7 - 7p &= 3p \\\\
7 &= 10p \\\\
p &= 0.7
\\end{aligned}
\\]

The coin that best explains 7 heads in 10 is the one that lands heads 70% of the time. It is what common sense would say, which speaks well of the method. Redo the calculation with \\(k\\) heads in \\(n\\) tosses, and the 7 becomes \\(k\\), the 3 becomes \\(n - k\\), and out comes

\\[
\\hat{p} = \\frac{k}{n}
\\]

It is read "p hat". The hat marks a value estimated from data, like the \\(\\hat{y}\\) of lesson 2. This \\(\\hat{p}\\) is the **maximum likelihood estimate**, which papers shorten to **MLE**.

It remains to check that the point is a maximum. The second derivative is \\(-\\frac{7}{p^2} - \\frac{3}{(1-p)^2}\\), negative for any \\(p\\) between 0 and 1. By the test from lesson 10, the curve is an upside-down bowl everywhere, and the point of zero derivative is the top.

One last swap. Optimizers minimize, so the habit is to flip the sign: \\(-\\ell(p)\\) is the **negative log-likelihood**, or **NLL**. Maximizing \\(\\ell\\) and minimizing \\(-\\ell\\) give the same \\(p\\). For the 0.7 coin, the NLL is 6.11 in total, or 0.61 per toss. Keep that format in mind, "mean of minus the log of the probability". It comes back two sections from now under a name you know.

# A bell on top of the data

You timed the bus ride to work on five mornings: 27, 29, 30, 31 and 33 minutes. The data are made up. Suppose these times come from a normal distribution (lesson 27). Which one? Now there are two parameters to choose, the mean \\(\\mu\\) and the standard deviation \\(\\sigma\\).

An exact time, such as 27 minutes on the dot, has probability zero in a continuous distribution (lesson 26). What the normal offers is the density \\(p(x)\\), the height of the curve at \\(x\\). The probability of landing in a small window of width \\(\\Delta\\) around \\(x\\) is approximately \\(p(x) \\cdot \\Delta\\). The width of the window is the same for every candidate, so it is one more factor that does not depend on the parameter. The likelihood uses the heights.

Start with a guess: \\(\\mu = 28\\) and \\(\\sigma = 2\\). The heights of the bell at the five points are 0.176, 0.176, 0.121, 0.065 and 0.009. The product, computed from the heights before rounding, is 0.0000021, or \\(2.1 \\times 10^{-6}\\), and the sum of the logs is −13.06. The 33-minute ride ended up in the tail, with height 0.009, and dragged the product down by itself.

{{ result_chart(id="sino-nos-dados", title="A normal curve fitted to five data points", description="Interactive figure: five bus times marked on an axis and a normal curve that changes place and width with the mean and the standard deviation. With mean 28 and deviation 2, the sum of the logs of the heights is −13.06. The maximum, −10.56, is at mean 30 and deviation 2.") }}

Move the two controls until you cannot improve any further. You will stop near \\(\\mu = 30\\) and \\(\\sigma = 2\\), with −10.56. To see where these numbers come from, take the log of the normal density:

\\[
\\begin{aligned}
p(x \\mid \\mu, \\sigma) &= \\frac{1}{\\sigma \\sqrt{2\\pi}} \\; e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\\\
\\ln p(x \\mid \\mu, \\sigma) &= -\\ln(\\sigma) - \\tfrac{1}{2} \\ln(2\\pi) - \\frac{(x-\\mu)^2}{2\\sigma^2}
\\end{aligned}
\\]

The division became a subtraction of logs, and \\(\\ln(e^{\\text{something}})\\) gave back the something. The last term is a parabola in \\(x\\), the one lesson 27 promised. Adding over the \\(n\\) data points:

\\[
\\ell(\\mu, \\sigma) = -n \\ln(\\sigma) - \\frac{n}{2} \\ln(2\\pi) - \\frac{1}{2\\sigma^2} \\sum\_{i=1}^{n} (x\_i - \\mu)^2
\\]

Only the last term has \\(\\mu\\), and it comes with a minus sign. Maximizing \\(\\ell\\) in \\(\\mu\\) is minimizing the sum of the squared distances. Differentiate that sum with respect to \\(\\mu\\) and set it to zero:

\\[
\\begin{aligned}
-2 \\sum\_{i=1}^{n} (x\_i - \\mu) &= 0 \\\\
\\sum\_{i=1}^{n} x\_i - n\\mu &= 0 && \\text{the sum of } n \\text{ copies of } \\mu \\text{ is } n\\mu \\\\
\\hat{\\mu} &= \\frac{1}{n} \\sum\_{i=1}^{n} x\_i
\\end{aligned}
\\]

It is the mean. The calculation you have been doing since lesson 5 is the maximum likelihood estimate of the center of a normal. For the bus data, \\(150 / 5 = 30\\).

For \\(\\sigma\\), call the sum of squares \\(S\\) and differentiate \\(\\ell\\) with respect to \\(\\sigma\\). The term \\(-n \\ln(\\sigma)\\) gives \\(-n/\\sigma\\). The term \\(-\\frac{S}{2} \\sigma^{-2}\\) gives \\(S \\sigma^{-3}\\), by the power rule.

\\[
\\begin{aligned}
-\\frac{n}{\\sigma} + \\frac{S}{\\sigma^3} &= 0 \\\\
\\frac{S}{\\sigma^3} &= \\frac{n}{\\sigma} \\\\
\\hat{\\sigma}^2 &= \\frac{S}{n} = \\frac{1}{n} \\sum\_{i=1}^{n} (x\_i - \\hat{\\mu})^2 && \\text{multiply both sides by } \\sigma^3 / n
\\end{aligned}
\\]

It is the variance from lesson 25. In the data, the distances to 30 are −3, −1, 0, 1 and 3, the squares add up to 20, and \\(20 / 5 = 4\\). So \\(\\hat{\\sigma} = 2\\). The division is by \\(n\\). Many programs divide by \\(n - 1\\), and lesson 30 explains why.

The two terms with \\(\\sigma\\) pull in opposite directions. A bell that is too wide is low everywhere: with \\(\\mu = 30\\) and \\(\\sigma = 4\\), the sum drops to −12.15. A bell that is too narrow leaves data in the tail: with \\(\\sigma = 1\\), it drops to −14.59.

{{ lesson_video(name="achar-o-sino-en", title="Animation: a bell slides over five data points while the sum of the logs of the heights is drawn below, with the maximum at the mean", caption="The bell travels over the data with its width fixed at 2. Below, the sum of the logs of the heights for each position of the center. The lower curve is a parabola, and its top is at the mean of the data.") }}

# Where the MSE comes from

Go back to the rents of lessons 2 and 11: six apartments from 30 to 80 m² and the line \\(\\hat{y} = 28x + 460\\). Since lesson 2 the error has been squared, with two practical justifications: a large error weighs more, and the derivative comes out easily. There is a third one, which ties the square to an assumption about the noise.

Suppose each rent is the line plus normal noise, in the format of lesson 28:

\\[
y\_i = w x\_i + b + \\sigma \\, \\varepsilon\_i \\qquad\\qquad \\varepsilon\_i \\sim \\mathcal{N}(0, 1)
\\]

The noises are independent of one another, and \\(\\sigma\\) is the same for every apartment. Put another way, \\(y\_i\\) comes from a bell centered on the line, \\(\\mathcal{N}(w x\_i + b, \\, \\sigma^2)\\). The log-likelihood is the one from the previous section, with \\(w x\_i + b\\) in place of \\(\\mu\\):

\\[
\\ell(w, b) = -n \\ln(\\sigma) - \\frac{n}{2} \\ln(2\\pi) - \\frac{1}{2\\sigma^2} \\sum\_{i=1}^{n} \\bigl(y\_i - (w x\_i + b)\\bigr)^2
\\]

The first two terms have neither \\(w\\) nor \\(b\\). The third is the sum of the squared errors, multiplied by a negative number. Maximizing \\(\\ell\\) in \\(w\\) and \\(b\\) is minimizing that sum, and dividing by \\(n\\) to get the MSE does not move the minimum. **The least squares line of lesson 11 is the maximum likelihood estimate when the noise is normal.**

The \\(\\sigma\\) comes out of the data too, by the calculation of the previous section: \\(\\hat{\\sigma}^2\\) is the mean of the squared errors, that is, the MSE itself. For the line \\(28x + 460\\), \\(\\hat{\\sigma} = \\sqrt{7{,}167} \\approx 84.7\\) dollars. The "typical error of about $85" from lesson 2 was the estimated standard deviation of the noise.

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

The line with the smaller MSE has the larger log-likelihood, as the calculation predicted.

This does not prove that the noise in the rents is normal, or that the MSE is the correct loss. It shows that, if the noise is normal and has the same size everywhere, minimizing the MSE is maximizing the likelihood.

There is another reason to use the MSE, one that doesn't depend on the bell: it takes the guess to the mean. If \\(y\\) is 1 with chance 0.8 and 0 with chance 0.2, the guess with the smallest expected squared error is 0.8. The expected error there is 0.16, and at 0.7 or 0.9 it is 0.17.

With outliers, the points far away from the rest, the assumption of normal noise is a bad one. The normal gives almost zero density to huge errors, and the fit bends over backwards to avoid them, like the mean chasing the millionaire in lesson 5. Swap the bell for the Laplace distribution, with density proportional to \\(e^{-\\lvert \\text{error} \\rvert / s}\\), and the same calculation produces the sum of the absolute errors, the MAE, which is more tolerant of a stray point.

# Where cross-entropy comes from

A classifier receives three photos. To the right class of each one it gave probability 0.7, 0.4 and 0.9. Treating the photos as independent, the likelihood of the labels is the product:

\\[
0.7 \\cdot 0.4 \\cdot 0.9 = 0.252
\\]

The log-likelihood is \\(\\ln(0.7) + \\ln(0.4) + \\ln(0.9) \\approx -1.378\\). Flip the sign and divide by 3: 0.459.

It is the cross-entropy of lesson 5, the mean of minus the log of the probability of the right class. There it was presented as a loss that punishes misplaced confidence. Now it has an origin: it is the NLL per example of a model that treats each label as drawn from a categorical distribution (lesson 23), with the probabilities that come out of the softmax.

\\[
\\text{mean NLL} = -\\frac{1}{n} \\sum\_{i=1}^{n} \\ln p\_\\theta(y\_i \\mid x\_i)
\\]

Here \\(p\_\\theta(y\_i \\mid x\_i)\\) is the probability that the model with parameters \\(\\theta\\) gives to the right label \\(y\_i\\) when it receives the input \\(x\_i\\).

```python
import numpy as np

p_right = np.array([0.7, 0.4, 0.9])  # probability given to the right class
print(np.prod(p_right))  # 0.252
print(-np.mean(np.log(p_right)))  # 0.4594...
```

The coin is the two-class case. Write \\(y = 1\\) for heads and \\(y = 0\\) for tails. The NLL of one toss is

\\[
-\\bigl[\\, y \\ln(p) + (1 - y) \\ln(1 - p) \\,\\bigr]
\\]

With \\(y = 1\\) what is left is \\(-\\ln(p)\\), and with \\(y = 0\\) what is left is \\(-\\ln(1-p)\\). The frameworks call this expression **binary cross-entropy**, and its mean over the ten tosses, with \\(p = 0.7\\), is the 0.61 you kept in mind.

A language model does the same thing with tokens. By the product rule of lesson 24, the probability of a text is the product of the probabilities of each token given the previous ones, and the log turns that into a sum:

\\[
\\ln p\_\\theta(\\text{text}) = \\sum\_{t} \\ln p\_\\theta(w\_t \\mid w\_1, \\ldots, w\_{t-1})
\\]

Training the model is adjusting \\(\\theta\\) to raise this sum on the training text. When a paper says "we maximize the log-likelihood of the data" or "we minimize the negative log-likelihood", this is the calculation.

| Assumption about the data | Loss that comes out |
|---|---|
| normal noise around the prediction | MSE |
| Laplace noise around the prediction | MAE |
| label drawn from a Bernoulli | binary cross-entropy |
| label drawn from a categorical | cross-entropy |

That is why the same \\(\\mathcal{L}\\) serves for "likelihood" and for "loss" without anyone complaining: in a good share of papers, the loss is the likelihood with a log and a flipped sign.

# Three heads in three

Another coin, three tosses, three heads. Maximum likelihood answers \\(\\hat{p} = 3/3 = 1\\): a coin that never lands tails. With \\(p = 1\\), the probability of the data is \\(1^3 = 1\\), and no other candidate reaches that. You would not bet your paycheck on that conclusion.

The method did what it was asked. It only sees the data and, with three tosses, it sees little. In a language model built from counts, the same flaw would give probability zero to every word that did not appear in training. In a network with millions of parameters, it shows up as a model that memorizes the training examples instead of learning the pattern, which is called **overfitting**.

What the calculation lacks is what you already knew before tossing: coins tend to stay close to 0.5. The Bayes rule of lesson 24 says how to put the two things together.

\\[
p(\\theta \\mid \\text{data}) \\; \\propto \\; p(\\text{data} \\mid \\theta) \\cdot p(\\theta)
\\]

The symbol \\(\\propto\\) is read "is proportional to": equal, up to a factor that does not depend on \\(\\theta\\). The omitted factor is the division by \\(P(\\text{data})\\), which only sets the area to 1. The \\(p(\\theta)\\) is the **prior**, what you believed before the data. The \\(p(\\theta \\mid \\text{data})\\) is the **posterior**, and this one is a distribution over the parameter. In the middle sits the likelihood.

For the coin, a convenient prior is to pretend that, before tossing, you had already seen \\(a\\) heads and \\(a\\) tails:

\\[
\\text{prior}(p) \\; \\propto \\; p^{a} \\, (1-p)^{a}
\\]

With \\(a = 1\\) it is a gentle hill with its peak at 0.5, and the larger the \\(a\\), the narrower the hill. Multiply by the likelihood of \\(k\\) heads in \\(n\\) tosses:

\\[
p^{k} (1-p)^{n-k} \\cdot p^{a} (1-p)^{a} = p^{k+a} \\, (1-p)^{n-k+a}
\\]

It looks just like the likelihood of a coin with \\(k + a\\) heads in \\(n + 2a\\) tosses, and you already know how to find the maximum of that one:

\\[
\\hat{p}\_{\\text{MAP}} = \\frac{k + a}{n + 2a}
\\]

The acronym comes from _maximum a posteriori_: the highest point of the posterior. For 3 heads in 3 with \\(a = 1\\), the result is \\((3+1)/(3+2) = 0.8\\). The calculation is still suspicious of the coin, but it stopped swearing that it never lands tails. Adding 1 to each count is what count-based language models call _add-one smoothing_.

{{ result_chart(id="prior", title="The prior holds the estimate when the data are few", description="Interactive figure: three curves over the values of p, the likelihood, the prior and the posterior, each drawn relative to its own peak. With 3 heads in 3 and a prior worth 1 imaginary heads and 1 imaginary tails, maximum likelihood is at p equal to 1 and the MAP estimate at 0.8.") }}

Change the data in the figure. With 7 heads in 10, the MAP estimate is \\(8/12 \\approx 0.667\\). With 70 in 100, it is \\(71/102 \\approx 0.696\\), almost the 0.7 of maximum likelihood. The prior weighs a lot when the data are few and fades when they are many.

# Where weight decay comes from

Swap the coin for the weights of a network. A common prior says that, before seeing the data, each weight \\(w\_j\\) comes from a normal centered at zero, \\(\\mathcal{N}(0, \\tau^2)\\), independent of the others. The letter \\(\\tau\\) is the Greek tau. Small weights are plausible, and huge weights need a justification. From the log of the normal density, the log of the prior is

\\[
\\ln p(w) = -\\frac{1}{2\\tau^2} \\sum\_{j} w\_j^2 + \\text{constant}
\\]

Add it to the log-likelihood of the regression with normal noise, with \\(\\sigma\\) and \\(\\tau\\) fixed. The log of the posterior becomes

\\[
-\\frac{1}{2\\sigma^2} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2 \\; - \\; \\frac{1}{2\\tau^2} \\sum\_{j} w\_j^2 \\; + \\; \\text{constant}
\\]

Maximizing this is minimizing the same expression with the signs flipped. Multiply everything by \\(2\\sigma^2 / n\\), which is positive and does not move the minimum:

\\[
\\underbrace{\\frac{1}{n} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2}\_{\\text{MSE}} \\; + \\; \\lambda \\sum\_{j} w\_j^2 \\qquad \\text{with} \\qquad \\lambda = \\frac{\\sigma^2}{n \\tau^2}
\\]

It is the L2 regularization from exercise 8 of lesson 5, which showed up there with no explanation. The \\(\\lambda\\) now has a reading. A narrow prior, with small \\(\\tau\\), gives a large \\(\\lambda\\) and pulls the weights hard toward zero. More data, large \\(n\\), give a small \\(\\lambda\\), as with the coin.

The derivative of the penalty with respect to a weight \\(w\\) is \\(2\\lambda w\\). One step of gradient descent becomes:

\\[
\\begin{aligned}
w\_{\\text{new}} &= w - \\eta \\Bigl( \\frac{\\partial \\, \\text{MSE}}{\\partial w} + 2\\lambda w \\Bigr) \\\\
&= (1 - 2\\eta\\lambda) \\, w - \\eta \\, \\frac{\\partial \\, \\text{MSE}}{\\partial w} && \\text{collect the two terms with } w
\\end{aligned}
\\]

Before the usual step, the weight is multiplied by a number slightly smaller than 1. Hence the name **weight decay**: at every step, the weights decay a little.

In SGD, the L2 penalty and weight decay are the same calculation, as you just saw. In Adam they are not. Adam adjusts the step of each parameter with a history of the derivatives (lesson 10), and the term \\(2\\lambda w\\), being inside the derivative, goes through the same adjustment. The result is that weights with a history of large gradients shrink less than the others. Loshchilov and Hutter (2019, "Decoupled Weight Decay Regularization", ICLR) propose applying the shrinkage directly to the weight, outside that adjustment. The optimizer that does this is AdamW. That is why `weight_decay=0.01` has different effects in PyTorch's `Adam` and `AdamW`. In both, the number passed as `weight_decay` corresponds to the \\(2\\lambda\\) of this lesson, because the library multiplies `weight_decay` by \\(w\\) without the 2.

# Where people stumble

The most common mistake is reading the likelihood as the probability of the parameter. \\(P(\\text{data} \\mid p)\\) says how well each coin explains the data, and the curve does not have area 1. The probability of each value of the parameter is the posterior, which only exists after someone chooses a prior.

The second is comparing log-likelihoods of datasets of different sizes. The same 0.7 coin has \\(\\ell = -6.11\\) on 10 tosses and −61.1 on 100, without having gotten any worse. Divide by the number of examples before comparing. And do not be surprised by a positive value when there are densities in the calculation: a density can go above 1 (lesson 26), and its log is then above zero.

The third is the sign. A log-likelihood is maximized, an NLL is minimized. A table in a paper that reports "log-likelihood" wants larger numbers, and one that reports "NLL" wants smaller ones. Check the header before deciding who won.

The last is forgetting that the prior is a choice. Move the \\(a\\) in the last figure and the answer changes. Besides, maximum likelihood and MAP both return a single point, without saying how much to trust it: 7 heads in 10 and 700 in 1,000 give the same \\(\\hat{p} = 0.7\\). Measuring that difference is the subject of lesson 30.

# Summary

| Symbol or term | What it means |
|---|---|
| likelihood | probability, or density, of the data, read as a function of the parameter |
| \\(P(\\text{data} \\mid \\theta)\\), \\(p\_\\theta(x)\\), \\(\\mathcal{L}(\\theta)\\) | ways of writing the likelihood |
| \\(\\ell(\\theta)\\) | log-likelihood: the sum of the logs |
| \\(\\hat{p}\\), \\(\\hat{\\mu}\\), \\(\\hat{\\sigma}\\) | hat: a value estimated from data |
| MLE | maximum likelihood estimate: the parameter that makes the data most probable |
| \\(\\hat{p} = k/n\\) | MLE of the coin with \\(k\\) heads in \\(n\\) tosses |
| \\(\\hat{\\mu} = \\bar{x}\\) and \\(\\hat{\\sigma}^2 = \\frac{1}{n} \\sum\_i (x\_i - \\bar{x})^2\\) | MLE of the normal: the mean and the variance of the data |
| NLL | negative log-likelihood, \\(-\\ell\\): the loss that gets minimized |
| normal noise → MSE | least squares is maximum likelihood with normal noise |
| categorical → cross-entropy | cross-entropy is the mean NLL of a classifier |
| \\(\\propto\\) | proportional to: equal, up to a constant factor |
| prior \\(p(\\theta)\\) | what is assumed about the parameter before the data |
| posterior \\(p(\\theta \\mid \\text{data})\\) | distribution of the parameter after the data: likelihood times prior, with the area set to 1 |
| MAP | the highest point of the posterior |
| \\(\\lambda \\sum\_j w\_j^2\\) | L2 regularization: what is left of a normal prior on the weights, with \\(\\lambda = \\sigma^2 / (n\\tau^2)\\) |
| weight decay | multiplying each weight by \\(1 - 2\\eta\\lambda\\) at every step |

# Exercises

**1.** A coin landed heads 2 times in 5 tosses. Calculate the probability of the sequence for \\(p = 0.2\\), \\(p = 0.4\\) and \\(p = 0.6\\). Which candidate wins?

{% solution() %}
The expression is \\(p^2 (1-p)^3\\).

- \\(p = 0.2\\): \\(0.04 \\cdot 0.512 = 0.02048\\)
- \\(p = 0.4\\): \\(0.16 \\cdot 0.216 = 0.03456\\)
- \\(p = 0.6\\): \\(0.36 \\cdot 0.064 = 0.02304\\)

The 0.4 coin wins, and 0.4 is the proportion of heads, \\(2/5\\).
{% end %}

**2.** For the data of exercise 1, write the log-likelihood, differentiate it and find \\(\\hat{p}\\) without using the ready-made formula.

{% solution() %}
\\[
\\begin{aligned}
\\ell(p) &= 2 \\ln(p) + 3 \\ln(1-p) \\\\
\\ell^{\\prime}(p) &= \\frac{2}{p} - \\frac{3}{1-p} = 0 \\\\
2(1-p) &= 3p \\\\
2 &= 5p \\\\
\\hat{p} &= 0.4
\\end{aligned}
\\]
{% end %}

**3.** Four measurements: 4, 6, 8 and 10. Assuming a normal, find the maximum likelihood \\(\\hat{\\mu}\\) and \\(\\hat{\\sigma}\\).

{% solution() %}
The mean is \\((4 + 6 + 8 + 10)/4 = 7\\), so \\(\\hat{\\mu} = 7\\).

The distances to 7 are −3, −1, 1 and 3. The squares add up to \\(9 + 1 + 1 + 9 = 20\\), and \\(\\hat{\\sigma}^2 = 20/4 = 5\\). So \\(\\hat{\\sigma} = \\sqrt{5} \\approx 2.24\\).
{% end %}

**4.** A classifier gave the right class of four examples the probabilities 0.9, 0.6, 0.5 and 0.2. Calculate the likelihood, the total NLL and the mean NLL. Which example weighs the most in the loss?

{% solution() %}
The likelihood is \\(0.9 \\cdot 0.6 \\cdot 0.5 \\cdot 0.2 = 0.054\\).

The values of \\(-\\ln\\) are 0.105, 0.511, 0.693 and 1.609. The total NLL is about 2.919, and the mean is \\(2.919 / 4 \\approx 0.730\\).

The example with probability 0.2 accounts for 1.609, more than half of the total. The loss spends most of its attention on the example where the model was most wrong.
{% end %}

**5.** A coin landed heads 9 times in 10. Find the maximum likelihood estimate and the MAP estimate with \\(a = 1\\) and with \\(a = 5\\). Then do the same for a coin that landed heads 0 times in 2, with \\(a = 1\\) only.

{% solution() %}
For 9 in 10: the MLE is \\(9/10 = 0.9\\). With \\(a = 1\\), the MAP estimate is \\(10/12 \\approx 0.833\\). With \\(a = 5\\), it is \\(14/20 = 0.7\\). The stronger the prior, the more the estimate is pulled toward 0.5.

For 0 in 2: the MLE is 0, a coin that never lands heads. The MAP estimate is \\((0 + 1)/(2 + 2) = 0.25\\).
{% end %}

**6.** A model with a single weight, \\(\\hat{y} = wx\\), and two points: \\((1, 2)\\) and \\((2, 5)\\). Minimize \\(\\sum\_i (y\_i - w x\_i)^2 + \\lambda w^2\\) by differentiating with respect to \\(w\\). The sum here is not divided by \\(n\\). With the MSE in its place, the same \\(\\lambda\\) would weigh \\(n\\) times more. Calculate \\(w\\) for \\(\\lambda = 0\\), \\(\\lambda = 1\\) and \\(\\lambda = 5\\).

{% solution() %}
\\[
\\begin{aligned}
-2 \\sum\_i x\_i (y\_i - w x\_i) + 2\\lambda w &= 0 \\\\
w \\Bigl( \\sum\_i x\_i^2 + \\lambda \\Bigr) &= \\sum\_i x\_i y\_i \\\\
w &= \\frac{\\sum\_i x\_i y\_i}{\\sum\_i x\_i^2 + \\lambda}
\\end{aligned}
\\]

Here \\(\\sum x\_i y\_i = 2 + 10 = 12\\) and \\(\\sum x\_i^2 = 1 + 4 = 5\\).

- \\(\\lambda = 0\\): \\(12/5 = 2.4\\)
- \\(\\lambda = 1\\): \\(12/6 = 2\\)
- \\(\\lambda = 5\\): \\(12/10 = 1.2\\)

The \\(\\lambda\\) goes into the denominator and shrinks the weight toward zero.
{% end %}

**7.** With \\(\\eta = 0.1\\) and \\(\\lambda = 0.01\\), by how much does weight decay multiply a weight at each step? If the derivative of the MSE were always zero, how much of the weight would be left after 1,000 steps?

{% solution() %}
The factor is \\(1 - 2 \\cdot 0.1 \\cdot 0.01 = 0.998\\).

After 1,000 steps what is left is \\(0.998^{1{,}000} \\approx 0.135\\) of the initial value, about 13.5%. A weight that the data do not defend fades away little by little.
{% end %}

**8.** Two coins: one landed heads 7 times in 10, and the other, 700 times in 1,000. Both have \\(\\hat{p} = 0.7\\). Calculate \\(\\ell(0.7) - \\ell(0.5)\\) for each one. What does this difference say that \\(\\hat{p}\\) does not?

{% solution() %}
For 7 in 10, from the table in the lesson: \\(-6.11 - (-6.93) = 0.82\\). The data are \\(e^{0.82} \\approx 2.3\\) times more probable with the 0.7 coin than with the fair one.

For 700 in 1,000, every term is multiplied by 100, and the difference is about 82.3. The ratio is \\(e^{82.3}\\), a number with 36 digits.

With 10 tosses, the fair coin is still an acceptable explanation. With 1,000, it is ruled out. The estimate is the same, but the likelihood curve became much narrower around it. Lesson 30 measures that width.
{% end %}
