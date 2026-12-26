+++
title = "Counting chances"
description = "With two dice, rolling a 7 is six times easier than rolling a 12. Counting cases leads to the distributions a classifier returns."
date = "2026-12-24"
weight = 23
slug = "contar-chances"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-chances"
math = true
toc = true
+++

# Two dice

In plenty of board games you roll two dice and move by the sum. Anyone who has played knows that 7 comes up all the time and 12 almost never. You can find out how much more often without rolling once: just write down everything that can happen.

The first die has 6 outcomes and, for each of them, the second has 6 more. That makes \\(6 \\cdot 6 = 36\\) combinations. In the table, the row is the first die, the column is the second, and each cell holds the sum:

| | **1** | **2** | **3** | **4** | **5** | **6** |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

The 7 shows up 6 times, along the diagonal. The 12 shows up once, in the corner, because it takes a 6 on both dice. If the dice are fair, none of the 36 cells has any reason to come up more than another. So a 7 is six times as likely as a 12.

One detail holds up the whole calculation: "1 and then 6" and "6 and then 1" are different cells, even though the sum is the same. Picture one red die and one blue.

# Event and probability

Now the names. Each cell of the table is an **outcome**, and the set of all outcomes is the **sample space**, which has 36 elements here. "The sum is 7," on the other hand, gathers 6 outcomes at once. A set of outcomes is called an **event**.

When all outcomes are equally likely, the **probability** of an event is the fraction of the outcomes that fall in it:

\\[
\\begin{aligned}
& P(\\text{event}) \\\\[4pt]
& \\quad = \\frac{\\text{outcomes where the event happens}}{\\text{total number of outcomes}}
\\end{aligned}
\\]

For the dice:

\\[
\\begin{aligned}
P(\\text{sum} = 7) &= \\frac{6}{36} = \\frac{1}{6} \\approx 0.167 \\\\[8pt]
P(\\text{sum} = 12) &= \\frac{1}{36} \\approx 0.028
\\end{aligned}
\\]

Read it as "the probability that the sum is 7." This number never leaves the range from 0 to 1. "The sum is 13" happens in no cell and has probability \\(0/36 = 0\\). "The sum is at least 2" happens in every cell and has \\(36/36 = 1\\).

In the figure, pick event A and count the shaded cells. Leave B on "none" for now.

{{ result_chart(id="dados", title="The 36 combinations of two dice and the events", description="Interactive figure: the 36 combinations of two dice. With A on sum 7, 6 cells are shaded: 6/36, about 0.167. With A on doubles and B on sum at least 10, there are 6 cells in each event, 2 in both and 10 in all.") }}

## Not, or, and

The first operation on events is "not." The dice match in 6 cells, the ones on the other diagonal, and differ in the \\(36 - 6 = 30\\) that are left. In general, \\(P(\\text{not } A) = 1 - P(A)\\). The event "not A" is called the **complement** of A.

The second is "or." Call A the event "the dice match," known as doubles, and B the event "the sum is at least 10." Each has 6 cells. Pick both in the figure and count the marked cells: there are 10, not 12. The cells (5, 5) and (6, 6) belong to both events, and adding 6 + 6 counts each of them twice. Take the repeat out:

\\[
\\begin{aligned}
P(A \\text{ or } B) &= P(A) + P(B) - P(A \\text{ and } B) \\\\[4pt]
&= \\frac{6}{36} + \\frac{6}{36} - \\frac{2}{36} \\\\[4pt]
&= \\frac{10}{36} \\approx 0.278
\\end{aligned}
\\]

This "or" includes the case where both happen. When the events share no cell, there is nothing to take out: \\(P(\\text{sum 7 or sum 12}) = 6/36 + 1/36 = 7/36\\).

The third is "and," the overlap that just showed up. Here, \\(P(A \\text{ and } B) = 2/36 \\approx 0.056\\). In papers, "A and B" is usually written with a comma, \\(P(A, B)\\).

# Counting or observing

Counting cases only works when the cases are equally likely. "Tomorrow it either rains or it doesn't, so the probability is 1/2" counts two cases that nobody promised weigh the same.

