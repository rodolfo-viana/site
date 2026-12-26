+++
title = "Entropy and cross-entropy"
description = "How many yes-or-no questions until you get it? That count measures uncertainty and gives classifiers their loss."
date = "2026-12-24"
weight = 32
slug = "entropia-e-cross-entropy"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-entropy"
math = true
toc = true
+++

# Twenty questions

Your niece draws a card from a deck of animals, hides it behind her back and tells you to guess. She only answers yes or no, as in the game of twenty questions.

The deck has eight cards, one for each animal. Asking "is it the cat?", "is it the dog?", one by one, may end at the first question or drag on until the seventh. Cutting the options in half works better. Line up the eight animals and ask "is it among the first four?". Whatever the answer, four are left. One more question and two are left. At the third, one is left. Three questions, every time.

| Different cards | 2 | 4 | 8 | 16 | 1,024 | 1,048,576 |
|---|---|---|---|---|---|---|
| Questions | 1 | 2 | 3 | 4 | 10 | 20 |

The second row is the base-2 logarithm of the first, the counter of multiplications of lesson 4: \\(\\log\_2(8) = 3\\) because \\(2^3 = 8\\). Twenty well-chosen questions can tell apart more than a million things, and that is why the game works.

## A deck with a favorite

Your niece likes cats and puts together another deck of eight cards, with numbers I made up: four cats, two dogs, one duck and one rabbit. With four animals, cutting in half would take two questions per round. Now the chances are different, and it pays to ask about the most likely one first: "is it a cat?". If not, "is it a dog?". If not, "is it a duck?", and the third "no" gives away the rabbit.

| Animal | Cards | Chance | Questions until you know |
|---|---|---|---|
| cat | 4 | 1/2 | 1 |
| dog | 2 | 1/4 | 2 |
| duck | 1 | 1/8 | 3 |
| rabbit | 1 | 1/8 | 3 |

The average is weighted by the chances, like the expected value of lesson 25:

\\[
\\tfrac{1}{2} \\cdot 1 + \\tfrac{1}{4} \\cdot 2 + \\tfrac{1}{8} \\cdot 3 + \\tfrac{1}{8} \\cdot 3 = 0.5 + 0.5 + 0.375 + 0.375 = 1.75
\\]

The average dropped from 2 to 1.75. Knowing who the favorite is saves a quarter of a question per round. Each strategy is a tree of questions:

{{ lesson_video(name="vinte-perguntas-en", title="Animation: the balanced tree of questions becomes a lopsided tree, with the cat one question away from the start", caption="With equal chances, every animal is 2 questions away from the start. With the cat on half of the cards, it moves up to 1, the duck and the rabbit move down to 3, and the average drops to 1.75.") }}

# Surprise

Look at the table again. Chance 1/2, one question. Chance 1/4, two. Chance 1/8, three. The number of questions is the logarithm of 1 divided by the chance:

\\[
\\log\_2\\left(\\frac{1}{1/8}\\right) = \\log\_2(8) = 3
\\]

An outcome with chance 1/8 takes as much work as one card among eight equal ones. This number is the **surprise** of the outcome. For an outcome of probability \\(p\\):

\\[
\\text{surprise} = \\log\_2\\left(\\frac{1}{p}\\right) = -\\log\_2(p)
\\]

The two forms are equal by the quotient rule: \\(\\log\_2(1/p) = \\log\_2(1) - \\log\_2(p)\\), and the log of 1 is zero. The unit is the **bit**, which is one yes-or-no answer.

| Chance of the outcome | 1 | 0.9 | 1/2 | 1/8 | 0.01 |
|---|---|---|---|---|---|
| Surprise (bits) | 0 | 0.152 | 1 | 3 | 6.64 |

What is certain doesn't surprise. What is rare surprises a lot, and the surprise grows without limit as the chance approaches zero. The 0.152 of a question will make sense in a moment.

## Surprises add up

