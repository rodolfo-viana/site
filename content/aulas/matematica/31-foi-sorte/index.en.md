+++
title = "Was it luck?"
description = "The new model won on five seeds. How to tell whether it is better or the coin just landed on the right side."
date = "2026-12-24"
weight = 31
slug = "foi-sorte"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-luck"
math = true
toc = true
+++

# Five to nothing

You have a new model and want to know whether it is better than the old one. You trained both with five seeds and evaluated every run on the same test set of 10,000 examples. The new model's numbers are the five from lesson 30, and all of them are still made up.

| Seed | Old (%) | New (%) | Difference |
|---|---|---|---|
| 1 | 83.3 | 84.1 | +0.8 |
| 2 | 85.0 | 85.3 | +0.3 |
| 3 | 84.4 | 85.0 | +0.6 |
| 4 | 86.1 | 86.2 | +0.1 |
| 5 | 83.7 | 84.4 | +0.7 |
| mean | 84.5 | 85.0 | +0.5 |

The new model won on all five seeds, by half a percentage point on average. Five to nothing looks like a blowout. But the wins are thin, one of them by 0.1 point, and the seeds of a single model spread over more than two points.

Is the new model better, or did the coin land on the right side five times?

# The world where there is no difference

Nobody knows how to compute the chance that it was luck directly. What you can compute is how strange your result would be if luck were all there was.

Play the skeptic. To the skeptic, the two models are equivalent, and "new" and "old" are labels stuck on the runs. Swap the labels on seed 1 and the difference of +0.8 becomes −0.8. If the labels mean nothing, the two outcomes were equally likely. The size, 0.8, came from the seed. The sign came from a coin flip.

The same goes for the other four seeds, and one seed knows nothing about another. That makes five independent coins, and lesson 23 already counted the sequences: \\(2^5 = 32\\) sign patterns, each with probability 1/32. What happened, + + + + +, is one of them. Another is − + + + +, and in that one the mean would be

\\[
\\frac{-0.8 + 0.3 + 0.6 + 0.1 + 0.7}{5} = \\frac{0.9}{5} = 0.18
\\]

The animation does this swap for every pattern.

{{ lesson_video(name="trocar-os-sinais-en", title="Animation: the signs of five differences are flipped in all 32 possible ways, and the mean of each pattern becomes a square on an axis", caption="The five differences come in with the signs they had, and their mean, 0.50, becomes a square on the axis. Then the signs are flipped in every possible way. Of the 32 patterns, only one reaches 0.50, and only its mirror image lands that far from zero.") }}

The figure shows the 32 patterns in order, from the smallest mean to the largest. Flip the signs with the buttons and watch where each pattern falls.

{{ result_chart(id="sinais", title="The 32 sign patterns", description="Interactive figure: bars with the mean of the differences under each of the 32 sign patterns, and below them the signs of each pattern. The pattern that happened, with five plus signs, has a mean of 0.50 and is the last bar: one-sided p-value of 1/32, about 0.031, and two-sided p-value of 2/32 = 0.0625. With the sign of seed 2 flipped, the mean is 0.38 and the two-sided p-value is 6/32 = 0.1875.") }}

What happened sits at the far right. The runner-up, with the sign of seed 4 flipped, has a mean of 0.46. No other pattern reaches 0.50. If the skeptic is right, a result as good as yours shows up in 1 of every 32 experiments:

\\[
\\frac{1}{32} \\approx 0.031
\\]

The skeptic's position is called the **null hypothesis**, written \\(H\_0\\). It has to be exact enough to yield probabilities. Here it says that the seeds are independent and that, on each one, the difference is equally likely to come out with either sign. The 0.031 is a **p-value**. The whole procedure is a **permutation test**, in its version for paired data, which flips signs.

# The p-value

The definition works for any test. The p-value is the probability, computed assuming the null hypothesis is true, of getting a result at least as extreme as the one observed.

"Assuming the null hypothesis is true" means the entire calculation takes place in the skeptic's world. "At least as extreme" means you count the observed result and the ones that would have impressed even more. Without that there would be nothing to measure, because any specific pattern has probability 1/32, even the dullest one.

It remains to say what "extreme" is. I counted only the patterns with a mean of 0.50 or more. That is a **one-sided** test: only wins for the new model count as a surprise. But a loss on all five seeds would have surprised you too. Counting both sides brings in + + + + + and its mirror image, − − − − −:

