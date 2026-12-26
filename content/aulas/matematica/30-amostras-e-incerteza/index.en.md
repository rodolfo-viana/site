+++
title = "Samples and uncertainty"
description = "Your model got 85% of 200 examples right. How much of that is the model and how much is the 200 examples that ended up in the test?"
date = "2026-12-24"
weight = 30
slug = "amostras-e-incerteza"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-samples"
math = true
toc = true
+++

# One hundred seventy out of two hundred

You trained a classifier and set aside 200 examples it had never seen. It got 170 right. That is 85% accuracy, and the number goes into the report.

The next day, a colleague tests the same model on another 200 examples, collected the same way, and it gets 166 right. Then two more test sets show up.

| Test set | Right out of 200 | Accuracy |
|---|---|---|
| yours | 170 | 85.0% |
| your colleague's | 166 | 83.0% |
| third | 173 | 86.5% |
| fourth | 169 | 84.5% |

The model is the same in all four rows. The examples changed. The numbers are made up: they came out of a simulation that you will repeat in a moment.

Lesson 23 warned that 170 out of 200 is a frequency and left for today the question of how far to trust it. How much of the 85% belongs to the model, and how much to the 200 examples that ended up in the test?

# Population and sample

The model will meet far more than 200 examples in its life: every photo someone might send, every email that might arrive. That huge set, which nobody has in full, is the **population**. The 200 examples you do have are a **sample** of it.

If you could test the model on the whole population, a single number would come out, the true fraction of right answers. I will call it \\(p\\). A number that belongs to the population, like this one, is a **parameter**. What you compute from the sample is an **estimate**, and it gets the hat from lesson 29:

\\[
\\hat{p} = \\frac{170}{200} = 0.85
\\]

The \\(p\\) is fixed and unknown. The \\(\\hat{p}\\) is known and changes with every sample.

Each test example works like the coin of lesson 23: an example is drawn from the population, and the model gets it right with probability \\(p\\). Write \\(x\_i = 1\\) when it gets example \\(i\\) right and \\(x\_i = 0\\) when it gets it wrong. The accuracy is the mean of those marks:

\\[
\\hat{p} = \\bar{x} = \\frac{1}{n} \\sum\_{i=1}^{n} x\_i
\\]

with \\(n = 200\\). Whatever this lesson says about means of samples holds for accuracy.

In real life you have one sample and you do not know \\(p\\). In a simulation you can cheat: fix \\(p = 0.85\\) and draw as many test sets as you like.

{{ lesson_video(name="media-das-amostras-en", title="Animation: test sets of 200 examples are drawn one after another, and the accuracy of each becomes a brick in a histogram that piles up around 0.85", caption="Each grid is a test set of 200 examples, drawn from a model that gets 85% of all existing examples right. The first four samples are the ones in the table. Of the 400, 384 landed between 0.80 and 0.90.") }}

# The width of the pile

{{ result_chart(id="amostras", title="The accuracies of many samples of the same model", description="Interactive figure: histogram of the accuracies of samples of 200 examples, drawn from a model that gets 85% of all examples right. The first sample has 170 right answers. With the first sample and 500 more, the standard deviation of the accuracies is 0.0251, against 0.0252 from the formula, and 93.4% of them fall within 1.96 standard errors of 0.85. The sample size can be 50, 200, 800 or 3,200.") }}

The figure replays the video with the controls in your hands. The first sample has your 170 right answers, and the next ones have 166, 173 and 169. Draw 500 and then change the sample size. With \\(n = 50\\), the pile spreads over almost the whole axis. With \\(n = 3{,}200\\), it becomes a thin tower on top of 0.85.

This pile is the distribution of \\(\\hat{p}\\) across the possible samples, the **sampling distribution**. Its center is \\(p\\). What is missing is the width, and the rules of lesson 25 can handle it. Call \\(\\sigma^2\\) the variance of a single example. The sample mean is a sum divided by \\(n\\):

