+++
title = "Matrix times matrix"
description = "Chaining two tables of recipes gives the row-by-column rule. After it come shapes, batches and the cost of the calculations."
date = "2026-12-24"
weight = 17
slug = "matriz-vezes-matriz"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-matrix-matrix"
math = true
toc = true
+++

# Two markets

The bakery from the last lesson buys flour, eggs and sugar at two markets, and the prices are not the same. The numbers are still made up:

| | Flour (kg) | Egg | Sugar (kg) |
|---|---|---|---|
| Market A | $5 | $1 | $4 |
| Market B | $4 | $2 | $5 |

Tomorrow's order is still 4 trays of bread and 2 of cake. To know where to shop, the calculation goes through two tables. The first is the recipe table, the matrix \\(R\\) from lesson 16, which turned that order into the shopping list: 14 kg of flour, 8 eggs and 2 kg of sugar. The second is the price table. The cost at each market is the dot product of its row with the list:

\\[
\\begin{aligned}
\\text{market A:}\\quad & 5 \\cdot 14 + 1 \\cdot 8 + 4 \\cdot 2 = 86 \\\\
\\text{market B:}\\quad & 4 \\cdot 14 + 2 \\cdot 8 + 5 \\cdot 2 = 82
\\end{aligned}
\\]

Market B comes out $4 cheaper. On Friday the order changes to 2 trays of bread and 4 of cake. The list becomes \\((10, \\; 10, \\; 4)\\), and the costs are \\(5 \\cdot 10 + 1 \\cdot 10 + 4 \\cdot 4 = 76\\) at A and \\(4 \\cdot 10 + 2 \\cdot 10 + 5 \\cdot 4 = 80\\) at B. Now A wins.

Every new order repeats the whole route, from the order to the ingredients and from the ingredients to the cost. The shopping list is only a stop along the way. This lesson builds the table that goes straight from the order to the cost. The rule that comes out of it is the product of two matrices, the calculation that connects one layer of a network to the next.

# A table that skips the middle

Put the prices in a matrix \\(P\\), with one market per row, next to the recipe matrix:

\\[
P = \\begin{bmatrix} 5 & 1 & 4 \\\\ 4 & 2 & 5 \\end{bmatrix} \\qquad\\qquad R = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix}
\\]

With the order in the vector \\(\\mathbf{x} = (4, \\; 2)\\), the shopping list is \\(R\\mathbf{x}\\) and the two costs are \\(P(R\\mathbf{x}) = (86, \\; 82)\\), two matrix-vector products in a row.

The direct table needs four numbers: the cost of **one** tray of bread at each market, and of one tray of cake. Start with bread at market A. One tray of bread uses the first column of \\(R\\), which is \\((3, \\; 1, \\; 0)\\). The prices at market A are the first row of \\(P\\), \\((5, \\; 1, \\; 4)\\). The cost is the dot product of the two:

\\[
5 \\cdot 3 + 1 \\cdot 1 + 4 \\cdot 0 = 16
\\]

The other three come out the same way, always a row of \\(P\\) with a column of \\(R\\):

\\[
\\begin{aligned}
\\text{cake at A:}\\quad & 5 \\cdot 1 + 1 \\cdot 2 + 4 \\cdot 1 = 11 \\\\
\\text{bread at B:}\\quad & 4 \\cdot 3 + 2 \\cdot 1 + 5 \\cdot 0 = 14 \\\\
\\text{cake at B:}\\quad & 4 \\cdot 1 + 2 \\cdot 2 + 5 \\cdot 1 = 13
\\end{aligned}
\\]

Arrange the four in a table, with one market per row and one product per column, and the order goes straight to the cost:

\\[
C = \\begin{bmatrix} 16 & 11 \\\\ 14 & 13 \\end{bmatrix} \\qquad\\qquad C\\mathbf{x} = \\begin{bmatrix} 16 \\cdot 4 + 11 \\cdot 2 \\\\ 14 \\cdot 4 + 13 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 86 \\\\ 82 \\end{bmatrix}
\\]

The same $86 and $82. With Friday's order, \\(16 \\cdot 2 + 11 \\cdot 4 = 76\\) and \\(14 \\cdot 2 + 13 \\cdot 4 = 80\\), also the same as before.

The matrix \\(C\\) is the **product** of the matrices \\(P\\) and \\(R\\). It is written with one next to the other:

\\[
PR = \\begin{bmatrix} 5 & 1 & 4 \\\\ 4 & 2 & 5 \\end{bmatrix} \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 16 & 11 \\\\ 14 & 13 \\end{bmatrix}
\\]

