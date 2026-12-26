+++
title = "Softmax"
description = "How to turn scores into probabilities: the softmax built step by step, what temperature does to a chatbot and the connection with the sigmoid and the cross-entropy"
date = "2026-12-22"
weight = 6
slug = "softmax"

[taxonomies]
tags = ["mathematics", "functions"]

[extra]
d3 = true
chart_script = "lesson-softmax"
math = true
toc = true
+++

# Scores that are not probabilities

A model looks at a photo of an animal and gives a score to each possible answer:

| Class | Cat | Dog | Duck |
|---|---|---|---|
| Score | 2 | 1 | −1 |

These scores come out of the last layer of the network, which does the grocery receipt calculation of the previous lesson: it multiplies, adds and returns any number at all. It can be 2, it can be −1, it can be 350. In ML they are called **logits**, the name that appeared in the last exercise of lesson 4.

You can tell that the model prefers cat. But "cat: 2" doesn't say much. You want something like "cat: 70%", because with probabilities you can compare, draw at random and calculate the loss.

A list of probabilities follows two rules:

1. no number is negative
2. the sum is 1, that is, 100%

The job of this lesson is to find a function that takes any scores and returns a list that follows both. I will get it wrong twice first, because the mistakes show why the answer is what it is.

# Two attempts that fail

**Divide by the sum.** If three friends put $5, $3 and $2 into a betting pool, each one's share is what they put in divided by the total: 50%, 30% and 20%. The sum is always 1. With our scores, the total is \\(2 + 1 - 1 = 2\\):

\\[
\\frac{2}{2} = 1 \\qquad \\frac{1}{2} = 0.5 \\qquad \\frac{-1}{2} = -0.5
\\]

The sum is 1, but the duck got a −50% chance. That won't do. With other scores, the total itself can be zero. And when all of them are negative, the numbers add up to 1 but the order is reversed: −1 and −3 become 0.25 and 0.75, and the worse score gets the larger chance. Dividing by the total is only safe when the inputs are positive or zero, with at least one positive.

**Cut the negatives first.** You know a function that replaces negatives with zero, ReLU. The scores become 2, 1 and 0, the total is 3, and the probabilities are 0.67, 0.33 and 0. Both rules hold now, but other defects appeared. The duck got a probability of exactly zero, and the \\(-\\ln(0)\\) of the loss doesn't exist. A score of −1 and one of −100 give the same result. And if all the scores are negative, the total is zero and the division can't be done.

What we need is a function that takes any number, always returns something **positive** and respects order, with a higher score giving a higher output. You met it in lesson 4: \\(e^x\\).

# The calculation

There are three steps. First, the exponential of each score:

\\[
e^{2} \\approx 7.389 \\qquad e^{1} \\approx 2.718 \\qquad e^{-1} \\approx 0.368
\\]

Then, the sum: \\(7.389 + 2.718 + 0.368 = 10.475\\). Finally, each one's share, as in the betting pool:

\\[
\\frac{7.389}{10.475} \\approx 0.705 \\qquad \\frac{2.718}{10.475} \\approx 0.259 \\qquad \\frac{0.368}{10.475} \\approx 0.035
\\]

The model gives 70.5% to cat, 25.9% to dog and 3.5% to duck. All of them are positive and the sum is 1. (Here it comes to 0.999 because I rounded each piece.)

{{ lesson_video(name="softmax-steps-en", title="Animation: three scores go through the exponential, are added up and become slices of a bar of length 1", caption="The scores become positive numbers with the exponential. Divided by the total, they become slices of a bar that is worth 1.") }}

This function is the **softmax**. Play with the scores:

{{ result_chart(id="softmax", title="From scores to probabilities", description="Interactive figure: three adjustable scores and the probabilities calculated by the softmax. With scores 2, 1 and −1, the probabilities are 70.5%, 25.9% and 3.5%.") }}

Try raising only the duck's score. Its probability goes up, and the other two go **down**, even though their scores haven't changed. The sum has to be 1, so what one gains comes out of the others.

# The formula

With the notation of lesson 5, call the scores \\(z\_1, z\_2, \\dots, z\_K\\), where \\(K\\) is the number of classes. The probability of class \\(i\\) is

\\[
\\text{softmax}(z)\_i = \\frac{e^{z\_i}}{\\displaystyle\\sum\_{j=1}^{K} e^{z\_j}}
\\]

On top is the exponential of the score you are interested in. Below is the sum of the exponentials of all of them. There are two indices because there are two roles: \\(i\\) stays put on the class you chose, while \\(j\\) walks through all of them, including that one.

There is something new in the format. The sigmoid takes a number and returns a number. The softmax takes a **list** and returns a list of the same size. The \\(z\\) without an index is the whole list, and \\(\\text{softmax}(z)\_i\\) is item \\(i\\) of the list that came out.

