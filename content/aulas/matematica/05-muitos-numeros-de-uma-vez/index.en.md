+++
title = "Many numbers at once"
description = "Indices, sums, products and the mean, with a grocery receipt, school grades and a bar with a millionaire: how to read a formula in a paper piece by piece"
date = "2026-12-22"
weight = 5
slug = "muitos-numeros-de-uma-vez"

[taxonomies]
tags = ["mathematics", "functions"]

[extra]
d3 = true
chart_script = "lesson-sums"
math = true
toc = true
+++

# The grocery receipt

You bought four things. The receipt lists each one with its price and quantity:

| Item \\(i\\) | Product | Price \\(p\_i\\) ($) | Quantity \\(q\_i\\) | Price × quantity |
|---|---|---|---|---|
| 1 | Rice | 6 | 2 | 12 |
| 2 | Milk | 5 | 4 | 20 |
| 3 | Coffee | 18 | 1 | 18 |
| 4 | Bananas | 4 | 3 | 12 |

The total is \\(12 + 20 + 18 + 12 = 62\\) dollars. The cash register always does the same thing: it takes an item, multiplies, adds the result to what it already had and moves on to the next. With 4 items you can write out the whole calculation. With the 60 thousand examples of a dataset, you can't.

This lesson is about the short way of writing "do this to each one and put everything together". There is no new arithmetic here, only sums, multiplications and divisions. There are a lot of symbols, and they are what makes so many people skip the formulas in a paper.

# Indices

Instead of making up a letter for each price, mathematics uses a single letter with a number below it. The price of rice is \\(p\_1\\), the price of milk is \\(p\_2\\), and so on. The number is the **index**, and it says *which* item, like the number on a locker. In \\(p\_1\\), the 1 doesn't take part in any calculation.

To talk about any item, we put a letter in place of the number: \\(p\_i\\) is "the price of item \\(i\\)". The total number of items is usually \\(n\\) (or \\(N\\)). On the receipt, \\(n = 4\\) and \\(i\\) goes from 1 to 4.

You have already seen this in the previous lessons: \\((x\_1, y\_1)\\) in the slope, \\(w\_1\\) and \\(w\_2\\) in the weights for the rent.

{% note(header="In Python it starts at zero") %}
Formulas almost always count from 1, and Python lists count from 0. The \\(p\_1\\) of the formula is the `p[0]` of the code, and \\(p\_n\\) is `p[n-1]`. Many bugs in paper implementations come from this difference.
{% end %}

# The summation

The symbol \\(\\Sigma\\) is the capital Greek letter sigma, an S for sum. The total on the receipt is written like this:

\\[
\\sum\_{i=1}^{4} p\_i \\, q\_i
\\]

There are three pieces of information around it:

- **below**, \\(i = 1\\): which letter will change and where it starts
- **above**, 4: where it ends, including the 4 itself
- **to the right**, \\(p\_i \\, q\_i\\): what to calculate for each value of \\(i\\)

It is read "sum of \\(p\_i\\) times \\(q\_i\\), with \\(i\\) going from 1 to 4". To expand it, replace \\(i\\) with 1, then with 2, until the end, with a plus sign between the pieces:

\\[
\\begin{aligned}
\\sum\_{i=1}^{4} p\_i \\, q\_i &= p\_1 q\_1 + p\_2 q\_2 + p\_3 q\_3 + p\_4 q\_4 \\\\
&= 6 \\cdot 2 + 5 \\cdot 4 + 18 \\cdot 1 + 4 \\cdot 3 \\\\
&= 62
\\end{aligned}
\\]

If you program, \\(\\Sigma\\) is a `for` with an accumulator:

```python
total = 0
for i in range(4):
    total = total + p[i] * q[i]
```

Go through the loop step by step:

{{ result_chart(id="somatorio", title="The summation as a loop", description="Interactive figure: the four-item receipt and the running total. After item 1 the total is 12, after item 2 it is 32, after item 3 it is 50 and after item 4 it is 62.") }}

The letter doesn't matter. \\(\\sum\_{i=1}^{4} p\_i q\_i\\) and \\(\\sum\_{k=1}^{4} p\_k q\_k\\) are the same sum, just as renaming the variable of the `for` doesn't change the result. And what is on the right can be any calculation with \\(i\\), even with \\(i\\) itself, which then stops being just a label and enters as a number:

\\[
\\sum\_{i=1}^{4} i^2 = 1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30
\\]