Your niece draws a card, puts it back, shuffles and draws another. Cat, then duck. The two draws are independent, and the chance of the pair is the product of the chances (lesson 23): \\(\\tfrac{1}{2} \\cdot \\tfrac{1}{8} = \\tfrac{1}{16}\\). The surprise of the pair is \\(\\log\_2(16) = 4\\) bits, which is \\(1 + 3\\). The logarithm trades the product of the chances for the sum of the surprises, and that is why it is in the formula. Move the two chances:

{{ result_chart(id="duas-surpresas", title="The surprise of two independent outcomes", description="Interactive figure: two independent outcomes, A and B, with adjustable chances. With chances 0.5 and 0.125, the surprises are 1 bit and 3 bits. The chance of the pair is 0.0625, and its surprise is 4 bits, the sum of the two.") }}

With chance 1, the bar disappears: what is certain adds nothing. And cutting a chance in half always adds 1 bit, whether it sits at 0.5 or at 0.02.

# Entropy

The average of 1.75 questions was the average of the surprises, each one weighted by its chance. This average is called the **entropy** of the table of chances:

\\[
H(p) = \\sum\_{i=1}^{K} p\_i \\, \\log\_2\\left(\\frac{1}{p\_i}\\right) = -\\sum\_{i=1}^{K} p\_i \\, \\log\_2(p\_i)
\\]

It is read "H of p". \\(K\\) is the number of possible outcomes, \\(p\_i\\) is the chance of outcome \\(i\\), and \\(\\log\_2(1/p\_i)\\) is its surprise. The \\(p\\) inside the parentheses is the whole table. In the notation of lesson 25, the entropy is the expected value of the surprise: \\(H(p) = \\mathbb{E}[-\\log\_2 p(X)]\\).

The calculation comes from Claude Shannon (1948, "A Mathematical Theory of Communication", Bell System Technical Journal), who wanted to know how many zeros and ones it takes, on average, to transmit a message. Each zero or one answers a yes-or-no question.

| Table of chances | Entropy (bits) |
|---|---|
| fair coin, \\((0.5, \\; 0.5)\\) | \\(0.5 \\cdot 1 + 0.5 \\cdot 1 = 1\\) |
| biased coin, \\((0.9, \\; 0.1)\\) | \\(0.9 \\cdot 0.152 + 0.1 \\cdot 3.322 \\approx 0.469\\) |
| certain outcome, \\((1, \\; 0)\\) | 0 |
| \\(K\\) outcomes with equal chances | \\(\\log\_2(K)\\) |

The entropy measures the doubt of someone who hasn't seen the outcome yet. With no doubt, it is zero. With \\(K\\) outcomes, the maximum is \\(\\log\_2(K)\\), with equal chances, and the argument comes further on. The row of the certain outcome contains \\(0 \\cdot \\log\_2(1/0)\\), which doesn't exist. By convention this term is worth 0, because that is where the calculation heads: with \\(p = 0.001\\), the term is \\(0.001 \\cdot 9.97 \\approx 0.01\\).

Build your own deck:

{{ result_chart(id="baralho", title="The entropy of a deck of animals", description="Interactive figure: four controls choose how many cards of each animal are in the deck. With 4, 2, 1 and 1 cards, the terms of the entropy are 0.5, 0.5, 0.375 and 0.375, and the sum is 1.75 bits. The maximum with four animals is 2 bits.") }}

In the initial deck, the rabbit surprises three times as much as the cat, but shows up four times less often, and its term in the entropy is smaller. With the same number of cards for everyone, the entropy reaches the ceiling of 2 bits. With a single animal, it is zero.

## What 0.469 of a question means

With the biased coin, nobody finds out a toss with less than one question, and the entropy says 0.469. The trick is to ask about two tosses at once. The pairs are heads-heads, with chance 0.81, heads-tails and tails-heads, with 0.09 each, and tails-tails, with 0.01. Asking in that order:

\\[
0.81 \\cdot 1 + 0.09 \\cdot 2 + 0.09 \\cdot 3 + 0.01 \\cdot 3 = 1.29
\\]

