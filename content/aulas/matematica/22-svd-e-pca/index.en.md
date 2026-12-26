+++
title = "SVD and PCA"
description = "Every matrix is a turn, a stretch and another turn. Keeping only the big stretches compresses images, summarizes data and makes fine-tuning cheaper."
date = "2026-12-24"
weight = 22
slug = "svd-e-pca"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-svd"
math = true
toc = true
+++

# A table of ratings

Four people rated three movies:

| | Movie 1 | Movie 2 | Movie 3 |
|---|---|---|---|
| Ana | 6 | 2 | 4 |
| Bia | 3 | 1 | 2 |
| Caio | 9 | 3 | 6 |
| Davi | 6 | 2 | 4 |

That is 12 numbers, but look at the rows. Bia's is \\((3, \\; 1, \\; 2)\\). Ana's is twice that, Caio's is three times that, and Davi's is twice again. The whole table fits in one column and one row:

\\[
\\begin{bmatrix} 2 \\\\ 1 \\\\ 3 \\\\ 2 \\end{bmatrix} \\begin{bmatrix} 3 & 1 & 2 \\end{bmatrix} = \\begin{bmatrix} 6 & 2 & 4 \\\\ 3 & 1 & 2 \\\\ 9 & 3 & 6 \\\\ 6 & 2 & 4 \\end{bmatrix}
\\]

This is the column-times-row product from lesson 17. The row says how much action each movie has, let's say, and the column says how much each person likes action. Seven numbers did the work of twelve.

No real table is this tidy, but many come close. A thousand people and five hundred movies make 500,000 ratings. If half a dozen tastes explain nearly all of it, then 6 columns of a thousand numbers and 6 rows of five hundred are enough: 9,000 numbers. This lesson shows the calculation that finds those tastes on its own, in order of importance, in any table. It is called the SVD. The same calculation compresses images, sums up data in a plot and sits behind the LoRA of lesson 17.

# A circle becomes an ellipse

The last lesson showed that symmetric matrices, seen from the right axes, only stretch, and that \\(A = Q\\Lambda Q^{\\top}\\). Most matrices are not symmetric, and many are not even square, like the table of ratings. Even so, every matrix does something similar. To see it, take the matrix from the last exercise of lesson 21:

\\[
A = \\begin{bmatrix} 3 & 0 \\\\ 4 & 5 \\end{bmatrix}
\\]

Apply \\(A\\) to every arrow of length 1. Their tips form a circle, and the tips of the outputs form an ellipse, which is a stretched, tilted circle. In the figure, \\(\\mathbf{v}\\) and \\(\\mathbf{w}\\) are two perpendicular input arrows. At 0°, \\(\\mathbf{v} = (1, \\; 0)\\) goes to \\((3, \\; 4)\\) and \\(\\mathbf{w} = (0, \\; 1)\\) goes to \\((0, \\; 5)\\). The inputs were 90° apart, and the outputs are 36.9° apart. Now turn the inputs to 45°.

{{ result_chart(id="circulo-elipse", title="The circle and the ellipse", description="Interactive figure: the circle of arrows of length 1 and the ellipse of the outputs of the matrix with rows (3, 0) and (4, 5). Two perpendicular inputs, v and w, turn with a control. At 0 degrees, the outputs (3, 4) and (0, 5) have length 5 and are 36.9 degrees apart. At 45 degrees, the outputs have lengths 6.71 and 2.24 and are perpendicular: they are the axes of the ellipse.") }}

At 45°, three things happen at once: \\(A\\mathbf{v}\\) is as long as it can get, \\(A\\mathbf{w}\\) is as short as it can get, and the two outputs are perpendicular. They are the axes of the ellipse. You can check with whole numbers, using longer arrows along the same directions:

\\[
A \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 1 + 0 \\cdot 1 \\\\ 4 \\cdot 1 + 5 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 9 \\end{bmatrix}
\\qquad\\qquad
A \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} -3 + 0 \\\\ -4 + 5 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}
\\]

The inputs are perpendicular, because \\(1 \\cdot (-1) + 1 \\cdot 1 = 0\\). So are the outputs: \\(3 \\cdot (-3) + 9 \\cdot 1 = 0\\). That leaves the lengths. The arrow \\((1, \\; 1)\\) has norm \\(\\sqrt{2}\\), and the output \\((3, \\; 9)\\) has norm \\(\\sqrt{9 + 81} = \\sqrt{90}\\). The other output, \\((-3, \\; 1)\\), has norm \\(\\sqrt{10}\\). The stretch factors are

