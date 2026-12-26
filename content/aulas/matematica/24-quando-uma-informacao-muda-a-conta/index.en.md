+++
title = "When information changes the odds"
description = "A good test comes back positive and you still probably don't have the disease. Conditionals, Bayes and the probability of a sentence."
date = "2026-12-24"
weight = 24
slug = "quando-uma-informacao-muda-a-conta"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-conditional"
math = true
toc = true
+++

# The test came back positive

A disease affects 1 in 100 people. There is a test for it, and it's a good one: it detects 90% of the people who are ill. Like every test, it sometimes errs in the other direction and comes back positive for 9% of healthy people. You take the test without any symptoms, and the result is positive. What is the probability that you are ill?

Many people answer 90%. The right answer is close to 9%. The numbers are made up, but the situation is that of any screening test.

To see where the 9% comes from, trade the percentages for people. Picture 1,000 people taking the test:

| | How many | Test positive |
|---|:-:|:-:|
| Ill | 10 | 9 |
| Healthy | 990 | 89 |
| Total | 1,000 | 98 |

Of the 10 who are ill, the test detects 90%, which is 9. Of the 990 who are healthy, 9% get a false alarm: \\(0.09 \\cdot 990 = 89.1\\), and since there is no such thing as a tenth of a person, I'll keep 89. In all, 98 people get a positive, and you are one of them. Only 9 of those 98 are ill:

\\[
\\frac{9}{98} \\approx 0.092
\\]

About 9.2%. The test is still a good one. It's just that there are so many healthy people that 9% of them is a bigger crowd than 90% of the ill.

{{ lesson_video(name="mil-pessoas-en", title="Animation: a thousand people are sorted by their test result", caption="Out of 1,000 people, 10 are ill. The test comes back positive for 9 of them and for 89 healthy people. Among the 98 positives, 9 are ill.") }}

The figure shows the same 1,000 people, already grouped, and lets you change the three numbers of the problem.

{{ result_chart(id="pessoas", title="A thousand people and the test result", description="Interactive figure: 1,000 people in a grid, with controls for the share who are ill, the detection rate and the false alarm rate. With 1%, 90% and 9%, there are 9 ill and 89 healthy people among the 98 positives: 9/98, about 0.092.") }}

Move "Ill" to 10%. Now there are 90 ill and 81 healthy people among the 171 positives, and \\(90/171 \\approx 0.526\\). The test is the same, and the answer went from 9% to 53%, because the group you came from changed.

# The joint table

To get the rounding out of the way, from here on the group has 10,000 people, and every calculation gives a whole number. There are 100 ill people, 90 of them with a positive, and 9,900 healthy people, 891 of them with a positive. Each person lands in one of four cells:

| | Positive | Negative | Total |
|---|:-:|:-:|:-:|
| **Ill** | 90 | 10 | 100 |
| **Healthy** | 891 | 9,009 | 9,900 |
| **Total** | 981 | 9,019 | 10,000 |

Draw one of these 10,000 people at random. They all have the same chance of coming up, so the rule from the last lesson applies: the probability that the person lands in a cell is the count in that cell divided by 10,000.

| | Positive | Negative | Total |
|---|:-:|:-:|:-:|
| **Ill** | 0.009 | 0.001 | 0.01 |
| **Healthy** | 0.0891 | 0.9009 | 0.99 |
| **Total** | 0.0981 | 0.9019 | 1 |

The four cells in the middle form the **joint distribution**: the probability of each combination of the two things, health and test. In the notation of the last lesson, with the comma standing for "and":

\\[
P(\\text{ill}, \\text{positive}) = \\frac{90}{10{,}000} = 0.009
\\]

The four add up to 1, as in every distribution.

The totals, in the margins of the table, are the **marginals**: the probability of one thing without looking at the other. Adding up the positive column, \\(P(\\text{positive}) = 0.009 + 0.0891 = 0.0981\\). Adding up the ill row, \\(P(\\text{ill}) = 0.009 + 0.001 = 0.01\\), the 1% from the beginning. The name really does come from the margins. In papers, to "marginalize" a variable is to sum the joint over all of its values.

# Conditional probability

When the result comes back positive, the negative column is no longer possible. What's left are the 981 people in the positive column, and the question is now asked among them: 90 of the 981 are ill.

\\[
P(\\text{ill} \\mid \\text{positive}) = \\frac{90}{981} \\approx 0.0917
\\]

