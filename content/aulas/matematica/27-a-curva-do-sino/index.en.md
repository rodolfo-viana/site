+++
title = "The bell curve"
description = "Add up many small accidents and the bell appears. The normal formula, symbol by symbol, and when it doesn't fit."
date = "2026-12-24"
weight = 27
slug = "a-curva-do-sino"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-bell-curve"
math = true
toc = true
+++

# Ten dice

In lesson 23, you rolled two dice and wrote out the 36 combinations. The 7 came up in 6 of them, and the chances of the sums climbed like a staircase up to 7 and came back down to 12. Now put more dice on the table and add them all up.

| Dice | Possible sums | Most likely sum | Its chance |
|---|---|---|---|
| 1 | 1 to 6 | all tied | 0.167 |
| 2 | 2 to 12 | 7 | 0.167 |
| 5 | 5 to 30 | 17 and 18 | 0.100 each |
| 10 | 10 to 60 | 35 | 0.073 |

With ten dice there are 60,466,176 combinations, which is \\(6^{10}\\). Only one of them adds up to 60: a six on every die. The sum 35, on the other hand, comes up in 4,395,456 combinations. For the sum to land far from the middle, nearly all the dice have to miss in the same direction. Near the middle, a high die makes up for a low one, and there are many ways for that to happen.

{{ result_chart(id="dados-somados", title="The sum of several dice", description="Interactive figure: bars with the chance of each sum of 1 to 10 dice. With 10 dice, the sum goes from 10 to 60, the most likely is 35, with chance 0.0727, and the bars form a rounded hill. A bell curve can be turned on over the bars.") }}

Take the control back to 1 and go up slowly. The bars start out all equal, turn into a roof with two dice and then round off: a hill in the middle and two tails that hug the axis. The hill moves to the right, because each die brings 3.5 to the mean. And it sinks and spreads, because the same total chance, 1, gets divided among more sums.

This hill shows up when a number is the sum of many small, independent accidents. A machine fills 500 g bags of coffee. The beans vary in size, the belt shakes, the valve closes a moment early or late. Each accident pushes the weight a little up or a little down, and the bag leaves with 500 g plus the sum of them all. I will suppose that the weights have a mean of 500 g and a standard deviation of 4 g (made-up numbers).

The shape has a name, the **bell curve**, and it has a formula. The formula appears in a good share of the papers on generative models, and this lesson builds it piece by piece.

# The formula, piece by piece

## A hill

I want a function shaped like the hill: tall in the middle, the same on both sides, falling fast and never negative.

Start with \\(-x^2\\). At \\(x = 0\\) it is 0, and from there it goes down the same way on both sides, because squaring erases the sign of \\(x\\). Its flaw is being negative. The exponential from lesson 4 fixes that: \\(e\\) raised to any number gives a positive result, and the more negative the exponent, the closer to zero it gets. For a reason that comes up just below, I divide the exponent by 2:

\\[
e^{-x^2/2}
\\]

| \\(x\\) | 0 | 0.5 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| \\(-x^2/2\\) | 0 | −0.125 | −0.5 | −2 | −4.5 |
| \\(e^{-x^2/2}\\) | 1 | 0.882 | 0.607 | 0.135 | 0.011 |

For negative \\(x\\) the values are the same. The fall speeds up: from 0 to 1 the height loses about 40%, and from 2 to 3 it drops by a factor of 12.

The 2 in the denominator is a matter of convenience. With it, the standard deviation of the finished curve comes out equal to 1. I check that on the computer further down.

## Area 1

A density needs a total area of 1 (lesson 26). The curve \\(e^{-x^2/2}\\) has no row in the table of integrals, but exercise 8 of lesson 26 measured its area with slices: 2.5066, which is \\(\\sqrt{2\\pi}\\). Why the \\(\\pi\\) of the circle turns up here is a lovely calculation that needs tools this course has not built. I owe you that one. Divide the height by that number and the area becomes 1:

\\[
p(x) = \\frac{1}{\\sqrt{2\\pi}} \\, e^{-x^2/2}
\\]

This is the **standard normal**. The peak is at \\(x = 0\\) and has height \\(1/\\sqrt{2\\pi} \\approx 0.399\\). The mean is 0, by symmetry, and the standard deviation is 1.