The rule that came out of the bakery holds for any two matrices: **the entry in row \\(i\\), column \\(j\\) of the product is the dot product of row \\(i\\) of the first matrix with column \\(j\\) of the second**. Row by column.

Nobody picked this rule out of taste. It exists so that \\((PR)\\mathbf{x}\\) gives the same as \\(P(R\\mathbf{x})\\) for any order, and no other table manages that. The last lesson showed that column \\(j\\) of a matrix is what it returns when input \\(j\\) is 1 and the others are 0. The order \\((1, \\; 0)\\), one tray of bread and nothing else, has to cost \\(P\\) times the bread column. That forces the first column of \\(C\\) to be \\((16, \\; 14)\\).

For any matrices \\(A\\) and \\(B\\), the rule looks like this:

\\[
(AB)\_{ij} = \\sum\_{k=1}^{n} A\_{ik} \\, B\_{kj}
\\]

The \\(i\\) and the \\(j\\) stay put and say which entry is being computed. The \\(k\\) walks along row \\(i\\) of \\(A\\) and down column \\(j\\) of \\(B\\) at the same time, from 1 to \\(n\\), the length of both. In the bakery, \\(k\\) is the ingredient. Each term of the sum is a path that leaves product \\(j\\), goes through ingredient \\(k\\) and arrives at market \\(i\\). Along a path the numbers multiply, and the paths add up. That is the sentence from lesson 12, and lesson 18 shows it is no coincidence.

Pick an entry of the product and see where it comes from:

{{ result_chart(id="linha-coluna", title="A row of the first, a column of the second", description="Interactive figure: the price matrix, the recipe matrix and the product of the two. The entry for market A and bread uses the row (5, 1, 4) of the prices and the column (3, 1, 0) of the recipes: 5 times 3 plus 1 times 1 plus 4 times 0, which is 16. The full product has 16 and 11 in the first row and 14 and 13 in the second.") }}

Each entry uses a whole row of \\(P\\) and a whole column of \\(R\\). Lower the price of flour at market A. Only the row of market A changes in the product, because the row of B never meets that number. With flour at $4, tomorrow's order costs $72 at A, which becomes the cheaper one.

The animation builds the product entry by entry:

{{ lesson_video(name="linha-por-coluna-en", title="Animation: each row of the price matrix meets each column of the recipe matrix, and the product of the two is filled in number by number", caption="A row of the first matrix and a column of the second give one number of the product. With two rows and two columns, there are four meetings: 16, 11, 14 and 13.") }}

## The shape rule

The dot product asks for two lists of the same size. A row of \\(P\\) has 3 numbers, one per ingredient, and so does a column of \\(R\\). That is why the number of columns of the first matrix has to match the number of rows of the second. The result keeps the rows of the first and the columns of the second:

\\[
(m \\times n)(n \\times p) \\rightarrow (m \\times p)
\\]

In the bakery, \\((2 \\times 3)(3 \\times 2) \\rightarrow (2 \\times 2)\\). The two inner numbers meet and disappear, the way the ingredients disappeared from the table \\(C\\). The outer ones stay. The matrix-vector product from the last lesson is the case \\(p = 1\\): a standing vector is a matrix with a single column.

The same rule gives the size of the job. The product has \\(m \\cdot p\\) entries, and each one takes \\(n\\) multiplications. That makes \\(m \\cdot n \\cdot p\\) in all, and in the bakery, \\(2 \\cdot 3 \\cdot 2 = 12\\).

Change the shapes and see when the product exists:

{{ result_chart(id="formatos", title="When the product exists", description="Interactive figure: two matrices drawn as empty grids, with controls for the rows and the columns of each one. With A of shape 2 by 3 and B of shape 3 by 2, the product exists, has shape 2 by 2 and takes 12 multiplications. With 3 columns in A and 2 rows in B, it does not exist.") }}

Give \\(A\\) 3 columns and \\(B\\) 2 rows. The highlighted row is left with one cell that has no partner, and the product does not exist. The outer sizes can be anything: they only decide the shape of the result.

# The order matters

With numbers, \\(3 \\cdot 5 = 5 \\cdot 3\\). With matrices, the swap changes the calculation. The product \\(RP\\) does exist, but it is \\((3 \\times 2)(2 \\times 3) \\rightarrow (3 \\times 3)\\), a table of another shape, which pairs bread with market A and cake with market B and means nothing.

Even with square matrices, where both products have the same shape, the result changes:

\\[
A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\qquad\\qquad B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}
\\]

