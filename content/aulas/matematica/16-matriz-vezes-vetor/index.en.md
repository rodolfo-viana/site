+++
title = "Matrix times vector"
description = "A matrix is a stack of weighted sums. How to read Wx + b and count the parameters of a layer."
date = "2026-12-24"
weight = 16
slug = "matriz-vezes-vetor"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-matrix-vector"
math = true
toc = true
+++

# The bakery's shopping list

A small bakery makes bread and cake. Each tray that goes into the oven uses a fixed amount of ingredients. The numbers are made up, to keep the arithmetic round:

| | One tray of bread | One tray of cake |
|---|---|---|
| Flour (kg) | 3 | 1 |
| Eggs | 1 | 2 |
| Sugar (kg) | 0 | 1 |

Tomorrow's order is 4 trays of bread and 2 of cake. The shopping list takes one calculation per ingredient:

\\[
\\begin{aligned}
\\text{flour:}\\quad & 3 \\cdot 4 + 1 \\cdot 2 = 14 \\text{ kg} \\\\
\\text{eggs:}\\quad & 1 \\cdot 4 + 2 \\cdot 2 = 8 \\\\
\\text{sugar:}\\quad & 0 \\cdot 4 + 1 \\cdot 2 = 2 \\text{ kg}
\\end{aligned}
\\]

All three follow the same pattern. Each one takes a row of the table, multiplies it by the numbers of the order, pair by pair, and adds. That is the dot product from the last lesson. The flour row is the vector \\((3, \\; 1)\\), the order is the vector \\((4, \\; 2)\\), and \\((3, \\; 1) \\cdot (4, \\; 2) = 14\\).

This lesson is about doing several dot products at once, all with the same vector. A neural network spends nearly all of its time on this calculation.

# The table becomes a matrix

Strip the labels off the table and keep only the numbers, between brackets:

\\[
R = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix}
\\]

A grid of numbers like this is a **matrix**. This one has 3 rows and 2 columns, and its **shape** is \\(3 \\times 2\\), "three by two". Rows always come first. Matrices get capital letters, and I picked \\(R\\) for recipes.

Each number is located with the two indices from lesson 5, the row first and then the column. \\(R\_{12} = 1\\) is the flour (row 1) in one tray of cake (column 2). \\(R\_{31} = 0\\) says this bread takes no sugar.

In the notation of lesson 13, \\(\\mathbf{x} \\in \\mathbb{R}^2\\) means "a list of 2 numbers". For matrices, papers write \\(R \\in \\mathbb{R}^{3 \\times 2}\\): a grid of numbers with 3 rows and 2 columns.

The order is a vector. Next to a matrix, it is written standing up, as a column:

\\[
\\mathbf{x} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}
\\]

To write the whole shopping list, put one next to the other:

\\[
R\\mathbf{x} = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 4 + 1 \\cdot 2 \\\\ 1 \\cdot 4 + 2 \\cdot 2 \\\\ 0 \\cdot 4 + 1 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 14 \\\\ 8 \\\\ 2 \\end{bmatrix}
\\]

Read it as "R times x". This is the product of a **matrix and a vector**: the dot product of each row of the matrix with the vector, one result per row.

Two numbers went in and three came out. The matrix is a function, like the ones in lesson 1. It takes a vector and returns another, which may have a different size.

## The shape rule

A dot product only exists between two vectors of the same size. Each row of \\(R\\) has 2 numbers, and so does the order. The general rule follows: the number of **columns** of the matrix has to match the size of the vector, and the result has one entry per **row**.

\\[
(m \\times n) \\cdot (n) \\rightarrow (m)
\\]

At the bakery, \\((3 \\times 2) \\cdot (2) \\rightarrow (3)\\). A vector with 3 entries does not fit \\(R\\): one number would be left without a partner in every row.

For a matrix \\(A\\) of shape \\(m \\times n\\) and a vector \\(\\mathbf{x}\\) with \\(n\\) entries, entry \\(i\\) of the result is

\\[
(A\\mathbf{x})\_i = \\sum\_{j=1}^{n} A\_{ij} \\, x\_j
\\]

The \\(i\\) stays put and picks the row. The \\(j\\) walks along the columns and, at each step, pairs a number of the row with the number in the same position of the vector. It is "adding up a row" from lesson 5, with a weight on each term.