## Center and width

The coffee has mean 500 and standard deviation 4. The standard normal has mean 0 and standard deviation 1. What connects one to the other is the \\(z\\) from lesson 25, the distance to the mean counted in standard deviations:

\\[
z = \\frac{x - \\mu}{\\sigma}
\\]

A 506 g bag has \\(z = (506 - 500)/4 = 1.5\\). Put \\(z\\) where the \\(x\\) of the standard normal was: the height of the coffee curve at 506 g comes from the height of the standard normal at 1.5.

One adjustment is missing. The hill became 4 times wider: the stretch that went from −1 to 1 now goes from 496 to 504. With the same heights and a base 4 times larger, the area became 4. Divide the height by \\(\\sigma\\) and it is back to 1:

\\[
p(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}
\\]

The exponent is \\(-z^2/2\\) written out in full. From the inside out:

- \\(x - \\mu\\) is the distance to the center. The peak is where it is zero, at \\(x = \\mu\\).
- Dividing by \\(\\sigma\\) measures that distance in standard deviations. With a large \\(\\sigma\\), you have to go far for the height to drop, and the hill is wide.
- The square erases the sign. Being 6 g above or 6 g below the mean gives the same height.
- The minus sign and the \\(e\\) turn a large distance into a small height.
- \\(\\frac{1}{\\sigma\\sqrt{2\\pi}}\\) does not depend on \\(x\\). It is a fixed number that sets the area to 1.

A density with this formula is a **normal distribution**, also called a **Gaussian**. It is written

\\[
X \\sim \\mathcal{N}(\\mu, \\sigma^2)
\\]

and read "X follows a normal with mean mu and variance sigma squared". The tilde is the one from lesson 23. Look at the second slot: the variance goes there. The coffee is \\(\\mathcal{N}(500, 16)\\), and the standard normal is \\(\\mathcal{N}(0, 1)\\).

In papers, the exponent usually comes down to the line with the exp from lesson 4: \\(\\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)\\) is \\(e\\) raised to what is inside the parentheses.

{{ result_chart(id="sino", title="Mean and standard deviation on the bell curve", description="Interactive figure: the bell curve of the weight of the bags of coffee. With mean 500 g and standard deviation 4 g, the peak is at 500 g, with height 0.399 divided by 4, about 0.1. Changing the mean slides the curve, and changing the standard deviation makes it wider and lower or narrower and taller.") }}

Move \\(\\mu\\): the curve slides without changing shape. Move \\(\\sigma\\): at 2 g, the peak doubles in height and the hill gets half as wide. The area does not change. The height of the peak is a density, in "per gram", and not a chance. With \\(\\sigma = 0.2\\) it would be almost 2, and that is fine (lesson 26).

# 68, 95 and 99.7

What fraction of the bags comes out within 4 g of the target? It is the area under the curve between 496 and 504. Since the normal has no row in the table of integrals, the computer does this calculation, with slices. Three results come up so often that they are worth memorizing:

| Stretch | For the coffee | Area |
|---|---|---|
| \\(\\mu \\pm 1\\sigma\\) | from 496 to 504 g | 0.683 |
| \\(\\mu \\pm 2\\sigma\\) | from 492 to 508 g | 0.954 |
| \\(\\mu \\pm 3\\sigma\\) | from 488 to 512 g | 0.997 |

The \\(\\pm\\) is read "plus or minus": that many deviations to each side. This is the **68-95-99.7 rule**. It holds for every normal, because measuring in standard deviations takes them all to the same curve. Out of every 1,000 bags, about 3 come out more than 12 g off target.

{{ result_chart(id="area", title="The area of a stretch of the normal", description="Interactive figure: the standard normal with a stretch shaded. From one standard deviation below the mean to one above, which for the coffee goes from 496 g to 504 g, the area is 0.6827, about 68.3% of the bags. The ends of the stretch can be dragged.") }}

The rule only covers centered stretches, and the figure answers for the others. A customer complains about bags with less than 490 g. That is \\(z = (490 - 500)/4 = -2.5\\). Take one end to \\(\\mu - 4\\sigma\\) and the other to \\(\\mu - 2.5\\sigma\\): the area is 0.0062, about 6 bags in every 1,000. The figure stops at 4 deviations because almost nothing lies beyond them: 0.006% of the total, adding both sides.