\\[
\\begin{aligned}
AB &= \\begin{bmatrix} 1 \\cdot 0 + 2 \\cdot 1 & 1 \\cdot 1 + 2 \\cdot 0 \\\\ 0 \\cdot 0 + 1 \\cdot 1 & 0 \\cdot 1 + 1 \\cdot 0 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 0 \\end{bmatrix} \\\\[4pt]
BA &= \\begin{bmatrix} 0 \\cdot 1 + 1 \\cdot 0 & 0 \\cdot 2 + 1 \\cdot 1 \\\\ 1 \\cdot 1 + 0 \\cdot 0 & 1 \\cdot 2 + 0 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\end{aligned}
\\]

The reason shows up once you remember that a matrix is a function. In \\((AB)\\mathbf{x} = A(B\\mathbf{x})\\), the vector goes first through \\(B\\), which is right next to it, and then through \\(A\\). A product of matrices is read from right to left, like the composition from lesson 1, where the function on the right acts first. And doing two things in the opposite order usually gives another result, as anyone who has put on shoes before socks knows.

What you can move are the parentheses:

\\[
(AB)C = A(BC)
\\]

It makes no difference whether you join the two on the left first or the two on the right, as long as the line stays in the same order. You have already used this, because \\((PR)\\mathbf{x} = P(R\\mathbf{x})\\) was the bakery's calculation.

A consequence for networks follows. Two layers with no activation function compute \\(W\_2(W\_1\\mathbf{x})\\), which equals \\((W\_2 W\_1)\\mathbf{x}\\). The two matrices become one, and the two-layer network does the same as a one-layer network. The bias doesn't save it: \\(W\_2(W\_1\\mathbf{x} + \\mathbf{b}\_1) + \\mathbf{b}\_2 = (W\_2 W\_1)\\mathbf{x} + (W\_2\\mathbf{b}\_1 + \\mathbf{b}\_2)\\), which is still one matrix and one bias. It is the stacking of lines from lesson 3, now with matrices, and the activation between the layers is there to prevent that merger.

## The parentheses change the cost

The parentheses do not change the result, but they change the work. Suppose \\(A\\) and \\(B\\) have shape \\(1{,}000 \\times 1{,}000\\) and a vector \\(\\mathbf{v}\\) has 1,000 numbers. There are two ways to compute \\(AB\\mathbf{v}\\):

- in \\((AB)\\mathbf{v}\\), the product \\(AB\\) costs \\(1{,}000 \\cdot 1{,}000 \\cdot 1{,}000\\), 1 billion multiplications, and the vector asks for 1 million more
- in \\(A(B\\mathbf{v})\\), the product \\(B\\mathbf{v}\\) costs 1 million and returns a vector, and \\(A\\) times that vector costs 1 million more

That is 2 million multiplications against more than 1 billion, about 500 times fewer. When there is a vector at the end, it pays to start with it. The backpropagation of lesson 18 makes this choice all the time.

In papers, the cost shows up in a notation like \\(O(n^2 d)\\), read as "of the order of \\(n\\) squared times \\(d\\)". It says how the work grows and ignores the fixed factors. An example you will meet is attention. A text with \\(n\\) words, each with an embedding of \\(d\\) numbers, is an \\(n \\times d\\) matrix. Attention multiplies it by another of shape \\(d \\times n\\), to compare each word with all the others. The result is \\(n \\times n\\) and costs \\(n \\cdot d \\cdot n = n^2 d\\) multiplications. Doubling the text multiplies that cost by 4.

# The transpose

In \\(R\\), each row is an ingredient and each column is a product. Nothing stops you from storing the same numbers lying down, with one product per row:

\\[
R = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\qquad\\rightarrow\\qquad R^{\\top} = \\begin{bmatrix} 3 & 1 & 0 \\\\ 1 & 2 & 1 \\end{bmatrix}
\\]

This is the **transpose** of \\(R\\). It is written \\(R^{\\top}\\). Read it as "R transpose". Column 1 became row 1, column 2 became row 2, and the shape went from \\(3 \\times 2\\) to \\(2 \\times 3\\). In symbols, \\((A^{\\top})\_{ij} = A\_{ji}\\): the two indices trade places.

That is what PyTorch's `Embedding` does with the matrix \\(E\\) from the last lesson. It stores \\(E^{\\top}\\), with one word per row.

A standing vector is an \\(n \\times 1\\) matrix, and its transpose is a row, \\(1 \\times n\\). From this comes a notation that appears in nearly every paper. The product of a row and a column is \\((1 \\times n)(n \\times 1) \\rightarrow (1 \\times 1)\\), a single number. With \\(\\mathbf{a} = (3, \\; 1)\\) and \\(\\mathbf{b} = (4, \\; 2)\\):