The vertical bar is read "given." This is the **conditional probability**: the probability of one thing, given that the other happened. Divide top and bottom by 10,000 and the same calculation comes out of the probabilities in the table:

\\[
\\begin{aligned}
& P(\\text{ill} \\mid \\text{positive}) \\\\[4pt]
& \\quad = \\frac{P(\\text{ill}, \\text{positive})}{P(\\text{positive})} \\\\[4pt]
& \\quad = \\frac{0.009}{0.0981} \\approx 0.0917
\\end{aligned}
\\]

In general, for two events A and B, with \\(P(B)\\) greater than zero:

\\[
P(A \\mid B) = \\frac{P(A, B)}{P(B)}
\\]

To condition is to cut down the sample space and redo the fraction inside what's left. The last exercise of the previous lesson did this with the dice: the news that "the sum is at least 10" left 6 possible cells, 2 of them doubles, and the probability of doubles went from 1/6 to \\(2/6\\).

Inside the cut, the probabilities add up to 1 again. Among the positives, \\(891/981 \\approx 0.9083\\) are healthy, and \\(0.0917 + 0.9083 = 1\\). A conditional is a distribution like any other, only of a smaller world.

## The order matters

The 90% from the beginning is also a conditional, with the terms in the other order. "The test detects 90% of the ill" looks only at the ill row:

\\[
\\begin{aligned}
P(\\text{positive} \\mid \\text{ill}) &= \\frac{90}{100} = 0.9 \\\\[8pt]
P(\\text{ill} \\mid \\text{positive}) &= \\frac{90}{981} \\approx 0.0917
\\end{aligned}
\\]

The numerator is the same, the 90 ill people with a positive. What changes is the denominator: 100 ill people in one case, 981 positives in the other. Whoever answers 90% to the opening question has swapped one conditional for the other.

Outside of medical tests the difference is obvious. Almost every professional basketball player is tall, and almost no tall person is a professional basketball player.

In the figure, the whole square is worth 1, and each rectangle is a cell of the joint table: the width is the share of ill or of healthy people, and the shaded height is the share with a positive inside each group.

{{ result_chart(id="tabela", title="The joint table as areas", description="Interactive figure: a square of area 1 split into ill and healthy, with the positive-test part shaded. With 1% ill, the area of ill with a positive is 0.009 and that of healthy with a positive is 0.0891. Given positive, 0.009/0.0981, about 0.092. Given ill, 0.009/0.01 = 0.9.") }}

With 1% ill, their column is a thread along the left edge. Pick "Given positive" and only the shaded area is left, nearly all of it healthy. Pick "Given ill" and only the thread is left, nearly all of it shaded. The two conditionals divide the same area, 0.009, by different totals.

# Bayes' rule

In practice, nobody hands you the finished table. What you know are three numbers: the share who are ill, \\(P(\\text{ill}) = 0.01\\), and the two rates of the test, \\(P(\\text{positive} \\mid \\text{ill}) = 0.9\\) and \\(P(\\text{positive} \\mid \\text{healthy}) = 0.09\\). What you want is the conditional in the other order. The table shows the way, in three steps.

The first is the cell of the ill with a positive. It was filled in like this: 1% of the people, and 90% of those.

\\[
\\begin{aligned}
& P(\\text{ill}, \\text{positive}) \\\\
& \\quad = P(\\text{ill}) \\cdot P(\\text{positive} \\mid \\text{ill}) \\\\
& \\quad = 0.01 \\cdot 0.9 = 0.009
\\end{aligned}
\\]

The second is the total of the column. There are two ways to get a positive, being ill or being healthy, and one rules out the other:

\\[
\\begin{aligned}
P(\\text{positive}) &= 0.01 \\cdot 0.9 + 0.99 \\cdot 0.09 \\\\
&= 0.009 + 0.0891 = 0.0981
\\end{aligned}
\\]

The third is the division, \\(0.009 / 0.0981 \\approx 0.0917\\). The three steps in a single formula, with A and B in place of ill and positive:

\\[
P(A \\mid B) = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)}
\\]

This is **Bayes' rule**. It inverts a conditional: \\(P(B \\mid A)\\) goes in, \\(P(A \\mid B)\\) comes out. You can get to it without a table. The definition of the conditional, multiplied by \\(P(B)\\) on both sides, says that \\(P(A, B) = P(A \\mid B) \\cdot P(B)\\). Swapping the roles of A and B, \\(P(A, B) = P(B \\mid A) \\cdot P(A)\\). The two expressions are worth the same thing. Set one equal to the other, divide by \\(P(B)\\), and the rule appears.