Change the order and pick a row:

{{ result_chart(id="receita", title="One dot product per row", description="Interactive figure: the recipe matrix, the order vector and the shopping list. With 4 trays of bread and 2 of cake, the flour row gives 3 times 4 plus 1 times 2, which is 14 kg. The full list is 14 kg of flour, 8 eggs and 2 kg of sugar.") }}

Each result uses one row of the matrix and the whole vector. The rows do not see each other: the egg row does not care how much flour was ordered. Raise only the trays of bread and watch the sugar stay where it is. That is the zero in \\(R\_{31}\\), which erases the bread from that sum.

The animation walks the same path, one row at a time:

{{ lesson_video(name="linha-por-linha-en", title="Animation: each row of the recipe matrix meets the order vector and leaves one number in the shopping list", caption="Each row of the matrix meets the same vector. Their dot product becomes one entry of the result: 14, then 8, then 2.") }}

# The same calculation, read by columns

Now read the table standing up. The first column, \\((3, \\; 1, \\; 0)\\), is everything **one** tray of bread uses. The second, \\((1, \\; 2, \\; 1)\\), is one tray of cake. Four trays of bread use 4 times the first column, and two of cake use 2 times the second:

\\[
R\\mathbf{x} = 4 \\begin{bmatrix} 3 \\\\ 1 \\\\ 0 \\end{bmatrix} + 2 \\begin{bmatrix} 1 \\\\ 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 12 \\\\ 4 \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 2 \\\\ 4 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 14 \\\\ 8 \\\\ 2 \\end{bmatrix}
\\]

The result is the same, and so are the six multiplications. What changed is the order of the additions: before, along each row; now, one column plus the other.

In lesson 13, multiplying vectors by numbers and adding the results was called a linear combination. The product \\(R\\mathbf{x}\\) is a linear combination of the columns of \\(R\\), and the numbers in \\(\\mathbf{x}\\) say how much of each one goes in.

Paper only has room for two dimensions, so keep the flour and the eggs. The bread column becomes the arrow \\((3, \\; 1)\\), and the cake column, the arrow \\((1, \\; 2)\\):

{{ result_chart(id="colunas", title="The result as a mix of the columns", description="Interactive figure: the bread arrow, (3, 1), and the cake arrow, (1, 2), on a plane with flour on the horizontal axis and eggs on the vertical one. With 4 trays of bread and 2 of cake, the stretched arrows are (12, 4) and (2, 4), and placed head to tail they reach (14, 8).") }}

Set 1 tray of bread and 0 of cake. The result is the bread column itself. With 0 and 1, it is the cake column. This holds for any matrix: **column \\(j\\) is what the matrix returns when input \\(j\\) is 1 and the others are 0**. This fact comes back later in this lesson, with embeddings, and again in lesson 20.

Each reading answers one kind of question. By rows, you ask about an output: how much flour? By columns, you ask about an input: what does one tray of cake put on the list?

# What this calculation respects

On Tuesday the order is different, 1 tray of bread and 3 of cake:

\\[
R \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 1 + 1 \\cdot 3 \\\\ 1 \\cdot 1 + 2 \\cdot 3 \\\\ 0 \\cdot 1 + 1 \\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ 7 \\\\ 3 \\end{bmatrix}
\\]

There are two ways to shop for both days at once. One is to add the two lists: \\((14, \\; 8, \\; 2) + (6, \\; 7, \\; 3) = (20, \\; 15, \\; 5)\\). The other is to add the orders, \\((4, \\; 2) + (1, \\; 3) = (5, \\; 5)\\), and do a single calculation:

\\[
R \\begin{bmatrix} 5 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 5 + 1 \\cdot 5 \\\\ 1 \\cdot 5 + 2 \\cdot 5 \\\\ 0 \\cdot 5 + 1 \\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 20 \\\\ 15 \\\\ 5 \\end{bmatrix}
\\]

Same answer, and no baker would be surprised. In the same way, doubling the order doubles the list. In symbols, for any vectors \\(\\mathbf{a}\\) and \\(\\mathbf{b}\\) and any number \\(c\\):

\\[
R(\\mathbf{a} + \\mathbf{b}) = R\\mathbf{a} + R\\mathbf{b} \\qquad\\qquad R(c \\, \\mathbf{a}) = c \\, (R\\mathbf{a})
\\]