\\[
\\frac{\\sqrt{90}}{\\sqrt{2}} = \\sqrt{45} = 3\\sqrt{5} \\approx 6.71
\\qquad\\qquad
\\frac{\\sqrt{10}}{\\sqrt{2}} = \\sqrt{5} \\approx 2.24
\\]

## The names

Divide each arrow by its norm, and you are left with four unit vectors and two factors:

\\[
\\mathbf{v}\_1 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}
\\quad
\\mathbf{v}\_2 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}
\\quad
\\mathbf{u}\_1 = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}
\\quad
\\mathbf{u}\_2 = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}
\\quad
\\sigma\_1 = 3\\sqrt{5}
\\quad
\\sigma\_2 = \\sqrt{5}
\\]

\\[
A\\mathbf{v}\_1 = \\sigma\_1 \\mathbf{u}\_1 \\qquad\\qquad A\\mathbf{v}\_2 = \\sigma\_2 \\mathbf{u}\_2
\\]

The factors \\(\\sigma\\) (the Greek letter sigma) are the **singular values** of \\(A\\). They are never negative and always come from largest to smallest. The \\(\\mathbf{v}\\) are the **right singular vectors**, and the \\(\\mathbf{u}\\) are the **left singular vectors**. Compare with \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\) from the last lesson. For an eigenvector, the output stays on the line of the input. Here the output may point somewhere else, and what is asked is something different: perpendicular inputs that give perpendicular outputs. \\(\\sigma\_1\\) is the largest stretch the matrix gives to any arrow. It answers the question lesson 21 left open: in a chain of different matrices, each one stretches by at most its own \\(\\sigma\_1\\), so the whole product stretches by at most the product of them.

## Turn, stretch, turn

Put the \\(\\mathbf{v}\\) as the columns of a matrix \\(V\\), the \\(\\mathbf{u}\\) as the columns of \\(U\\), and the \\(\\sigma\\) on the diagonal of \\(\\Sigma\\):

\\[
V = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & -1 \\\\ 1 & 1 \\end{bmatrix}
\\qquad
\\Sigma = \\begin{bmatrix} 3\\sqrt{5} & 0 \\\\ 0 & \\sqrt{5} \\end{bmatrix}
\\qquad
U = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} 1 & -3 \\\\ 3 & 1 \\end{bmatrix}
\\]

Together, the two equalities above say that \\(AV = U\\Sigma\\): each column of \\(V\\) goes in, and out comes the column of \\(U\\) multiplied by its \\(\\sigma\\). Since \\(V\\) is orthogonal, its transpose undoes what it does, \\(VV^{\\top} = I\\) (lesson 20). Multiply both sides by \\(V^{\\top}\\), on the right:

\\[
A = U \\Sigma V^{\\top}
\\]

Read it as "A equals U sigma V transpose". This is the **singular value decomposition**, or **SVD**. The \\(\\Sigma\\) here is a diagonal matrix, and not the summation sign of lesson 5.

From right to left, it is three moves. \\(V^{\\top}\\) turns the plane 45° clockwise, which lays \\(\\mathbf{v}\_1\\) on \\((1, \\; 0)\\) and \\(\\mathbf{v}\_2\\) on \\((0, \\; 1)\\). \\(\\Sigma\\) stretches 6.71 times horizontally and 2.24 times vertically. \\(U\\) turns 71.6° counterclockwise and takes \\((1, \\; 0)\\) to \\(\\mathbf{u}\_1\\). They are not always two pure turns. \\(U\\) and \\(V\\) are orthogonal, and an orthogonal matrix can also mirror (lesson 20). When the determinant of \\(A\\) is negative, one of the two moves includes a mirroring.

{{ lesson_video(name="circulo-em-elipse-en", title="Animation: turn, stretch, turn", caption="The circle of arrows of length 1 goes through the three moves of the matrix A: the turn of V transpose, the stretch of Σ and the turn of U.") }}

# Where the numbers come from

I pulled \\((1, \\; 1)\\) out of a hat. To find it without the figure, start from the length of the output. The squared norm is the dot product of the vector with itself, and the transpose of a product reverses the order (lesson 17):

\\[
\\lVert A\\mathbf{v} \\rVert^2 = (A\\mathbf{v})^{\\top}(A\\mathbf{v}) = \\mathbf{v}^{\\top} A^{\\top} A \\, \\mathbf{v}
\\]

So the matrix in charge of lengths is \\(A^{\\top}A\\):

\\[
A^{\\top}A = \\begin{bmatrix} 3 & 4 \\\\ 0 & 5 \\end{bmatrix} \\begin{bmatrix} 3 & 0 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 3 \\cdot 3 + 4 \\cdot 4 & 3 \\cdot 0 + 4 \\cdot 5 \\\\ 0 \\cdot 3 + 5 \\cdot 4 & 0 \\cdot 0 + 5 \\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 25 & 20 \\\\ 20 & 25 \\end{bmatrix}
\\]