\\[
\\mathbf{a}^{\\top}\\mathbf{b} = \\begin{bmatrix} 3 & 1 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} = 3 \\cdot 4 + 1 \\cdot 2 = 14
\\]

It is the dot product from lesson 15 written as a product of matrices: \\(\\mathbf{a}^{\\top}\\mathbf{b} = \\mathbf{a} \\cdot \\mathbf{b}\\).

In the other order the shape is \\((n \\times 1)(1 \\times n) \\rightarrow (n \\times n)\\), and a whole table comes out:

\\[
\\mathbf{a}\\mathbf{b}^{\\top} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} \\begin{bmatrix} 4 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 4 & 3 \\cdot 2 \\\\ 1 \\cdot 4 & 1 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 12 & 6 \\\\ 4 & 2 \\end{bmatrix}
\\]

Each row of \\(\\mathbf{a}\\) and each column of \\(\\mathbf{b}^{\\top}\\) has a single number, so each entry is one multiplication, with no sum. This product of a column by a row is called the outer product, and in NumPy it is `np.outer`. Keep this product in mind. Lesson 18 uses it to build the gradient of a weight matrix.

The transpose of a product reverses the order:

\\[
(AB)^{\\top} = B^{\\top}A^{\\top}
\\]

Check it with the bakery. On one side, \\((PR)^{\\top}\\) is the transpose of \\(C\\). On the other:

\\[
R^{\\top}P^{\\top} = \\begin{bmatrix} 3 & 1 & 0 \\\\ 1 & 2 & 1 \\end{bmatrix} \\begin{bmatrix} 5 & 4 \\\\ 1 & 2 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 16 & 14 \\\\ 11 & 13 \\end{bmatrix}
\\]

The first entry is \\(3 \\cdot 5 + 1 \\cdot 1 + 0 \\cdot 4 = 16\\), the same sum as bread at market A with the factors on swapped sides, and the other three go the same way. The result is \\(C\\) lying down. The shapes were already a warning: \\(P^{\\top}\\) is \\(3 \\times 2\\) and \\(R^{\\top}\\) is \\(2 \\times 3\\), so \\(P^{\\top}R^{\\top}\\) would be \\(3 \\times 3\\), and only \\(R^{\\top}P^{\\top}\\) returns the expected \\(2 \\times 2\\).

# A whole batch at once

In the last lesson the layer received one example at a time, \\(\\mathbf{h} = W\\mathbf{x} + \\mathbf{b}\\). In training, the network receives the whole mini-batch of lesson 10, and the examples arrive in a table \\(X\\) with **one example per row**, like the tables of lesson 5. Three examples for the layer of lesson 16:

\\[
X = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\\\ 0 & 1 \\end{bmatrix} \\qquad\\qquad W = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} \\qquad\\qquad \\mathbf{b} = \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix}
\\]

The output should also have one example per row. But \\(W\\) was built to receive a standing vector, on its right, and in \\(X\\) the examples are lying down. Laying the whole calculation down means transposing it: by the rule for the transpose of a product, \\((W\\mathbf{x})^{\\top} = \\mathbf{x}^{\\top}W^{\\top}\\). The lying example goes on the left and the matrix comes in transposed. For the whole batch:

\\[
H = XW^{\\top} + \\mathbf{b}
\\]

The shapes confirm it: \\((3 \\times 2)(2 \\times 2) \\rightarrow (3 \\times 2)\\), one row per example and one column per neuron. With the numbers:

\\[
XW^{\\top} = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 1 + 2 \\cdot 2 & 1 \\cdot 3 + 2 \\cdot (-1) \\\\ 2 \\cdot 1 + (-1) \\cdot 2 & 2 \\cdot 3 + (-1) \\cdot (-1) \\\\ 0 \\cdot 1 + 1 \\cdot 2 & 0 \\cdot 3 + 1 \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} 5 & 1 \\\\ 0 & 7 \\\\ 2 & -1 \\end{bmatrix}
\\]

The first row, with 5 and 1, is the \\(W\\mathbf{x}\\) that lesson 16 computed for \\(\\mathbf{x} = (1, \\; 2)\\). Each example went through the layer without knowing about the others.

What is left is adding \\(\\mathbf{b}\\). On paper that sum does not even exist, because \\(XW^{\\top}\\) is a \\(3 \\times 2\\) table and \\(\\mathbf{b}\\) is a vector of 2 numbers. What you want is to add \\(\\mathbf{b}\\) to each row:

\\[
\\begin{bmatrix} 5 & 1 \\\\ 0 & 7 \\\\ 2 & -1 \\end{bmatrix} + \\begin{bmatrix} -1 & 0 \\\\ -1 & 0 \\\\ -1 & 0 \\end{bmatrix} = \\begin{bmatrix} 4 & 1 \\\\ -1 & 7 \\\\ 1 & -1 \\end{bmatrix}
\\]

The code makes that copy by itself. The mechanism is called broadcasting.

# The rules of broadcasting

NumPy and PyTorch follow the same rule when a position-by-position operation receives two different shapes:

1. Write the shapes one under the other, lined up on the right.
2. In each position, the sizes must be equal, or one of them must be 1. A size missing on the left counts as 1.
3. Whoever has size 1 is copied until it reaches the other.

In code, the shape of a vector of 2 numbers is written `(2,)`, and that of a table with 3 rows and 2 columns, `(3, 2)`. Three cases you will run into:

**Adding the bias.** In `(3, 2) + (2,)`, on the right there are 2 and 2. On the left the vector is missing a size, which counts as 1 and stretches to 3. The vector is copied into the 3 rows, as in the calculation above.

**One number per row.** To divide each row of a table by its sum, the sums stand up, in shape `(3, 1)`. In `(3, 2) / (3, 1)`, the 1 stretches to 2, and each row is divided by its own number. The softmax of a batch ends like this.

**The silent bug.** A model's predictions come in a vector `(3,)`, and the right answers, in a column `(3, 1)`. In the subtraction, the 1 of the column stretches to 3, and so does the size missing from the vector. The result has shape `(3, 3)`: each prediction minus **each** answer, nine differences where there should be three. No error appears, and the loss comes out wrong.

Pick a case and see what gets copied:

{{ result_chart(id="broadcasting", title="What broadcasting copies", description="Interactive figure: four operations between tables of different shapes, with the copies made by broadcasting drawn fainter. In the sum of a (3, 2) table and the vector (−1, 0), the vector is copied into the three rows. In the subtraction of a (3, 1) column from a (3,) vector, both are copied, and the result has shape (3, 3).") }}

The faded numbers are copies. In the silent bug, both sides are copied, and only the diagonal of the table holds the three differences you wanted. The last button repeats the division with the sums lying down, in a `(3,)` vector. It is the only one of the four cases that raises an error: 2 and 3 are different, and neither is 1.

## Two multiplication signs

NumPy's `*` multiplies position by position, with broadcasting. Between two vectors or two matrices of the same shape, this operation has a name, the **Hadamard product**, and a symbol, \\(\\odot\\). For example, \\((1, \\; 2, \\; 3) \\odot (4, \\; 5, \\; 6) = (1 \\cdot 4, \\; 2 \\cdot 5, \\; 3 \\cdot 6) = (4, \\; 10, \\; 18)\\). There is no row by column and no sum, and the result has the shape of what went in.

The last lesson warned that `R * x` returned a \\(3 \\times 2\\) table instead of the shopping list. Now it is possible to say which one. Broadcasting copies the order \\((4, \\; 2)\\) into each row of \\(R\\), and the table keeps the multiplications before the sum: 12 and 2 in the first row, 4 and 4 in the second, 0 and 2 in the third. Add up each row and the list appears, with 14, 8 and 2. The `@` does the multiplications and the sum.

# In code

In NumPy, `P @ R` returns the bakery's table \\(C\\), and `(P @ R).T`, its transpose. The one worth running is the silent bug, with predictions 2, 4 and 6 and right answers 1, 4 and 7:

```python
import numpy as np

pred = np.array([2.0, 4.0, 6.0])       # shape (3,)
y = np.array([[1.0], [4.0], [7.0]])    # shape (3, 1)
print((pred - y).shape)                # (3, 3)
print(((pred - y) ** 2).mean())        # 8.666666666666666
```

The errors are 1, 0 and −1, and the right MSE is \\(\\frac{1 + 0 + 1}{3} \\approx 0.67\\). The program computed 8.67 without complaining. Before opening the solution, try to fix the last line with this lesson's `.T`.

{% solution() %}
With `.T`, the column lies down and becomes a row, of shape `(1, 3)`, and each prediction meets its own answer. Another way, a very common one, is `y[:, 0]`: all the rows, only column 0. The result is a `(3,)` vector, like `pred`:

```python
print(((pred - y.T) ** 2).mean())      # 0.6666666666666666
print(((pred - y[:, 0]) ** 2).mean())  # 0.6666666666666666
```
{% end %}

