+++
title = "The attention formula"
description = "The most famous formula in deep learning, put together piece by piece with three words and numbers that fit on paper."
date = "2026-12-24"
weight = 19
slug = "a-formula-da-atencao"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-attention"
math = true
toc = true
+++

# The bank collapsed

"The bank collapsed." On its own, the sentence doesn't say whether you lost your fishing spot or your savings. With neighbors, the doubt goes away. In "the river rose and the bank collapsed", the bank is made of earth. In "the bank collapsed and closed its branches", it's the other kind.

A language model starts at a disadvantage. It replaces each word with a vector, the embedding of lesson 13, and the embedding table keeps a single vector for "bank". The vector that enters the network is the same in both sentences, and it needs to receive information from its neighbors.

The calculation that carries this information is called **attention**, and it is the central piece of the Transformer, the architecture of today's language models. All of its math has already shown up in this course. It is a weighted mean (lesson 5) whose weights come from a softmax (lesson 6) applied to dot products (lesson 15), with everything arranged in matrices (lesson 17). Today you do the whole calculation by hand, with three words.

# A mean in which some count more

The working sentence is "the bank failed". Models cut text into pieces called **tokens**, which can be whole words or parts of them. Here each word is a token, and there are three. Each token brings a vector of two numbers to the mix. The numbers are made up and small, so that the calculation fits on paper:

| Token | Vector |
|---|---|
| the | \\((1, \\; 0)\\) |
| bank | \\((0, \\; 1)\\) |
| failed | \\((2, \\; 2)\\) |

I want a new vector for "bank", one that takes the sentence into account. The simplest idea is the mean of the three:

\\[
\\frac{(1, \\; 0) + (0, \\; 1) + (2, \\; 2)}{3} = \\frac{(3, \\; 3)}{3} = (1, \\; 1)
\\]

It mixes the neighbors, but it treats "the" and "failed" the same way, and "failed" is the one that settles the doubt. In the weighted mean of lesson 5, each vector comes in with a weight, and the weights add up to 1. With 0.14 for "the", 0.28 for "bank" and 0.58 for "failed", the result lands closer to \\((2, \\; 2)\\).

What's left is to say who chooses the weights. In attention, the tokens themselves do.

# Who is looking and who gets found

Each token gets two more vectors. The **query** says what it is looking for in the others. The **key** says what it has to offer to whoever is looking. The vector of the table above, the one that goes into the mean, is the **value**. Papers use these three names, and so will I.

| Token | query | key | value |
|---|---|---|---|
| the | \\((1, \\; -1)\\) | \\((-1, \\; 0)\\) | \\((1, \\; 0)\\) |
| bank | \\((0, \\; 1)\\) | \\((1, \\; 1)\\) | \\((0, \\; 1)\\) |
| failed | \\((2, \\; 0)\\) | \\((0, \\; 2)\\) | \\((2, \\; 2)\\) |

To find out how interested "bank" is in each token, I take the dot product of the query of "bank" with the key of each one. The index tells the position: \\(\\mathbf{q}\_2\\) is the query of the second token, and \\(\\mathbf{k}\_3\\) is the key of the third.

\\[
\\begin{aligned}
\\text{the:} \\quad & \\mathbf{q}\_2 \\cdot \\mathbf{k}\_1 = 0 \\cdot (-1) + 1 \\cdot 0 = 0 \\\\
\\text{bank:} \\quad & \\mathbf{q}\_2 \\cdot \\mathbf{k}\_2 = 0 \\cdot 1 + 1 \\cdot 1 = 1 \\\\
\\text{failed:} \\quad & \\mathbf{q}\_2 \\cdot \\mathbf{k}\_3 = 0 \\cdot 0 + 1 \\cdot 2 = 2
\\end{aligned}
\\]

Each result is a **score**. The dot product is large when two vectors point the same way (lesson 15). The query of "bank" and the key of "failed" both point up, and the score between them is the largest. Notice that "bank" also looks at itself.

## From scores to weights

The scores 0, 1 and 2 add up to 3, and other rows have negative scores. Turning any scores into positive weights that add up to 1 is the job of the softmax of lesson 6. Before it comes a new step: dividing each score by \\(\\sqrt{d\_k}\\), where \\(d\_k\\) is the number of components of each query and of each key. Here \\(d\_k = 2\\) and \\(\\sqrt{2} \\approx 1.414\\). The reason for the division comes later.