It is symmetric, and that holds for any \\(A\\). By lesson 21, it has perpendicular eigenvectors. The eigenvalues come from \\(\\det(A^{\\top}A - \\lambda I) = 0\\):

\\[
\\begin{aligned}
(25 - \\lambda)^2 - 20 \\cdot 20 &= 0 \\\\
(25 - \\lambda)^2 &= 400 && \\text{moved the 400 to the other side} \\\\
25 - \\lambda &= 20 \\;\\text{ or }\\; 25 - \\lambda = -20 && \\text{two numbers have square 400} \\\\
\\lambda &= 5 \\;\\text{ or }\\; \\lambda = 45
\\end{aligned}
\\]

The eigenvectors are the ones from the figure. For \\((1, \\; 1)\\), the matrix returns \\((25 + 20, \\; 20 + 25) = (45, \\; 45)\\), which is 45 times the input. For \\((-1, \\; 1)\\), it returns \\((-25 + 20, \\; -20 + 25) = (-5, \\; 5)\\), which is 5 times the input.

It remains to see why the eigenvectors of \\(A^{\\top}A\\) do the job. If \\(A^{\\top}A\\mathbf{v} = \\lambda\\mathbf{v}\\) and \\(\\mathbf{v}\\) has norm 1, then

\\[
\\lVert A\\mathbf{v} \\rVert^2 = \\mathbf{v}^{\\top}(A^{\\top}A\\mathbf{v}) = \\mathbf{v}^{\\top}(\\lambda\\mathbf{v}) = \\lambda \\, \\mathbf{v}^{\\top}\\mathbf{v} = \\lambda
\\]

The squared stretch is the eigenvalue: \\(\\sigma\_1 = \\sqrt{45} = 3\\sqrt{5}\\) and \\(\\sigma\_2 = \\sqrt{5}\\). The same calculation, with one eigenvector on each side, shows that the outputs are perpendicular:

\\[
(A\\mathbf{v}\_1)^{\\top}(A\\mathbf{v}\_2) = \\mathbf{v}\_1^{\\top}(A^{\\top}A\\mathbf{v}\_2) = 5 \\, \\mathbf{v}\_1^{\\top}\\mathbf{v}\_2 = 0
\\]

The \\(\\mathbf{u}\\) come last, from \\(\\mathbf{u} = A\\mathbf{v} / \\sigma\\):

\\[
\\mathbf{u}\_1 = \\frac{1}{3\\sqrt{5}} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 3 \\\\ 9 \\end{bmatrix} = \\frac{1}{3\\sqrt{10}} \\begin{bmatrix} 3 \\\\ 9 \\end{bmatrix} = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}
\\qquad
\\mathbf{u}\_2 = \\frac{1}{\\sqrt{5}} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix} = \\frac{1}{\\sqrt{10}} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}
\\]

The whole recipe has four steps: build \\(A^{\\top}A\\); find its eigenvalues and unit eigenvectors, from largest to smallest; take the square root of the eigenvalues; compute \\(\\mathbf{u} = A\\mathbf{v}/\\sigma\\) for each \\(\\sigma\\) different from zero. It does not ask \\(A\\) to be square. For the table of ratings, of shape \\(4 \\times 3\\), \\(A^{\\top}A\\) is \\(3 \\times 3\\), the \\(\\mathbf{v}\\) have one number per movie and the \\(\\mathbf{u}\\) have one per person. The number of singular values different from zero is the rank from lesson 20. In the table of ratings, just one.

# A sum of pieces

Written out, the product \\(U\\Sigma V^{\\top}\\) is a sum with one term for each singular value:

\\[
A = \\sigma\_1 \\mathbf{u}\_1 \\mathbf{v}\_1^{\\top} + \\sigma\_2 \\mathbf{u}\_2 \\mathbf{v}\_2^{\\top}
\\]

Each term is a column times a row, like the table of ratings, multiplied by a number. I will call it a piece. The first one:

\\[
\\sigma\_1 \\mathbf{u}\_1 \\mathbf{v}\_1^{\\top} = 3\\sqrt{5} \\cdot \\frac{1}{\\sqrt{10}} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\end{bmatrix} = \\frac{3}{2} \\begin{bmatrix} 1 & 1 \\\\ 3 & 3 \\end{bmatrix} = \\begin{bmatrix} 1.5 & 1.5 \\\\ 4.5 & 4.5 \\end{bmatrix}
\\]