That is 1.29 questions for two tosses, 0.645 per toss. With groups of three, the average per toss falls to 0.533, and with groups of four, to 0.493. With groups large enough, it gets as close to 0.469 as you like, without ever going below it. This is one of the central results of Shannon's paper, which I won't prove. The entropy is the floor: no strategy asks fewer questions than that, on average.

## Bits and nats

In ML losses the logarithm is the natural one, and the unit is then called the **nat**. To convert, write \\(p\\) as a power of 2. If \\(b = \\log\_2(p)\\), then \\(p = 2^b\\), and

\\[
\\ln(p) = \\ln(2^b) = b \\cdot \\ln(2) = \\log\_2(p) \\cdot \\ln(2)
\\]

The exponent came down, as in lesson 4. One bit is worth \\(\\ln(2) \\approx 0.693\\) nats, and the entropy of the deck is \\(1.75 \\cdot 0.693 \\approx 1.213\\) nats. Changing the base multiplies every surprise by the same number, and no comparison changes.

The loss \\(-\\ln(p)\\) of lesson 4 was this: the model's surprise at the correct answer, in nats.

# The wrong table

Suppose you are mistaken about the deck. You think the favorite is the dog, and you imagine four dogs, two ducks, one cat and one rabbit. You ask in that order: "is it a dog?", "is it a duck?", "is it a cat?". The real deck is still the same. Call the real chances \\(p\\) and the ones you imagine \\(q\\):

| Animal | \\(p\\), real | \\(q\\), imagined | Questions, \\(\\log\_2(1/q)\\) | \\(p\\) times the questions |
|---|---|---|---|---|
| cat | 1/2 | 1/8 | 3 | 1.5 |
| dog | 1/4 | 1/2 | 1 | 0.25 |
| duck | 1/8 | 1/4 | 2 | 0.25 |
| rabbit | 1/8 | 1/8 | 3 | 0.375 |
| | | | **Sum** | **2.375** |

The cat comes up in half of the rounds, and your strategy spends three questions on it. The average rises to 2.375, worse than the 2 questions of someone who assumes no favorite at all. Being confidently wrong costs more than admitting you don't know.

This average is the **cross-entropy** between \\(p\\) and \\(q\\):

\\[
H(p, q) = -\\sum\_{i=1}^{K} p\_i \\, \\log\_2(q\_i)
\\]

It is read "H of p and q". The weights are the real chances, \\(p\_i\\), which decide the card that comes up. The surprises use the imagined table, \\(q\_i\\), which decides your questions. The formula crosses two tables, and the name comes from there. With the two equal, \\(H(p, p)\\) is the entropy \\(H(p)\\).

## The price of the mistake

The mistake cost \\(2.375 - 1.75 = 0.625\\) bits per card. This difference is called the **Kullback-Leibler divergence**, or just KL:

\\[
\\begin{aligned}
D\_{\\text{KL}}(p \\parallel q) &= H(p, q) - H(p) \\\\
&= -\\sum\_i p\_i \\log\_2(q\_i) + \\sum\_i p\_i \\log\_2(p\_i) \\\\
&= \\sum\_i p\_i \\bigl( \\log\_2(p\_i) - \\log\_2(q\_i) \\bigr) && \\text{joined the two sums} \\\\
&= \\sum\_i p\_i \\log\_2\\left(\\frac{p\_i}{q\_i}\\right) && \\text{subtracting logs is dividing}
\\end{aligned}
\\]

It is read "KL of p with respect to q".

Swap the roles: the real deck is the dog one, \\(q\\), and you play with the cat table, \\(p\\). The cross-entropy is \\(H(q, p) = \\tfrac{1}{8} \\cdot 1 + \\tfrac{1}{2} \\cdot 2 + \\tfrac{1}{4} \\cdot 3 + \\tfrac{1}{8} \\cdot 3 = 2.25\\). The entropy of \\(q\\) is also 1.75, and the KL comes to 0.5. Before, it was 0.625. The KL **is not symmetric**, and that is why it is called a divergence, and not a distance.