\\[
\\frac{0}{1.414} = 0 \\quad \\frac{1}{1.414} \\approx 0.707 \\quad \\frac{2}{1.414} \\approx 1.414
\\]

The softmax raises \\(e\\) to each number and divides by the sum. The exponentials this lesson needs are in the table, computed with all the digits of \\(\\sqrt{2}\\):

| \\(x\\) | −1.414 | −0.707 | 0 | 0.707 | 1.414 |
|---|---|---|---|---|---|
| \\(e^x\\) | 0.243 | 0.493 | 1 | 2.028 | 4.113 |

The sum of the three exponentials of "bank" is \\(1 + 2.028 + 4.113 = 7.141\\), and each one divided by it gives a weight:

\\[
\\begin{aligned}
\\text{the:} \\quad & \\frac{1}{7.141} \\approx 0.140 \\\\
\\text{bank:} \\quad & \\frac{2.028}{7.141} \\approx 0.284 \\\\
\\text{failed:} \\quad & \\frac{4.113}{7.141} \\approx 0.576
\\end{aligned}
\\]

These are the **attention weights** of "bank": 14% for "the", 28.4% for itself and 57.6% for "failed".

## The mean

Now the weighted mean of the values, with these weights:

\\[
\\begin{aligned}
& 0.140 \\cdot (1, 0) + 0.284 \\cdot (0, 1) + 0.576 \\cdot (2, 2) \\\\
&= (0.140 + 0 + 1.152, \\; 0 + 0.284 + 1.152) \\\\
&\\approx (1.29, \\; 1.44)
\\end{aligned}
\\]

This is the new vector of "bank". With other neighbors, a different one would come out: in exercise 2 you swap "failed" for "eroded" and get \\((0.74, \\; 0.50)\\). The same word now has one vector for each sentence, which is what the embedding was missing.

{{ result_chart(id="pesos", title="Who asks and how much weight it gives to each token", description="Interactive figure: the three keys drawn as arrows, a query that can be dragged and three bars with the attention weights. With the query of bank, (0, 1), the weights are 14%, 28.4% and 57.6%.") }}

Choose who asks, or drag the tip of the query. The longest bar belongs to the key with the largest dot product with the query. Pointing the query's way helps, and so does being long: with the query at \\((1, \\; 1.2)\\), almost on top of the key of "bank", the longest bar is still that of "failed", the longest key. Take the query close to \\((0, \\; 0)\\): the three scores become almost equal, and the weights approach one third each.

# The whole calculation at once

I did the row of "bank". The other two tokens do the same calculation with their own queries, and the matrices of lesson 17 take care of the three rows together. I stack the queries in a matrix \\(Q\\), one token per row, and do the same with the keys and the values:

\\[
\\begin{aligned}
Q &= \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\\\ 2 & 0 \\end{bmatrix} \\qquad K = \\begin{bmatrix} -1 & 0 \\\\ 1 & 1 \\\\ 0 & 2 \\end{bmatrix} \\\\
V &= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 2 & 2 \\end{bmatrix}
\\end{aligned}
\\]

The matrix product crosses rows of the first with columns of the second. The transpose \\(K^{\\top}\\) lays the keys down as columns, and \\(QK^{\\top}\\) does the nine dot products at once:

\\[
\\begin{aligned}
QK^{\\top} &= \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\\\ 2 & 0 \\end{bmatrix} \\begin{bmatrix} -1 & 1 & 0 \\\\ 0 & 1 & 2 \\end{bmatrix} \\\\
&= \\begin{bmatrix} -1 & 0 & -2 \\\\ 0 & 1 & 2 \\\\ -2 & 2 & 0 \\end{bmatrix}
\\end{aligned}
\\]

Row 2 is the row of "bank": 0, 1 and 2, the scores from before. I divide everything by \\(\\sqrt{2}\\) and apply the softmax to each row separately. The result is the matrix of weights, and multiplying it by \\(V\\) does the three weighted means, one per row:

\\[
\\begin{aligned}
& \\begin{bmatrix} 0.284 & 0.576 & 0.140 \\\\ 0.140 & 0.284 & 0.576 \\\\ 0.045 & 0.768 & 0.187 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 2 & 2 \\end{bmatrix} \\\\
&\\approx \\begin{bmatrix} 0.56 & 0.86 \\\\ 1.29 & 1.44 \\\\ 0.42 & 1.14 \\end{bmatrix}
\\end{aligned}
\\]

In the matrix of weights, each row adds up to 1, because each row is one token splitting its own attention. The row of "the" didn't even need a new calculation. Its scores, −1, 0 and −2, are those of "bank" in another order, all lowered by 2, and the softmax only sees differences (lesson 6). The weights are the same, in another order.

Put the four steps together and you get the formula of the paper "Attention Is All You Need" (Vaswani et al., 2017, NeurIPS):

\\[
\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt{d\_k}}\\right) V
\\]

Read it as "attention of Q, K and V equals the softmax of Q K transpose over the square root of d k, times V". Then read it from the inside out. \\(QK^{\\top}\\) is the table of scores, with one row for whoever asks and one column for whoever is looked at. \\(\\sqrt{d\_k}\\) is the square root of the size of the queries and keys. The softmax acts on each row and returns weights. The \\(V\\) at the end does the means.

With \\(n\\) tokens, \\(Q\\) and \\(K\\) have shape \\(n \\times d\_k\\), the table of scores has shape \\(n \\times n\\), and the output has one row per token, like the input.

{{ lesson_video(name="atencao-passo-a-passo-en", title="Animation: the matrices Q and K become the table of scores, which is divided by the square root of 2, goes through the softmax and multiplies V", caption="The four steps of the formula with the numbers of the three-token sentence. The row of bank ends at (1.29, 1.44).") }}

# Where Q, K and V come from

So far the three matrices arrived ready-made. In a Transformer, all of them come from \\(X\\), the matrix with the embedding of each token in one row, multiplied by three matrices of weights:

\\[
Q = XW\_Q \\qquad K = XW\_K \\qquad V = XW\_V
\\]

This is the batch layer of lesson 17, \\(H = XW^{\\top} + \\mathbf{b}\\), without the bias and with the transpose folded into the name of the matrix. In our example:

\\[
\\begin{aligned}
X &= \\begin{bmatrix} 1 & 0 \\\\ -1 & 1 \\\\ 0 & 2 \\end{bmatrix} & W\_Q &= \\begin{bmatrix} 1 & -1 \\\\ 1 & 0 \\end{bmatrix} \\\\
W\_K &= \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} & W\_V &= \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}
\\end{aligned}
\\]

Check the query of "bank", which is the second row of \\(X\\) times \\(W\_Q\\):

\\[
\\begin{aligned}
& \\begin{bmatrix} -1 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & -1 \\\\ 1 & 0 \\end{bmatrix} \\\\
&= \\begin{bmatrix} (-1) \\cdot 1 + 1 \\cdot 1 & (-1) \\cdot (-1) + 1 \\cdot 0 \\end{bmatrix} \\\\
&= \\begin{bmatrix} 0 & 1 \\end{bmatrix}
\\end{aligned}
\\]

\\(W\_Q\\), \\(W\_K\\) and \\(W\_V\\) are parameters. They start out random, and gradient descent adjusts them like any other weight. Nobody programs "bank" to look for the verb. If looking for the verb makes the loss go down, \\(W\_Q\\) and \\(W\_K\\) end up producing queries and keys that do it.

Since queries, keys and values come from the same sentence, the full name is **self-attention**. In **cross-attention**, the queries come from one sequence, and the keys and values from another: in a translator, the sentence being written looks at the original sentence. The formula is the same, and with \\(n\\) queries and \\(m\\) keys the table of scores has shape \\(n \\times m\\).

# Why divide by the square root

With \\(d\_k = 2\\), the division changes little (exercise 3 measures how much). The Transformer of the paper uses \\(d\_k = 64\\), and there it is needed.

A dot product adds \\(d\_k\\) terms, and with more terms the result tends to be larger, up or down. A simulation measures how much. I draw each component of the query and of the key by coin flip, +1 or −1, take the dot product and repeat 10,000 times. The typical size is the root of the mean of the squares, the calculation of the RMSE of lesson 3:

```python
import numpy as np

rng = np.random.default_rng(0)
for d in [4, 16, 64, 256]:
    q = rng.choice([-1, 1], size=(10_000, d))  # 10,000 queries of coin flips
    k = rng.choice([-1, 1], size=(10_000, d))  # 10,000 keys
    dots = (q * k).sum(axis=1)                 # one dot product per pair
    print(d, np.sqrt((dots**2).mean()).round(2))
```

The program prints 2.0 for \\(d = 4\\), then 4.02, 7.99 and 16.03. When \\(d\\) quadruples, the size doubles: the dot product grows like \\(\\sqrt{d}\\). The exact explanation uses the variance and is left for lesson 25. When the components are like those in the simulation, drawn with no link between them, with mean zero and a typical size of 1, dividing by \\(\\sqrt{d\_k}\\) brings the scores back to a typical size of 1, whatever \\(d\_k\\) is. In a trained network nobody guarantees that. If the query and the key have 1 in every position, the score is \\(d\_k\\), and after the division it is still \\(\\sqrt{d\_k}\\). The division is a choice of scale.

Large scores are a problem because of the softmax, which turns large differences into weights stuck at 0 and at 1.

{{ result_chart(id="escala", title="The softmax with and without the division by the square root of d", description="Interactive figure: one query and five keys drawn by coin flip. A control changes the dimension d from 2 to 512, and two groups of bars show the weights without dividing the scores and dividing by the square root of d. With d equal to 64, the longest bar is 98.2% without the division and 43.4% with it.") }}

In the figure, one query and five keys were drawn by coin flip. With \\(d = 64\\), the scores are 6, −12, 2, −6 and −2. Without the division, the first key gets 98.2% of the weight. Dividing by 8, it gets 43.4%, and the others stay in the calculation. Take \\(d\\) to 512 and the group without the division becomes a single bar.

A weight stuck at 1 costs twice. The token starts copying a single neighbor, and the mean stops mixing. And training stalls: the derivative of the softmax with respect to its own score is \\(p(1 - p)\\) (lesson 12), which is 0.25 with \\(p = 0.43\\) and 0.02 with \\(p = 0.98\\). With the derivative close to zero, the gradient that comes back through the softmax almost disappears, the vanishing gradient of lesson 9. This is the justification the authors give in the paper, and they themselves present it as a suspicion.

# Not looking ahead

A model that writes text predicts each token from the previous ones. In training, it receives the whole sentence at once and tries to predict, at each position, the next token. At the position of "bank", the right answer is "failed". If "bank" can look at "failed", the model copies the answer and learns nothing.

The way out is the **causal mask**: before the softmax, the score of a token for any token that comes after it is replaced by \\(-\\infty\\). The table of scores, already divided by \\(\\sqrt{2}\\), looks like this:

\\[
\\begin{bmatrix} -0.707 & -\\infty & -\\infty \\\\ 0 & 0.707 & -\\infty \\\\ -1.414 & 1.414 & 0 \\end{bmatrix}
\\]

The exponential of lesson 4 gets closer and closer to zero as the exponent goes down. With \\(-\\infty\\), the computer returns 0 right away. The hidden token gets weight 0, and the row is split among the ones that are left. For "bank":

\\[
\\begin{aligned}
\\text{the:} \\quad & \\frac{1}{1 + 2.028} \\approx 0.330 \\\\
\\text{bank:} \\quad & \\frac{2.028}{1 + 2.028} \\approx 0.670 \\\\
\\text{failed:} \\quad & \\frac{0}{1 + 2.028} = 0
\\end{aligned}
\\]

{{ result_chart(id="mascara", title="The scores and the weights with and without the causal mask", description="Interactive figure: two three-by-three grids, one with the scores and one with the attention weights of the three-token sentence. Three buttons choose between no mask, mask with minus infinity and mask with zero. With minus infinity, the weights above the diagonal are zero.") }}

With the mask, the first token only sees itself, and the last one sees all of them. The triangle of zeros above the diagonal is its signature. The third button shows a classic mistake, putting 0 in place of \\(-\\infty\\). Since \\(e^0 = 1\\), the future is still visible.

Models that generate text use the mask. Models that only read a finished text, to classify it for example, do without it.