The numbers in front combine because \\(\\sqrt{10} \\cdot \\sqrt{2} = \\sqrt{20} = 2\\sqrt{5}\\), and \\(3\\sqrt{5}\\) divided by \\(2\\sqrt{5}\\) is \\(3/2\\). The second, in the same way, ends up with \\(\\sqrt{5}\\) divided by \\(2\\sqrt{5}\\), which is \\(1/2\\):

\\[
\\sigma\_2 \\mathbf{u}\_2 \\mathbf{v}\_2^{\\top} = \\frac{1}{2} \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix} \\begin{bmatrix} -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1.5 & -1.5 \\\\ -0.5 & 0.5 \\end{bmatrix}
\\]

Add the two, entry by entry: \\(1.5 + 1.5 = 3\\), \\(1.5 - 1.5 = 0\\), \\(4.5 - 0.5 = 4\\) and \\(4.5 + 0.5 = 5\\). The matrix \\(A\\) is back, and the decomposition checks out.

## Throwing away the small piece

Now keep only the first piece and call it \\(A\_1\\). What is missing is the second. Measure the error as in lessons 5 and 11, by the sum of the squared differences:

\\[
1.5^2 + (-1.5)^2 + (-0.5)^2 + 0.5^2 = 2.25 + 2.25 + 0.25 + 0.25 = 5
\\]

That is \\(\\sigma\_2^2\\). And the sum of the squares of the entries of \\(A\\) is \\(9 + 0 + 16 + 25 = 50\\), which is \\(\\sigma\_1^2 + \\sigma\_2^2 = 45 + 5\\). The first piece alone carries 45 of the 50, or 90%.

No other matrix of rank 1 gets closer to \\(A\\) than \\(A\_1\\). The general result is due to Eckart and Young (1936, "The approximation of one matrix by another of lower rank", in the journal Psychometrika), and I state it without proof: among all matrices of rank up to \\(k\\), the one with the smallest squared error is the sum of the \\(k\\) largest pieces of the SVD, and the error is the sum of the discarded \\(\\sigma^2\\).

That turns into saved space. An \\(m \\times n\\) table has \\(m \\cdot n\\) numbers. Each piece costs a column of \\(m\\) numbers, a row of \\(n\\) and one \\(\\sigma\\). With \\(k\\) pieces, that is \\(k(m + n + 1)\\). (You can fold the \\(\\sigma\\) into the column, as in the table of ratings, and save one number per piece.) The figure does the count with a drawing of \\(24 \\times 24\\) little squares, 576 numbers between 0 and 1.

{{ result_chart(id="compressao", title="A drawing in a few pieces", description="Interactive figure: a face drawn on 24 by 24 little squares and, next to it, the sum of the k largest pieces of its SVD, with k from 1 to 10. Each piece costs 49 numbers. With 1 piece there is only a blur. With 3 pieces, 147 numbers instead of 576, the face is already recognizable and 96.2% of the sum of squares is kept. With 10 pieces the drawing is back in full.") }}

With \\(k = 3\\), that is \\(3 \\cdot 49 = 147\\) numbers, a quarter of the original, and the face is already recognizable. With 10 pieces the drawing is back in full, because its rank is 10. On a drawing this small the saving is modest. On a photo of \\(1{,}000 \\times 1{,}000\\) pixels, 50 pieces cost \\(50 \\cdot 2{,}001 = 100{,}050\\) numbers instead of 1,000,000.

In NumPy, the function is `np.linalg.svd`:

```python
import numpy as np

A = np.array([[3.0, 0.0], [4.0, 5.0]])
U, s, Vt = np.linalg.svd(A)
print(s.round(3))                     # singular values, largest first
print(Vt[0].round(3))                 # v1, the first row of V transposed
print(U[:, 0].round(3))               # u1, the first column of U
piece = s[0] * np.outer(U[:, 0], Vt[0])
print(piece.round(3))                 # the largest piece
```

```
[6.708 2.236]
[-0.707 -0.707]
[-0.316 -0.949]
[[1.5 1.5]
 [4.5 4.5]]
```

Two surprises. The function returns \\(V^{\\top}\\) already transposed, with the \\(\\mathbf{v}\\) in the rows. And the signs came out flipped: it printed \\(-\\mathbf{v}\_1\\) and \\(-\\mathbf{u}\_1\\). Nothing is wrong. Flipping the sign of both at once gives the same piece, and the library picks one of the two ways.

# The direction in which the data spread the most

Five students took two exams, graded from 0 to 10:

| Student | Exam 1 | Exam 2 |
|---|---|---|
| 1 | 8 | 5 |
| 2 | 6 | 7 |
| 3 | 4 | 1 |
| 4 | 2 | 3 |
| 5 | 5 | 4 |