{{ result_chart(id="kl", title="Cross-entropy, entropy and KL between two decks", description="Interactive figure: the real deck has 4 cats, 2 dogs, 1 duck and 1 rabbit, and four controls build the imagined one. With 1 cat, 4 dogs, 2 ducks and 1 rabbit, the cross-entropy is 2.375 bits: 1.75 of entropy plus 0.625 of KL. With the roles swapped, the KL is 0.5.") }}

Make the imagined deck equal to the real one, and the KL drops to zero. Then take the rabbit out of it. The KL goes to infinity: your table says a rabbit is impossible, and it comes up in one of every eight rounds. In code, it is the `log(0)` of lesson 4.

```python
import numpy as np

p = np.array([1/2, 1/4, 1/8, 1/8])  # the real deck
q = np.array([1/8, 1/2, 1/4, 1/8])  # the deck you imagine

entropy = -np.sum(p * np.log2(p))
cross_entropy = -np.sum(p * np.log2(q))
print(entropy, cross_entropy, cross_entropy - entropy)  # 1.75 2.375 0.625
```

## Why the mistake never helps

In the figure, the KL never goes negative: no wrong table makes you ask fewer questions, on average, than the right one. The argument uses a tangent line.

The curve of \\(\\ln(x)\\) goes through the point \\((1, 0)\\), and its slope there is \\(1/x = 1\\) (lesson 8). The tangent line at that point is \\(y = x - 1\\). The second derivative of \\(\\ln(x)\\) is \\(-1/x^2\\), negative everywhere. The curve is an upside-down bowl (lesson 10), and an upside-down bowl stays below its tangent lines:

\\[
\\ln(x) \\le x - 1 \\qquad \\text{with equality only at } x = 1
\\]

Check on both sides of 1: at \\(x = 0.5\\), the curve is at −0.693 and the line at −0.5. At \\(x = 2\\), the curve is at 0.693 and the line at 1.

Apply this to \\(x = q\_i / p\_i\\). The calculation is in nats, and the base only changes the unit:

\\[
\\begin{aligned}
-D\_{\\text{KL}}(p \\parallel q) &= \\sum\_i p\_i \\ln\\left(\\frac{q\_i}{p\_i}\\right) && \\text{flipped the fraction, and the sign changed} \\\\
&\\le \\sum\_i p\_i \\left(\\frac{q\_i}{p\_i} - 1\\right) && \\text{used } \\ln(x) \\le x - 1 \\\\
&= \\sum\_i q\_i - \\sum\_i p\_i && \\text{distributed the } p\_i \\\\
&= 1 - 1 = 0 && \\text{each table adds up to 1}
\\end{aligned}
\\]

So \\(D\_{\\text{KL}}(p \\parallel q) \\ge 0\\), and it is zero only when every \\(q\_i / p\_i\\) equals 1, that is, when the tables are the same. One detail: if some \\(p\_i\\) is zero, its term is worth zero, and the calculation runs only over the others. There, the \\(q\_i\\) add up to at most 1, and the conclusion is the same.

The ceiling of the entropy comes out of this. Against the table of equal chances, every surprise is \\(\\log\_2(K)\\), and the cross-entropy is \\(\\log\_2(K)\\) for any \\(p\\). Since the KL is not negative, \\(H(p) \\le \\log\_2(K)\\).

# Back to the loss

All of this was already in the training of a classifier, under other names.

## The correct answer is a deck with a single card

A classifier sees a photo of a dog and answers \\(q = (0.2, \\; 0.7, \\; 0.1)\\) for cat, dog and duck, the example of lesson 5. The label says "dog" with no doubt at all. The real table is \\(p = (0, \\; 1, \\; 0)\\), the one-hot vector, and a single term is left in the cross-entropy:

\\[
H(p, q) = -\\bigl( 0 \\cdot \\ln(0.2) + 1 \\cdot \\ln(0.7) + 0 \\cdot \\ln(0.1) \\bigr) = -\\ln(0.7) \\approx 0.357
\\]

It is the loss \\(-\\ln(p)\\) of lesson 4. The formula with two summations of lesson 5 is the mean of this over the examples of the batch, with \\(y\\) in the place of \\(p\\) and \\(\\hat{y}\\) in the place of \\(q\\).