# There and back

The \\(z\\) takes a value to the scale of the standard normal. The same goes for the whole variable. If \\(X \\sim \\mathcal{N}(\\mu, \\sigma^2)\\), then

\\[
Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)
\\]

This operation is called **standardizing**. The way back is the same equation solved for \\(X\\):

\\[
X = \\mu + \\sigma Z
\\]

To draw the weight of a bag, draw \\(Z\\) from the standard normal, multiply by 4 and add 500. A \\(Z = 1.5\\) becomes \\(500 + 4 \\cdot 1.5 = 506\\) g. Lesson 28 rests a lot on that line.

The same idea covers any change of scale. By lesson 25, \\(aX + b\\) has mean \\(a\\mu + b\\) and variance \\(a^2\\sigma^2\\). What is new is the shape: stretching and shifting a normal gives another normal.

# Why it shows up so much

One die alone has nothing of a bell: six equal bars. The bell appeared in the sum. The **central limit theorem** says this is not a quirk of dice.

Take \\(n\\) independent random variables, all with the same distribution, with mean \\(\\mu\\) and standard deviation \\(\\sigma\\). Call their sum \\(S\\). By lesson 25, the mean of \\(S\\) is \\(n\\mu\\). Since the terms are independent, the variances add up to \\(n\\sigma^2\\), so the standard deviation of \\(S\\) is \\(\\sigma\\sqrt{n}\\). Standardize the sum:

\\[
Z = \\frac{S - n\\mu}{\\sigma\\sqrt{n}}
\\]

The theorem says that, as \\(n\\) grows, the distribution of \\(Z\\) approaches the standard normal. The chance that \\(Z\\) lands in a stretch tends to the area of the bell over that stretch.

The theorem does not ask what shape the distribution of each term has. A die will do, or a coin, or the delivery time from lesson 26, with its ramp of a density. What it requires is something else: independent terms, a lot of them, and finite variance. Every distribution in this course so far has finite variance. There are versions of the theorem for terms with different distributions, as long as none of them dominates the sum.

{{ lesson_video(name="dados-viram-sino-en", title="Animation: the bars for the sum of 1, 2, 5, 10 and 30 dice, standardized, closing in on the bell curve", caption="Without standardizing, the bars drift to the right and flatten. Standardized, they stay put and only the shape changes, until it hugs the standard normal.") }}