If I have to describe each student with a single number, which number loses the least information? The answer uses the SVD, in three steps.

**Center.** The mean of exam 1 is 5 and the mean of exam 2 is 4. Subtract from each column its mean. What is left is how far each student landed above or below the class:

\\[
X = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\\\ -1 & -3 \\\\ -3 & -1 \\\\ 0 & 0 \\end{bmatrix}
\\]

**Measure the spread along a direction.** Pick a line through the origin, along a unit vector \\(\\mathbf{d}\\). The shadow of a point \\(\\mathbf{x}\\) on that line, the projection from lesson 15, is the number \\(\\mathbf{x} \\cdot \\mathbf{d}\\). I will call the sum of the squared shadows the **spread** along that direction. Horizontally, \\(\\mathbf{d} = (1, \\; 0)\\), the shadows are the centered scores of exam 1:

\\[
3^2 + 1^2 + (-1)^2 + (-3)^2 + 0^2 = 20
\\]

Along the diagonal, \\(\\mathbf{d} = \\frac{1}{\\sqrt{2}}(1, \\; 1)\\), the shadow of student 1 is \\((3 + 1)/\\sqrt{2} = 4/\\sqrt{2}\\), whose square is 8. The shadows of students 2, 3 and 4 have the same square, and that of student 5 is zero. The spread is \\(8 + 8 + 8 + 8 = 32\\). In the figure, turn the line and watch.

{{ result_chart(id="pca", title="Turn the line and measure the spread", description="Interactive figure: the scores of five students on two exams, the mean (5, 4) and a line that turns around it. The shadows of the points on the line show up as marks. With the line horizontal, the spread is 20 out of 40. At 45 degrees it is 32 out of 40, the maximum. At 135 degrees it is 8, the minimum.") }}

**Find the best direction without trying them all.** The five shadows, together, are the vector \\(X\\mathbf{d}\\), and the spread is \\(\\lVert X\\mathbf{d} \\rVert^2\\). It is the calculation from "Where the numbers come from": the matrix in charge is \\(X^{\\top}X\\).

\\[
X^{\\top}X = \\begin{bmatrix} 9 + 1 + 1 + 9 + 0 & 3 + 3 + 3 + 3 + 0 \\\\ 3 + 3 + 3 + 3 + 0 & 1 + 9 + 9 + 1 + 0 \\end{bmatrix} = \\begin{bmatrix} 20 & 12 \\\\ 12 & 20 \\end{bmatrix}
\\]

From \\((20 - \\lambda)^2 = 144\\) come \\(\\lambda = 32\\), with \\(\\mathbf{v}\_1 = \\frac{1}{\\sqrt{2}}(1, \\; 1)\\), and \\(\\lambda = 8\\), with \\(\\mathbf{v}\_2 = \\frac{1}{\\sqrt{2}}(-1, \\; 1)\\). Any unit direction is a mix \\(\\mathbf{d} = a\\mathbf{v}\_1 + b\\mathbf{v}\_2\\) with \\(a^2 + b^2 = 1\\), by Pythagoras. The spread along it is

\\[
\\begin{aligned}
\\lVert X\\mathbf{d} \\rVert^2 &= (aX\\mathbf{v}\_1 + bX\\mathbf{v}\_2) \\cdot (aX\\mathbf{v}\_1 + bX\\mathbf{v}\_2) \\\\
&= a^2 \\lVert X\\mathbf{v}\_1 \\rVert^2 + 2ab \\, (X\\mathbf{v}\_1) \\cdot (X\\mathbf{v}\_2) + b^2 \\lVert X\\mathbf{v}\_2 \\rVert^2 && \\text{expanded the product} \\\\
&= 32a^2 + 0 + 8b^2 && \\text{the outputs are perpendicular}
\\end{aligned}
\\]

With \\(a^2 + b^2 = 1\\), you can swap \\(b^2\\) for \\(1 - a^2\\): \\(32a^2 + 8(1 - a^2) = 8 + 24a^2\\). The largest possible value is 32, when \\(a = 1\\) and \\(b = 0\\). The direction of largest spread is \\(\\mathbf{v}\_1\\), the first right singular vector of the centered table. It is the **first principal component**. The second is \\(\\mathbf{v}\_2\\), perpendicular to the first, and it gets the 8 that are left.

The total is 40, whichever way you measure it: \\(20 + 20\\) on the axes of the exams, \\(32 + 8\\) on the new axes. The **explained fraction** of the first component is \\(32/40 = 80\\%\\). The number that sums up each student is their shadow on \\(\\mathbf{v}\_1\\), the sum of the two centered scores divided by \\(\\sqrt{2}\\). For students 1 and 2 it is 2.83, for students 3 and 4 it is −2.83, and for student 5 it is zero. It is an overall grade. What got lost is the difference between the exams, which told student 1 apart from student 2.