A function with these two properties is called **linear**, and every matrix is one. It is the "linear function" from the vocabulary note in lesson 2, the one without the \\(b\\).

The two properties also show what a matrix alone cannot do. A zero order gives a zero list, always, so there is no way to charge a fixed fee. And twice the input always gives twice the output, so there is no kink and no ceiling. That is why a layer usually has two parts besides the matrix: an addition, which shifts the output, and a function that is not linear.

## Two matrices you will meet again

The **identity** matrix has 1 on the diagonal, which runs from the top left corner to the bottom right, and 0 everywhere else. It returns the vector it received:

\\[
I\\mathbf{x} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 4 + 0 \\cdot 2 \\\\ 0 \\cdot 4 + 1 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}
\\]

It is the number 1 of matrices. A **diagonal** matrix also has zeros off the diagonal, but on the diagonal it can have any numbers. With 2 and 0.5 in place of the two 1s, the vector \\((4, \\; 2)\\) becomes \\((8, \\; 1)\\): each entry is multiplied by its own number and does not mix with the others. Dividing each input by its spread, as in the normalization from lesson 11, is multiplying by a diagonal matrix.

# A layer of a network

In the last lesson, a neuron computed \\(\\mathbf{w} \\cdot \\mathbf{x} + b\\), the dot product of the weights with the input, plus a bias. A layer has several neurons looking at the same input, each with its own weights. That is several dot products with the same vector, the bakery's calculation. Stack the weights, one neuron per row, and the whole layer becomes

\\[
\\mathbf{h} = W\\mathbf{x} + \\mathbf{b}
\\]

- \\(W\\) is the weight matrix, with one row per neuron and one column per input
- \\(\\mathbf{b}\\) is the vector of biases, one per neuron, added entry by entry as in lesson 13
- \\(\\mathbf{h}\\) has one number per neuron

\\(W\_{ij}\\) is the weight that neuron \\(i\\) gives to input \\(j\\). The first index says where the number arrives, and the second, where it comes from.

Work one layer out by hand. The input is \\(\\mathbf{x} = (1, \\; 2)\\), and there are two neurons:

\\[
W = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} \\qquad\\qquad \\mathbf{b} = \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix}
\\]

\\[
W\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} 1 \\cdot 1 + 2 \\cdot 2 \\\\ 3 \\cdot 1 + (-1) \\cdot 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 1 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}
\\]

The second half of the neuron is still missing, the **activation function**. That is the name of the function that comes after the weighted sum and is not a straight line, like the ReLU of lessons 3 and 12. It is applied to each entry of the vector separately, which is called **elementwise**:

\\[
\\mathbf{h} = \\text{ReLU}(W\\mathbf{x} + \\mathbf{b}) = \\begin{bmatrix} \\text{ReLU}(4) \\\\ \\text{ReLU}(1) \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}
\\]

Both numbers were positive, and the ReLU left them alone. If the vector were \\((4, \\; -1)\\), the output would be \\((4, \\; 0)\\).

Pick a weight and see which connection of the network it is:

{{ result_chart(id="camada", title="The weight matrix and the drawing of the network", description="Interactive figure: a layer with two inputs and two neurons, drawn as a network and written as a matrix. The weight in row 2, column 1, which is 3, is the connection from input 1 to neuron 2. With the input (1, 2), the layer returns (4, 1).") }}

Row 2 of the matrix holds the two connections that arrive at neuron 2. Column 1 holds the two connections that leave input 1. Move the inputs until one of the neurons receives a negative number, and the ReLU sets it to zero.

To close the network, one last neuron combines the two with weights \\(\\mathbf{v} = (1, \\; -2)\\) and no bias:

\\[
\\hat{y} = \\mathbf{v} \\cdot \\mathbf{h} = 1 \\cdot 4 + (-2) \\cdot 1 = 2
\\]

If the correct answer is \\(y = 3\\), the loss is \\((2 - 3)^2 = 1\\). Keep this network. It comes back in lesson 18, when the time comes to compute the gradient of the whole \\(W\\).

## The network from lesson 12, in two lines

That network had a single input, \\(x = 2\\), and two hidden neurons. With one input, the matrix has one column:

\\[
W = \\begin{bmatrix} 1 \\\\ 0.5 \\end{bmatrix} \\qquad\\qquad \\mathbf{b} = \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} \\qquad\\qquad \\mathbf{v} = \\begin{bmatrix} 3 \\\\ -1 \\end{bmatrix}
\\]

\\[
\\begin{aligned}
\\mathbf{h} &= \\text{ReLU}(W x + \\mathbf{b}) = \\text{ReLU}\\left( \\begin{bmatrix} 1 \\cdot 2 \\\\ 0.5 \\cdot 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} \\right) = \\text{ReLU}\\left( \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\right) = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\\\[4pt]
\\hat{y} &= \\mathbf{v} \\cdot \\mathbf{h} = 3 \\cdot 1 + (-1) \\cdot 2 = 1
\\end{aligned}
\\]

These are the same \\(h\_1 = 1\\), \\(h\_2 = 2\\) and \\(\\hat{y} = 1\\), and the loss is still \\((1 - 3)^2 = 4\\). The three lines that led to \\(\\hat{y}\\) became two, and they would still be two with a thousand neurons.

## How many parameters

A layer with \\(n\\) inputs and \\(m\\) neurons has \\(m \\cdot n\\) weights and \\(m\\) biases:

\\[
m \\cdot n + m
\\]

The layer worked out by hand has \\(2 \\cdot 2 + 2 = 6\\). A layer that takes an image of 28 by 28 pixels, 784 numbers lined up in a row, and has 128 neurons holds \\(784 \\cdot 128 + 128 = 100{,}480\\) parameters. Nearly all the parameters of a network sit in matrices like this one.

# In code

In NumPy, the matrix product uses the `@` sign:

```python
import numpy as np

R = np.array([[3, 1], [1, 2], [0, 1]])  # one row per ingredient
x = np.array([4, 2])                    # the order: bread, cake
print(R.shape)  # (3, 2)
print(R @ x)    # [14  8  2]
```

In PyTorch, the ready-made layer is called `Linear`:

```python
import torch

layer = torch.nn.Linear(2, 3)  # 2 inputs, 3 neurons
print(layer.weight.shape)      # torch.Size([3, 2]): one row per neuron
print(layer.bias.shape)        # torch.Size([3])
```

You write the inputs and then the outputs, and the stored matrix has the shape the other way around: 3 rows, one per neuron, and 2 columns, one per input. It is the \\(W\\) of this lesson.

# Embeddings: picking a column

A language model stores one vector for each word of its vocabulary, the embedding from lesson 13. Put those vectors side by side, one per column, and they form a matrix. With the three words from that lesson, cat, dog and truck, in that order:

\\[
E = \\begin{bmatrix} 2 & 2.6 & 8 \\\\ 6 & 6.8 & -2 \\end{bmatrix}
\\]

To ask for word 3, build a vector with 1 in position 3 and 0 in the others. A vector like this, with a single 1, is called **one-hot**. By the column reading, the product returns the whole of column 3:

\\[
E \\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\end{bmatrix} = 0 \\begin{bmatrix} 2 \\\\ 6 \\end{bmatrix} + 0 \\begin{bmatrix} 2.6 \\\\ 6.8 \\end{bmatrix} + 1 \\begin{bmatrix} 8 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ -2 \\end{bmatrix}
\\]

In practice nobody does those multiplications by zero. The program goes straight to the requested column, and the operation is called a *lookup*. The calculation with the one-hot vector still holds as an explanation: the embedding layer is an ordinary linear layer whose input always has a single 1.

There is a difference of convention. PyTorch's `Embedding` stores the same table lying down, with one word per row, and here the shape would be (3, 2). In a real model the rows number in the tens of thousands: with 50,000 words and 768 numbers per word, this table alone has 38,400,000 parameters.

# Where people stumble

The most common mistake is swapping row and column. A \\(3 \\times 2\\) shape has 3 rows, and \\(W\_{21}\\) is in row 2, column 1. In a layer, it is the weight of neuron 2 for input 1. The weight of neuron 1 for input 2 is another number, \\(W\_{12}\\).

The second is multiplying position by position and forgetting the sum. Each entry of \\(R\\mathbf{x}\\) is a whole dot product, with every term of the row. In NumPy it is the difference between `@` and `*`: with `*`, the bakery's calculation returns a \\(3 \\times 2\\) table without warning that anything went wrong. The next lesson explains what it does.