# In code

The formula fits in a few lines of NumPy:

```python
import numpy as np

def softmax(z):
    e = np.exp(z - z.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, V, causal=False):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    if causal:
        future = np.triu(np.ones_like(scores, dtype=bool), k=1)
        scores = np.where(future, -np.inf, scores)
    weights = softmax(scores)
    return weights @ V, weights

X = np.array([[1, 0], [-1, 1], [0, 2]])  # the, bank, failed
W_Q = np.array([[1, -1], [1, 0]])
W_K = np.array([[-1, 0], [0, 1]])
W_V = np.array([[1, 0], [1, 1]])

out, weights = attention(X @ W_Q, X @ W_K, X @ W_V)
print(weights[1].round(3))  # [0.14  0.284 0.576]
print(out[1].round(2))      # [1.29 1.44]

out, weights = attention(X @ W_Q, X @ W_K, X @ W_V, causal=True)
print(weights[1].round(3))  # [0.33 0.67 0.  ]
```

Index 1 in NumPy is the second row, the row of "bank", and the numbers are those of the calculations by hand. The `axis=-1` tells the softmax to work row by row, and subtracting the largest score before the exponential is the trick of lesson 6 to keep the calculation from overflowing. The `np.triu(..., k=1)` marks the triangle above the diagonal, which is the future.

In PyTorch, the ready-made function is `torch.nn.functional.scaled_dot_product_attention`. The name is the one the paper gives to the formula, _scaled dot-product attention_: the dot product is \\(QK^{\\top}\\), and the scale is the division by \\(\\sqrt{d\_k}\\).

# What the Transformer puts around it

A row of weights is a single distribution, and "bank" may have more than one reason to look around: the verb for one reason, the article for another. The Transformer runs several attentions in parallel, each with its own \\(W\_Q\\), \\(W\_K\\) and \\(W\_V\\). Each one is a **head**, and the set is **multi-head attention**. The model of the paper uses vectors of 512 numbers and 8 heads, each with \\(d\_k = 512 \\div 8 = 64\\). Each head returns 64 numbers per token. The eight blocks are joined side by side, add up to 512 again and go through one more matrix.

The output of attention is added to the input, the residual connection of lesson 9. The vector of "bank" is still there, and the mix comes in as an addition. In the paper, each of these additions is followed by a layer norm, one of the normalization layers mentioned in lesson 11, and after attention each token also goes, on its own, through a small two-layer network with ReLU.

Without the mask, attention doesn't see order. In "failed bank the", each token has the same query, meets the same keys and gets the same weights, only in another position of the row (exercise 7). Since "the dog bit the man" and "the man bit the dog" tell different stories, the positional encoding of lesson 14 is added to \\(X\\) before everything else.

And it is expensive. With \\(n\\) tokens, the table of scores has \\(n^2\\) cells: 1 million scores for 1,000 tokens, in each head of each layer. Doubling the text quadruples the calculation, and this is one of the reasons models have a context limit.

# Where people stumble

The most common mistake is applying the softmax along the wrong axis, or expecting the columns to add up to 1. The row is what adds up to 1. The columns of our matrix of weights add up to 0.47, 1.63 and 0.90, and that is right: "bank" is looked at a lot, and "the", very little.

The second is masking with 0 in place of \\(-\\infty\\), or masking after the softmax. A score of 0 becomes \\(e^0 = 1\\), and the hidden token gets weight. In our example, "the" would still give 80.2% of its attention to tokens that come after it. Zeroing weights after the softmax leaves rows that don't add up to 1.

The third is mixing up the sizes. The \\(d\_k\\) of the formula is the size of the queries and keys of one head, 64 in the paper. The vector of the token has 512. And the division is by the square root: dividing by the whole \\(d\_k\\) leaves the weights almost equal.

The last is reading the weights as an explanation of the model. A weight of 57.6% says that the value of "failed" came in with that share in that mean, in that head, in that layer. After it come other heads, the residual sum and many layers, and a high weight at one point doesn't guarantee that that token decided the answer. Attention maps are good for raising hypotheses, which should then be tested some other way.

# Summary