This technique is **principal component analysis**, or **PCA**. It goes back to Pearson (1901, "On lines and planes of closest fit to systems of points in space", in the journal Philosophical Magazine). In code, it is the SVD of the centered table:

```python
import numpy as np

scores = np.array([[8, 5], [6, 7], [4, 1], [2, 3], [5, 4]], dtype=float)
X = scores - scores.mean(axis=0)      # subtract the mean of each column
U, s, Vt = np.linalg.svd(X)
print(Vt[0].round(3))                 # first principal component
print(s**2)                           # spread along each component
print((X @ Vt[0]).round(2))           # each student as one number
```

```
[-0.707 -0.707]
[32.  8.]
[-2.83 -2.83  2.83  2.83  0.  ]
```

The sign came out flipped again, and in this output the students above the mean get a negative number. The spread divided by the number of points has a name of its own, variance, and it is the subject of lesson 25. There, \\(X^{\\top}X\\) divided by the number of points gets a name too: the covariance matrix. A warning about notation: there, \\(\\sigma\\) becomes the standard deviation and \\(\\Sigma\\) the covariance matrix. They are the letters of this lesson with another meaning.

# Where this shows up in ML

## LoRA, again

In lesson 17, LoRA replaced the correction to a \\(4{,}096 \\times 4{,}096\\) weight matrix with a product \\(BA\\), with \\(B\\) of shape \\(4{,}096 \\times 8\\) and \\(A\\) of shape \\(8 \\times 4{,}096\\): 65,536 numbers instead of 16,777,216. Now it is possible to say what gets lost. The product \\(BA\\) is the sum of 8 pieces, one for each column of \\(B\\) with the matching row of \\(A\\), and so its rank is at most 8. By the result of Eckart and Young, the best matrix of rank 8 to imitate any given correction is the sum of the 8 largest pieces of its SVD, and the error is the sum of the \\(\\sigma^2\\) left out.

If the correction the task needs has few large singular values, little is lost. That is the hypothesis of Hu and colleagues (2022, "LoRA: Low-Rank Adaptation of Large Language Models", ICLR conference): that the change in the weights during fine-tuning has low rank. LoRA computes no SVD at all. It trains \\(B\\) and \\(A\\) directly, with gradient descent. The SVD is what measures the size of the cut in the matrix. The damage to the task is another matter, because a small piece can be the one certain inputs use. In the diagonal matrix with 100 and 1, keeping only the largest piece preserves 99.99% of the sum of the \\(\\sigma^2\\), and the input \\((0, \\; 1)\\) now gives zero.

## Embeddings on a plot

An embedding has hundreds of dimensions, and nobody can look at 768 axes. PCA picks the two axes along which the points spread the most, and each word becomes a point on the plane.

The plot hides a lot. If the first two components explain 15% of the spread, the other 85% is not in the picture. Two groups that sit apart on the plane are only a clue: the gap may come from a detail of no importance, such as the length of the texts. Two groups that overlap on the plane may be well apart along a direction the picture does not show. And each axis is a mix of all the dimensions, almost never with a clean meaning.

# Where people stumble

The first stumble is confusing singular values with eigenvalues. The matrix \\(A\\) of this lesson has eigenvalues 3 and 5, with eigenvectors \\((1, \\; -2)\\) and \\((0, \\; 1)\\), and singular values 6.71 and 2.24. The two only coincide for symmetric matrices with no negative eigenvalue.

The second is forgetting to center. Without subtracting the means, the first direction for the exam scores comes out as \\((0.77, \\; 0.63)\\), nearly the direction of the mean \\((5, \\; 4)\\), which with norm 1 is \\((0.78, \\; 0.62)\\). It "explains" 97% and only says where the cloud of points is, and not how it spreads.

The third is mixing units. If one column is in meters and the other in millimeters, the one with the large numbers dominates the spread, and the first component turns into that column. The remedy is to put the columns on the same scale first, and lesson 25 shows how.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(A = U\\Sigma V^{\\top}\\) | SVD: a turn, a stretch and another turn (one of the turns may come with a mirror); it holds for any matrix |
| singular values \\(\\sigma\\) | the stretches, from largest to smallest, never negative |
| \\(A\\mathbf{v} = \\sigma\\mathbf{u}\\) | perpendicular inputs \\(\\mathbf{v}\\) give perpendicular outputs \\(\\mathbf{u}\\) |
| \\(A^{\\top}A\\) | symmetric matrix with eigenvectors \\(\\mathbf{v}\\) and eigenvalues \\(\\sigma^2\\) |
| piece \\(\\sigma\\mathbf{u}\\mathbf{v}^{\\top}\\) | column times row, of rank 1; the matrix is the sum of its pieces |
| rank \\(k\\) approximation | the \\(k\\) largest pieces; the squared error is the sum of the discarded \\(\\sigma^2\\) |
| centering | subtracting from each column its mean |
| spread | sum of the squared shadows of the points along a direction |
| principal component | direction of largest spread: \\(\\mathbf{v}\_1\\) of the centered table |
| explained fraction | \\(\\sigma\_1^2\\) divided by the sum of all the \\(\\sigma^2\\) |