\\[
p = \\frac{2}{32} = 0.0625
\\]

That is the **two-sided** test, the default in papers. The one-sided test is honest only when the direction was chosen before seeing the data. In the figure, pick "Two-sided" and flip signs: the p-value of each pattern appears below.

In code, the count fits in a few lines (`itertools.product` builds the 32 combinations of signs):

```python
import itertools

import numpy as np

# new minus old on each seed, in tenths of a point (integers: exact sums)
gaps = np.array([8, 3, 6, 1, 7])
signs = np.array(list(itertools.product([1, -1], repeat=5)))
sums = (signs * gaps).sum(axis=1)       # one sum per sign pattern
seen = gaps.sum()                       # 25 tenths: mean of 0.5 point

print(len(sums))                        # 32
print(np.mean(sums >= seen))            # 0.03125  one-sided
print(np.mean(np.abs(sums) >= seen))    # 0.0625   two-sided
```

The differences are in tenths of a point so that the sums are integers and the `>=` comparison does not trip over rounding.

The pattern + + + + + is the best possible result with five seeds, and it gives 0.0625. If the new model won by twenty points on every seed, the pattern and its mirror image would still be 2 in 32. **With five paired seeds, the two-sided p-value of this test never goes below 0.0625.** With six, the minimum drops to \\(2/64 \\approx 0.031\\).

# What the p-value does not say

The p-value is not the probability that the null hypothesis is true, and it is not "the chance that it was luck". It is \\(P(\\text{data like these} \\mid H\_0)\\), and what you wanted was \\(P(H\_0 \\mid \\text{data})\\). Lesson 24 showed that flipping the bar changes the number: the test caught 90% of the sick, and only 9% of the positives were sick. Flipping the bar takes a prior, and the p-value has none. A calculation with this comes up shortly.

It does not measure the size of the difference. The p-value mixes the size of the effect with the amount of data. With a large enough test set, a difference of 0.1 point, which changes nobody's life, comes out with a tiny p-value.

And a high p-value does not show that the models are equal. It says the data fit the null hypothesis. They may also fit a real difference that the experiment was too small to see.

The American Statistical Association published a statement devoted to these points (Wasserstein and Lazar, 2016, "The ASA Statement on p-Values: Context, Process, and Purpose", The American Statistician).

# The threshold and the two errors

To turn the p-value into a decision, the custom is to fix a threshold before the experiment, the **significance level** \\(\\alpha\\), and reject the null hypothesis when \\(p \\le \\alpha\\). The result then earns the label "statistically significant". Almost everyone's \\(\\alpha\\) is 0.05, a custom from the 1920s popularized by the statistician Ronald Fisher. No calculation leads to that number, and a p-value of 0.049 tells practically the same story as one of 0.051.

The threshold guarantees one thing: when there is no difference, you declare one in at most 5% of experiments. Your result has \\(p = 0.0625\\), above 0.05. Not significant, despite the five to nothing.

The decision can go wrong in two ways.

| | There is no difference | There is a difference |
|---|---|---|
| The test rejects \\(H\_0\\) | false alarm (type I error) | correct |
| The test does not reject | correct | missed difference (type II error) |

The \\(\\alpha\\) takes care of the first column. The second has its own number, the **power**: the probability that the test rejects the null hypothesis when the difference exists. Power grows with the size of the difference and with the number of seeds, and falls with the noise.

With five seeds and the two-sided sign-flip test, the power is zero for any difference, since 0.0625 never passes. In the one-sided test, only the pattern + + + + + passes. Suppose the new model really is better, enough to win on 80% of seeds. The chance of winning on all five is

\\[
0.8^5 \\approx 0.33
\\]

In two of every three experiments, a real improvement comes out as "not significant".

Now the promised calculation. A lab tests 1,000 ideas, and 100 of them work (made-up numbers). Its test gives a false alarm on 5% of the ideas that do not work, the most that \\(\\alpha = 0.05\\) allows, and has 33% power. Of the 100 good ones, 33 pass the test. Of the 900 that do not work, 5% pass as false alarms, which makes 45. Of the 78 significant results, 45 are false:

\\[
\\frac{45}{33 + 45} \\approx 0.58
\\]