The third is reading `Linear(2, 3)` and expecting a \\(2 \\times 3\\) matrix. The matrix has one row per output, so it is \\(3 \\times 2\\). When in doubt, print the shape.

The last one is calling the whole layer linear. The \\(W\\mathbf{x}\\) part is. The bias moves the output away from zero when the input is zero, and the activation puts a kink or a curve in each neuron. Without the activation, stacking layers would achieve nothing, as lesson 3 showed with lines.

# Summary

| Symbol or term | What it means |
|---|---|
| matrix | a grid of numbers, with rows and columns |
| shape \\(m \\times n\\), \\(A \\in \\mathbb{R}^{m \\times n}\\) | \\(m\\) rows and \\(n\\) columns, in that order |
| \\(A\_{ij}\\) | the number in row \\(i\\), column \\(j\\) |
| \\(A\\mathbf{x}\\) | one dot product per row, or the mix of the columns with the weights in \\(\\mathbf{x}\\) |
| \\((m \\times n) \\cdot (n) \\rightarrow (m)\\) | the columns match the vector, and one entry comes out per row |
| linear function | \\(A(\\mathbf{a} + \\mathbf{b}) = A\\mathbf{a} + A\\mathbf{b}\\) and \\(A(c \\, \\mathbf{a}) = c \\, (A\\mathbf{a})\\) |
| \\(I\\), identity | 1 on the diagonal and 0 elsewhere, returns the vector it received |
| \\(\\mathbf{h} = \\text{ReLU}(W\\mathbf{x} + \\mathbf{b})\\) | a layer: one row of \\(W\\) per neuron, elementwise activation |
| \\(m \\cdot n + m\\) | parameters of a layer with \\(n\\) inputs and \\(m\\) neurons |
| one-hot | a vector with a single 1, which picks a column |

# Exercises

**1.** Compute the shopping list for 2 trays of bread and 5 of cake. Then for 10 of bread and none of cake.

{% solution() %}
\\[
R \\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 2 + 1 \\cdot 5 \\\\ 1 \\cdot 2 + 2 \\cdot 5 \\\\ 0 \\cdot 2 + 1 \\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 11 \\\\ 12 \\\\ 5 \\end{bmatrix}
\\]

That is 11 kg of flour, 12 eggs and 5 kg of sugar. With no cake, the second list is 10 times the bread column: \\((30, \\; 10, \\; 0)\\).
{% end %}

**2.** Consider the matrix and the vector below.

\\[
A = \\begin{bmatrix} 2 & -1 & 0 \\\\ 1 & 3 & -2 \\end{bmatrix} \\qquad\\qquad \\mathbf{x} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}
\\]

a) What is the shape of \\(A\\), and how many entries does \\(A\\mathbf{x}\\) have?  
b) Compute \\(A\\mathbf{x}\\) by rows.  
c) Does the product of \\(A\\) with the vector \\((1, \\; 2)\\) exist?

{% solution() %}
a) The shape is \\(2 \\times 3\\). The result has one entry per row, so it has 2.

b) One dot product per row:

\\[
A\\mathbf{x} = \\begin{bmatrix} 2 \\cdot 1 + (-1) \\cdot 2 + 0 \\cdot 3 \\\\ 1 \\cdot 1 + 3 \\cdot 2 + (-2) \\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 2 - 2 + 0 \\\\ 1 + 6 - 6 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}
\\]

c) No. The matrix has 3 columns and the vector has 2 entries.
{% end %}

**3.** Redo item (b) of exercise 2 by the column reading.

{% solution() %}
\\[
1 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 2 \\begin{bmatrix} -1 \\\\ 3 \\end{bmatrix} + 3 \\begin{bmatrix} 0 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + \\begin{bmatrix} -2 \\\\ 6 \\end{bmatrix} + \\begin{bmatrix} 0 \\\\ -6 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}
\\]
{% end %}

**4.** Answer without calculating.

a) What is \\(A\\mathbf{x}\\) for the \\(A\\) of exercise 2 and \\(\\mathbf{x} = (0, \\; 1, \\; 0)\\)?  
b) What is \\(I\\mathbf{x}\\) for \\(\\mathbf{x} = (7, \\; -3)\\)?  
c) Which one-hot vector returns the embedding of dog from the matrix \\(E\\) of this lesson?