You can check it with the ten dice. One die has mean 3.5. The mean of the squares of the faces is \\((1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 \\approx 15.17\\), and the shortcut from lesson 25 gives the variance: \\(15.17 - 3.5^2 \\approx 2.92\\). Ten dice have mean 35, variance 29.17 and standard deviation \\(\\sqrt{29.17} \\approx 5.4\\).

| Question | Counting the combinations | By the rule for the normal |
|---|---|---|
| chance of a sum of 35 | 0.0727 | height of the peak: \\(0.399 / 5.4 \\approx 0.0739\\) |
| sum from 30 to 40, one deviation to each side | 0.687 | 0.683 |
| sum from 25 to 45, two deviations to each side | 0.950 | 0.954 |

In the first row, I compared a chance with a height because each bar has width 1, and an area of width 1 is the height itself. Go back to the first figure and turn the curve on. With 1 die it misses badly, and with 10 it already runs along the tops of the bars.

## What the theorem does not promise

It talks about sums. About the data themselves it says nothing. People's incomes, the sizes of the files on a computer and the number of times each word appears in a text have lopsided histograms: many values near the floor and a few giants, in a long tail that the bell does not have. Collecting more data does not change that. The histogram of a million incomes is as lopsided as the histogram of a thousand.

The sum also needs terms of similar size. If one of them is much larger than the others, the sum ends up looking like it.

The theorem doesn't say how many terms are enough either. For a sum of rolls of a die, ten will do. With very lopsided terms, a thousand can be too few. Count the failures in 1,000 attempts, with a failure chance of 0.001 in each one. The count is a sum of 1,000 terms that are 0 or 1. It is zero 37% of the time (\\(0.999^{1000} \\approx 0.37\\)), it is 1 another 37%, and from there on the bars only go down. It doesn't look like a bell.

And then there are the tails. By the normal, a value more than 5 deviations from the mean shows up once in 1.7 million. In long-tailed data, values like that show up far more often. Whoever uses the normal where it does not fit gets surprised by the extremes.

# Adding normals

The theorem asks for many terms. When the terms are already normal, two are enough, and the result is exact. If \\(X \\sim \\mathcal{N}(\\mu\_1, \\sigma\_1^2)\\) and \\(Y \\sim \\mathcal{N}(\\mu\_2, \\sigma\_2^2)\\) are independent, then

\\[
X + Y \\sim \\mathcal{N}(\\mu\_1 + \\mu\_2, \\; \\sigma\_1^2 + \\sigma\_2^2)
\\]

The means add and the variances add, as in lesson 25. What is new is the shape, which is still a bell.

A box holds 4 bags of coffee, filled one at a time. The coffee in the box has a mean of 2,000 g, four times 500, and variance \\(4 \\cdot 16 = 64\\). The standard deviation is \\(\\sqrt{64} = 8\\) g. Adding the deviations would give 16 g, and that is wrong: when one bag comes out heavy, another may come out light, and part of the error cancels. With 4 equal terms the standard deviation only doubles, because \\(\\sqrt{4} = 2\\).

# The logarithm of the bell

In lesson 4, the loss of a classifier was \\(-\\ln p\\). Do the same with the density of the normal. The logarithm turns the product into a sum and undoes the exponential:

\\[
\\ln p(x) = \\ln\\frac{1}{\\sigma\\sqrt{2\\pi}} - \\frac{(x-\\mu)^2}{2\\sigma^2}
\\]

Flip the sign. Dividing becomes subtracting and \\(\\ln 1 = 0\\), so the log of \\(1/a\\) is \\(-\\ln a\\):

\\[
-\\ln p(x) = \\underbrace{\\ln\\left(\\sigma\\sqrt{2\\pi}\\right)}\_{\\text{does not depend on } x} + \\underbrace{\\frac{(x-\\mu)^2}{2\\sigma^2}}\_{\\text{squared distance}}
\\]

The exponential is gone and a parabola is left. For the standard normal, the constant is \\(\\ln\\sqrt{2\\pi} \\approx 0.919\\) and the second term is \\(z^2/2\\):

| Distance to the mean | 0 | \\(1\\sigma\\) | \\(2\\sigma\\) | \\(3\\sigma\\) |
|---|---|---|---|---|
| \\(z^2/2\\) | 0 | 0.5 | 2 | 4.5 |

Being twice as far costs four times as much. Read \\(\\mu\\) as the prediction of a model and \\(x\\) as the value that happened. The second term is the squared error of lesson 2, divided by \\(2\\sigma^2\\). Whoever trains with squared error is betting, without saying so, on a bell around each prediction. Lesson 29 does that calculation in full.

# On the computer

The slices of lesson 26 check the two promises made above, the area of 1 and the standard deviation of 1. Since the mean is 0, the variance is the integral of \\(x^2 \\, p(x)\\):

```python
import numpy as np

n = 10_000
width = 10 / n
x = -5 + width * np.arange(1, n + 1)            # right end of each slice
p = np.exp(-x**2 / 2) / np.sqrt(2 * np.pi)      # standard normal density

print(np.sum(p * width))                        # 0.99999942..., the area
print(np.sum(x**2 * p * width))                 # 0.99998455..., the variance
```

What is missing to reach 1 is the part of the curve beyond 5 deviations, which was left out.

For drawing samples, NumPy has the normal ready to use:

```python
rng = np.random.default_rng(0)

bags = rng.normal(500, 4, size=100_000)         # mean and STANDARD DEVIATION
print(np.mean(np.abs(bags - 500) <= 4))         # 0.68391
print(np.mean(bags < 490))                      # 0.00655

dice = rng.integers(1, 7, size=(100_000, 10)).sum(axis=1)
print(dice.mean(), dice.std())                  # 35.01952 5.4024...
print(np.mean((dice >= 30) & (dice <= 40)))     # 0.68661
```

The second argument of `rng.normal` is the standard deviation, 4. In the notation \\(\\mathcal{N}(500, 16)\\), the second number is the variance. This gap between the paper and the code has ruined plenty of experiments.

# Where this shows up in ML

In many networks, the weights start out as draws from a normal with mean 0 and a small standard deviation (others use a uniform with the same variance), and lesson 25 showed how that deviation is chosen. In the libraries, the function that draws from the standard normal is usually called `randn`, with n for normal. The rest is \\(\\mu + \\sigma Z\\).

The noise that diffusion models add to an image is normal. Lesson 28 does it step by step and uses the sum of normals from this lesson to jump several steps at once.

A model can return two numbers instead of one: \\(\\mu\\), the prediction, and \\(\\sigma\\), the size of the doubt. The loss is the \\(-\\ln p(x)\\) of the previous section, with the constant set apart:

\\[
-\\ln p(x) = \\ln \\sigma + \\frac{(x - \\mu)^2}{2\\sigma^2} + \\ln\\sqrt{2\\pi}
\\]

The first two terms pull in opposite directions. A large \\(\\sigma\\) shrinks the second one, and the model pays in the first. A small \\(\\sigma\\) makes the first one cheap and multiplies the cost of each error. The cheapest choice is a \\(\\sigma\\) the size of the errors the model actually makes. In code, the network usually returns \\(\\ln \\sigma^2\\), in a variable named `logvar`, because that number can be negative and \\(\\sigma\\) cannot.

# Where people stumble

The most common mistake is swapping variance and standard deviation. In \\(\\mathcal{N}(0, 4)\\), the standard deviation is 2. In `rng.normal(0, 4)`, it is 4.

The second is adding standard deviations. The box with 4 bags has a deviation of 8 g, not 16 g. What adds is the variance.

The third is reading the central limit theorem as "with enough data, everything becomes a bell". What becomes a bell is the sum, or the mean, of many terms. The data keep the shape they have.

The last is applying the 68-95-99.7 rule to anything that has a mean and a standard deviation. The delivery time from lesson 26 has mean 0.667 h and standard deviation 0.236 h. Between 0.431 and 0.902, one deviation to each side, the area is \\(0.902^2 - 0.431^2 \\approx 0.63\\). That is 63%, not 68%.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\mathcal{N}(\\mu, \\sigma^2)\\) | normal, or Gaussian, with mean \\(\\mu\\) and variance \\(\\sigma^2\\) |
| \\(\\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}\\) | density of the normal: the bell curve |
| \\(\\mathcal{N}(0, 1)\\) | standard normal |
| \\(z = \\frac{x - \\mu}{\\sigma}\\) | standardizing: distance to the mean, in standard deviations |
| \\(X = \\mu + \\sigma Z\\) | any normal made from the standard normal |
| 68-95-99.7 | area within 1, 2 and 3 standard deviations of the mean, in % |
| central limit theorem | the standardized sum of many independent terms, with the same distribution and finite variance, approaches the standard normal |
| \\(\\mathcal{N}(\\mu\_1 + \\mu\_2, \\; \\sigma\_1^2 + \\sigma\_2^2)\\) | sum of two independent normals |
| \\(-\\ln p(x)\\) | a constant plus \\(\\frac{(x-\\mu)^2}{2\\sigma^2}\\): a parabola |