All 78 have \\(p \\le 0.05\\), and more than half are luck. The fraction depends on how many good ideas there were and on the power of the test, two things the p-value knows nothing about. With this lesson's five-seed test, which gives a false alarm 1 time in 32, it would be 28 false out of 61, almost half.

# Paired and unpaired

So far, each seed has been a pair: new and old side by side. The pair makes sense because, in this experiment, the seed also decides which part of the data goes into training, on top of the initial weights and the order of the batches, and the two models got the same five parts. A hard part hurts both. Seed 4 was good for both (86.1 and 86.2), and seed 1 was bad for both (83.3 and 84.1).

Forget the pairs. What is left is two groups of five numbers, with means 84.5 and 85.0. The null hypothesis now says that the ten runs come from the same distribution and that the labels were handed out at random, five of each. The number of ways to choose which five runs carry the "new" label is the \\(\\binom{10}{5}\\) from lesson 23:

\\[
\\binom{10}{5} = \\frac{10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6}{5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1} = 252
\\]

All of them are equally likely, and for each one you compute the difference between the means. This is the permutation test for two groups.

{{ result_chart(id="permutacao", title="Shuffling the labels, unpaired and paired", description="Interactive figure: the ten runs, two per seed, with the labels new and old shuffled, and the histogram of the difference of the means. Shuffling all ten freely, the differences go from −1.5 to +1.5, and 118 of the 252 possible splits, 46.8%, land 0.5 or more away from zero. Swapping only within each seed, the differences never exceed 0.5 in absolute value, and only 2 of the 32 patterns, 6.25%, get there.") }}

Shuffle 1,000 times. The differences spread from −1.5 to +1.5, and almost half land 0.5 or more away from zero. The histogram is jagged because the possible splits are few. The exact count:

\\[
p = \\frac{118}{252} \\approx 0.47
\\]

Now pick "Paired" and shuffle again. The swaps happen only within each seed, the differences never go past ±0.5, and what happened sits at the edge. It is the test of the 32 patterns seen another way.

The same ten numbers give 0.47 in one test and 0.0625 in the other. Without the pairs, the difference of 0.5 competes with the variation from one seed to another, which has a standard deviation near 1 point. With the pairs, the shared part cancels in the subtraction, and what is left is the variation of the five differences, with a standard deviation of 0.29. The runs came in pairs, so the test for this experiment is the second. The 0.47 only shows what you lose by ignoring the pairs.

This works only when there is something in common. If the seed drew only the initial weights of two different architectures, each model would have its own luck, runs with the same seed would not move together, and pairing would not help. And the pairs have to be defined before you look at the results.

With more runs, the splits are too many to list, and the way out is to draw thousands of them, as the figure does. The last line uses SciPy, a scientific computing library built on top of NumPy:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(0)
new = np.array([841, 853, 850, 862, 844])    # accuracies in tenths
old = np.array([833, 850, 844, 861, 837])
pool = np.concatenate([new, old])
seen = new.sum() - old.sum()                 # 25

far = 0
for _ in range(10_000):
    mixed = rng.permutation(pool)            # labels shuffled
    far += abs(mixed[:5].sum() - mixed[5:].sum()) >= seen
print(far / 10_000)                          # 0.4623