Sometimes the limits don't appear. \\(\\sum\_i p\_i\\) means "for every \\(i\\) there is", and the context says which ones. And \\(\\sum\_{i \\in B}\\) uses the symbol \\(\\in\\), "belongs to": add only the terms whose \\(i\\) is in the group \\(B\\). This is how many papers write the sum over the examples of a batch.

## What you can do with it

Three rules save work, and all three are just what you already know about adding.

**A factor that doesn't depend on \\(i\\) comes out of the sum.** If everything at the store goes up by 10%, you don't need to recalculate item by item, just multiply the total by 1.1:

\\[
\\sum\_{i=1}^{n} c \\, x\_i = c \\sum\_{i=1}^{n} x\_i
\\]

**The sum can be split.** Adding prices with tax gives the same result as adding the prices, adding the taxes and putting them together:

\\[
\\sum\_{i=1}^{n} (x\_i + y\_i) = \\sum\_{i=1}^{n} x\_i + \\sum\_{i=1}^{n} y\_i
\\]

**Adding a constant \\(n\\) times is multiplying by \\(n\\).** If each of the 4 bags costs $0.50, that is $2:

\\[
\\sum\_{i=1}^{n} c = n \\cdot c
\\]

What you *can't* do is split a product or a square. The sum of the squares is one thing, and the square of the sum is another. With the numbers 1, 2 and 3:

\\[
\\sum\_{i=1}^{3} x\_i^2 = 1 + 4 + 9 = 14 \\qquad\\qquad \\Bigl(\\sum\_{i=1}^{3} x\_i\\Bigr)^2 = 6^2 = 36
\\]

# The mean

You already know how to calculate a mean: add everything and divide by how many there are. Now you can write it:

\\[
\\bar{x} = \\frac{1}{n} \\sum\_{i=1}^{n} x\_i
\\]

The symbol \\(\\bar{x}\\) is read "x bar". Multiplying by \\(\\frac{1}{n}\\) is the same as dividing by \\(n\\), and papers prefer this form. When you find a \\(\\frac{1}{n}\\) before a \\(\\Sigma\\), read "the mean of" and move on.

The mean is the balance point of the data. Imagine a seesaw with an equal weight on top of each value: it stays level if you support it at the mean. The distances of the values on the left make up for those of the values on the right.

{{ result_chart(id="media", title="The mean as a balance point", description="Interactive figure: five people with incomes of 2, 3, 3, 4 and a fifth adjustable one, in thousands of dollars. With the fifth at 3, the mean is 3. With the fifth at 23, the mean rises to 7, and four of the five people are below it.") }}

Raise the income of the fifth person. The mean follows, even though the other four still earn the same. It is the old story of the millionaire who walks into the bar and makes everyone rich "on average". When a paper reports only the mean, it pays to ask whether there is a millionaire in the data.

## Not everyone weighs the same

In the semester grade, the exam has weight 6 and the project has weight 4. You got 7 on the exam and 9 on the project, both out of 10. The simple mean, 8, won't do, because the exam weighs more. The **weighted mean** multiplies each value by its weight and divides by the sum of the weights:

\\[
\\frac{\\sum\_{i} w\_i x\_i}{\\sum\_{i} w\_i} = \\frac{6 \\cdot 7 + 4 \\cdot 9}{6 + 4} = \\frac{42 + 36}{10} = 7.8
\\]

If the weights already add up to 1, the division is by 1 and disappears: \\(0.6 \\cdot 7 + 0.4 \\cdot 9 = 7.8\\). Keep this in mind. The attention mechanism of transformers calculates weighted means, with weights that add up to 1, and what makes those weights is the softmax of the next lesson.

# The MSE, written out

In lesson 2 you calculated the mean squared error in a table. The formula that appears in papers is this:

\\[
\\text{MSE} = \\frac{1}{n} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2
\\]

Read it from the inside out, as in a composition of functions. For the example numbered \\(i\\), take the true value \\(y\_i\\) and the predicted one \\(\\hat{y}\_i\\). Subtract. Square. Do this for all of them and add. Divide by \\(n\\). Each piece is a column or a row of that table:

{{ lesson_video(name="mse-unrolled-en", title="Animation: the mean squared error formula applied to the six apartments, piece by piece", caption="Each piece of the formula matches one stage of the rents table, for the line 30x + 400.") }}

For the six apartments and the line \\(30x + 400\\), \\(n = 6\\) and the result is the same as before, approximately 10,833. The RMSE and the MAE of lesson 3 change very little:

\\[
\\text{RMSE} = \\sqrt{\\frac{1}{n} \\sum\_{i=1}^{n} (y\_i - \\hat{y}\_i)^2}
\\qquad\\qquad
\\text{MAE} = \\frac{1}{n} \\sum\_{i=1}^{n} |y\_i - \\hat{y}\_i|
\\]

The neuron also fits on one line. With \\(d\\) inputs instead of two:

\\[
h = \\text{ReLU}\\Bigl(\\sum\_{j=1}^{d} w\_j x\_j + b\\Bigr)
\\]

The \\(b\\) is outside the sum, because there is only one. It is the grocery receipt: the inputs are the quantities, the weights are the prices, and \\(b\\) is a fixed fee.

# The product

If you swap "add everything" for "multiply everything", the symbol becomes the capital pi, for product:

\\[
\\prod\_{i=1}^{4} x\_i = x\_1 \\cdot x\_2 \\cdot x\_3 \\cdot x\_4
\\]

A delivery goes through four independent stages, and each one works with probability 0.95, 0.99, 0.9 and 0.98. The package only arrives if all of them work:

\\[
\\prod\_{i=1}^{4} p\_i = 0.95 \\cdot 0.99 \\cdot 0.9 \\cdot 0.98 \\approx 0.83
\\]

No stage is bad, and still one in every six packages goes wrong. In an accumulator for products, the starting value is 1, not 0. If it started at 0, the result would always be 0.

The logarithm rule of lesson 4 connects the two symbols:

\\[
\\ln\\Bigl(\\prod\_{i=1}^{n} p\_i\\Bigr) = \\sum\_{i=1}^{n} \\ln(p\_i)
\\]

It is the same swap that saves the language model with 400 words. In papers, this line usually comes with no explanation, with a "taking the log" in the middle of the sentence.

# Two indices

Three students took two exams. A table has rows and columns, so each number needs two indices, first the row and then the column:

| | Exam 1 | Exam 2 |
|---|---|---|
| Ana | \\(x\_{11} = 8\\) | \\(x\_{12} = 6\\) |
| Bruno | \\(x\_{21} = 5\\) | \\(x\_{22} = 9\\) |
| Carla | \\(x\_{31} = 10\\) | \\(x\_{32} = 7\\) |

The symbol \\(x\_{31}\\) is read "x three one", row 3 and column 1. It is not the number thirty-one. One index stays put and the other one moves, and this decides whether you add a row or a column:

{{ result_chart(id="tabela", title="Adding by row, by column or everything", description="Interactive figure with the score table. The sum of row 1 is 14, of row 2 is 14 and of row 3 is 17. The sum of column 1 is 23 and of column 2 is 22. The sum of everything is 45.") }}

The sum of Bruno's row is \\(\\sum\_{j=1}^{2} x\_{2j}\\): the row is locked at 2, and \\(j\\) goes through the columns. To add the whole table, we use two signs:

\\[
\\sum\_{i=1}^{3} \\sum\_{j=1}^{2} x\_{ij}
\\]

It is a `for` inside another. For each \\(i\\), go through every \\(j\\). Here the order makes no difference: adding the three rows (14, 14 and 17) or the two columns (23 and 22) gives 45.

## When the number on top is not a power

The place of the exponent is sometimes used for one more index. Some papers write \\(x^{(3)}\\) for "the third example" and \\(W^{(2)}\\) for "the weights of layer 2", with parentheses to warn that it is not a power. So \\(x\_j^{(i)}\\) is input \\(j\\) of example \\(i\\). Others write it without parentheses, and then only the notation section of the paper can settle it.

# How to read a formula in a paper

This is the **cross-entropy** for classification, one of the most common losses in deep learning:

\\[
L = -\\frac{1}{n} \\sum\_{i=1}^{n} \\sum\_{k=1}^{K} y\_{ik} \\, \\ln(\\hat{y}\_{ik})
\\]

Don't try to understand everything at once. Follow an order.

**1. Find out what each letter is.** The surrounding text usually says. Here, \\(n\\) is the number of examples and \\(K\\) is the number of classes. The value of \\(y\_{ik}\\) is 1 if the correct class of example \\(i\\) is \\(k\\), and 0 if it isn't. The \\(\\hat{y}\_{ik}\\) is the probability the model gave to that class.

**2. Find out what each index runs over.** Here, \\(i\\) runs over the examples and \\(k\\) runs over the classes.

**3. Start with the innermost piece.** \\(y\_{ik} \\ln(\\hat{y}\_{ik})\\) is a 0 or a 1 multiplying a logarithm.