It is also the calculation of lesson 29. There, the sum of the logarithms of the probabilities the model gave to what happened was the log-likelihood. Flip the sign, take the mean, and it becomes the cross-entropy. That is why the same loss has three names: cross-entropy, negative log-likelihood (NLL) and log loss.

## Where the loss starts and where it stops

A freshly created model knows nothing, and should give chance \\(1/K\\) to each class. Its loss is \\(\\ln(K)\\): 2.303 with 10 classes, 10.82 with a vocabulary of 50,000 tokens. If your training starts far above that, the model is confidently wrong before learning anything, and it is worth looking for a bug.

At the other end, the loss doesn't always get to zero. After "I like", many words fit, and the real table itself has doubt. The best the model can do is \\(q = p\\), with loss \\(H(p)\\). The sum

\\[
H(p, q) = H(p) + D\_{\\text{KL}}(p \\parallel q)
\\]

separates the two parts. The first term belongs to the data, and training doesn't touch it. The second is what the model can reduce. Minimizing the cross-entropy and minimizing the KL come to the same thing.

## Targets that are not one-hot

The target doesn't have to be a certainty. In **label smoothing** (Szegedy et al., 2016, "Rethinking the Inception Architecture for Computer Vision", CVPR), a little chance is taken from the correct class and spread among all of them. The target \\((0, \\; 1, \\; 0)\\) becomes, for example, \\((0.05, \\; 0.9, \\; 0.05)\\), and the loss of the dog example gains two terms:

\\[
-\\bigl( 0.05 \\cdot \\ln(0.2) + 0.9 \\cdot \\ln(0.7) + 0.05 \\cdot \\ln(0.1) \\bigr) \\approx 0.517
\\]

The floor of this loss is the entropy of the target, 0.394, reached when the model answers exactly \\((0.05, \\; 0.9, \\; 0.05)\\). It stops being pushed toward absolute certainty. In PyTorch, `torch.nn.functional.cross_entropy` takes the logits, does the softmax and this calculation in nats, and has a `label_smoothing` argument.

In **distillation** (Hinton, Vinyals and Dean, 2015, "Distilling the Knowledge in a Neural Network", arXiv preprint, not peer reviewed), a small model imitates a large one, and the target is the table the large one returns. For the scores 2, 1 and −1 of lesson 6, the softmax with temperature 2 gives \\((0.547, \\; 0.331, \\; 0.122)\\): the photo of a cat looks a little like a dog and, much less, like a duck, something the label "cat" doesn't say. The loss is the cross-entropy between the two tables, with the small model's table computed at the same temperature. The paper also adds to it, with a smaller weight, the cross-entropy with the correct label.

## Perplexity

Papers on language models often show, instead of the loss, the number \\(e^{\\text{loss}}\\), the **perplexity**. It undoes the logarithm and gives back a count: how many options with equal chances would give the same loss. With chance \\(1/K\\) for each option, the loss is \\(\\ln(K)\\) and the perplexity is \\(e^{\\ln(K)} = K\\). In bits, the base is 2: your niece's deck has perplexity \\(2^{1.75} \\approx 3.36\\).

A language model with a loss of 3.0 nats per token has perplexity \\(e^{3} \\approx 20\\): on average, the correct token surprises it as much as it would surprise someone guessing among 20 equally likely options. This does not mean that each token got chance 1/20. If half of the correct tokens get 0.5 and the other half get 0.005, the mean loss is \\((0.693 + 5.298)/2 \\approx 3.0\\), and the perplexity is the same.

You can get to this 20 without going through the loss. The sum of the logs is the log of the product, and half of a log is the log of the square root (lesson 4). So multiply the two chances and take the square root: \\(\\sqrt{0.5 \\cdot 0.005} = 0.05\\), which is 1/20. With \\(n\\) tokens, multiply the \\(n\\) chances and raise the product to \\(1/n\\). This is the **geometric mean**, and the perplexity is 1 divided by it. The ordinary mean of 0.5 and 0.005 is 0.2525, as if the model were choosing among about 4 options, and it hides the token the model did badly on. The geometric mean drops along with it.