In Python, it takes two lines:

```python
import math

def softmax(z):
    exps = [math.exp(v) for v in z]
    return [e / sum(exps) for e in exps]

softmax([2, 1, -1])  # [0.705..., 0.259..., 0.035...]
```

The name comes from "soft maximum", but what it softens is the choice of the winner. A hard choice would give everything to the winner: 1, 0, 0. The softmax gives more to the winner and leaves a little for the others.

# Only the difference matters

Add 100 to every score. Cat now has 102, dog has 101 and duck has 99. What happens to the probabilities? Nothing. By the rule of powers, \\(e^{z + 100} = e^z \\cdot e^{100}\\), and the factor \\(e^{100}\\) appears on top and in every term below:

\\[
\\frac{e^{z\_i + 100}}{\\sum\_j e^{z\_j + 100}}
= \\frac{e^{100} \\cdot e^{z\_i}}{e^{100} \\cdot \\sum\_j e^{z\_j}}
= \\frac{e^{z\_i}}{\\sum\_j e^{z\_j}}
\\]

It came out of the sum because it doesn't depend on \\(j\\), and then it canceled. A score on its own means nothing. What counts is the distance between them.

And how much is each point of distance worth? Divide the probability of one class by that of another. The denominator is the same in both and disappears. Dividing by \\(e^{z\_2}\\) is multiplying by \\(e^{-z\_2}\\), as in lesson 3, and the exponents add up:

\\[
\\frac{p\_1}{p\_2} = \\frac{e^{z\_1}}{e^{z\_2}} = e^{z\_1 - z\_2}
\\]

Each point of advantage multiplies the ratio by \\(e\\). Cat is 1 point ahead of dog, so it is 2.72 times as likely: \\(0.705 / 0.259 \\approx 2.72\\). It is 3 points ahead of the duck, and \\(e^3 \\approx 20\\).

{% note(header="A trick to keep the calculation from overflowing") %}
The largest number a `float64` can hold is around \\(10^{308}\\), and \\(e^{710}\\) is already past that. A score of 1,000 would break the calculation. Since adding or subtracting a number from every score changes nothing, implementations usually subtract the largest one first. The largest exponential becomes \\(e^0 = 1\\), the others fall between 0 and 1, and the calculation never overflows.
{% end %}

# Temperature

Adding a number to the scores doesn't change the result. Multiplying or dividing does, because it changes the distances. This became a control, the **temperature** \\(T\\):

\\[
p\_i = \\frac{e^{z\_i / T}}{\\sum\_j e^{z\_j / T}}
\\]

| | Cat | Dog | Duck |
|---|---|---|---|
| \\(T = 0.5\\) | 0.879 | 0.119 | 0.002 |
| \\(T = 1\\) | 0.705 | 0.259 | 0.035 |
| \\(T = 2\\) | 0.547 | 0.331 | 0.122 |
| \\(T = 5\\) | 0.422 | 0.346 | 0.232 |

With \\(T\\) below 1, the distances stretch, and first place takes a larger share. With \\(T\\) close to zero, it takes almost everything. With \\(T\\) above 1, the distances shrink, and the probabilities get closer to one another. With an enormous \\(T\\), all the divided scores are close to zero, and the result approaches a tie, 1/3 for each.

The order never changes. Cat stays in first place at any positive temperature.

## The chatbot and the draw

In lesson 1, I said that the network of a chatbot returns a list of probabilities, one for each possible next piece of a word, and that the program around it makes a random draw. Now you know where the list comes from: the network produces a score for each piece of a word, and the softmax turns the scores into probabilities.

Imagine that the text so far is "For breakfast I eat" and that there are only four continuations, with scores 3, 2, 1 and 0 (made up). Change the temperature and draw 100 times:

{{ result_chart(id="sorteio", title="Temperature and drawing the next word", description="Interactive figure: four words with scores 3, 2, 1 and 0, the probability of each one according to the temperature and the result of 100 draws. With temperature 1, bread has 64.4%, fruit 23.7%, eggs 8.7% and pizza 3.2%.") }}

At a low temperature, "bread" comes up almost every time: predictable, repetitive text. At a high temperature, "pizza" shows up often: varied text that, at some point, stops making sense. When the documentation of an LLM API mentions `temperature`, this is the \\(T\\) it is talking about.

The formula doesn't accept \\(T = 0\\), because division by zero is not defined. When a program lets you type 0, it usually skips the draw and goes straight for the highest score.

# The sigmoid was there all along

With two classes, the softmax has two terms below. Divide the top and the bottom by \\(e^{z\_1}\\), which doesn't change the fraction. The \\(e^{z\_1}\\) divided by itself gives 1, on the top and on the bottom. The \\(e^{z\_2}\\) divided by \\(e^{z\_1}\\) gives \\(e^{z\_2 - z\_1}\\), because dividing powers of the same base subtracts the exponents:

\\[
p\_1 = \\frac{e^{z\_1}}{e^{z\_1} + e^{z\_2}} = \\frac{1}{1 + e^{z\_2 - z\_1}} = \\frac{1}{1 + e^{-(z\_1 - z\_2)}} = \\sigma(z\_1 - z\_2)
\\]

It is the sigmoid of the difference between the scores. The sigmoid is the softmax of two classes where one has score \\(x\\) and the other has score 0. This explains when to use each one:

- **Softmax**: the options are mutually exclusive, and exactly one is right. The animal is a cat, a dog *or* a duck.
- **Sigmoid on each class**: the options can happen together, or none of them may. The photo can have sun, a beach and people at the same time. Each label gets its own probability, and the sum doesn't have to be 1.

# Softmax and cross-entropy

In lesson 5, the loss of an example was \\(-\\ln\\) of the probability of the correct class. Now that probability comes from a softmax. If the animal in the photo really was a cat:

\\[
-\\ln(0.705) \\approx 0.35
\\]

If it was a dog, \\(-\\ln(0.259) \\approx 1.35\\). If it was a duck, \\(-\\ln(0.035) \\approx 3.35\\). From cat to dog the loss goes up by 1, and from dog to duck it goes up by 2. These are the same distances there were between the scores. This is no coincidence. Call the correct class \\(c\\) and use the rules of the logarithm:

\\[
\\begin{aligned}
-\\ln(p\_c) &= -\\ln\\left(\\frac{e^{z\_c}}{\\sum\_j e^{z\_j}}\\right) \\\\
&= -\\ln(e^{z\_c}) + \\ln\\Bigl(\\sum\_j e^{z\_j}\\Bigr) && \\text{log of a division} \\\\
&= -z\_c + \\ln\\Bigl(\\sum\_j e^{z\_j}\\Bigr) && \\text{ln undoes the exponential}
\\end{aligned}
\\]

The exponential of the softmax and the logarithm of the loss partly cancel, and the score of the correct class is left. The second term is the same whichever class is correct: here, \\(\\ln(10.475) \\approx 2.349\\). Check with the cat: \\(-2 + 2.349 = 0.349\\).

To lower this loss, the correct score has to pull away from the others: either it goes up or they go down. Training pushes both ways at the same time.

This form is also safer on the computer. With scores 0 and −800 and the second class correct, the computed softmax returns 0 for it, because \\(e^{-800}\\) is too small for the computer to store, and the log of 0 ruins the training (lesson 4). With the form above, the loss is \\(800 + \\ln(e^0 + e^{-800}) \\approx 800\\). With high scores, subtract the largest one first, as in the trick above. Scores 1,000 and 999 would overflow the exponentials. Subtract 1,000 and they become 0 and −1, and, with the first class correct, the loss is \\(\\ln(e^0 + e^{-1}) \\approx 0.313\\).

That is why PyTorch's `CrossEntropyLoss` asks for the logits and does the softmax internally. If you apply a softmax before calling it, it will be applied twice. The code runs, the loss even goes down, and the model learns worse without a single error message.

# 70% of what?

The softmax returns numbers that follow the rules of probabilities. This doesn't guarantee that they match reality. A model that says "70%" should be right about 70 out of every 100 times it says so, and when that happens we say it is **calibrated**. Many networks are not: Guo and colleagues showed this in 2017, in the paper *On Calibration of Modern Neural Networks* (ICML), with networks that gave probabilities higher than their actual rate of correct answers. The remedy they proposed is to divide the logits by a temperature fitted on the validation data, the same formula you saw here.

The softmax also has no way of saying "none of the above". Show a photo of a chair to the cat, dog and duck model, and it will split 100% among the three animals.

# Where else it appears

The attention mechanism, at the center of transformers, uses a softmax. For each word, the model gives a score to each of the words it can look at, passes the scores through the softmax and uses the result as the weights of a weighted mean, the one where the weights add up to 1. Calculating the scores involves matrix products, a topic for another module. The softmax part you already know.

# Where people stumble

The most common mistake is treating the softmax as if it acted on each score separately. The probability of a class depends on its own score and on the scores of all the others.

The second is mixing up the two indices of the formula and calculating \\(e^{z\_i} / e^{z\_j}\\) or \\(e^{z\_i} / \\sum\_j z\_j\\). The sum below is of the **exponentials**.

The third is thinking that doubling the score doubles the probability. With the scores (2, 1, −1), doubling everything takes the cat from 0.705 to 0.879. It is the \\(T = 0.5\\) row of the table, because dividing by 0.5 is multiplying by 2.