**4. Plug in small numbers.** Two photos, with the classes cat, dog and duck. The first is of a dog, and the model answered 0.2, 0.7 and 0.1. The second is of a duck, and it answered 0.1, 0.3 and 0.6:

| Photo \\(i\\) | Class \\(k\\) | \\(y\_{ik}\\) | \\(\\hat{y}\_{ik}\\) | \\(y\_{ik} \\ln(\\hat{y}\_{ik})\\) |
|---|---|---|---|---|
| 1 | 1, cat | 0 | 0.2 | 0 |
| 1 | 2, dog | 1 | 0.7 | −0.357 |
| 1 | 3, duck | 0 | 0.1 | 0 |
| 2 | 1, cat | 0 | 0.1 | 0 |
| 2 | 2, dog | 0 | 0.3 | 0 |
| 2 | 3, duck | 1 | 0.6 | −0.511 |

The inner sum runs over the classes of one photo. It gives −0.357 for the first and −0.511 for the second. The zeros erased the wrong classes, and only the logarithm of the probability of the correct answer was left.

The outer sum joins the photos, and the \\(-\\frac{1}{n}\\) flips the sign and takes the mean: \\(L = (0.357 + 0.511)/2 = 0.434\\).

**5. Say it in plain words.** With the minus sign and the mean in front, the whole formula means: "the mean, over the examples, of minus the log of the probability given to the correct class". It is the \\(-\\ln(p)\\) of lesson 4, with a mean in front.

The double sum looked scary, but almost everything in it was zero. This is common: many formulas in papers are a simple idea written in a way that covers every case.

# Where people stumble

The most common mistake is stopping one too early or one too late. The upper limit is part of the sum. From 3 to 7 there are five terms, \\(7 - 3 + 1\\), and not four.

The second is not knowing where the sum ends. In \\(\\sum\_i x\_i + 5\\), the 5 is outside and is added only once. In \\(\\sum\_i (x\_i + 5)\\), it is inside and is added at every turn. With three numbers, the difference is 10. Without parentheses, the most common convention is that products stay inside, and whatever comes after a plus or a minus stays outside.

The third is taking out of the sum something that depends on the index. A \\(c\\) can come out. A \\(w\_i\\) can't, because it changes with each term.

The last is reading \\(\\sum\_i x\_i y\_i\\) as \\(\\sum\_i x\_i \\cdot \\sum\_i y\_i\\). On the receipt, the second calculation would give \\((6 + 5 + 18 + 4) \\cdot (2 + 4 + 1 + 3) = 33 \\cdot 10 = 330\\) dollars, instead of 62.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(x\_i\\) | item number \\(i\\) |
| \\(\\sum\_{i=1}^{n} x\_i\\) | add the items from 1 to \\(n\\) |
| \\(\\sum\_{i \\in B} x\_i\\) | add only the items in group \\(B\\) |
| \\(\\prod\_{i=1}^{n} x\_i\\) | multiply the items from 1 to \\(n\\) |
| \\(\\bar{x}\\) or \\(\\frac{1}{n}\\sum\_i x\_i\\) | the mean |
| weighted mean | each value times its weight, divided by the sum of the weights |
| \\(x\_{ij}\\) | row \\(i\\), column \\(j\\) |
| \\(x^{(i)}\\) | example or layer \\(i\\), not a power |
| cross-entropy | mean of \\(-\\ln\\) of the probability of the correct class |

# Exercises

**1.** Expand and calculate: a) \\(\\sum\_{i=1}^{5} i\\), b) \\(\\sum\_{i=2}^{4} (3i - 1)\\), c) \\(\\prod\_{i=1}^{4} i\\).

{% solution() %}
\\[
\\begin{aligned}
\\text{a)}\\quad & 1 + 2 + 3 + 4 + 5 = 15 \\\\
\\text{b)}\\quad & (3 \\cdot 2 - 1) + (3 \\cdot 3 - 1) + (3 \\cdot 4 - 1) = 5 + 8 + 11 = 24 \\\\
\\text{c)}\\quad & 1 \\cdot 2 \\cdot 3 \\cdot 4 = 24
\\end{aligned}
\\]
{% end %}

**2.** Write with \\(\\Sigma\\): a) \\(x\_1 + x\_2 + \\dots + x\_{50}\\), b) \\(3^2 + 4^2 + 5^2 + 6^2\\), c) \\(2x\_1 + 2x\_2 + 2x\_3\\).