Shapes can also have three sizes. A batch of 32 sentences, with 10 words in each and 768 numbers per word, has shape `(32, 10, 768)`, a stack of 32 matrices of shape \\(10 \\times 768\\). The `@` works on the last two sizes and treats the earlier ones as a stack:

```python
import torch

x = torch.randn(32, 10, 768)  # 32 sentences, 10 words, 768 numbers per word
w = torch.randn(64, 768)      # one layer: 768 inputs, 64 neurons
print((x @ w.T).shape)        # torch.Size([32, 10, 64])
```

It is the shape rule, \\((10 \\times 768)(768 \\times 64) \\rightarrow (10 \\times 64)\\), repeated 32 times. Each of the 320 words went through the same matrix.

# Thin matrices: LoRA

Adjusting an already trained model to a new task is called fine-tuning. If a weight matrix \\(W\\) has shape \\(4{,}096 \\times 4{,}096\\), adjusting it means touching \\(4{,}096^2 = 16{,}777{,}216\\) numbers, and a large model has dozens of matrices like that.

The LoRA method, by Hu and colleagues (2022, "LoRA: Low-Rank Adaptation of Large Language Models", ICLR conference), leaves \\(W\\) frozen and trains only a correction, written as the product of two thin matrices:

\\[
W + BA \\qquad\\qquad B \\text{ of shape } d \\times r, \\quad A \\text{ of shape } r \\times d
\\]

By the shape rule, \\((d \\times r)(r \\times d) \\rightarrow (d \\times d)\\). The product has the size of \\(W\\) and can be added to it, but only \\(B\\) and \\(A\\) are trained. In an example count, with \\(d = 4{,}096\\) and \\(r = 8\\), that is \\(2 \\cdot 4{,}096 \\cdot 8 = 65{,}536\\) numbers, 256 times fewer. In the paper, the correction goes into only some of the model's matrices, and the rest stays frozen.

The price is that not every \\(d \\times d\\) matrix can be written as a product like this. With \\(r = 1\\), \\(B\\) is a column, \\(A\\) is a row, and \\(BA\\) is a table like the one for \\(\\mathbf{a}\\mathbf{b}^{\\top}\\) earlier, where the first row, with 12 and 6, is 3 times the second, with 4 and 2. LoRA's bet is that the correction the new task needs fits in that tight shape. In the paper's experiments, small values of \\(r\\) matched full fine-tuning, and in some cases beat it.

# Where people stumble

The most common mistake is treating the product of matrices like the product of numbers and swapping the order. \\(AB\\) and \\(BA\\) are different calculations, and often only one of them exists. When in doubt, write the shapes side by side and check that the inner ones match.

The second is reading the product from left to right. In \\(AB\\mathbf{x}\\), the one that acts first is \\(B\\), which sits next to the vector.

The third is mixing up the two multiplication signs. In code, `A * B` is position by position and `A @ B` is row by column. With square matrices both run without error and give different results.

The last one is trusting broadcasting without looking at the shapes. A vector `(n,)` and a column `(n, 1)` look like the same thing and combine into a table `(n, n)`. Printing the shape of the result before taking a mean catches this bug on the spot.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(AB\\) | entry \\(ij\\) is row \\(i\\) of \\(A\\) with column \\(j\\) of \\(B\\); as a function, first \\(B\\), then \\(A\\) |
| \\((m \\times n)(n \\times p) \\rightarrow (m \\times p)\\) | the inner sizes match and disappear; it costs \\(m \\cdot n \\cdot p\\) multiplications |
| \\(AB \\neq BA\\), \\((AB)C = A(BC)\\) | the order matters, the parentheses do not |
| \\(A^{\\top}\\), transpose | rows become columns: \\((A^{\\top})\_{ij} = A\_{ji}\\) |
| \\(\\mathbf{a}^{\\top}\\mathbf{b}\\) | the dot product, written as a row times a column |
| \\((AB)^{\\top} = B^{\\top}A^{\\top}\\) | transposing a product reverses the order |
| \\(H = XW^{\\top} + \\mathbf{b}\\) | the layer for a batch, with one example per row of \\(X\\) |
| broadcasting | automatic copying of whoever has size 1, with the shapes lined up on the right |
| \\(A \\odot B\\) | position-by-position product, the `*` of the code |
| \\(O(n^2 d)\\) | the cost grows like \\(n^2 d\\) |

# Exercises

**1.** Compute \\(AB\\) and \\(BA\\) for the matrices below.

\\[
A = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix} \\qquad\\qquad B = \\begin{bmatrix} 1 & 4 \\\\ -1 & 2 \\end{bmatrix}
\\]