Without equally likely cases, the way forward is to observe. A thumbtack tossed on a table lands point up or on its side, and nothing about its shape suggests half and half. Toss it 1,000 times and keep a tally. If it lands point up 620 times (a made-up number), the **frequency** was \\(620/1{,}000 = 0.62\\): the times it happened, divided by the number of tries.

The two ideas meet in the long run. Repeat many times, and the frequency gets close to the probability. The figure rolls the two dice for you and compares what came up with what the count of cells predicted.

{{ result_chart(id="frequencia", title="Observed frequency and counted probability", description="Interactive figure: frequency of each sum in 36, 360, 3,600 or 36,000 simulated rolls, next to the counted probability. In 36 rolls the 7 came up 5 times. In 36,000 it came up 6,083 times, a frequency of 0.169, close to 6/36.") }}

In 36 rolls, the 7 came up 5 times, the 12 never, and the most frequent sum was 6. In 36,000, the 7 came up 6,083 times, a frequency of 0.169, close to \\(6/36 \\approx 0.167\\), and the 12 came up 1,034 times, a frequency of 0.029, close to \\(1/36 \\approx 0.028\\). Press "Another round" a few times with 36 rolls and watch the bars change shape. With 36,000 they barely move.

Probability describes the long run and promises little about the short one. \\(P = 1/6\\) doesn't say that 6 rolls will contain one 7. It says that over many rolls the fraction of 7s stays close to one sixth.

In machine learning, almost every probability arrives by this second route. The accuracy of a model that gets 170 out of 200 test examples right, \\(170/200 = 0.85\\), is a frequency. How far to trust it is the subject of lesson 30.

# Random variable and distribution

"The sum" takes an outcome and returns a number: from the outcome (3, 4) comes 7. That is a function, in the sense of lesson 1. A function that gives a number to each outcome is called a **random variable**, a complicated name for a simple idea. The custom is an uppercase letter, \\(X\\), for the variable, and a lowercase one, \\(x\\), for a value it can take. \\(P(X = 7)\\) reads "the probability that X equals 7."

Now group the cells of the table by the value of the sum. The animation does it.

{{ lesson_video(name="dois-dados-en", title="Animation: the 36 combinations of two dice are piled up by their sum", caption="The 36 cells of the table pile up by their sum. The pile of 7 has 6 cells and the pile of 12 has 1.") }}