The pieces have names. \\(P(A)\\) is the **prior**: what you knew before seeing the result, here 0.01. \\(P(A \\mid B)\\) is the **posterior**: what you know afterward, here 0.0917. The positive multiplied the probability by 9, and it is still low because it started out very low. The term \\(P(B \\mid A)\\) comes back in lesson 29 under the name likelihood.

In code, the three steps are three lines:

```python
import numpy as np

prior = np.array([0.01, 0.99])         # ill, healthy
positive = np.array([0.90, 0.09])      # P(positive | ill), P(positive | healthy)
joint = prior * positive               # [0.009  0.0891]
posterior = joint / joint.sum()        # divide by P(positive) = 0.0981
print(posterior.round(4))              # [0.0917 0.9083]
```

## A second test

Now suppose that everyone who tested positive repeats the test. The posterior of the first becomes the prior of the second: the people retaking the test are the 981 in the positive column. Of the 90 who are ill, 90% test positive again, 81 people. Of the 891 who are healthy, 9% test positive again: 80.19, another number that isn't whole, which the fraction takes without complaint.

\\[
\\begin{aligned}
P(\\text{ill} \\mid \\text{two positives}) &= \\frac{81}{81 + 80.19} \\\\[4pt]
&\\approx 0.5025
\\end{aligned}
\\]

After two positives, the chance is fifty-fifty. A third would take it to 0.91.

The calculation assumes that, among the ill and also among the healthy, an error in the first test doesn't change the chance of an error in the second. If the false alarm comes from something in the person's body that confuses the test, repeating the same test repeats the confusion, and the second positive is worth much less than the calculation says.

# Independence, again

The last lesson said that two events are independent when knowing about one doesn't change the probability of the other. Now the sentence has notation: \\(P(A \\mid B) = P(A)\\). With the dice, \\(P(\\text{second die 6} \\mid \\text{first die 6}) = 1/6\\), the same as \\(P(\\text{second die 6})\\). With the test, \\(P(\\text{ill} \\mid \\text{positive}) \\approx 0.0917\\) and \\(P(\\text{ill}) = 0.01\\). They are not independent, and that's a good thing: a test independent of the disease would be useless.

The product rule that always holds is the one from the first step of Bayes:

\\[
P(A, B) = P(A) \\cdot P(B \\mid A)
\\]

With independence, \\(P(B \\mid A)\\) is just \\(P(B)\\), and what's left is the simple product from the last lesson. Without it, the conditional carries the difference. Draw two cards from a deck of 52 without putting the first one back. The chance of two aces is \\(\\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{1}{221}\\), close to 0.0045, because after the first ace there are 3 aces left among 51 cards.

# The probability of a sentence

With three events, the rule repeats, and each new factor is conditioned on everything that came before:

\\[
\\begin{aligned}
& P(A, B, C) \\\\
& \\quad = P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A, B)
\\end{aligned}
\\]

This is the **chain rule** of probability. The name is the same as in lesson 9, and the idea is a different one. It holds for any number of events, and this is how a language model gives a probability to a sentence. Lesson 4 owed you this reason: the product holds without independence, since each factor takes the earlier words into account. The model doesn't return one number for the whole sentence. For each position, it returns a categorical over the vocabulary, given the previous words. Take "the cat drinks milk," with made-up numbers:

| Word | Conditional | Value |
|---|---|:-:|
| the | \\(P(\\text{the})\\) | 0.1 |
| cat | \\(P(\\text{cat} \\mid \\text{the})\\) | 0.01 |
| drinks | \\(P(\\text{drinks} \\mid \\text{the cat})\\) | 0.05 |
| milk | \\(P(\\text{milk} \\mid \\text{the cat drinks})\\) | 0.4 |

\\[
\\begin{aligned}
& P(\\text{the cat drinks milk}) \\\\
& \\quad = 0.1 \\cdot 0.01 \\cdot 0.05 \\cdot 0.4 = 0.00002
\\end{aligned}
\\]