\\[
\\begin{aligned}
\\operatorname{Var}(x\_1 + \\dots + x\_n) &= n\\sigma^2 && \\text{independent draws: the variances add} \\\\
\\operatorname{Var}(\\bar{x}) &= \\frac{1}{n^2} \\cdot n\\sigma^2 = \\frac{\\sigma^2}{n} && \\text{the constant } 1/n \\text{ comes out squared}
\\end{aligned}
\\]

Taking the root, the standard deviation of the mean is \\(\\sigma/\\sqrt{n}\\). It has a name of its own: **standard error**, shortened to SE. The \\(\\sigma\\) measures the spread of the data, and the standard error measures the spread of their mean.

For accuracy, you still need the variance of an example that is worth 0 or 1. By the shortcut of lesson 25, it is the mean of the squares minus the square of the mean. Since \\(0^2 = 0\\) and \\(1^2 = 1\\), the square of \\(x\_i\\) is \\(x\_i\\) itself, and the mean of the squares is \\(p\\):

\\[
\\sigma^2 = p - p^2 = p(1-p) = 0.85 \\cdot 0.15 = 0.1275
\\]

\\[
\\text{SE} = \\sqrt{\\frac{p(1-p)}{n}} = \\sqrt{\\frac{0.1275}{200}} \\approx 0.0252
\\]

Two and a half percentage points. The figure agrees: after 500 samples, the standard deviation of the accuracies sits at 0.0251.

In real life, \\(p\\) is exactly what you lack, and \\(\\hat{p}\\) takes its place. That is one more approximation.

| Examples in the test | Standard error of an accuracy near 85% |
|---|---|
| 50 | 5.0 percentage points |
| 200 | 2.5 |
| 800 | 1.3 |
| 3,200 | 0.6 |
| 20,000 | 0.25 |

Down to 3,200, each row has four times as many examples as the one before and half the error. That is the root in the denominator. To cut the error by 10, from 2.5 to 0.25, the test has to grow 100 times.

# The interval

The mean is a sum divided by \\(n\\), and sums of many independent terms are bell-shaped. That is the central limit theorem of lesson 27. So \\(\\hat{p}\\) behaves, approximately, like a draw from a normal with mean \\(p\\) and standard deviation SE. By the 68-95-99.7 rule, in about 95% of the samples it lands within 2 standard errors of \\(p\\). The exact multiplier for 95% is 1.96. With 2, the area would be 95.4%.

Now turn the sentence around. If \\(\\hat{p}\\) is within 1.96 standard errors of \\(p\\), then \\(p\\) is within 1.96 standard errors of \\(\\hat{p}\\), because distance has no direction. You do not know where \\(p\\) is, but you know where \\(\\hat{p}\\) is, and you can mark the stretch around it:

\\[
\\hat{p} \\pm 1.96 \\cdot \\text{SE} = 0.85 \\pm 1.96 \\cdot 0.0252 = 0.85 \\pm 0.049
\\]

From 0.801 to 0.899. This stretch is a **95% confidence interval** for \\(p\\), which papers shorten to CI. In the report it reads "accuracy of 85.0% (95% CI: 80.1% to 89.9%; n = 200)". It is ten percentage points wide. With 200 examples, 82% and 88% are both compatible with what you saw.

# What the 95% means

The 95% belongs to the recipe, and the figure shows in what sense.

{{ result_chart(id="intervalos", title="One hundred samples, one hundred intervals", description="Interactive figure: one hundred 95% confidence intervals, each computed from a sample of 200 examples of a model whose true accuracy is 85%. In the first round, 94 intervals contain 85 and 6 do not. You can switch to samples of 5 seeds with the multiplier 1.96, where 88 out of 100 contain the true value, or with 2.78, where 95 out of 100 do.") }}

Each stroke is the interval from one sample of 200 examples, always from the same model, with \\(p = 0.85\\). In the first round, 94 of the 100 cross the line and 6 do not. Ask for other rounds and the score changes a little.

The definition is this: if you repeated the whole process many times, drawing the sample and computing the interval, about 95% of the intervals would contain \\(p\\). In real life you have a single stroke and you do not know which color it is.

Two wrong readings are tempting.