{% solution() %}
a) The vector has 1 in position 2 and 0 in the others, so the result is column 2 of \\(A\\): \\((-1, \\; 3)\\).

b) The identity returns what it received: \\((7, \\; -3)\\).

c) Dog is in column 2, so the vector is \\((0, \\; 1, \\; 0)\\), and the product returns \\((2.6, \\; 6.8)\\).
{% end %}

**5.** In the layer worked out by hand, change the input to \\(\\mathbf{x} = (2, \\; -1)\\). Compute \\(\\mathbf{h}\\) and \\(\\hat{y}\\).

{% solution() %}
\\[
W\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} 1 \\cdot 2 + 2 \\cdot (-1) \\\\ 3 \\cdot 2 + (-1) \\cdot (-1) \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 7 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 7 \\end{bmatrix}
\\]

The ReLU sets the first entry to zero: \\(\\mathbf{h} = (0, \\; 7)\\). The output is \\(\\hat{y} = 1 \\cdot 0 + (-2) \\cdot 7 = -14\\).

The first neuron went dark, and nothing it computed reaches the output.
{% end %}

**6.** A transformer block has two layers in a row. The first takes 768 numbers and returns 3,072, and the second takes 3,072 and returns 768. What is the shape of each weight matrix? How many parameters are there in all, counting the biases?

{% solution() %}
One row per output and one column per input. The first matrix is \\(3{,}072 \\times 768\\), and the second, \\(768 \\times 3{,}072\\). Both have \\(3{,}072 \\cdot 768 = 2{,}359{,}296\\) weights, and the difference is in the biases:

\\[
\\begin{aligned}
\\text{first:}\\quad & 2{,}359{,}296 + 3{,}072 = 2{,}362{,}368 \\\\
\\text{second:}\\quad & 2{,}359{,}296 + 768 = 2{,}360{,}064 \\\\
\\text{total:}\\quad & 4{,}722{,}432
\\end{aligned}
\\]
{% end %}

**7.** A layer with no bias and no activation computes only \\(W\\mathbf{x}\\). What does it return for a zero input? And when the input doubles? Explain why the rent model from lesson 2, \\(\\hat{y} = 25 x\_1 + 300 x\_2 + 200\\), does not fit in a layer like that.

{% solution() %}
For a zero input, every term is zero, and the output is the zero vector. When the input doubles, the output doubles, by the second property of linear functions.

The rent model does neither. For 0 m² and 0 bedrooms it predicts 200. For 60 m² and 2 bedrooms it predicts 2,300, and for twice that, 120 m² and 4 bedrooms, it predicts \\(25 \\cdot 120 + 300 \\cdot 4 + 200 = 4{,}400\\), less than \\(2 \\cdot 2{,}300 = 4{,}600\\). The fixed 200 does not double. It is the bias, which stays outside the matrix.
{% end %}

**8.** The bakery pays $5 per kilogram of flour, $1 per egg and $4 per kilogram of sugar.

a) How much does tomorrow's order cost, with its shopping list of \\((14, \\; 8, \\; 2)\\)?  
b) How much does one tray of bread cost? And one of cake?  
c) Use the costs per tray to recompute the cost of the order \\((4, \\; 2)\\).

{% solution() %}
a) It is the dot product of the prices with the list: \\(5 \\cdot 14 + 1 \\cdot 8 + 4 \\cdot 2 = 70 + 8 + 8 = 86\\) dollars.

b) The dot product of the prices with each column of \\(R\\). Bread: \\(5 \\cdot 3 + 1 \\cdot 1 + 4 \\cdot 0 = 16\\) dollars. Cake: \\(5 \\cdot 1 + 1 \\cdot 2 + 4 \\cdot 1 = 11\\) dollars.

c) \\(16 \\cdot 4 + 11 \\cdot 2 = 64 + 22 = 86\\) dollars, as in item (a).

In item (a) the calculation went through two tables in a row, the recipes and the prices. In item (c) the two had already become one, \\((16, \\; 11)\\), which goes from the order straight to the cost. Joining tables this way is the product of a matrix and a matrix, the subject of the next lesson.
{% end %}