{% solution() %}
\\[
\\begin{aligned}
AB &= \\begin{bmatrix} 2 \\cdot 1 + 0 \\cdot (-1) & 2 \\cdot 4 + 0 \\cdot 2 \\\\ 1 \\cdot 1 + 3 \\cdot (-1) & 1 \\cdot 4 + 3 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 2 & 8 \\\\ -2 & 10 \\end{bmatrix} \\\\[4pt]
BA &= \\begin{bmatrix} 1 \\cdot 2 + 4 \\cdot 1 & 1 \\cdot 0 + 4 \\cdot 3 \\\\ (-1) \\cdot 2 + 2 \\cdot 1 & (-1) \\cdot 0 + 2 \\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 6 & 12 \\\\ 0 & 6 \\end{bmatrix}
\\end{aligned}
\\]

Both exist, have the same shape and are different.
{% end %}

**2.** Say whether each product exists and, if it does, what the shape of the result is.

a) \\((2 \\times 3)(3 \\times 4)\\)  
b) \\((3 \\times 4)(2 \\times 3)\\)  
c) \\((4 \\times 1)(1 \\times 4)\\)  
d) \\((1 \\times 4)(4 \\times 1)\\)

{% solution() %}
a) It exists, \\(2 \\times 4\\). That is \\(2 \\cdot 3 \\cdot 4 = 24\\) multiplications.

b) It does not exist: the first has 4 columns and the second has 2 rows. These are the matrices of item (a) in swapped order.

c) It exists, \\(4 \\times 4\\). It is a column times a row, like \\(\\mathbf{a}\\mathbf{b}^{\\top}\\).

d) It exists, \\(1 \\times 1\\). It is a row times a column, a dot product.
{% end %}

**3.** The bakery starts making cookies. One tray uses 2 kg of flour, 1 egg and 1 kg of sugar.

a) Which of the matrices, \\(P\\) or \\(R\\), gains a column? What is the new shape of \\(PR\\)?  
b) Compute the new column of \\(PR\\).  
c) How much does the order of 4 trays of bread, 2 of cake and 3 of cookies cost at each market?

{% solution() %}
a) The recipe matrix. \\(R\\) becomes \\(3 \\times 3\\), and the product, \\((2 \\times 3)(3 \\times 3) \\rightarrow (2 \\times 3)\\). The prices do not change.

b) Each row of \\(P\\) with the cookie column, \\((2, \\; 1, \\; 1)\\). At market A, \\(5 \\cdot 2 + 1 \\cdot 1 + 4 \\cdot 1 = 15\\). At B, \\(4 \\cdot 2 + 2 \\cdot 1 + 5 \\cdot 1 = 15\\).

c) The $86 and $82 from before, plus 3 trays of cookies at $15: $131 at market A and $127 at B.
{% end %}

**4.** For \\(\\mathbf{u} = (1, \\; 2)\\) and \\(\\mathbf{v} = (3, \\; 4)\\), compute \\(\\mathbf{u}^{\\top}\\mathbf{v}\\) and \\(\\mathbf{u}\\mathbf{v}^{\\top}\\). Then write the transpose of the matrix \\(AB\\) from exercise 1.

{% solution() %}
The first is a number and the second is a table:

\\[
\\mathbf{u}^{\\top}\\mathbf{v} = 1 \\cdot 3 + 2 \\cdot 4 = 11 \\qquad\\qquad \\mathbf{u}\\mathbf{v}^{\\top} = \\begin{bmatrix} 1 \\cdot 3 & 1 \\cdot 4 \\\\ 2 \\cdot 3 & 2 \\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 6 & 8 \\end{bmatrix}
\\]

In the transpose of \\(AB\\), the 8 and the −2 trade places, and the diagonal stays where it was: the first row is \\((2, \\; -2)\\) and the second, \\((8, \\; 10)\\).
{% end %}

**5.** Pass a batch of two examples through the network of lesson 16, with \\(W\\) and \\(\\mathbf{b}\\) from this lesson and \\(\\mathbf{v} = (1, \\; -2)\\). Compute \\(H = \\text{ReLU}(XW^{\\top} + \\mathbf{b})\\) and then the two predictions, \\(H\\mathbf{v}\\).

\\[
X = \\begin{bmatrix} 3 & 0 \\\\ -1 & 1 \\end{bmatrix}
\\]

{% solution() %}
\\[
XW^{\\top} = \\begin{bmatrix} 3 & 0 \\\\ -1 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 1 + 0 \\cdot 2 & 3 \\cdot 3 + 0 \\cdot (-1) \\\\ (-1) \\cdot 1 + 1 \\cdot 2 & (-1) \\cdot 3 + 1 \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} 3 & 9 \\\\ 1 & -4 \\end{bmatrix}
\\]