From 2 to 12, the piles have 1, 2, 3, 4, 5, 6, 5, 4, 3, 2 and 1 cells. Divide each count by 36 and you have the **distribution** of \\(X\\): the probability of each value. It tells how the total probability, which is 1, is distributed among the values. The counts add up to 36, so the probabilities add up to \\(36/36 = 1\\). Every distribution sums to 1, because some value has to come up. (When the values don't fit in a list, like a waiting time, the sum becomes an area. That is the topic of lesson 26.)

Papers write the distribution with a lowercase \\(p\\): \\(p(x)\\) is the probability that the variable equals \\(x\\). Here, \\(p(7) = 6/36\\). "Sums to 1" looks like this, with the summation from lesson 5 running over all the values:

\\[
\\sum\_{x} p(x) = 1
\\]

Drawing a value according to the distribution is called **sampling**. The symbol is a tilde: \\(x \\sim p\\) reads "x is sampled from p." Rolling the two dice and adding them up is sampling from this distribution.

# Bernoulli and categorical

Two distributions have names and show up in almost every paper.

The simplest has only two values, 1 and 0, for "it happened" and "it didn't." It fits a coin toss, with 1 for heads, or "the die showed a 6." If the 1 has probability \\(p\\), the 0 gets \\(1 - p\\), by the complement. This is the **Bernoulli** distribution, written \\(X \\sim \\text{Bernoulli}(p)\\). For the coin, \\(p = 0.5\\). For the 6 on a die, \\(p = 1/6\\).

With more than two values, the distribution is **categorical**: one probability per category, adding up to 1. A die is a categorical with six values of 1/6. You already made others in lesson 6, because that is what softmax returns. The scores 2, 1 and −1 became 0.705 for cat, 0.259 for dog and 0.035 for duck (rounded, they add up to 0.999). The output of a classifier is a categorical over the classes. The output of a language model is a categorical over the whole vocabulary, with tens of thousands of entries, and generating text is sampling from it one word at a time.

On a computer, sampling is one line:

```python
import numpy as np

rng = np.random.default_rng(0)           # fixed seed: same draws on every run
z = np.array([2.0, 1.0, -1.0])           # scores from lesson 6
p = np.exp(z) / np.exp(z).sum()          # softmax: 0.705, 0.259, 0.035
draws = rng.choice(3, size=1000, p=p)    # 0 cat, 1 dog, 2 duck
print(np.bincount(draws) / 1000)         # [0.681 0.283 0.036]
```

In 1,000 draws, cat came up 681 times, dog 283 and duck 36: frequencies close to the probabilities, without matching them. The 0 in `default_rng(0)` is the seed, which makes the program draw the same numbers every time it runs.

# Independence

Lesson 4 stated, without explaining, that the probability of several independent things happening together is the product of the probabilities. The table of the dice shows why.

I want a 6 on the first die and a 6 on the second. Of the 36 cells, one sixth have a 6 on the first die: that is the last row, with 6 cells. Of those 6, one sixth have a 6 on the second: 1 cell. One sixth of one sixth:

\\[
\\begin{aligned}
& P(\\text{6 on the first and 6 on the second}) \\\\[4pt]
& \\quad = \\frac{1}{6} \\cdot \\frac{1}{6} = \\frac{1}{36}
\\end{aligned}
\\]

The calculation works because the second die doesn't care about the first. In any row of the table, the 6 of the second die takes up the same fraction, one sixth. Two events are **independent** when knowing that one happened doesn't change the probability of the other. For them, and only for them:

\\[
P(A \\text{ and } B) = P(A) \\cdot P(B)
\\]

Compare with a pair that is not independent. "Doubles" and "sum at least 10" have probability 6/36 each. The product would give \\(1/36\\), but the count gave \\(2/36\\). The formula failed because one event carries information about the other: of the 6 cells with a sum of at least 10, two are doubles, one third instead of one sixth. The next lesson deals with these cases.

Away from dice, independence is an assumption about the world, and it pays to be suspicious of it. Two neighboring words in a sentence are not independent: after "good," the word "morning" shows up far more often than in the rest of the text.

## Why the logarithm

Multiplying many probabilities gives tiny numbers. The chance of ten dice all showing 6 is \\((1/6)^{10}\\), close to 0.0000000165, and the 400-word text of lesson 4 got down to \\(10^{-400}\\), which the computer rounds to zero. The way out was the logarithm, which turns a product into a sum. For the ten dice, \\(10 \\cdot \\ln(1/6) \\approx 10 \\cdot (-1.792) = -17.92\\), a number of ordinary size.

That is why losses add up \\(-\\ln p\\) example by example, as in the cross-entropy of lesson 5. Behind the sum there is a product of probabilities and the assumption that the examples are independent. Among the words of a single sentence the product holds for another reason, without that assumption, and lesson 24 shows which.

## At least one

What is the probability of at least one 6 on two dice? The temptation is to add \\(1/6 + 1/6 = 2/6\\). With 7 dice, the same calculation would give \\(7/6\\), more than 1, and there the flaw shows: it doesn't take out the overlap.

The shortcut is the complement. "At least one 6" is the opposite of "no 6," and "no 6" is an "and" of two independent events, no 6 on the first and no 6 on the second:

\\[
\\begin{aligned}
P(\\text{at least one 6}) &= 1 - \\frac{5}{6} \\cdot \\frac{5}{6} \\\\[4pt]
&= 1 - \\frac{25}{36} \\\\[4pt]
&= \\frac{11}{36} \\approx 0.306
\\end{aligned}
\\]

The first figure confirms it: with A on "first die 6" and B on "second die 6," there are 11 cells. With 4 dice you can no longer draw the table, and the calculation stays the same: \\(1 - (5/6)^4 \\approx 0.518\\).

# The binomial

Toss a coin 3 times and count the heads. Each toss has 2 outcomes, so there are \\(2 \\cdot 2 \\cdot 2 = 8\\) sequences, all with probability \\(\\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{8}\\). With H for heads and T for tails:

| Heads | Sequences | How many | Probability |
|:-:|:-:|:-:|:-:|
| 0 | TTT | 1 | 1/8 |
| 1 | HTT, THT, TTH | 3 | 3/8 |
| 2 | HHT, HTH, THH | 3 | 3/8 |
| 3 | HHH | 1 | 1/8 |

With 5 tosses there are \\(2^5 = 32\\) sequences, and listing them gets old. To find how many have exactly 2 heads, count the ways of choosing which tosses the heads land on. The first head can take any of the 5 positions, and the second, one of the 4 that are left: \\(5 \\cdot 4 = 20\\). But "positions 1 and 3" and "positions 3 and 1" are the same sequence, HTHTT, counted twice. Dividing by 2 leaves 10.

This number is written \\(\\binom{5}{2}\\) and read "5 choose 2": in how many ways you can choose 2 things out of 5, ignoring the order. In general, the top holds \\(k\\) factors going down from \\(n\\), and the bottom holds \\(k\\) factors going down to 1, which take out the repeated orders:

\\[
\\begin{aligned}
\\binom{n}{k} &= \\frac{n \\cdot (n-1) \\cdots (n-k+1)}{k \\cdot (k-1) \\cdots 1} \\\\[8pt]
\\binom{5}{2} &= \\frac{5 \\cdot 4}{2 \\cdot 1} = 10
\\end{aligned}
\\]

So the probability of exactly 2 heads in 5 tosses is \\(10/32 = 0.3125\\).

When the two sides are not equally likely, the sequences stop being equally likely too, and counting cases is not enough. Independence takes care of it. Picture a model that gets each question right with probability 0.8, and 5 independent questions. One specific sequence with 4 right and 1 wrong, such as "right, right, wrong, right, right," has probability \\(0.8^4 \\cdot 0.2 = 0.08192\\). There are \\(\\binom{5}{4} = 5\\) sequences of that kind, one for each position of the mistake. No two of them ever happen together, so the probabilities add:

\\[
P(\\text{4 right out of 5}) = 5 \\cdot 0.8^4 \\cdot 0.2 = 0.4096
\\]

The general form is the **binomial** distribution: the number of successes in \\(n\\) independent trials, each with probability \\(p\\) of working out.

\\[
P(X = k) = \\binom{n}{k} \\, p^k \\, (1 - p)^{n - k}
\\]

Read it from right to left: \\((1 - p)^{n - k}\\) is the probability of the \\(n - k\\) failures, \\(p^k\\) is that of the \\(k\\) successes, and \\(\\binom{n}{k}\\) counts in how many orders this can happen. A Bernoulli is a binomial with \\(n = 1\\).

{{ result_chart(id="binomial", title="The binomial distribution", description="Interactive figure: probability of each number of successes, with controls for n, p and k. With n = 5, p = 0.5 and k = 2, there are 10 sequences, each with probability 0.03125, and the bar is worth 0.3125. With p = 0.8 and k = 5, it is worth about 0.328.") }}

With \\(p = 0.5\\) the bars are symmetric. Take \\(p\\) to 0.8 and the heap moves to the right. Set \\(k\\) to 5: getting everything right has probability \\(0.8^5 \\approx 0.328\\). An 80% model aces a 5-question test one time in three. Short tests say little.

# Where this shows up in machine learning

The output of a model you have already seen: a categorical, from which text comes out by one draw after another. Another place is **dropout**. During training, it switches off neurons at random so that the network doesn't lean too hard on any of them. For each neuron a Bernoulli is drawn: 1 keeps it, 0 zeroes it. The list of zeros and ones is the mask.

```python
import numpy as np

rng = np.random.default_rng(0)
h = np.array([2.0, 0.5, 1.0, 3.0, 1.5, 0.0, 2.5, 1.0])   # outputs of 8 neurons
mask = rng.random(8) < 0.8        # eight Bernoulli(0.8) draws
print(mask.astype(int))           # [1 1 1 1 0 0 1 1]
print(h * mask / 0.8)             # [2.5 0.625 1.25 3.75 0. 0. 3.125 1.25]
```

`rng.random(8)` draws 8 numbers between 0 and 1, and each one falls below 0.8 with probability 0.8. This time, 6 of the 8 neurons stayed on. The number of survivors follows a binomial with \\(n = 8\\) and \\(p = 0.8\\). The division by 0.8 makes up for the ones that left, and the calculation that justifies it uses the mean from lesson 25.

Dropout comes from Srivastava, Hinton, Krizhevsky, Sutskever and Salakhutdinov, 2014, "Dropout: A Simple Way to Prevent Neural Networks from Overfitting," Journal of Machine Learning Research. Two warnings for when you read it. In the paper, \\(p\\) is the probability of keeping the neuron, and in PyTorch the \\(p\\) of `Dropout(p)` is the probability of zeroing it. And the paper does not divide during training: it multiplies the weights by \\(p\\) at use time. Libraries do what the code above does: they divide during training and leave everything alone at use time.

# Where people stumble

The most common mistake is counting cases that are not equally likely. The sum of two dice has 11 values, from 2 to 12, and the 7 does not have probability 1/11. The fix is to go down to equally likely cases, the 36 cells, remembering that (1, 6) and (6, 1) are different cells.

The second is adding probabilities in an "or" without taking out the overlap. A quick test: if the sum went past 1, something was counted twice.

The third is multiplying without independence. \\(P(A) \\cdot P(B)\\) gave 1/36 for "doubles and sum at least 10," and the right answer was 2/36. Two possible events that never happen together are not independent either: for "sum 7" and "sum 12," the product is \\(6/36 \\cdot 1/36\\), and the chance of both coming up is zero.

The last one is thinking the coin has a memory. After 5 heads in a row, many people feel that the sixth toss "owes" a tails. The sequences HHHHHH and HHHHHT have the same probability, \\(0.5^6 = 1/64\\), and the sixth toss is still fifty-fifty. This is the gambler's fallacy. The long run comes true by dilution, without making up for anything: if the next 1,000 tosses give 500 heads, the total stands at 505 out of 1,005, a frequency of 0.5025. The 5 extra heads are still there, small next to the rest.

# Summary

| Symbol or term | What it means |
|---|---|
| sample space | all the possible outcomes (36 for two dice) |
| event | a set of outcomes, such as "the sum is 7" |
| \\(P(A)\\) | probability of A, from 0 to 1; with equally likely cases, cases of A ÷ total |
| \\(1 - P(A)\\) | probability of "not A," the complement |
| \\(P(A \\text{ or } B)\\) | \\(P(A) + P(B) - P(A \\text{ and } B)\\) |
| \\(P(A \\text{ and } B)\\) or \\(P(A, B)\\) | both happen; equals \\(P(A) \\cdot P(B)\\) only with independence |
| frequency | times it happened ÷ tries |
| random variable \\(X\\) | function that gives a number to each outcome |
| distribution \\(p(x)\\) | the probability of each value; sums to 1 |
| \\(x \\sim p\\) | x is sampled from the distribution p |
| Bernoulli(\\(p\\)) | 1 with probability \\(p\\), 0 with \\(1 - p\\) |
| categorical | one probability per category; the output of softmax |
| \\(\\binom{n}{k}\\) | ways of choosing \\(k\\) out of \\(n\\), ignoring order |
| binomial | successes in \\(n\\) independent trials: \\(\\binom{n}{k} p^k (1 - p)^{n - k}\\) |

# Exercises

**1.** With two dice, find the probability that the sum is: a) equal to 5, b) at most 4.