Perplexity doesn't measure hesitation either. With two classes, a model that always gives 0.99 to the correct class and another that always gives it 0.01 are equally convinced: one bets on the right class, the other on the wrong one. Their perplexities are 1.01 and 100. Only compare perplexities of models that split the text into the same tokens.

# Where people stumble

The most common mistake is swapping the order of the tables. In \\(H(p, q)\\) and in \\(D\_{\\text{KL}}(p \\parallel q)\\), the first one gives the weights and the second one goes inside the logarithm. In the loss of a classifier, the target comes first and the model's answer second. With the order swapped, the 0.625 of the deck becomes 0.5.

The second is expecting the loss to reach zero. The floor of the cross-entropy is the entropy of the target, which is zero only when the target is one-hot and the data don't contradict themselves. In a language model, a training loss close to zero is usually a sign of memorized text, or of a very predictable one. The loss on new text settles it.

The third is mixing units. 1.75 bits and 1.213 nats are the same doubt. Before comparing the loss of a paper with yours, check the base of the logarithm.

The last is confusing surprise with entropy. The surprise belongs to one outcome, and the entropy to a whole table. In the table \\((0.999, \\; 0.001)\\), the rare outcome has a surprise of almost 10 bits, and the entropy is only 0.011 bits, because what is expected happens almost every time.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(-\\log\_2(p)\\) | surprise of an outcome with chance \\(p\\), in bits |
| bit, nat | units of surprise with \\(\\log\_2\\) and with \\(\\ln\\); 1 bit ≈ 0.693 nats, and every formula in this table holds with \\(\\ln\\) |
| \\(H(p) = -\\sum\_i p\_i \\log\_2(p\_i)\\) | entropy: the average surprise of a table; it goes from 0 to \\(\\log\_2(K)\\) |
| \\(H(p, q) = -\\sum\_i p\_i \\log\_2(q\_i)\\) | cross-entropy: average surprise of someone who uses the table \\(q\\) when the real one is \\(p\\) |
| \\(D\_{\\text{KL}}(p \\parallel q)\\) | what you pay extra for using \\(q\\): \\(H(p, q) - H(p)\\), never negative, and the part of the loss the model can reduce |
| label smoothing, distillation | kinds of training in which the target is a table, and not a one-hot vector |
| perplexity, \\(e^{\\text{loss}}\\) | number of options with equal chances that would give the same loss; it is 1 divided by the geometric mean of the chances of the correct tokens |

# Exercises

**1.** Calculate the surprise, in bits, of an outcome with chance: a) 1/4, b) 1/32, c) 0.8. Then the surprise of a) and b) happening together, if they are independent.

{% solution() %}
a) \\(\\log\_2(4) = 2\\) bits

b) \\(\\log\_2(32) = 5\\) bits

c) \\(-\\log\_2(0.8) \\approx 0.322\\) bits

Together, the chance is \\(\\tfrac{1}{4} \\cdot \\tfrac{1}{32} = \\tfrac{1}{128}\\), and the surprise is \\(\\log\_2(128) = 7\\) bits, which is \\(2 + 5\\).
{% end %}

**2.** Calculate the entropy, in bits, of each table: a) \\((1/2, \\; 1/2)\\), b) \\((1/2, \\; 1/4, \\; 1/4)\\), c) \\((1, \\; 0, \\; 0)\\), d) 16 outcomes with equal chances.

{% solution() %}
a) 1 bit

b) \\(\\tfrac{1}{2} \\cdot 1 + \\tfrac{1}{4} \\cdot 2 + \\tfrac{1}{4} \\cdot 2 = 1.5\\) bits

c) 0. The outcome is certain, and the terms with chance zero are worth zero.

d) \\(\\log\_2(16) = 4\\) bits
{% end %}

**3.** a) How much is 1.5 bits in nats? b) How many bits is a loss of 2 nats?