The last is applying a softmax when you only want to know which class wins. The order doesn't change, so it is enough to look at the highest score. This operation is called **argmax**, the position of the largest value.

# Summary

| Symbol or term | What it means |
|---|---|
| logits, \\(z\_i\\) | scores that come out of the last layer, can be any number |
| \\(e^{z\_i} / \\sum\_j e^{z\_j}\\) | softmax: probability of class \\(i\\) |
| \\(e^{z\_1 - z\_2}\\) | how many times as likely class 1 is as class 2 |
| temperature \\(T\\) | divides the scores: low concentrates, high spreads |
| \\(\\sigma(z\_1 - z\_2)\\) | softmax with two classes |
| \\(-z\_c + \\ln \\sum\_j e^{z\_j}\\) | cross-entropy written with logits |
| argmax | position of the largest value |
| calibrated | when it says 70%, it is right about 70% of the time |

# Exercises

**1.** Calculate the softmax of (0, 0) and of (5, 5, 5, 5). You don't need a calculator.

{% solution() %}
Equal scores give equal exponentials, and each class gets the same slice. They are (0.5, 0.5) and (0.25, 0.25, 0.25, 0.25). The value 5 plays no part, because only the difference matters, and it is zero.
{% end %}

**2.** Calculate the softmax of the scores (1, 0, 1). Use \\(e \\approx 2.72\\).

{% solution() %}
The exponentials are 2.72, 1 and 2.72. The sum is 6.44.

\\[
\\frac{2.72}{6.44} \\approx 0.422 \\qquad \\frac{1}{6.44} \\approx 0.155 \\qquad \\frac{2.72}{6.44} \\approx 0.422
\\]

The sum is 0.999 because of rounding.
{% end %}

**3.** Without calculating everything again, give the softmax of (12, 11, 9).

{% solution() %}
These are the scores of the lesson, (2, 1, −1), with 10 more in each. The result is the same: approximately (0.705, 0.259, 0.035).
{% end %}

**4.** In a classifier, class A has score 4 and class B has score 1. How many times as likely is A as B? Does this depend on the scores of the other classes?

{% solution() %}
\\[
\\frac{p\_A}{p\_B} = e^{4 - 1} = e^3 \\approx 20
\\]

The ratio doesn't depend on the other classes, because the denominator cancels. The probabilities of A and B do: if a class C with score 10 shows up, both become tiny, but A is still 20 times as likely as B.
{% end %}

**5.** For the scores (2, 0), calculate the probability of the first class with \\(T = 1\\), \\(T = 2\\) and \\(T = 0.5\\). Use the sigmoid and the table of lesson 4.

{% solution() %}
With two classes, \\(p\_1 = \\sigma\\left(\\frac{z\_1 - z\_2}{T}\\right)\\):

\\[
\\begin{aligned}
T = 1: \\quad & \\sigma(2) \\approx 0.881 \\\\
T = 2: \\quad & \\sigma(1) \\approx 0.731 \\\\
T = 0.5: \\quad & \\sigma(4) \\approx 0.982
\\end{aligned}
\\]

The value of \\(\\sigma(1)\\) was calculated in exercise 7 of lesson 4. The lower the temperature, the closer to 1 first place gets.
{% end %}

**6.** A model gives the scores (3, 1, 0), and the correct class is the second. Calculate the loss in two ways: going through the softmax and with the logits formula.

{% solution() %}
The exponentials are 20.09, 2.72 and 1, with sum 23.81.

Through the softmax: \\(p\_2 = 2.72 / 23.81 \\approx 0.114\\), and \\(-\\ln(0.114) \\approx 2.17\\).

Through the logits: \\(-1 + \\ln(23.81) \\approx -1 + 3.17 = 2.17\\).

The two paths agree.
{% end %}

**7.** Softmax or a sigmoid on each class? a) Identifying the language of a sentence. b) Tagging the genres of a movie. c) Recognizing the digit written in an image, from 0 to 9.

{% solution() %}
a) Softmax, assuming each sentence is in a single language.

b) Sigmoid. A movie can be a comedy and a romance at the same time, and the probabilities don't have to add up to 1.

c) Softmax. Each image has one digit, and the ten options exclude one another.
{% end %}

**8.** Show that the outputs of the softmax always add up to 1.

{% solution() %}
Call the denominator \\(S = \\sum\_j e^{z\_j}\\). It is the same for every class, so \\(\\frac{1}{S}\\) comes out of the sum:

\\[
\\sum\_{i=1}^{K} \\frac{e^{z\_i}}{S} = \\frac{1}{S} \\sum\_{i=1}^{K} e^{z\_i} = \\frac{1}{S} \\cdot S = 1
\\]

The sum of the exponentials is never zero, because each one is positive. So the division is always possible, unlike what happened with ReLU.
{% end %}