{% solution() %}
a) The cells with sum 5 are (1, 4), (2, 3), (3, 2) and (4, 1). That is 4 cells, so \\(P = 4/36 \\approx 0.111\\).

b) Sum 2 has 1 cell, sum 3 has 2 and sum 4 has 3. These events don't overlap, so I add them: \\(1 + 2 + 3 = 6\\) cells, and \\(P = 6/36 \\approx 0.167\\).
{% end %}

**2.** With two dice, what is the probability of at least one even number?

{% solution() %}
By the complement. "No even number" means odd on the first and odd on the second, and the dice are independent:

\\[
\\begin{aligned}
P(\\text{no even number}) &= \\frac{3}{6} \\cdot \\frac{3}{6} = \\frac{9}{36} \\\\[8pt]
P(\\text{at least one even}) &= 1 - \\frac{9}{36} \\\\[4pt]
&= \\frac{27}{36} = 0.75
\\end{aligned}
\\]
{% end %}

**3.** A is "the sum is even" and B is "the sum is at least 10." Count the cells of A, of B and of "A and B." Then find \\(P(A \\text{ or } B)\\).

{% solution() %}
Even sums: 2, 4, 6, 8, 10 and 12, with \\(1 + 3 + 5 + 5 + 3 + 1 = 18\\) cells. Sum at least 10: \\(3 + 2 + 1 = 6\\) cells. In both events are the sums 10 and 12, with \\(3 + 1 = 4\\) cells.