The first: "there is a 95% probability that \\(p\\) is between 0.801 and 0.899". In this calculation, \\(p\\) is a fixed number, and what varies from sample to sample is the interval. Once computed, it either contains \\(p\\) or it does not, like each stroke in the figure. Putting a probability on \\(p\\) takes a prior and the Bayes calculation of lesson 29. The result of that other calculation is called a credible interval, and it answers a different question even when the numbers come out similar.

The second: "if I test on another 200 examples, there is a 95% chance that the new accuracy falls in this interval". The interval is about \\(p\\). The new accuracy brings its own draw on top. If you draw two samples of 200 many times over, the interval made with the first contains the accuracy of the second about 83% of the time.

The recipe also delivers what it promises only under conditions:

- The examples were drawn from the population you care about, each one independently of the others. Two hundred frames taken from four videos are not 200 independent examples.
- There are enough right and wrong answers for the bell to hold. A rule of thumb asks for about 10 of each. With 198 right out of 200, the formula gives an upper limit of 100.4%. For such cases there is the Wilson interval (Wilson, 1927, "Probable Inference, the Law of Succession, and Statistical Inference", Journal of the American Statistical Association), which gives 96.4% to 99.7% for 198 out of 200 and 79.4% to 89.3% for your 170.
- The test set was not used to choose anything. If you evaluated 20 checkpoints on it, the copies of the model saved along the way during training, and kept the best, the 170 is no longer a clean draw. Lesson 31 comes back to this.

Even with everything in order, the 95% is nominal. The figure reports that, with \\(p = 0.85\\) and \\(n = 200\\), the recipe is right 94.4% of the time. The normal is an approximation, and the accuracy of 200 examples moves in steps of half a point.

# Five seeds

There is another draw in your result, the one in training. The initial weights, the order of the batches and, in this experiment, the part of the data that goes into training depend on the seed, and each seed delivers a slightly different model. Now suppose a large, fixed test set of 10,000 examples, and five training runs with five seeds. Made-up numbers:

| Seed | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Accuracy (%) | 84.1 | 85.3 | 85.0 | 86.2 | 84.4 |

The mean is 85.0. This time the population is every training run you could launch, and the sample has 5. The parameter \\(\\mu\\) is the mean accuracy over all seeds, and \\(\\sigma\\) is the standard deviation from one seed to another. The formula \\(p(1-p)\\) is no use, because the data are no longer zeros and ones. The \\(\\sigma\\) will have to come out of the five numbers.

## Why n − 1

The variance of lesson 25 is the mean of the squared distances to \\(\\mu\\). Without \\(\\mu\\), the way out is to measure to \\(\\bar{x} = 85.0\\). The distances are −0.9, 0.3, 0, 1.2 and −0.6, and the squares add up to

\\[
0.81 + 0.09 + 0 + 1.44 + 0.36 = 2.70
\\]

Dividing by 5 gives 0.54, and that number comes out too small. Lesson 29 showed that the mean is the point that makes the sum of the squared distances as small as it can be. The \\(\\bar{x}\\) was computed from these same five numbers and settled in the middle of them. Measured to the true \\(\\mu\\), the distances would add up to more.

How much more? Write \\(x\_i - \\mu = (x\_i - \\bar{x}) + (\\bar{x} - \\mu)\\), square it and add the \\(n\\) terms. The cross product vanishes, because the distances to the mean add up to zero (the seesaw of lesson 5):

\\[
\\sum\_{i=1}^{n} (x\_i - \\mu)^2 = \\sum\_{i=1}^{n} (x\_i - \\bar{x})^2 + n(\\bar{x} - \\mu)^2
\\]

On average, the left side is worth \\(n\\sigma^2\\): it has \\(n\\) terms, each with expected value \\(\\sigma^2\\). The last term is worth, on average, \\(n \\cdot \\sigma^2/n = \\sigma^2\\), because the expected value of \\((\\bar{x} - \\mu)^2\\) is the variance of the mean, computed a moment ago. For the sum in the middle that leaves \\(n\\sigma^2 - \\sigma^2 = (n-1)\\sigma^2\\). It is worth, on average, \\(n - 1\\) variances, and \\(n - 1\\) is what you divide by:

\\[
s^2 = \\frac{1}{n-1} \\sum\_{i=1}^{n} (x\_i - \\bar{x})^2 = \\frac{2.70}{4} = 0.675 \\qquad s = \\sqrt{0.675} \\approx 0.82
\\]

The \\(s\\) is the **sample standard deviation**. The \\(n - 1\\) goes by the name **degrees of freedom**: the five distances add up to zero, so whoever knows four knows the fifth, and only four are free. An estimate that is right on average, like \\(s^2\\), is called **unbiased**.

```python
import numpy as np

rng = np.random.default_rng(0)
# 100,000 samples of 5 values each; the true variance is 1
samples = rng.normal(0.0, 1.0, size=(100_000, 5))

print(samples.var(axis=1).mean())          # 0.8024...  dividing by n
print(samples.var(axis=1, ddof=1).mean())  # 1.0030...  dividing by n - 1

runs = np.array([84.1, 85.3, 85.0, 86.2, 84.4])
print(runs.std(), runs.std(ddof=1))        # 0.7348... 0.8215...
```

With \\(n = 5\\), dividing by \\(n\\) delivers 80% of the variance on average. Watch the library defaults: `np.std` divides by \\(n\\) unless you ask for `ddof=1`, while the pandas `std` and `torch.std` divide by \\(n - 1\\).

## Why 2.78 and not 1.96

The standard error of the mean of the five seeds is \\(s/\\sqrt{n} = 0.82/\\sqrt{5} \\approx 0.367\\). With the 1.96 from before, the interval would be \\(85.0 \\pm 0.72\\).

But the 1.96 assumes a known standard deviation, and the \\(s\\) of five numbers is a draw too. Sometimes it comes out too small, and the interval shrinks exactly when it should not. William Gosset, who worked at the Guinness brewery and signed as "Student", went after this problem in 1908 ("The Probable Error of a Mean", Biometrika). Out of it came **Student's t distribution**: when the data come from a normal, the right multiplier depends on the degrees of freedom.

| Values in the sample | Multiplier for 95% |
|---|---|
| 2 | 12.71 |
| 3 | 4.30 |
| 5 | 2.78 |
| 10 | 2.26 |
| 30 | 2.05 |
| 100 | 1.98 |

With large samples it closes in on 1.96. With five seeds:

\\[
85.0 \\pm 2.78 \\cdot 0.367 = 85.0 \\pm 1.0
\\]

From 84.0 to 86.0. Go back to the figure with the intervals and pick "5 seeds, 1.96": 12 of the 100 intervals miss, and in the long run that recipe is right 87.8% of the time. With "5 seeds, 2.78", the same samples produce 5 misses.

This interval has conditions too. The runs must be independent, and the results from seed to seed must be roughly bell-shaped, which five numbers cannot confirm. A run that diverges and drops to 40% breaks the calculation.

And the interval covers only the variation between seeds. The five runs were evaluated on the same 10,000 examples, and the luck of that test set pushes all five the same way. That is the uncertainty from the start of the lesson, about ±0.7 point with 10,000 examples, and it sits outside the ±1.0.

# Plus or minus what?

One table in a paper says "85.0 ± 0.8". Another says "85.0 ± 0.4". A third says "85.0 ± 1.0". All three may be describing the same five runs:

| After the ± | Calculation | Value | What it measures |
|---|---|---|---|
| standard deviation | \\(s\\) | 0.8 | how much one run differs from another |
| standard error | \\(s/\\sqrt{n}\\) | 0.4 | how much the mean of the five would wobble if you repeated everything |
| half of the 95% CI | \\(2.78 \\cdot s/\\sqrt{n}\\) | 1.0 | the stretch from the 95% recipe |

Running more seeds does not shrink the standard deviation, which is a trait of the training. It shrinks the standard error and the interval. A "±" with no caption and no number of seeds cannot be read.

# When there is no formula

Accuracy has a formula for its standard error. The median (the middle value), the ratio of two metrics and the difference between two models have complicated formulas or none at all. Bradley Efron proposed a general way out, the **bootstrap** (Efron, 1979, "Bootstrap Methods: Another Look at the Jackknife", The Annals of Statistics).