# Exercises

**1.** A paper says that a measurement follows \\(\\mathcal{N}(10, 9)\\). What is the standard deviation? Between which values do 68% of the cases fall? And 95%?

{% solution() %}
The second number is the variance, so \\(\\sigma = \\sqrt{9} = 3\\).

One deviation to each side: 68% of the cases fall from 7 to 13. Two deviations: 95% fall from 4 to 16.
{% end %}

**2.** For the coffee, with mean 500 g and standard deviation 4 g: a) what is the \\(z\\) of a 506 g bag? b) What fraction of the bags goes over 508 g? c) What fraction falls between 500 and 504 g? Use the 68-95-99.7 rule and the symmetry of the curve.

{% solution() %}
a) \\(z = (506 - 500)/4 = 1.5\\).

b) 508 g is \\(\\mu + 2\\sigma\\). Outside the stretch \\(\\mu \\pm 2\\sigma\\) lies \\(1 - 0.954 = 0.046\\) of the area, half on each side. Above 508 g: 0.023.

c) The stretch from 496 to 504 has area 0.683, and its right half goes from 500 to 504: about 0.34.
{% end %}

**3.** A colleague measures the response time of a server a million times. The histogram comes out lopsided, with a long tail to the right. She expected a bell, "because of the central limit theorem". What did she get wrong? What, in this experiment, would be bell-shaped?