\\[
\\begin{aligned}
P(A \\text{ or } B) &= \\frac{18}{36} + \\frac{6}{36} - \\frac{4}{36} \\\\[4pt]
&= \\frac{20}{36} \\approx 0.556
\\end{aligned}
\\]
{% end %}

**4.** Use the table to decide whether the events are independent: a) "the sum is 7" and "the second die is 6," b) "the sum is 12" and "the second die is 6."

{% solution() %}
a) Each event has probability \\(6/36\\), and the product is \\(1/36\\). The two happen together only in the cell (1, 6), with probability \\(1/36\\). Equal to the product: they are independent.

b) The probabilities are \\(1/36\\) and \\(6/36\\), and the product is \\(1/216\\). The two happen together in the cell (6, 6), with probability \\(1/36\\). Different from the product: they are not independent. Knowing that the second die showed a 6 makes a sum of 12 much more likely.
{% end %}

**5.** A fair coin is tossed 4 times. Find the probability of: a) exactly 2 heads, b) at least 1 head.

{% solution() %}
a) There are \\(2^4 = 16\\) equally likely sequences. The ones with 2 heads number \\(\\binom{4}{2} = \\frac{4 \\cdot 3}{2 \\cdot 1} = 6\\): HHTT, HTHT, HTTH, THHT, THTH and TTHH. So \\(P = 6/16 = 0.375\\).