The ideal would be to draw new samples from the population, as the first figure did. That you cannot do. But the sample is the best portrait of the population you have, and from it you can draw at will:

1. Draw 200 examples from your own 200, with replacement: the same example can come out more than once.
2. Compute the metric on that resample.
3. Repeat a thousand times or more.
4. The standard deviation of the thousand metrics estimates the standard error. Throw away the smallest 2.5% and the largest 2.5%, and what is left is an approximate 95% interval.

{{ result_chart(id="bootstrap", title="Resampling the same 200 examples", description="Interactive figure: a grid with the 200 test examples, 170 right and 30 wrong, and the histogram of the accuracies of the resamples. In the first resample, 74 examples are left out, 55 come in more than once and the accuracy is 0.855. After 1,001 resamples, the standard deviation of the accuracies is 0.0253 and the middle 95% runs from 0.80 to 0.895.") }}

Resample once. Seventy-four examples were left out, 55 came in more than once, and the accuracy was 0.855. Being left out is common: the chance that an example escapes one draw is \\(199/200\\), and the chance that it escapes all 200 is \\((199/200)^{200} \\approx 0.37\\). Now ask for a thousand more. The standard deviation of the accuracies is 0.0253, right next to the 0.0252 from the formula, and the middle 95% runs from 0.80 to 0.895. The bootstrap got to the same place knowing nothing about \\(p(1-p)\\).

```python
rng = np.random.default_rng(0)
right = np.array([1] * 170 + [0] * 30)    # the 200 test results: 1 = right

means = np.array([rng.choice(right, size=200).mean() for _ in range(10_000)])
print(means.std())                        # 0.0252...
print(np.percentile(means, [2.5, 97.5]))  # [0.8 0.9]
```

Swap `.mean()` for another metric, and the recipe is the same, with two precautions. If the metric uses the right answer and the prediction, like the precision of lesson 24, draw the indices of the examples, `i = rng.integers(0, 200, size=200)`, and compute with `y[i]` and `pred[i]`, so that each answer stays next to its prediction. And to compare two models on the same test, use the same `i` for both.

The bootstrap inherits the flaws of the sample. With the five seeds it would give 84.4 to 85.7, narrower than the t interval, because five numbers show little of the population they came from. With 200 right out of 200, every resample gives 1, and the interval runs from 1 to 1, as if there were no doubt. And if the examples come in groups, like several sentences from the same document, draw whole documents. Drawing sentence by sentence, the interval comes out too narrow.

# Monte Carlo and the mini-batch

Lesson 26 found a mean by drawing, called that Monte Carlo and left open how far to trust the result. The answer is the standard error. There, the mean of 100,000 delivery times came out as 0.6663, for an exact value of \\(2/3\\) and a standard error of \\(\\sqrt{1/18}/\\sqrt{100{,}000} \\approx 0.0007\\).

The classic example is finding \\(\\pi\\) with darts. Throw points at random into a square of side 1. Those that land less than 1 away from one of the corners are inside a quarter of a circle of radius 1. Geometry says, and I am borrowing the fact, that the whole circle has area \\(\\pi\\). The fraction of darts in there estimates \\(\\pi/4\\). In one round of 10,000 darts, 7,871 landed inside:

\\[
\\hat{\\pi} = 4 \\cdot 0.7871 \\approx 3.148 \\qquad \\text{SE} = 4 \\cdot \\sqrt{\\frac{0.7871 \\cdot 0.2129}{10{,}000}} \\approx 0.016
\\]

Each dart is a hit or a miss, and the 4 multiplies the standard error along with the estimate. The true \\(\\pi\\), 3.1416, is less than half a standard error from the estimate. One more decimal place costs 100 times more darts. It is a terrible way to compute \\(\\pi\\) and a great way to compute means that have no formula, because the error \\(\\sigma/\\sqrt{n}\\) does not care whether each draw is a number or an image with a million pixels.

The mini-batch of lesson 10 is the same subject. The gradient of the loss on the whole training set is a mean over all the examples. The gradient of a batch of \\(B\\) examples drawn at random is the mean of a sample: it is right on average and off by a standard error proportional to \\(1/\\sqrt{B}\\). Going from 64 to 256 examples costs four times the computation per step and cuts the noise in half.