# Exercises

**1.** The table with rows \\((2, \\; 4, \\; 6)\\), \\((1, \\; 2, \\; 3)\\) and \\((3, \\; 6, \\; 9)\\) has rank 1. Write it as a column times a row. How many numbers are enough to store it?

{% solution() %}
Every row is a multiple of \\((1, \\; 2, \\; 3)\\): twice, once and three times. The column is \\((2, \\; 1, \\; 3)\\) and the row is \\((1, \\; 2, \\; 3)\\). Six numbers are enough, instead of 9.
{% end %}

**2.** Find the SVD of the matrix \\(B\\) with rows \\((2, \\; 2)\\) and \\((-1, \\; 1)\\), following the four steps.

{% solution() %}
First, \\(B^{\\top}B\\). The columns of \\(B\\) are \\((2, \\; -1)\\) and \\((2, \\; 1)\\), and each entry is the dot product of two columns:

\\[
B^{\\top}B = \\begin{bmatrix} 4 + 1 & 4 - 1 \\\\ 4 - 1 & 4 + 1 \\end{bmatrix} = \\begin{bmatrix} 5 & 3 \\\\ 3 & 5 \\end{bmatrix}
\\]

From \\((5 - \\lambda)^2 = 9\\) come \\(5 - \\lambda = 3\\) or \\(5 - \\lambda = -3\\), that is, \\(\\lambda = 2\\) or \\(\\lambda = 8\\). For \\((1, \\; 1)\\), the matrix returns \\((8, \\; 8)\\). For \\((-1, \\; 1)\\), it returns \\((-2, \\; 2)\\). So \\(\\mathbf{v}\_1 = \\frac{1}{\\sqrt{2}}(1, \\; 1)\\) and \\(\\mathbf{v}\_2 = \\frac{1}{\\sqrt{2}}(-1, \\; 1)\\).

The singular values are \\(\\sigma\_1 = \\sqrt{8} = 2\\sqrt{2} \\approx 2.83\\) and \\(\\sigma\_2 = \\sqrt{2} \\approx 1.41\\).

Last, \\(B(1, \\; 1) = (4, \\; 0)\\) and \\(B(-1, \\; 1) = (0, \\; 2)\\). Divide by \\(\\sqrt{2}\\), the norm of the input, and by the \\(\\sigma\\):

\\[
\\mathbf{u}\_1 = \\frac{1}{\\sqrt{2} \\cdot 2\\sqrt{2}} \\begin{bmatrix} 4 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}
\\qquad
\\mathbf{u}\_2 = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}
\\]

\\(U\\) is the identity. This matrix turns 45° clockwise, stretches, and has no need for the second turn.
{% end %}

**3.** With the answer to exercise 2, write the two pieces of \\(B\\). Keeping only the first, what is the squared error, and what fraction of the sum of squares is kept?

{% solution() %}
\\[
\\sigma\_1\\mathbf{u}\_1\\mathbf{v}\_1^{\\top} = \\frac{2\\sqrt{2}}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & 2 \\\\ 0 & 0 \\end{bmatrix}
\\qquad
\\sigma\_2\\mathbf{u}\_2\\mathbf{v}\_2^{\\top} = \\frac{\\sqrt{2}}{\\sqrt{2}} \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix} \\begin{bmatrix} -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ -1 & 1 \\end{bmatrix}
\\]

The sum of the two gives \\(B\\) back. The error of keeping only the first is the second piece: \\((-1)^2 + 1^2 = 2\\), which is \\(\\sigma\_2^2\\). The sum of the squares of \\(B\\) is \\(4 + 4 + 1 + 1 = 10\\), and the first piece keeps \\(8/10 = 80\\%\\).
{% end %}

**4.** A table has 1,000 rows and 800 columns. How many numbers does it cost to store the 20 largest pieces of its SVD? What percentage of the original is that?