Look at the 0.4. On its own, "milk" is a rare word, but after "the cat drinks" it is the obvious bet. The same words in another order, "milk drinks the cat," go through other conditionals: \\(0.001 \\cdot 0.002 \\cdot 0.2 \\cdot 0.01 = 0.000000004\\), or \\(4 \\cdot 10^{-9}\\), 5,000 times less. One detail: 0.00002 is the chance that the text starts with these four words. For it to end there, one more factor comes in, the chance of the token that marks the end.

{{ result_chart(id="frase", title="The probability of a sentence, word by word", description="Interactive figure: the conditional probability of each word of a sentence and the running product. For 'the cat drinks milk', 0.1 · 0.01 · 0.05 · 0.4 = 0.00002, and the sum of the logarithms is −10.82. For 'milk drinks the cat', the product is 0.000000004.") }}

The products shrink fast, and the way out is the one from the last lesson, the logarithm:

\\[
\\begin{aligned}
& \\ln 0.1 + \\ln 0.01 + \\ln 0.05 + \\ln 0.4 \\\\
& \\quad \\approx -2.303 - 4.605 - 2.996 - 0.916 \\\\
& \\quad = -10.82
\\end{aligned}
\\]

Flip the sign and divide by the 4 words, and you get 2.70 per word. That number is the loss of the language model on this sentence: the cross-entropy of lesson 5, with one conditional per word. Training the model means pushing up the conditionals of the sentences people actually wrote.

In training the sentence is already written, and you can ask for the four predictions at once. The input is the sentence shifted by one position, with a start token in front. The target is the sentence itself:

| Position | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Input | start | the | cat | drinks |
| Target | the | cat | drinks | milk |

The causal mask of lesson 19 lets each position see its own input and the earlier ones. At position 3, the model sees "start", "the" and "cat", and the target is "drinks". Without the mask, it would also see the "drinks" that enters at position 4, and the answer would be right in front of it. When generating text, the sentence does not exist yet. The input of position 4 is the word chosen at position 3, and the predictions have to come out one at a time.

## How papers write it

The bar of the conditionals is in every classification paper. \\(p(y \\mid x)\\) is the distribution of the class \\(y\\) given the input \\(x\\). The three probabilities that softmax returned in lesson 6 were \\(p(y \\mid x)\\) for one specific image \\(x\\). Another image, another distribution. When the model's parameters enter the notation, it becomes \\(p\_\\theta(y \\mid x)\\). In language models, \\(p(w\_t \\mid w\_1, \\dots, w\_{t-1})\\) is the distribution of the word at position \\(t\\) given the previous ones, sometimes shortened to \\(p(w\_t \\mid w\_{\\lt t})\\).

# A spam filter

Bayes also works for classification. Out of 100 old emails, 40 were spam and 60 were normal. The word "free" showed up in 24 of the 40 spam emails and in 3 of the 60 normal ones (made-up numbers). An email arrives with "free" in it. Of the \\(24 + 3 = 27\\) old emails with the word, 24 were spam:

\\[
P(\\text{spam} \\mid \\text{free}) = \\frac{24}{27} \\approx 0.889
\\]

A single word is thin evidence. Another word, "meeting," showed up in 2 of the 40 spam emails and in 18 of the 60 normal ones. To judge an email with both, you would need to count how many spam emails have the two together. With thousands of words, there are never enough old emails to count every combination. The shortcut is to assume that, within each class, the words are independent, and multiply:

| | Spam | Normal |
|---|:-:|:-:|
| Prior | 0.4 | 0.6 |
| \\(P(\\text{free} \\mid \\text{class})\\) | 0.6 | 0.05 |
| \\(P(\\text{meeting} \\mid \\text{class})\\) | 0.05 | 0.3 |
| Product | 0.012 | 0.009 |

The two products are cells of a joint, and the rest is the third step of Bayes:

\\[
\\begin{aligned}
& P(\\text{spam} \\mid \\text{free}, \\text{meeting}) \\\\[4pt]
& \\quad = \\frac{0.012}{0.012 + 0.009} = \\frac{0.012}{0.021} \\approx 0.571
\\end{aligned}
\\]

The word "meeting" pulled the probability from 0.889 down to 0.571. This classifier is called **naive Bayes**. The naive part is the independence assumption: "free" and "offer" travel together, and multiplying the two counts the same evidence twice. Even so, it usually gets the class right, and it is still a common baseline in text classification.

```python
import numpy as np

prior = np.array([0.4, 0.6])           # spam, normal
free = np.array([0.60, 0.05])          # P("free" | class)
meeting = np.array([0.05, 0.30])       # P("meeting" | class)
joint = prior * free * meeting         # [0.012 0.009]
print((joint / joint.sum()).round(3))  # [0.571 0.429]
```