# What n does not fix

The standard error measures the luck of the draw and nothing else. Picture a test with 200,000 product photos, all taken in a studio, and 85% right. The standard error is 0.08 percentage point, and the interval runs from 84.8% to 85.2%. But users take their photos in the kitchen, at night, and there the model gets 70% right.

The interval is correct for the population of studio photos. The gap between the population you sampled and the population you care about is a **bias**, and it does not shrink with \\(n\\). More studio photos only tighten the interval around the wrong number.

# Where people stumble

The most common mistake is reading a "±" without asking of what. With five seeds, the standard error and half of the 95% interval differ by a factor of almost 3.

The second is saying that the parameter has a 95% probability of being in the interval you computed. The 95% is the success rate of the recipe over many samples.

The third is counting as independent examples that are not. A thousand sentences taken from ten documents are worth less than a thousand sentences from a thousand documents, and the formula with \\(n = 1{,}000\\) promises a precision that does not exist.

The last is the pair `np.std` without `ddof=1` and 1.96 with few seeds. For the five seeds of this lesson, the two slips together give ±0.64 instead of ±1.0, an interval 37% narrower than it should be.

# Summary

| Symbol or term | What it means |
|---|---|
| population, sample | everything that could be observed; the part you observed |
| parameter: \\(p\\), \\(\\mu\\), \\(\\sigma\\) | fixed, unknown number of the population |
| estimate: \\(\\hat{p}\\), \\(\\bar{x}\\), \\(s\\) | number computed from the sample; it changes from one sample to another |
| sampling distribution | distribution of the estimate across the possible samples |
| standard error, SE | standard deviation of the estimate: \\(\\sigma/\\sqrt{n}\\) for a mean, \\(\\sqrt{\\hat{p}(1-\\hat{p})/n}\\) for an accuracy |
| 95% confidence interval | output of a recipe that, repeated over many samples, contains the parameter in 95% of them |
| \\(s^2\\), \\(s\\) | sample variance and standard deviation, dividing by \\(n - 1\\), the degrees of freedom |
| Student's t | where the multiplier for small samples comes from; 2.78 with 5 values |
| bootstrap | resampling the sample itself, with replacement, to estimate a standard error and an interval |
| bias | gap between what the estimate gives on average and the value you care about; the one from sampling the wrong population does not shrink as \\(n\\) grows |

# Exercises

**1.** A model gets 450 out of 500 test examples right. Compute the accuracy, the standard error and the 95% confidence interval.

{% solution() %}
\\(\\hat{p} = 450/500 = 0.90\\).

\\[
\\text{SE} = \\sqrt{\\frac{0.9 \\cdot 0.1}{500}} = \\sqrt{0.00018} \\approx 0.0134
\\]

The half-width is \\(1.96 \\cdot 0.0134 \\approx 0.026\\), and the interval runs from 87.4% to 92.6%. With 450 right and 50 wrong, the bell holds.
{% end %}

**2.** Lesson 29 left a question: 7 heads in 10 tosses and 700 heads in 1,000 give the same \\(\\hat{p} = 0.7\\). What changes? Compute the two 95% intervals and say whether the fair coin, with \\(p = 0.5\\), fits in each.

{% solution() %}
With 10 tosses, \\(\\text{SE} = \\sqrt{0.7 \\cdot 0.3/10} \\approx 0.145\\), and the interval is \\(0.7 \\pm 0.284\\): from 0.416 to 0.984. The fair coin fits with room to spare.

With 1,000 tosses, \\(\\text{SE} = \\sqrt{0.21/1{,}000} \\approx 0.0145\\), and the interval is \\(0.7 \\pm 0.028\\): from 0.672 to 0.728. The 0.5 is some 14 standard errors away.

The estimate is the same, and the width fell 10 times with 100 times more data. With only 3 tails, the first interval does not meet the rule of thumb of 10. Wilson's gives 0.40 to 0.89, and the fair coin still fits.
{% end %}