{% solution() %}
Each piece costs \\(1{,}000 + 800 + 1 = 1{,}801\\) numbers, and 20 pieces cost \\(20 \\cdot 1{,}801 = 36{,}020\\). The table has \\(1{,}000 \\cdot 800 = 800{,}000\\). That is \\(36{,}020 / 800{,}000 \\approx 4.5\\%\\) of the original.
{% end %}

**5.** The matrix \\(S\\) with rows \\((0, \\; 2)\\) and \\((2, \\; 0)\\) is symmetric. Find its eigenvalues, by testing \\((1, \\; 1)\\) and \\((1, \\; -1)\\), and its singular values. Then do the same for the matrix of lesson 21, with rows \\((2, \\; 1)\\) and \\((1, \\; 2)\\), which has eigenvalues 3 and 1. What changes from one case to the other?

{% solution() %}
\\(S(1, \\; 1) = (2, \\; 2)\\), eigenvalue 2. \\(S(1, \\; -1) = (-2, \\; 2)\\), which is \\(-2\\) times the input: eigenvalue −2.  
\\(S^{\\top}S\\) has rows \\((4, \\; 0)\\) and \\((0, \\; 4)\\). It is diagonal, with eigenvalues 4 and 4, and the singular values are 2 and 2.  
For the matrix of lesson 21, \\(A^{\\top}A\\) has rows \\((5, \\; 4)\\) and \\((4, \\; 5)\\). From \\((5 - \\lambda)^2 = 16\\) come \\(\\lambda = 9\\) and \\(\\lambda = 1\\), and the singular values are 3 and 1, equal to the eigenvalues.  
In a symmetric matrix, each singular value is an eigenvalue without its sign. A singular value is never negative. The minus sign of \\(S\\) ended up in the vectors: the output points to the side opposite the input.
{% end %}

**6.** Four points: \\((6, \\; 4)\\), \\((2, \\; 2)\\), \\((5, \\; 5)\\) and \\((3, \\; 1)\\). Center the table, build \\(X^{\\top}X\\), and find the first principal component and the explained fraction. Compare with the horizontal spread.

{% solution() %}
The means are 4 and 3. The centered points are \\((2, \\; 1)\\), \\((-2, \\; -1)\\), \\((1, \\; 2)\\) and \\((-1, \\; -2)\\).

\\[
X^{\\top}X = \\begin{bmatrix} 4 + 4 + 1 + 1 & 2 + 2 + 2 + 2 \\\\ 2 + 2 + 2 + 2 & 1 + 1 + 4 + 4 \\end{bmatrix} = \\begin{bmatrix} 10 & 8 \\\\ 8 & 10 \\end{bmatrix}
\\]

From \\((10 - \\lambda)^2 = 64\\) come \\(\\lambda = 18\\) and \\(\\lambda = 2\\). For \\((1, \\; 1)\\), the matrix returns \\((18, \\; 18)\\), so the first component is \\(\\frac{1}{\\sqrt{2}}(1, \\; 1)\\), with spread 18. The total is \\(10 + 10 = 20\\), and the explained fraction is \\(18/20 = 90\\%\\). Horizontally, the spread is 10, half the total.
{% end %}

**7.** In the table of exams, suppose exam 2 were graded from 0 to 100, with all its scores multiplied by 10. Compute the vertical spread and the total. Without finding eigenvalues, what can you say about the first component?

{% solution() %}
The centered scores of exam 2 become 10, 30, −30, −10 and 0. The vertical spread is \\(100 + 900 + 900 + 100 = 2{,}000\\). The horizontal one is still 20, and the total is 2,020.  
The first component is the direction of largest spread, so it explains at least what the vertical does: \\(2{,}000 / 2{,}020 \\approx 99\\%\\). It is practically exam 2 alone. Exam 1 vanished from the analysis just because its numbers are smaller. That is why the columns are put on the same scale before PCA.
{% end %}

**8.** A LoRA uses \\(d = 1{,}024\\) and \\(r = 4\\). How many numbers are trained, and how many times smaller is that than the full matrix? Now suppose the ideal correction has singular values 10, 5, 1 and 0.5, and the rest equal to zero. What fraction of the sum of squares does the best matrix of rank 2 keep?

{% solution() %}
\\(B\\) has \\(1{,}024 \\cdot 4 = 4{,}096\\) numbers and \\(A\\) has another 4,096: 8,192 in all. The full matrix has \\(1{,}024^2 = 1{,}048{,}576\\), 128 times more.  
The best matrix of rank 2 keeps the two largest pieces. The sum of the \\(\\sigma^2\\) is \\(100 + 25 + 1 + 0.25 = 126.25\\). The two largest keep \\(125 / 126.25 \\approx 99\\%\\), and the squared error is \\(1 + 0.25 = 1.25\\).
{% end %}