# Where this shows up in machine learning

Language models and \\(p(y \\mid x)\\) have already come up. What's missing is the opening case, seen by someone training a classifier. Replace "test" with "model" and "disease" with "fraud": it is a detector for a rare class.

Accuracy is misleading in this setting. A model that answers "healthy" for everyone gets 9,900 out of 10,000 right, or 99%, and finds no ill person at all. With imbalanced classes, the useful measures are two conditionals. **Recall** asks: of those who belong to the class, how many did the model flag? It is \\(P(\\text{positive} \\mid \\text{ill}) = 0.9\\). **Precision** asks: of those the model flagged, how many really belong to the class? It is \\(P(\\text{ill} \\mid \\text{positive}) \\approx 0.092\\).

These are the two orders from the section "The order matters." A detector with 90% recall and 9% precision finds nearly every case, and nine out of ten of its alarms are false. On top of that, precision depends on the prior. The same model, taken to a place where the class is more common, has higher precision without a single weight changing. A precision measured on a test set where half the examples are positive doesn't hold in a world where they are 1%.

# Where people stumble

The most common mistake is swapping \\(P(A \\mid B)\\) for \\(P(B \\mid A)\\). Before using a conditional, say which group sits at the bottom of the fraction: "among the ill" or "among the positives."

The second is forgetting the prior and judging the result by the quality of the test alone. The same 90% and 9% gave 0.092 with 1% ill and 0.526 with 10%.

The third is concluding that the test is no good. It took the probability from 1% to 9%, which justifies looking further, and a negative result nearly settles the matter, as exercise 1 shows.

The last is multiplying pieces of evidence as if they were independent when they share an origin. It applies to the repeated test, to the words in naive Bayes and to two news stories that copied the same source: they look like two confirmations and are only one.

# Summary

| Symbol or term | What it means |
|---|---|
| joint \\(P(A, B)\\) | probability of A and B together; one cell of the table |
| marginal \\(P(B)\\) | total of a row or column: the joint summed over the other variable |
| \\(P(A \\mid B)\\) | probability of A given B: \\(P(A, B) / P(B)\\) |
| Bayes' rule | \\(P(A \\mid B) = P(B \\mid A) \\cdot P(A) / P(B)\\) |
| prior and posterior | \\(P(A)\\), before the evidence, and \\(P(A \\mid B)\\), after it |
| independence | \\(P(A \\mid B) = P(A)\\) |
| product rule | \\(P(A, B) = P(A) \\cdot P(B \\mid A)\\), always |
| chain rule | \\(P(A, B, C) = P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A, B)\\) |
| \\(p(y \\mid x)\\) | distribution of the output \\(y\\) given the input \\(x\\) |
| naive Bayes | Bayes assuming independence within each class |
| recall | \\(P(\\text{flagged} \\mid \\text{in the class})\\) |
| precision | \\(P(\\text{in the class} \\mid \\text{flagged})\\) |

# Exercises

**1.** Use the table of 10,000 people. Your test came back negative. What is the probability that you are ill anyway?

{% solution() %}
Given negative, the negative column is what's left, with 9,019 people. Of those, 10 are ill:

\\[
\\begin{aligned}
P(\\text{ill} \\mid \\text{negative}) &= \\frac{10}{9{,}019} \\\\[4pt]
&\\approx 0.0011
\\end{aligned}
\\]

About 0.11%. The negative brings the probability down from 1% to about a tenth of that.
{% end %}

**2.** With the two dice from the last lesson, compute \\(P(\\text{sum 8} \\mid \\text{first die 3})\\) and \\(P(\\text{first die 3} \\mid \\text{sum 8})\\).

{% solution() %}
Given that the first die came up 3, the 6 cells of row 3 are left. The sum is 8 in one of them, (3, 5): \\(P(\\text{sum 8} \\mid \\text{first die 3}) = 1/6\\).

Given that the sum came up 8, 5 cells are left: (2, 6), (3, 5), (4, 4), (5, 3) and (6, 2). The first die is 3 in one of them: \\(P(\\text{first die 3} \\mid \\text{sum 8}) = 1/5\\).

The numerator is the same, 1 cell, and the denominators are different.
{% end %}