**3.** How many test examples does it take for the 95% interval of an accuracy near 85% to have a half-width of 1 percentage point? And of half a point?

{% solution() %}
The half-width is \\(1.96 \\cdot \\sqrt{0.1275/n}\\), and you want it to be 0.01:

\\[
\\begin{aligned}
\\sqrt{\\frac{0.1275}{n}} &= \\frac{0.01}{1.96} \\approx 0.0051 \\\\
\\frac{0.1275}{n} &\\approx 0.000026 && \\text{square both sides} \\\\
n &\\approx 4{,}900
\\end{aligned}
\\]

For half a point, the width drops by half and the test needs four times as many examples: about 19,600.
{% end %}

**4.** Five seeds of another model gave 71.2, 70.4, 72.0, 71.0 and 70.9. Compute the mean, \\(s\\), the standard error and the 95% interval.

{% solution() %}
The sum is 355.5, and the mean is 71.1. The distances to the mean are 0.1, −0.7, 0.9, −0.1 and −0.2. The squares add up to

\\[
0.01 + 0.49 + 0.81 + 0.01 + 0.04 = 1.36
\\]

So \\(s^2 = 1.36/4 = 0.34\\) and \\(s \\approx 0.583\\). The standard error is \\(0.583/\\sqrt{5} \\approx 0.26\\). With five values the multiplier is 2.78, and the half-width is \\(2.78 \\cdot 0.26 \\approx 0.72\\). The interval runs from 70.4 to 71.8.
{% end %}

**5.** A table reports "92.3 ± 0.4 (standard deviation, 3 seeds)". What is the 95% interval for the mean?

{% solution() %}
The standard error is \\(0.4/\\sqrt{3} \\approx 0.23\\). With three values, the multiplier in the table is 4.30, and the half-width is \\(4.30 \\cdot 0.23 \\approx 0.99\\). The interval runs from 91.3 to 93.3.

The half-width is two and a half times the printed "±".
{% end %}

**6.** A sample has three values: 2, 4 and 9. Counting order, how many bootstrap resamples are there? In how many is the 9 left out? Compare with the 37% in the text.

{% solution() %}
Each of the three draws has three possible outcomes: \\(3 \\cdot 3 \\cdot 3 = 27\\) resamples.

The 9 is left out when all three draws land on 2 or 4: \\(2 \\cdot 2 \\cdot 2 = 8\\) cases, and \\(8/27 \\approx 0.296\\). It is the calculation from the text with \\(n = 3\\), \\((2/3)^3\\). With \\(n = 200\\) it gave 0.367, and for large \\(n\\) it closes in on \\(e^{-1} \\approx 0.368\\), with the \\(e\\) of lesson 4.
{% end %}

**7.** You swap a batch of 32 examples for one of 512. By how much does the noise of the gradient fall? By how much does the cost of each step rise?

{% solution() %}
The batch grows \\(512/32 = 16\\) times. The noise goes with \\(1/\\sqrt{B}\\) and falls \\(\\sqrt{16} = 4\\) times. The cost of each step rises 16 times.
{% end %}

**8.** Two models were evaluated on the same 200 examples. Model A got 170 right (85%) and model B got 174 (87%). Compute the 95% interval of B and compare it with that of A. Can you conclude that the models are tied? And that B is better?

{% solution() %}
For B, \\(\\text{SE} = \\sqrt{0.87 \\cdot 0.13/200} \\approx 0.0238\\), and the half-width is \\(1.96 \\cdot 0.0238 \\approx 0.047\\). The interval runs from 82.3% to 91.7%. That of A ran from 80.1% to 89.9%. The two overlap almost entirely.

Neither conclusion follows. Each interval answers "where is the accuracy of this model?", and the question now is "what is the difference between the two?". Besides, the models saw the same examples, and that information was left out. If B gets right everything A gets right plus 4 more examples, that is one story. If they disagree on 40 examples, 22 in favor of B and 18 in favor of A, it is another, and both give 170 against 174.

The right calculation looks at the differences, example by example or seed by seed, and asks whether they could be the work of the draw. That is the subject of lesson 31.
{% end %}