| Symbol or term | What it means |
|---|---|
| token | piece of text that the model treats as a unit |
| query, key, value | what the token looks for, what it offers to whoever is looking, what it delivers to the mean |
| \\(QK^{\\top}\\) | table of scores: dot product of each query with each key |
| \\(d\_k\\) | number of components of each query and of each key |
| \\(\\sqrt{d\_k}\\) | typical size of a dot product of \\(d\_k\\) terms; dividing by it keeps the softmax away from the extremes |
| attention weights | softmax of each row of the scores; each row adds up to 1 |
| \\(\\text{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt{d\_k}}\\right) V\\) | attention: a weighted mean of the rows of \\(V\\) for each token |
| self-attention, cross-attention | queries and keys from the same sequence, or from different sequences |
| causal mask | \\(-\\infty\\) in the scores of future tokens, before the softmax |
| multi-head attention | several attentions in parallel, with the outputs joined |

# Exercises

**1.** Do the row of "failed" by hand: scores, division by \\(\\sqrt{2}\\), softmax and mean. Use the table of exponentials.

{% solution() %}
The query of "failed" is \\((2, \\; 0)\\). The scores are the dot products with the three keys:

\\[
\\begin{aligned}
(2, \\; 0) \\cdot (-1, \\; 0) &= -2 \\\\
(2, \\; 0) \\cdot (1, \\; 1) &= 2 \\\\
(2, \\; 0) \\cdot (0, \\; 2) &= 0
\\end{aligned}
\\]

Divided by 1.414, they become −1.414, 1.414 and 0. The exponentials are 0.243, 4.113 and 1, with sum 5.356. The weights:

\\[
\\begin{aligned}
\\text{the:} \\quad & \\frac{0.243}{5.356} \\approx 0.045 \\\\
\\text{bank:} \\quad & \\frac{4.113}{5.356} \\approx 0.768 \\\\
\\text{failed:} \\quad & \\frac{1}{5.356} \\approx 0.187
\\end{aligned}
\\]

The mean:

\\[
\\begin{aligned}
& 0.045 \\cdot (1, \\; 0) + 0.768 \\cdot (0, \\; 1) \\\\
& \\quad + 0.187 \\cdot (2, \\; 2) \\\\
&= (0.045 + 0.374, \\; 0.768 + 0.374) \\\\
&\\approx (0.42, \\; 1.14)
\\end{aligned}
\\]

The verb gives 76.8% of its attention to the subject.
{% end %}

**2.** In the sentence "the bank eroded", the third token has embedding \\((2, \\; 0)\\). The other two don't change.

a) Calculate the key and the value of "eroded" with \\(W\_K\\) and \\(W\_V\\).  
b) Calculate the new weights and the new output of "bank".  
c) Compare with the output of the original sentence.

{% solution() %}
a) The row of the token times each matrix:

\\[
\\begin{aligned}
\\begin{bmatrix} 2 & 0 \\end{bmatrix} \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} &= \\begin{bmatrix} -2 & 0 \\end{bmatrix} \\\\
\\begin{bmatrix} 2 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix} &= \\begin{bmatrix} 2 & 0 \\end{bmatrix}
\\end{aligned}
\\]

b) The first two scores of "bank" are still 0 and 1. The third is \\((0, \\; 1) \\cdot (-2, \\; 0) = 0\\). Divided by 1.414, they become 0, 0.707 and 0. The exponentials are 1, 2.028 and 1, with sum 4.028, and the weights are 0.248, 0.503 and 0.248. The output:

\\[
\\begin{aligned}
& 0.248 \\cdot (1, \\; 0) + 0.503 \\cdot (0, \\; 1) \\\\
& \\quad + 0.248 \\cdot (2, \\; 0) \\\\
&= (0.744, \\; 0.503) \\approx (0.74, \\; 0.50)
\\end{aligned}
\\]

c) The embedding of "bank" is the same in both sentences, and the output changed from \\((1.29, \\; 1.44)\\) to \\((0.74, \\; 0.50)\\). The neighbor changed the vector.
{% end %}

**3.** Redo the weights of "bank" without dividing by \\(\\sqrt{2}\\). Use \\(e \\approx 2.718\\) and \\(e^2 \\approx 7.389\\). Did the largest weight go up or down?

{% solution() %}
The scores are 0, 1 and 2. The exponentials are 1, 2.718 and 7.389, with sum 11.107:

\\[
\\begin{aligned}
\\text{the:} \\quad & \\frac{1}{11.107} \\approx 0.090 \\\\
\\text{bank:} \\quad & \\frac{2.718}{11.107} \\approx 0.245 \\\\
\\text{failed:} \\quad & \\frac{7.389}{11.107} \\approx 0.665
\\end{aligned}
\\]

The largest weight went up from 0.576 to 0.665. Without the division, the softmax concentrates more. With \\(d\_k = 2\\) the difference is small. With \\(d\_k = 64\\), it is the one in the figure.
{% end %}

**4.** a) If all the scores of a row are equal, what is the output? And if all of them are 1,000?  
b) And if one score is much larger than the others?

{% solution() %}
a) The softmax of equal scores gives one third to each token, and the output is the plain mean of the values, \\((1, \\; 1)\\). With 1,000 in all of them, nothing changes: subtract 1,000 from each and only zeros are left (lesson 6). What concentrates the attention is the difference between the scores, not their size.

b) The weight of the largest score gets close to 1, and the output gets close to the value of that token. In every case, the output is a weighted mean of the values, and it stays inside the triangle with corners \\((1, \\; 0)\\), \\((0, \\; 1)\\) and \\((2, \\; 2)\\).
{% end %}

**5.** With the causal mask, calculate the output of "bank" and the output of "the".

{% solution() %}
The weights of "bank" are 0.330, 0.670 and 0:

\\[
\\begin{aligned}
& 0.330 \\cdot (1, 0) + 0.670 \\cdot (0, 1) + 0 \\cdot (2, 2) \\\\
&= (0.33, \\; 0.67)
\\end{aligned}
\\]

The token "the" only sees itself. The weight is 1, whatever the score, and the output is its own value, \\((1, \\; 0)\\).
{% end %}

**6.** A sentence of 10 tokens, with vectors of 512 numbers, goes through a layer with 8 heads.

a) What is the shape of \\(Q\\) in one head?  
b) How many scores does the layer calculate?  
c) What is each score divided by?  
d) If the sentence grows to 20 tokens, what is the number of scores multiplied by?

{% solution() %}
a) Each head uses \\(d\_k = 512 \\div 8 = 64\\), so \\(Q\\) has shape \\(10 \\times 64\\).

b) Each head has a table of \\(10 \\times 10 = 100\\) scores. The 8 of them add up to 800.

c) By \\(\\sqrt{64} = 8\\).

d) Each head now has \\(20 \\times 20 = 400\\) scores. The number is multiplied by 4.
{% end %}

**7.** Shuffle the sentence into "failed bank the", with no positional encoding. What happens to the weights and to the output of "bank"?

{% solution() %}
The query of "bank" is still \\((0, \\; 1)\\), and the keys are the same, in another order. The scores become 2, 1 and 0, and the weights, 0.576, 0.284 and 0.140: the same numbers, reordered. The mean adds the same three terms, and the output is still \\((1.29, \\; 1.44)\\). Attention doesn't know who came before whom.
{% end %}

**8.** A softmax receives the scores \\((8, \\; 0, \\; -8)\\). Use \\(e^8 \\approx 2{,}981\\) and \\(e^{-8} \\approx 0.0003\\).

a) Calculate the largest weight \\(p\\) and the derivative \\(p(1 - p)\\).  
b) Divide the scores by 8 and redo the calculation, with \\(e^{-1} \\approx 0.368\\).

{% solution() %}
a) The sum of the exponentials is \\(2{,}981 + 1 + 0.0003 \\approx 2{,}982\\):

\\[
\\begin{aligned}
p &= \\frac{2{,}981}{2{,}982} \\approx 0.9997 \\\\
p(1 - p) &\\approx 0.9997 \\cdot 0.0003 \\approx 0.0003
\\end{aligned}
\\]

b) The scores become 1, 0 and −1. The exponentials are 2.718, 1 and 0.368, with sum 4.086:

\\[
\\begin{aligned}
p &= \\frac{2.718}{4.086} \\approx 0.665 \\\\
p(1 - p) &= 0.665 \\cdot 0.335 \\approx 0.223
\\end{aligned}
\\]

The derivative became hundreds of times larger.
{% end %}