{% solution() %}
The theorem is about the sum of many independent terms, not about the data. A million measurements only show more sharply the shape the times have, which is lopsided.

The sum, or the mean, of many times would look like a bell. Split the measurements into 1,000 groups of 1,000, take the mean of each group and make the histogram of the 1,000 means. It comes out close to a bell, as long as no giant measurement dominates its group.
{% end %}

**4.** \\(X \\sim \\mathcal{N}(3, 4)\\) and \\(Y \\sim \\mathcal{N}(1, 12)\\) are independent. What is the distribution of \\(X + Y\\)? And of \\(X - Y\\)?

{% solution() %}
In the sum, the means add and the variances add: \\(X + Y \\sim \\mathcal{N}(4, 16)\\), with standard deviation 4.

The difference is \\(X + (-1) \\cdot Y\\). By lesson 25, \\(-Y\\) has mean −1 and variance \\((-1)^2 \\cdot 12 = 12\\). So \\(X - Y \\sim \\mathcal{N}(2, 16)\\). The variance adds even in a subtraction: taking one uncertainty away from another does not make the uncertainty smaller.
{% end %}

**5.** You roll 30 dice and add them up. Use the normal to say between which values the sum falls 95% of the time.

{% solution() %}
The mean is \\(30 \\cdot 3.5 = 105\\). The variance of one die is \\(35/12 \\approx 2.92\\), and that of the sum is \\(30 \\cdot 35/12 = 87.5\\). The standard deviation is \\(\\sqrt{87.5} \\approx 9.35\\).

Two deviations are 18.7. The stretch goes from 86.3 to 123.7, that is, sums from 87 to 123. Counting the combinations, the exact chance of that stretch is 0.953.
{% end %}

**6.** The temperature of a room, in degrees Celsius, follows \\(\\mathcal{N}(20, 25)\\). In Fahrenheit, the conversion is \\(F = 1.8 \\, C + 32\\). What is the distribution in Fahrenheit?

{% solution() %}
The mean goes through the same conversion: \\(1.8 \\cdot 20 + 32 = 68\\).

The variance is multiplied by the square of 1.8, and the 32 does not change it: \\(1.8^2 \\cdot 25 = 3.24 \\cdot 25 = 81\\). The standard deviation is 9 degrees Fahrenheit, which is \\(1.8 \\cdot 5\\).

Stretching and shifting a normal gives another normal: \\(F \\sim \\mathcal{N}(68, 81)\\).
{% end %}

**7.** A model bets on a normal with \\(\\sigma = 1\\) around its prediction. On one example it is off by 1, and on another it is off by 3. What is the difference between the \\(-\\ln p(x)\\) of the two? How many times smaller is the density in the second one?

{% solution() %}
The constant is the same in both and drops out in the subtraction. The term \\(z^2/2\\) is 0.5 in the first and 4.5 in the second. The difference is 4.

A difference of 4 in the logarithm is a factor of \\(e^4 \\approx 54.6\\) in the density. Missing by three times as much cost nine times as much in the error term, and the density came out almost 55 times smaller.
{% end %}

**8.** The delivery time from lesson 26 has density \\(p(x) = 2x\\), mean \\(2/3\\) and variance \\(1/18\\). Add up 30 independent delivery times. What are the mean and the standard deviation of the sum? On the computer, draw 100,000 sums, standardize them and check the 68% and the 95%.

{% solution() %}
The mean is \\(30 \\cdot 2/3 = 20\\) hours. The variance is \\(30/18 \\approx 1.667\\), and the standard deviation is \\(\\sqrt{1.667} \\approx 1.291\\) hours.

```python
import numpy as np

rng = np.random.default_rng(0)
times = np.sqrt(rng.random((100_000, 30))).sum(axis=1)   # 30 delivery times per row
z = (times - 20) / np.sqrt(30 / 18)

print(np.mean(np.abs(z) <= 1))     # 0.68212
print(np.mean(np.abs(z) <= 2))     # 0.95568
```

Each time on its own comes from a ramp-shaped density, which looks nothing like a bell. The sum of 30 already follows the rule closely.
{% end %}