**3.** The same test is given only to people with symptoms, and in that group 10% have the disease. Set up the calculation with 10,000 people and compute \\(P(\\text{ill} \\mid \\text{positive})\\).

{% solution() %}
There are 1,000 ill and 9,000 healthy people. Positives among the ill: \\(0.9 \\cdot 1{,}000 = 900\\). Positives among the healthy: \\(0.09 \\cdot 9{,}000 = 810\\).

\\[
\\begin{aligned}
P(\\text{ill} \\mid \\text{positive}) &= \\frac{900}{900 + 810} \\\\[4pt]
&= \\frac{900}{1{,}710} \\approx 0.526
\\end{aligned}
\\]
{% end %}

**4.** A factory has two machines. Machine A makes 70% of the parts, and 2% of its parts come out defective. Machine B makes 30%, with 5% defective. A defective part has been found. What is the probability that it came from machine B?

{% solution() %}
By Bayes' rule. The two cells with a defect:

\\[
\\begin{aligned}
P(B, \\text{defect}) &= 0.3 \\cdot 0.05 = 0.015 \\\\[8pt]
P(A, \\text{defect}) &= 0.7 \\cdot 0.02 = 0.014
\\end{aligned}
\\]

\\[
\\begin{aligned}
P(B \\mid \\text{defect}) &= \\frac{0.015}{0.015 + 0.014} \\\\[4pt]
&= \\frac{0.015}{0.029} \\approx 0.517
\\end{aligned}
\\]

Machine B makes fewer parts and is still the more likely source of the defect.
{% end %}

**5.** Compute the sum of the logarithms for "milk drinks the cat," with the conditionals 0.001, 0.002, 0.2 and 0.01. What is the mean loss per word?

{% solution() %}
\\[
\\begin{aligned}
& \\ln 0.001 + \\ln 0.002 + \\ln 0.2 + \\ln 0.01 \\\\
& \\quad \\approx -6.908 - 6.215 - 1.609 - 4.605 \\\\
& \\quad = -19.34
\\end{aligned}
\\]

Flipping the sign and dividing by 4, the mean loss is 4.83 per word, against 2.70 for the sentence in its natural order. A higher loss means a sentence the model finds less probable.
{% end %}

**6.** You draw two cards from a deck of 52, without putting the first one back. What is the probability that both are hearts? And if you put the first one back before drawing the second?

{% solution() %}
Without putting it back, by the product rule. The deck has 13 hearts:

\\[
\\begin{aligned}
P(\\text{two hearts}) &= \\frac{13}{52} \\cdot \\frac{12}{51} = \\frac{156}{2{,}652} \\\\[4pt]
&= \\frac{1}{17} \\approx 0.059
\\end{aligned}
\\]

Putting it back, the two draws are independent: \\(\\frac{13}{52} \\cdot \\frac{13}{52} = \\frac{1}{16} = 0.0625\\).
{% end %}

**7.** A fraud detector looks at 1,000 transactions, of which 20 are fraud. It flags 50 transactions, and 15 of them really are fraud. Compute the precision, the recall and the accuracy. Compare the accuracy with that of a model that never flags anything.

{% solution() %}
Precision: \\(P(\\text{fraud} \\mid \\text{flagged}) = 15/50 = 0.3\\). Recall: \\(P(\\text{flagged} \\mid \\text{fraud}) = 15/20 = 0.75\\).

For the accuracy, the correct calls among the normal transactions are missing. The detector flagged \\(50 - 15 = 35\\) normal ones by mistake, so it got \\(980 - 35 = 945\\) of them right. The accuracy is \\((15 + 945)/1{,}000 = 0.96\\).

The model that never flags anything gets the 980 normal ones right: accuracy 0.98, higher than the detector's, with zero recall.
{% end %}

**8.** In a screening program, the first test costs $20 per person, and each positive leads to a second test that costs $200. With the table of 10,000 people, what is the average cost per person?

{% solution() %}
Everyone takes the first test: \\(10{,}000 \\cdot 20 = 200{,}000\\). The 981 positives take the second: \\(981 \\cdot 200 = 196{,}200\\). The total is 396,200 dollars, and the average is \\(396{,}200 / 10{,}000 = 39.62\\) dollars per person.

The same calculation comes out of the probabilities: \\(20 + 0.0981 \\cdot 200 = 39.62\\). Each cost went in multiplied by the probability of it happening. This average weighted by the probabilities is the subject of the next lesson.
{% end %}