{% solution() %}
a) \\(1.5 \\cdot 0.693 \\approx 1.04\\) nats

b) \\(2 / 0.693 \\approx 2.89\\) bits
{% end %}

**4.** A fair coin has the table \\(p = (1/2, \\; 1/2)\\), and a biased one has \\(q = (1/4, \\; 3/4)\\). Calculate \\(D\_{\\text{KL}}(p \\parallel q)\\) and \\(D\_{\\text{KL}}(q \\parallel p)\\) in bits. Use \\(\\log\_2(3) \\approx 1.585\\).

{% solution() %}
The surprises with the table \\(q\\) are \\(\\log\_2(4) = 2\\) and \\(\\log\_2(4/3) = 2 - 1.585 = 0.415\\). So \\(H(p, q) = 0.5 \\cdot 2 + 0.5 \\cdot 0.415 \\approx 1.208\\). Since \\(H(p) = 1\\), the first KL is 0.208.

In the other order, the surprises with the table \\(p\\) are 1 in both cases, and \\(H(q, p) = 1\\). The entropy of \\(q\\) is \\(0.25 \\cdot 2 + 0.75 \\cdot 0.415 \\approx 0.811\\), and the second KL is \\(1 - 0.811 = 0.189\\).
{% end %}

**5.** A classifier with four classes answers \\((0.1, \\; 0.6, \\; 0.2, \\; 0.1)\\), and the correct class is the second. Calculate the loss in nats: a) with the one-hot target, b) with the smoothed target \\((0.05, \\; 0.85, \\; 0.05, \\; 0.05)\\). Use \\(\\ln(0.1) \\approx -2.303\\), \\(\\ln(0.2) \\approx -1.609\\) and \\(\\ln(0.6) \\approx -0.511\\).

{% solution() %}
a) \\(-\\ln(0.6) \\approx 0.511\\)

b) Each class enters with the weight of the target:

\\[
0.05 \\cdot 2.303 + 0.85 \\cdot 0.511 + 0.05 \\cdot 1.609 + 0.05 \\cdot 2.303 \\approx 0.745
\\]

The smoothed target also charges for the wrong classes, which received little chance.
{% end %}

**6.** You create an image classifier with 1,000 classes and measure the loss before any training. a) What value should you expect? b) What if it comes out as 12?

{% solution() %}
a) With chance 1/1,000 for each class, the loss is \\(\\ln(1{,}000) \\approx 6.91\\).

b) It is worse than knowing nothing: the model gives almost no chance to the correct class. Check the scale of the initial weights and whether the labels are aligned with the outputs.
{% end %}

**7.** A language model has a loss of 2.3 nats per token. a) What is the perplexity? b) After more training, the loss drops by 0.693. What happens to the perplexity?

{% solution() %}
a) \\(e^{2.3} \\approx 10\\)

b) 0.693 is \\(\\ln(2)\\), or 1 bit. The perplexity is cut in half, to about 5, because \\(e^{2.3 - \\ln(2)} = e^{2.3} / 2\\).
{% end %}

**8.** Consider \\(p = (1/2, \\; 1/2, \\; 0)\\) and \\(q = (1/2, \\; 1/4, \\; 1/4)\\). a) Calculate \\(D\_{\\text{KL}}(p \\parallel q)\\) in bits. b) What happens to \\(D\_{\\text{KL}}(q \\parallel p)\\)? c) In the loss of a classifier, the data take the first place and the model the second. Which of the two can never give zero chance to something the other allows?

{% solution() %}
a) The third term has weight zero and disappears. What is left is \\(\\tfrac{1}{2} \\log\_2(1) + \\tfrac{1}{2} \\log\_2(2) = 0.5\\) bits.

b) It is infinite. The third term is \\(\\tfrac{1}{4} \\log\_2\\left(\\frac{1/4}{0}\\right)\\): the table in front gives chance to an outcome that the one behind considers impossible.

c) The model, which goes inside the logarithm. The softmax helps, because in the formula it never returns an exact zero. In the next lesson the KL shows up with a guess in the first place, and the question about the order comes back.
{% end %}