print(stats.ttest_rel(new, old).pvalue)      # 0.0185...
```

## The t test

The last line of the code is the **paired t test**, the one that shows up most in papers. It uses the tools of lesson 30. The five differences have a mean of 0.5 and a sample standard deviation \\(s \\approx 0.29\\), and the standard error of the mean is \\(0.29/\\sqrt{5} \\approx 0.13\\). The mean is

\\[
t = \\frac{0.5}{0.13} \\approx 3.8
\\]

standard errors away from zero. If the differences come from a normal with mean zero, this number follows Student's t with 4 degrees of freedom, in which only 5% of the values go beyond 2.78 in absolute value. The 3.8 does, and the p-value is 0.019.

That makes three tests and three p-values for the same data.

| Test | p | What it assumes |
|---|---|---|
| sign flips | 0.0625 | independent seeds; with no difference, each sign is a coin |
| paired t | 0.019 | independent seeds; bell-shaped differences |
| two-group permutation | 0.47 | ten independent runs; with no difference, every split into two groups is equally likely |

The t test reaches a smaller p-value because it assumes more: it uses the bell shape, which five numbers cannot confirm. The sign-flip test assumes less and pays in steps of 1/32. Choose the test before seeing the data, and say in the paper which one it was.

# Effect size

Whoever reads your paper wants to know how much the model improved, and the p-value does not say. The number that does is the **effect size**, here 0.5 percentage point. Its uncertainty comes from the interval of lesson 30, applied to the differences:

\\[
0.5 \\pm 2.78 \\cdot 0.13 = 0.5 \\pm 0.36
\\]

From 0.14 to 0.86 point. The interval already carries the t test: a 95% interval that leaves zero out corresponds to \\(p < 0.05\\). And it says what the p-value hides: the improvement may be nearly zero or get close to a full point. You decide whether that pays for the cost of the new model.

A complete result line looks like this: "mean difference of 0.5 point (95% CI: 0.14 to 0.86; paired t test, 5 seeds, p = 0.019)".

So, was it luck? The data fit "no difference" poorly and a small improvement well. With five seeds you cannot claim more than that without leaning on the bell-shape assumption. Running more seeds, in a number decided beforehand, narrows the interval and gives the sign-flip test more patterns: with ten, there are 1,024.

# Twenty tests

The 0.05 threshold accepts one false alarm in every 20 tests where there is nothing to find. Whoever runs 20 tests should expect one. Picture a new model identical to the old one, compared with it on 20 independent datasets. The chance that no test gives a false alarm is \\(0.95^{20}\\), by the product rule of lesson 23. The chance that at least one does is the complement:

\\[
1 - 0.95^{20} \\approx 0.64
\\]

{{ result_chart(id="alarmes-falsos", title="Twenty tests with no difference at all", description="Interactive figure: twenty p-values from comparisons between identical models, with the ones below the threshold highlighted, and a bar with the fraction of rounds that had at least one false alarm. In the first round, two p-values fall below 0.05: 0.028 and 0.015. In 1,001 rounds, 642 have at least one false alarm, 64.1%, against 64.2% from the calculation. With the Bonferroni threshold, 0.0025, it is 48 rounds, 4.8%.") }}

In the first round, two of the twenty p-values fell below 0.05, and the paper's table would get two asterisks. Run 1,000 rounds: close to 64% have at least one.

This is the problem of **multiple comparisons**. In ML it lives everywhere: several metrics on several datasets, plus the ablations, the versions of the model with one piece removed to see how much it matters.

The simplest remedy is the **Bonferroni correction**: with \\(m\\) tests, require \\(p \\le \\alpha/m\\) from each. With 20 tests, the threshold becomes \\(0.05/20 = 0.0025\\), and the chance of any false alarm goes back below 5%. Pick "Bonferroni" in the figure and check. The price is power: a real difference now needs a much smaller p-value to be noticed.

With hundreds of tests, Bonferroni gets too strict. The alternative is to control the **false discovery rate** (FDR). Instead of avoiding every false alarm, you accept that a small fraction of the results declared significant, 5% on average for example, is false. The usual procedure is the one by Benjamini and Hochberg (1995, "Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing", Journal of the Royal Statistical Society: Series B).

All of this assumes tests that give a false alarm 5% of the time. The two-sided sign flip with five seeds never gets down to 0.05. With it, the chance of a false alarm over the twenty datasets is zero. So is the chance of noticing a real improvement: a test that never flags anything guarantees nothing.

# The best seed and the best checkpoint

Multiple comparisons also happen with no test on paper.

Reporting the best of five seeds is one of them. In a normal, the largest of five draws lands, on average, 1.16 standard deviations above the true mean. With the mean of 85.0 and the \\(s = 0.82\\) of the new model:

\\[
85.0 + 1.16 \\cdot 0.82 \\approx 86.0
\\]

That is almost a point of advantage the model does not have.

Choosing the checkpoint, the hyperparameters, or when to stop training by looking at the test set does the same damage, and that was the loose end from lesson 30. Each look is one more draw, and keeping the largest is keeping the luck. The intervals of lesson 30 and the tests of this one assume a test set used once, at the end. The choices are made on a validation set, separate from training and from test.

And then there is what no test can see. Even when it is not a false alarm, a significant result only says that the two procedures, the way they were run, produce different numbers. It does not say why. If the new model went through 50 rounds of hyperparameter tuning and the old one ran with the factory defaults, the difference may come from the tuning. If test examples leaked into the training of one of the two, it comes from the leak. Rival explanations like these are the **confounders**. They produce an error of the same kind as the bias of lesson 30: more seeds do not remove it.

Henderson and colleagues (2018, "Deep Reinforcement Learning that Matters", AAAI) ran ten seeds of a single algorithm, with the same hyperparameters, and split the runs into two groups of five. The average curves of the two groups looked like they came from different algorithms.

# Where people stumble

The most common mistake is reading the p-value as the probability that the null hypothesis is true. "p = 0.03" does not mean "a 3% chance that it was luck". It means that, in a world with no difference, a result at least this extreme would show up in 3% of experiments.

The second is treating "not significant" as "equal". Look at the interval: if it runs from −0.1 to 0.9, the experiment did not tell "nothing" apart from "almost a point".

The third is testing until it works. Running more seeds because the p-value stalled at 0.07, switching metrics, switching tests, and reporting the combination that passed are multiple comparisons made in silence.

The last is getting the unit wrong. With five seeds and 10,000 test examples, it is tempting to say that \\(n = 50{,}000\\). Those 50,000 right and wrong answers come from five training runs and the same 10,000 examples, and they are far from independent. If the claim is about the training method, the unit is the run, and \\(n = 5\\).

# Summary

| Symbol or term | What it means |
|---|---|
| null hypothesis, \\(H\_0\\) | the skeptic's position: there is no difference |
| p-value | probability, assuming \\(H\_0\\), of a result at least as extreme as the one observed |
| one-sided, two-sided | "extreme" counted on one side only or on both |
| permutation test | p-value counted over the label swaps, or sign flips when there are pairs |
| significance level, \\(\\alpha\\) | threshold fixed beforehand; \\(p \\le \\alpha\\) rejects \\(H\_0\\); 0.05 by custom |
| type I and type II errors | false alarm; real difference that went unnoticed |
| power | probability of rejecting \\(H\_0\\) when the difference exists |
| paired t test | mean of the differences divided by its standard error, compared with Student's t |
| effect size | how much changed, in the units of the problem, with an interval |
| multiple comparisons | with 20 independent tests, at 5% each, and no effect, a 64% chance of some false alarm |
| Bonferroni, FDR | require \\(p \\le \\alpha/m\\); or limit the fraction of false ones among the significant |
| confounder | another explanation for the difference, such as more tuning or a leak |

# Exercises

**1.** Suppose seed 2 had given −0.3 instead of +0.3, with the other differences unchanged. Compute the mean of the differences and the one-sided and two-sided p-values of the sign-flip test.

{% solution() %}
The mean is \\((0.8 - 0.3 + 0.6 + 0.1 + 0.7)/5 = 1.9/5 = 0.38\\).

The sizes are still 0.8, 0.3, 0.6, 0.1 and 0.7, so the 32 patterns are the same as in the figure. Sums of 1.9 or more show up in only three: all positive (2.5), the 0.1 negative (2.3), and the 0.3 negative (1.9). The next one, with the 0.1 and the 0.3 negative, adds up to 1.7.

One-sided: \\(3/32 \\approx 0.094\\). Two-sided: those three and their mirror images, \\(6/32 = 0.1875\\). A single small loss tripled the p-value.
{% end %}

**2.** How many paired seeds does it take for the two-sided sign-flip test to be able to reach \\(p < 0.05\\)? And \\(p < 0.01\\)?

{% solution() %}
With \\(n\\) seeds there are \\(2^n\\) patterns, and the smallest two-sided p-value is \\(2/2^n\\), when all the differences have the same sign.

To get below 0.05 you need \\(2^n > 40\\): \\(n = 6\\), with \\(2/64 \\approx 0.031\\). To get below 0.01 you need \\(2^n > 200\\): \\(n = 8\\), with \\(2/256 \\approx 0.008\\).
{% end %}

**3.** A paper reports \\(p = 0.03\\) for the comparison between two models. Say whether each sentence is right.

a) There is a 3% probability that the models are equal.

b) If the models were equivalent, a result at least this extreme would show up in 3% of experiments.

c) If the experiment is repeated, there is a 97% chance that the new model wins again.

d) The difference between the models is large.

{% solution() %}
Only sentence b is right: it is the definition.

Sentence a flips the bar, from \\(P(\\text{data} \\mid H\_0)\\) to \\(P(H\_0 \\mid \\text{data})\\), and that would take a prior. Sentence c is about replication, which depends on the true size of the effect and on the power of the experiment. Sentence d confuses significance with size: with a lot of data, a tiny difference gives \\(p = 0.03\\).
{% end %}

**4.** Lesson 30 left a comparison open. On the same 200 examples, model A got 170 right and model B got 174. They disagree on 40 examples: B alone is right on 22, and A alone is right on 18. Under the null hypothesis, each example of disagreement is a fair coin. Is 22 to 18 a surprising result?

{% solution() %}
The 160 examples on which the two agree say nothing about which one is better. On the other 40, under \\(H\_0\\), the number of wins for B is a binomial with \\(n = 40\\) and \\(p = 0.5\\). The mean is 20, and the standard deviation is \\(\\sqrt{40 \\cdot 0.5 \\cdot 0.5} \\approx 3.16\\).

The 22 is \\(2/3.16 \\approx 0.63\\) standard deviation from the mean, well under 1. The exact binomial calculation, done with `scipy.stats.binomtest(22, 40).pvalue`, gives a two-sided p-value of 0.64.

Nothing surprising. This test is called McNemar's test.
{% end %}

**5.** Three runs of method A gave 74, 76 and 77. Three runs of method B gave 70, 72 and 73. The runs are not paired. How many splits into two groups of three are there? What is the two-sided p-value of the permutation test?

{% solution() %}
There are \\(\\binom{6}{3} = \\frac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = 20\\) splits.

The means are 75.67 and 71.67, a difference of 4.0. The three largest numbers are in group A, so no other split gives a difference that large. Only the mirror image, with the groups swapped, gives −4.0.

The two-sided p-value is \\(2/20 = 0.10\\). With three runs on each side, that is the smallest possible, even for groups that do not touch.
{% end %}

**6.** A new model really is better and beats the old one on 70% of seeds. With five seeds and the one-sided sign-flip test, which rejects \\(H\_0\\) only when all five differences are positive, what is the power? And if it won on 90% of seeds?

{% solution() %}
The seeds are independent, so the chance of five wins is the product.

With 70%: \\(0.7^5 \\approx 0.17\\). In 83 of every 100 experiments, the real improvement goes unnoticed.

With 90%: \\(0.9^5 \\approx 0.59\\). Even so, the test fails in 4 of every 10 experiments.
{% end %}

**7.** Another pair of models gave the differences 0.2, −0.1, 0.4, 0.3 and 0.2, on five paired seeds. Compute the mean, the sample standard deviation, the standard error, and the 95% interval (multiplier 2.78). What can you conclude?

{% solution() %}
The mean is \\(1.0/5 = 0.2\\). The distances to it are 0, −0.3, 0.2, 0.1 and 0, with squares adding up to \\(0.09 + 0.04 + 0.01 = 0.14\\).

\\[
s = \\sqrt{\\frac{0.14}{4}} \\approx 0.187 \\qquad \\text{SE} = \\frac{0.187}{\\sqrt{5}} \\approx 0.084
\\]

The interval is \\(0.2 \\pm 2.78 \\cdot 0.084 = 0.2 \\pm 0.23\\), from −0.03 to 0.43.

Zero is inside, barely, and the t test does not reject the null hypothesis. But 0.4 is inside too. The experiment did not show that the models are tied. It could not tell "no difference" apart from "almost half a point".
{% end %}

**8.** A paper compares a new model with a baseline, the reference model, on 12 datasets and highlights three wins with \\(p < 0.05\\): the p-values are 0.04, 0.03 and 0.001. The checkpoint of the new model was chosen by test accuracy, and the baseline's numbers were copied from the original paper. Point out the problems and say which wins survive Bonferroni.

{% solution() %}
Multiple comparisons: with 12 independent tests, at 5% each, and no real difference, the chance of at least one \\(p < 0.05\\) is \\(1 - 0.95^{12} \\approx 0.46\\). The Bonferroni threshold is \\(0.05/12 \\approx 0.0042\\), and only the win with \\(p = 0.001\\) survives.

Selection on the test set: a checkpoint chosen by the test set carries the luck of the test set, which inflates the new model's numbers. The p-values come from those numbers, so not even the 0.001 can be trusted, although it passes the Bonferroni calculation.

Confounders: the baseline's numbers come from another experiment, perhaps with different preprocessing and a different tuning budget. A fair comparison runs both models in the same code, with the same seeds and the same tuning effort.
{% end %}