Adding \\((-1, \\; 0)\\) to each row and applying the ReLU:

\\[
\\begin{bmatrix} 2 & 9 \\\\ 0 & -4 \\end{bmatrix} \\quad\\rightarrow\\quad H = \\begin{bmatrix} 2 & 9 \\\\ 0 & 0 \\end{bmatrix}
\\]

The product \\(H\\mathbf{v}\\) has shape \\((2 \\times 2)(2 \\times 1) \\rightarrow (2 \\times 1)\\), one prediction per example: \\(2 \\cdot 1 + 9 \\cdot (-2) = -16\\) and \\(0 \\cdot 1 + 0 \\cdot (-2) = 0\\).
{% end %}

**6.** Give the shape of the result, or say that the operation raises an error.

a) `(4, 3) + (3,)`  
b) `(4, 3) + (4,)`  
c) `(4, 1) * (1, 3)`  
d) `(5,) - (5, 1)`  
e) `(32, 10, 768) + (768,)`

{% solution() %}
a) `(4, 3)`. The vector is copied into the 4 rows.

b) Error. Lined up on the right, the sizes are 3 and 4, and neither is 1. With the vector standing up, in shape `(4, 1)`, the sum works and puts one number in each row.

c) `(4, 3)`. The column is copied 3 times sideways, and the row, 4 times downward.

d) `(5, 5)`. It is the silent bug, with 25 differences in place of 5.

e) `(32, 10, 768)`. The vector is added to each of the 320 words.
{% end %}

**7.** \\(A\\) has shape \\(10 \\times 1{,}000\\), \\(B\\) has shape \\(1{,}000 \\times 1{,}000\\) and \\(\\mathbf{v}\\) has 1,000 numbers. How many multiplications do \\((AB)\\mathbf{v}\\) and \\(A(B\\mathbf{v})\\) take?

{% solution() %}
In \\((AB)\\mathbf{v}\\), the product \\(AB\\) costs \\(10 \\cdot 1{,}000 \\cdot 1{,}000 = 10{,}000{,}000\\) and returns a \\(10 \\times 1{,}000\\) matrix. Multiplying it by the vector costs \\(10 \\cdot 1{,}000 = 10{,}000\\) more, and the total is 10,010,000. In \\(A(B\\mathbf{v})\\), the product \\(B\\mathbf{v}\\) costs \\(1{,}000 \\cdot 1{,}000 = 1{,}000{,}000\\), and \\(A\\) times the vector that comes out costs 10,000 more. The total is 1,010,000, almost 10 times fewer.
{% end %}

**8.** A network has two layers with no bias: \\(W\_1\\) is the matrix \\(W\\) of this lesson and \\(W\_2 = \\begin{bmatrix} 1 & -2 \\end{bmatrix}\\).

a) Compute \\(W\_2 W\_1\\).  
b) For \\(\\mathbf{x} = (-1, \\; 1)\\), compute \\(W\_2(W\_1\\mathbf{x})\\) and \\((W\_2 W\_1)\\mathbf{x}\\).  
c) Put a ReLU between the two layers and redo the calculation with the same \\(\\mathbf{x}\\).

{% solution() %}
a) The shape is \\((1 \\times 2)(2 \\times 2) \\rightarrow (1 \\times 2)\\):

\\[
W\_2 W\_1 = \\begin{bmatrix} 1 & -2 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 1 + (-2) \\cdot 3 & 1 \\cdot 2 + (-2) \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} -5 & 4 \\end{bmatrix}
\\]

b) Through the first layer, \\(W\_1\\mathbf{x} = (1 \\cdot (-1) + 2 \\cdot 1, \\; 3 \\cdot (-1) + (-1) \\cdot 1) = (1, \\; -4)\\). Through the second, \\(1 \\cdot 1 + (-2) \\cdot (-4) = 9\\). With the single matrix, \\((-5) \\cdot (-1) + 4 \\cdot 1 = 9\\). The two layers were one all along.

c) The ReLU turns \\((1, \\; -4)\\) into \\((1, \\; 0)\\), and the second layer returns \\(1 \\cdot 1 + (-2) \\cdot 0 = 1\\), far from the 9 of the single matrix. With the ReLU in the middle, the two layers do not merge.

In the next lesson the chain rule joins layers with this same product: the rates of change of each layer form a matrix, and those of two layers in a row are the product of the two.
{% end %}