b) By the complement. Only TTTT has no heads: \\(P = 1 - 1/16 = 15/16 = 0.9375\\).
{% end %}

**6.** A classifier returns 0.705 for cat, 0.259 for dog and 0.035 for duck. What is the probability that no duck comes up in 10 independent draws from this distribution?

{% solution() %}
Each draw misses the duck with probability \\(1 - 0.035 = 0.965\\). Ten in a row: \\(0.965^{10} \\approx 0.70\\). 70% of the time, 10 draws don't show the rare class.
{% end %}

**7.** An agent carries out a 100-step task and gets each step right with probability 0.99. Assuming independent steps, what is the probability of getting all of them right? Do the calculation with the logarithm too.

{% solution() %}
Directly: \\(0.99^{100} \\approx 0.366\\). With the logarithm: \\(100 \\cdot \\ln(0.99) \\approx 100 \\cdot (-0.01005) = -1.005\\), and \\(e^{-1.005} \\approx 0.366\\). With 99% per step, the task ends without a mistake a little more than a third of the time. The independence is doubtful, because a mistake early on tends to throw off the steps that follow.
{% end %}

**8.** You roll the two dice without looking, and someone tells you: "the sum is at least 10." How many cells are still possible? In how many of them do the dice match? Compare with the probability of doubles before the tip.

{% solution() %}
What remains are the 6 cells with a sum of at least 10: (4, 6), (5, 5), (5, 6), (6, 4), (6, 5) and (6, 6). The dice are doubles in 2 of them, and the probability of doubles becomes \\(2/6 = 1/3\\).

Before the tip it was \\(6/36 = 1/6\\). The information cut the sample space from 36 cells to 6, and the probability doubled. This is conditional probability, the subject of the next lesson.
{% end %}