{% solution() %}
\\[
\\text{a)}\\; \\sum\_{i=1}^{50} x\_i \\qquad\\quad
\\text{b)}\\; \\sum\_{i=3}^{6} i^2 \\qquad\\quad
\\text{c)}\\; 2 \\sum\_{i=1}^{3} x\_i
\\]

In item (c), \\(\\sum\_{i=1}^{3} 2 x\_i\\) is also correct.
{% end %}

**3.** For \\(x = (4, 1, 7)\\), calculate \\(\\sum\_i x\_i + 2\\) and \\(\\sum\_i (x\_i + 2)\\).

{% solution() %}
In the first, the 2 is outside the sum: \\((4 + 1 + 7) + 2 = 14\\).

In the second, it goes into each term: \\(6 + 3 + 9 = 18\\). The difference is 4, because the 2 was added three times instead of once.
{% end %}

**4.** Your grades were 6, 8 and 10, with weights 2, 3 and 5. Calculate the simple mean and the weighted mean.

{% solution() %}
\\[
\\begin{aligned}
\\text{simple:}\\quad & \\frac{6 + 8 + 10}{3} = 8 \\\\[4pt]
\\text{weighted:}\\quad & \\frac{2 \\cdot 6 + 3 \\cdot 8 + 5 \\cdot 10}{2 + 3 + 5} = \\frac{12 + 24 + 50}{10} = 8.6
\\end{aligned}
\\]

The weighted mean is higher because your best grade had the largest weight.
{% end %}

**5.** Check with the numbers 2, 3 and 10 that \\(\\sum\_i (x\_i - \\bar{x}) = 0\\). Then show, with the rules of the summation, that this holds for any numbers.

{% solution() %}
The mean is \\(15/3 = 5\\), and \\((2 - 5) + (3 - 5) + (10 - 5) = -3 - 2 + 5 = 0\\).

In the general case, split the sum. The \\(\\bar{x}\\) doesn't depend on \\(i\\), so adding it \\(n\\) times gives \\(n\\bar{x}\\):

\\[
\\sum\_{i=1}^{n} (x\_i - \\bar{x}) = \\sum\_{i=1}^{n} x\_i - n\\bar{x}
\\]

Since \\(\\bar{x} = \\frac{1}{n}\\sum\_i x\_i\\), we have \\(n\\bar{x} = \\sum\_i x\_i\\), and the difference is zero. It is the balanced seesaw.
{% end %}

**6.** With the score table of the lesson, calculate \\(\\sum\_{i=1}^{3} x\_{i1}\\), \\(\\sum\_{j=1}^{2} x\_{3j}\\) and \\(\\frac{1}{3} \\sum\_{i=1}^{3} x\_{i2}\\). Say what each one means.

{% solution() %}
- \\(\\sum\_i x\_{i1} = 8 + 5 + 10 = 23\\), the sum of the scores on exam 1.
- \\(\\sum\_j x\_{3j} = 10 + 7 = 17\\), the sum of Carla's scores.
- \\(\\frac{1}{3} \\sum\_i x\_{i2} = \\frac{6 + 9 + 7}{3} = \\frac{22}{3} \\approx 7.33\\), the class mean on exam 2.
{% end %}

**7.** A three-class classifier saw two examples. In the first, the correct class was 1 and it answered (0.7, 0.2, 0.1). In the second, the correct one was 3 and it answered (0.3, 0.3, 0.4). Calculate the cross-entropy.

{% solution() %}
In each example, only the probability of the correct class is left: 0.7 in the first and 0.4 in the second.

\\[
L = -\\frac{1}{2} \\bigl( \\ln(0.7) + \\ln(0.4) \\bigr) \\approx -\\frac{1}{2} (-0.357 - 0.916) \\approx 0.64
\\]
{% end %}

**8.** Many papers add a regularization term to the loss. Read the formula out loud and calculate its value for an MSE of 2, \\(\\lambda = 0.1\\) and weights \\(w = (3, -1, 2)\\):

\\[
L = \\text{MSE} + \\lambda \\sum\_{j=1}^{d} w\_j^2
\\]

{% solution() %}
"The loss is the MSE plus lambda (\\(\\lambda\\)) times the sum of the squares of the weights."

\\[
L = 2 + 0.1 \\cdot (9 + 1 + 4) = 2 + 0.1 \\cdot 14 = 3.4
\\]

The second term grows when the weights grow, so training starts to prefer small weights. The \\(\\lambda\\) controls how strong this preference is. It is chosen before training, which is why it is called a hyperparameter. This term is known as L2 regularization.
{% end %}
