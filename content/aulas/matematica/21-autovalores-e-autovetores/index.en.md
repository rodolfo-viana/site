+++
title = "Eigenvalues and eigenvectors"
description = "Almost every arrow turns when a matrix acts on it. The ones that don't tell you what happens after a hundred applications."
date = "2026-12-24"
weight = 21
slug = "autovalores-e-autovetores"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-eigenvalues"
math = true
toc = true
+++

# Two bike stations

A city has 300 rental bikes and two stations, Downtown and Park. Every day, 10% of the bikes that started the day Downtown end it at the Park, and 20% of those that started at the Park end it Downtown. The numbers are made up. On day 0, all 300 are Downtown.

On day 1, Downtown keeps 90% of 300, which is 270, and the Park gets 30. On day 2, Downtown keeps \\(0.9 \\cdot 270 = 243\\), gains \\(0.2 \\cdot 30 = 6\\) and has 249. Carrying on, and not worrying about fractions of a bike:

| Day | Downtown | Park | Downtown − 200 |
|---|---|---|---|
| 0 | 300 | 0 | 100 |
| 1 | 270 | 30 | 70 |
| 2 | 249 | 51 | 49 |
| 3 | 234.3 | 65.7 | 34.3 |
| 10 | 202.8 | 97.2 | 2.8 |
| 30 | 200.002 | 99.998 | 0.002 |

The split settles at 200 and 100, two thirds and one third. And the distance left always shrinks in the same proportion: 100, 70, 49, 34.3, each number 0.7 times the one before. Neither the 200 nor the 0.7 appears in the rule. Both are stored in its matrix.

The matrix works like the ones in lesson 16: each row computes one output, here one station's total on the next day. With the bikes in the vector \\(\\mathbf{x} = (x\_1, \\; x\_2)\\), Downtown and Park, the next day is \\(B\\mathbf{x}\\):

\\[
B = \\begin{bmatrix} 0.9 & 0.2 \\\\ 0.1 & 0.8 \\end{bmatrix}
\\]

The first row says that tomorrow's Downtown is 0.9 of today's Downtown plus 0.2 of today's Park.

# Almost every arrow turns

To keep the arithmetic clean, I will switch matrices for a moment:

\\[
A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

In lesson 20, a matrix took each arrow of the plane somewhere else. This one takes \\((1, \\; 0)\\) to \\((2, \\; 1)\\): the arrow was horizontal and came out tilted. With two other arrows something different happens:

\\[
A \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 + 1 \\\\ 1 + 2 \\end{bmatrix} = 3 \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}
\\qquad
A \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} 2 - 1 \\\\ 1 - 2 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}
\\]

The first one got three times longer without turning. The second did not even move.

An arrow that the matrix stretches or shrinks without taking it off its line is an **eigenvector** of the matrix, and the number that multiplies it is the **eigenvalue**:

\\[
A\\mathbf{v} = \\lambda \\mathbf{v}
\\]

Read it as "A times v equals lambda times v". On the left there is a matrix times a vector, and on the right a number times the same vector. For that vector, the whole matrix does the job of a single number. The letter \\(\\lambda\\) is the one from the regularization in lesson 5, in another role. The prefix comes from German: *eigen* means "own".

So the matrix \\(A\\) has the eigenvector \\((1, \\; 1)\\), with eigenvalue 3, and the eigenvector \\((1, \\; -1)\\), with eigenvalue 1. Any multiple of an eigenvector is also an eigenvector, because the matrix preserves the whole line: \\(A\\) takes \\((2, \\; 2)\\) to \\((6, \\; 6)\\). The zero vector does not count, since \\(A\\mathbf{0} = \\lambda\\mathbf{0}\\) holds for any \\(\\lambda\\). With a negative eigenvalue, the arrow flips to the opposite side of the same line.

{{ result_chart(id="direcoes", title="An arrow and what the matrix does to it", description="Interactive figure: an arrow v, which can be dragged, and the arrow Av, for the matrix with rows (2, 1) and (1, 2). With v = (1, 0), Av = (2, 1), turned by 26.6 degrees. With v = (1, 1), Av = (3, 3), on the same line.") }}

Drag the tip of \\(\\mathbf{v}\\) and watch the angle between the two arrows. It closes on two lines only. Then change the matrix: the one from the bikes also has two lines, not at a right angle, and the 90° turn has none.

{{ lesson_video(name="direcoes-que-ficam-en", title="Animation: the directions that stay", caption="Sixteen arrows in a circle go through the matrix A. Only the ones on the lines of (1, 1) and (1, −1) do not turn.") }}

# How to find these directions

Testing arrows by eye only works for small matrices. The general route comes out of the definition. The identity \\(I\\) from lesson 16 returns the vector untouched, so \\(\\lambda\\mathbf{v} = \\lambda I\\mathbf{v}\\):

\\[
\\begin{aligned}
A\\mathbf{v} &= \\lambda I\\mathbf{v} \\\\
A\\mathbf{v} - \\lambda I\\mathbf{v} &= \\mathbf{0} && \\text{move everything to the left} \\\\
(A - \\lambda I)\\mathbf{v} &= \\mathbf{0} && \\text{factor out } \\mathbf{v}
\\end{aligned}
\\]

\\(A - \\lambda I\\) is the matrix \\(A\\) with \\(\\lambda\\) subtracted on the diagonal only. We are looking for a nonzero vector that it sends to zero. In lesson 20, only the matrices that flatten the plane did that, the ones with determinant zero. The eigenvalues are the values of \\(\\lambda\\) that make the determinant of \\(A - \\lambda I\\) zero:

\\[
\\det \\begin{bmatrix} 2 - \\lambda & 1 \\\\ 1 & 2 - \\lambda \\end{bmatrix} = (2 - \\lambda)^2 - 1 \\cdot 1 = 0
\\]

So \\((2 - \\lambda)^2 = 1\\), and a number whose square is 1 can only be 1 or −1. If \\(2 - \\lambda = 1\\), then \\(\\lambda = 1\\). If \\(2 - \\lambda = -1\\), then \\(\\lambda = 3\\).

The eigenvector comes from \\((A - \\lambda I)\\mathbf{v} = \\mathbf{0}\\) with the number in place of \\(\\lambda\\). With \\(\\lambda = 3\\), the matrix \\(A - 3I\\) has rows \\((-1, \\; 1)\\) and \\((1, \\; -1)\\). The first says \\(-v\_1 + v\_2 = 0\\), or \\(v\_2 = v\_1\\), and the second repeats that with the signs flipped. The simplest representative is \\((1, \\; 1)\\). With \\(\\lambda = 1\\), both rows of \\(A - I\\) are \\((1, \\; 1)\\), the equation is \\(v\_1 + v\_2 = 0\\), and out comes \\((1, \\; -1)\\).

## Back to the bikes

The same recipe on the matrix \\(B\\):

\\[
\\begin{aligned}
\\det(B - \\lambda I) &= (0.9 - \\lambda)(0.8 - \\lambda) - 0.2 \\cdot 0.1 \\\\
&= 0.72 - 0.9\\lambda - 0.8\\lambda + \\lambda^2 - 0.02 \\\\
&= \\lambda^2 - 1.7\\lambda + 0.7
\\end{aligned}
\\]

This time the square does not come ready-made, so we manufacture one, which is called **completing the square**. Expand \\((\\lambda - 0.85)^2\\) as in lesson 3: it gives \\(\\lambda^2 - 1.7\\lambda + 0.7225\\). I picked 0.85 because it is half of 1.7, so that the middle term comes out equal to ours, and \\(0.85^2 = 0.7225\\). The first two terms match, so \\(\\lambda^2 - 1.7\\lambda\\) is the same as \\((\\lambda - 0.85)^2 - 0.7225\\). Make that swap in the equation:

\\[
\\begin{aligned}
\\lambda^2 - 1.7\\lambda + 0.7 &= 0 \\\\
(\\lambda - 0.85)^2 - 0.7225 + 0.7 &= 0 \\\\
(\\lambda - 0.85)^2 &= 0.0225 && \\text{since } 0.7225 - 0.7 = 0.0225 \\\\
\\lambda - 0.85 &= 0.15 \\text{ or } -0.15 && \\text{because } 0.15^2 = 0.0225 \\\\
\\lambda &= 1 \\text{ or } 0.7
\\end{aligned}
\\]

There is the 0.7 from the table. With \\(\\lambda = 1\\), the first row of \\(B - I\\) gives \\(-0.1 v\_1 + 0.2 v\_2 = 0\\), or \\(v\_1 = 2 v\_2\\): the vector \\((2, \\; 1)\\). With \\(\\lambda = 0.7\\), the first row of \\(B - 0.7 I\\) gives \\(0.2 v\_1 + 0.2 v\_2 = 0\\): the vector \\((1, \\; -1)\\). Checking, \\(B\\) takes \\((2, \\; 1)\\) to \\((1.8 + 0.2, \\; 0.2 + 0.8) = (2, \\; 1)\\), and \\((1, \\; -1)\\) to \\((0.9 - 0.2, \\; 0.1 - 0.8) = (0.7, \\; -0.7)\\).

The eigenvector with eigenvalue 1 is the split that does not change from one day to the next: 200 and 100. Twenty bikes leave Downtown (10% of 200) and twenty arrive from the Park (20% of 100).

# A hundred days in one calculation

With the eigenvectors, matrix multiplications turn into powers of numbers. Write the starting point as a mix of them, the linear combination from lesson 13:

\\[
\\begin{bmatrix} 300 \\\\ 0 \\end{bmatrix} = 100 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 100 \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}
\\]

A matrix respects sums and multiples (lesson 16), so \\(B\\) acts on each part separately, and on each one it only multiplies by the eigenvalue: the first by 1 and the second by 0.7, every day. After \\(n\\) days,

\\[
B^n \\mathbf{x} = 100 \\cdot 1^n \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 100 \\cdot 0.7^n \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} 200 + 100 \\cdot 0.7^n \\\\ 100 - 100 \\cdot 0.7^n \\end{bmatrix}
\\]

where \\(B^n\\) is \\(B\\) applied \\(n\\) times. With \\(n = 3\\), \\(0.7^3 = 0.343\\) and out comes \\((234.3, \\; 65.7)\\), the row for day 3. With \\(n = 100\\), \\(0.7^{100}\\) is on the order of \\(10^{-16}\\).

The part with eigenvalue 1 is the equilibrium. The part with eigenvalue 0.7 is the distance to it, which loses 30% a day. A different start only changes the size of the second part.

{{ result_chart(id="estacoes", title="The two stations, day after day", description="Interactive figure: the point (bikes Downtown, bikes at the Park) moves along the line of the 300 bikes. Starting from (300, 0), it goes through (270, 30), (249, 51) and (234.3, 65.7) and approaches (200, 100), on the line of the eigenvector (2, 1). The distance to it is multiplied by 0.7 every day.") }}

Advance a few days and change the starting point. Each jump is 0.7 of the one before, and every start ends where the line of the eigenvector \\((2, \\; 1)\\) crosses.

## The largest eigenvalue, without an equation

In \\(A\\), each application triples the part along \\((1, \\; 1)\\) and leaves the other as it is. After ten, the first weighs \\(3^{10} = 59{,}049\\) times more, and the arrow is lying on the line of \\((1, \\; 1)\\). To keep the numbers from growing, you divide the vector by its norm (lesson 13) at every step. Multiply, normalize and repeat: that is **power iteration**.

```python
import numpy as np

A = np.array([[2.0, 1.0], [1.0, 2.0]])
v = np.array([1.0, 0.0])
for step in range(6):
    v = A @ v                   # apply the matrix
    v = v / np.linalg.norm(v)   # back to length 1
    print(step + 1, v.round(3))

print((v @ A @ v).round(4))     # estimate of the largest eigenvalue
```

```
1 [0.894 0.447]
2 [0.781 0.625]
3 [0.733 0.68 ]
4 [0.716 0.698]
5 [0.71  0.704]
6 [0.708 0.706]
3.0
```

The arrow heads to \\((0.707, \\; 0.707)\\), which is \\((1, \\; 1)\\) with norm 1. The last line computes \\(\\mathbf{v} \\cdot A\\mathbf{v}\\), which returns \\(\\lambda\\) when \\(\\mathbf{v}\\) is an eigenvector of norm 1. The method only multiplies, and that is why it works on huge matrices.

"Largest" here means in size, ignoring the sign. If the eigenvalues were −3 and 2, the method would settle on −3, and the arrow would switch sides at every step. It also needs one eigenvalue to beat all the others in size, and a starting point with some part along its direction. A randomly drawn vector almost always has one.

# Explode or vanish

A hundred applications multiply each part by \\(\\lambda^{100}\\). With \\(\\lambda = 1.1\\), that is close to 13,781. With \\(\\lambda = 0.9\\), close to 0.0000266. These are the exploding gradient and the vanishing gradient from lesson 9, now with an eigenvalue playing the part of each factor.

Recurrent networks live with this problem. They read a sequence item by item with the same weight matrix \\(W\\) at every step, the "weight used twice" of lesson 12. In the backpropagation of lesson 18, each step backward multiplies the gradient by \\(W^{\\top}\\) and by the derivative of the activation, which I leave out. The transpose has the same eigenvalues as \\(W\\), because transposing changes neither the diagonal nor the determinant (in a 2 by 2 matrix, \\(ad - bc\\) becomes \\(ad - cb\\)). If the largest eigenvalue, in absolute value, is below 1, the gradient coming from distant items vanishes. Above 1, it can explode. The analysis is in Pascanu, Mikolov and Bengio (2013), "On the difficulty of training recurrent neural networks", ICML, the gradient clipping paper from lesson 13.

The calculation holds for the same matrix repeated. In an ordinary network each layer has its own, and the eigenvalues of a product of different matrices are not the product of each one's eigenvalues. The tool for that case is the singular value, from the next lesson.

# Symmetric matrices

The matrix \\(A\\) is equal to its transpose. Matrices like that are **symmetric**, and their eigenvectors have an extra property. Those of \\(A\\), \\((1, \\; 1)\\) and \\((1, \\; -1)\\), have dot product \\(1 \\cdot 1 + 1 \\cdot (-1) = 0\\): they are perpendicular (lesson 15). In every symmetric matrix you can choose one eigenvector per dimension, all perpendicular to each other (this is the spectral theorem, which I will not prove). The bike matrix is not symmetric, and there \\((2, \\; 1) \\cdot (1, \\; -1) = 1\\).

Perpendicular eigenvectors make an orthogonal matrix (lesson 20). Divide each one by its norm, \\(\\sqrt{2}\\), and put the two as the columns of \\(Q\\). The eigenvalues go, in the same order, on the diagonal of \\(\\Lambda\\), the capital lambda:

\\[
Q = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}
\\qquad
\\Lambda = \\begin{bmatrix} 3 & 0 \\\\ 0 & 1 \\end{bmatrix}
\\qquad
A = Q \\Lambda Q^{\\top}
\\]

From right to left: \\(Q^{\\top}\\mathbf{x}\\) measures \\(\\mathbf{x}\\) along each eigenvector, \\(\\Lambda\\) multiplies each measurement by the eigenvalue, and \\(Q\\) puts the vector back together. Checking, with \\(\\Lambda Q^{\\top}\\) computed first:

\\[
Q (\\Lambda Q^{\\top}) = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 3 & 3 \\\\ 1 & -1 \\end{bmatrix} = \\frac{1}{2} \\begin{bmatrix} 4 & 2 \\\\ 2 & 4 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

Seen from the right axes, a symmetric matrix only stretches. In NumPy, the function that computes the eigenvalues and the \\(Q\\) of a symmetric matrix is `np.linalg.eigh`.

## Not every matrix has them

The 90° turn from lesson 20, with rows \\((0, \\; -1)\\) and \\((1, \\; 0)\\), takes every arrow off its line. The algebra agrees: the determinant of \\(R - \\lambda I\\) is \\(\\lambda^2 + 1\\), and \\(\\lambda^2 = -1\\) has no solution among the numbers of this course. There are numbers invented for this, the complex numbers, and they are what NumPy answers with if you ask for the eigenvalues of a turn. The shear with rows \\((1, \\; 1)\\) and \\((0, \\; 1)\\), in turn, keeps only the horizontal line, and not even the complex numbers give it a second direction. Matrices like that are called defective.

# The Hessian and the ravine

In lesson 10, \\(f^{\\prime\\prime}\\) measured how narrow the bowl was, and the learning rate had to stay below \\(2 / f^{\\prime\\prime}\\). With two parameters, each partial derivative from lesson 11 can be differentiated again with respect to each variable. For

\\[
L(x, y) = x^2 + xy + y^2
\\]

the partial derivatives are \\(2x + y\\) and \\(x + 2y\\). Differentiating the first in \\(x\\) and in \\(y\\) gives 2 and 1. The second gives 1 and 2. The table of these four numbers is the **Hessian**:

\\[
H = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

The number in row 1, column 2 is written \\(\\frac{\\partial^2 L}{\\partial x \\, \\partial y}\\), read "the second derivative of L with respect to x and y". In smooth functions like this one, the order of the derivatives does not change the result, and the Hessian is symmetric. This one is the matrix \\(A\\), on purpose.

The eigenvalues are curvatures. Leaving the bottom, at \\((0, \\; 0)\\), in the direction \\((1, \\; 1)\\), the loss at the point \\((s, \\; s)\\) is \\(s^2 + s \\cdot s + s^2 = 3s^2\\). In the direction \\((1, \\; -1)\\), at the point \\((s, \\; -s)\\), it is \\(s^2 - s^2 + s^2 = s^2\\). These coefficients are not the curvatures yet, because \\(s\\) is not the distance covered. By Pythagoras, both points are at \\(t = s\\sqrt{2}\\) from the bottom, and \\(s^2 = t^2/2\\). In terms of \\(t\\), the loss is \\(1.5t^2\\) in the first direction and \\(0.5t^2\\) in the second, and the second derivatives are 3 and 1, the eigenvalues. The same distance costs three times more in one direction than in the other, and the contour lines are ellipses with their axes on the eigenvectors.

The gradient of this loss is \\(H\\mathbf{w}\\), with \\(\\mathbf{w} = (x, \\; y)\\), and a step of gradient descent replaces \\(\\mathbf{w}\\) with \\(\\mathbf{w} - \\eta H \\mathbf{w}\\). It is the same matrix at every step, as with the bikes. On an eigenvector of \\(H\\), the step gives

\\[
\\mathbf{v} - \\eta H \\mathbf{v} = \\mathbf{v} - \\eta \\lambda \\mathbf{v} = (1 - \\eta\\lambda)\\mathbf{v}
\\]

Each part of \\(\\mathbf{w}\\) is multiplied by \\(1 - \\eta\\lambda\\) at every step, and shrinks if that factor stays between −1 and 1. With \\(\\eta\\) and \\(\\lambda\\) positive, it is already below 1. What is left is \\(1 - \\eta\\lambda > -1\\), that is, \\(\\eta\\lambda < 2\\). The largest eigenvalue is the one that binds:

\\[
\\eta < \\frac{2}{\\lambda\_{\\max}}
\\]

This is the \\(2 / f^{\\prime\\prime}\\) from lesson 10, with the largest curvature in place of \\(f^{\\prime\\prime}\\). Here it gives \\(2/3\\). With \\(\\eta = 0.5\\), the factors are \\(1 - 0.5 \\cdot 3 = -0.5\\) and \\(1 - 0.5 \\cdot 1 = 0.5\\). With \\(\\eta = 0.7\\), the first becomes −1.1 and training diverges along the steep direction, while the other keeps converging.

{{ result_chart(id="ravina-eixos", title="The axes of the ravine", description="Interactive figure: contour lines of L = x² + c·xy + y², the eigenvectors of the Hessian as axes and 30 steps of gradient descent starting from (−3, 1). With c = 1 the curvatures are 3 and 1, and the limit of the learning rate is 0.67. With learning rate 0.5, the factors per step are −0.5 and 0.5. Above the limit, the path escapes along the steep axis.") }}

Raise the learning rate past the limit and see along which axis the path escapes. Then set the learning rate back to 0.3 and increase \\(c\\): the bowl turns into a ravine, and progress along the floor gets slow.

## The condition number

In a bowl, all the eigenvalues are positive, and the ratio \\(\\kappa = \\lambda\_{\\max} / \\lambda\_{\\min}\\) is the **condition number** (the letter is the Greek kappa). A round bowl has \\(\\kappa = 1\\). The ravine in the figure of lesson 11 was \\(L = \\frac{1}{2}(x^2 + k y^2)\\), with stretch \\(k\\). Its Hessian is diagonal, with 1 and \\(k\\), and \\(\\kappa = k\\). With \\(k = 20\\) and the best fixed learning rate, \\(2/21\\), the factors are \\(19/21\\) and \\(-19/21\\), and \\((19/21)^{30} \\approx 0.05\\): the 5% that were still left after 30 steps.

For the rents of lesson 11, the Hessian of the MSE has eigenvalues close to 6,635 and 0.18 (I computed them with `eigh`), and \\(\\kappa\\) is over 37 thousand. The largest one demands \\(\\eta < 2 / 6{,}635 \\approx 0.0003\\). With \\(\\eta = 0.0001\\), the flat direction shrinks by 0.999982 per step, and after 100 thousand steps 17% of the distance is still left: that was \\(b\\) stuck at 381. Normalizing the area brings \\(\\kappa\\) down to 2.9.

## In real networks

Nobody builds the Hessian of a network, which would have one row per parameter. But power iteration only needs the product \\(H\\mathbf{v}\\), which the frameworks compute without building \\(H\\). With those products, Cohen, Kaur, Li, Kolter and Talwalkar (2021), in "Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability", ICLR, measured the \\(\\lambda\_{\\max}\\) of networks trained with gradient descent without mini-batches: it rose until it reached \\(2/\\eta\\) and then hovered just above it.

The rule \\(\\eta < 2 / \\lambda\_{\\max}\\) is exact only in bowls like the one in the example. In the loss of a network the Hessian changes from point to point, and it can have negative eigenvalues, in directions where the landscape curves downward, as at the saddle point of lesson 11.

# Where people stumble

The most common mistake is treating the eigenvector as one specific arrow. It is a direction: \\((1, \\; 1)\\), \\((2, \\; 2)\\) and \\((-0.707, \\; -0.707)\\) are the same eigenvector. Libraries return the one with norm 1, with a sign that may vary, and hand it over in a column, not in a row.

The second is subtracting \\(\\lambda\\) from every entry. In \\(A - \\lambda I\\), only the diagonal changes.

The last is expecting perpendicular eigenvectors from any matrix. That guarantee belongs to the symmetric ones. The bike matrix has two that are not perpendicular, the shear has only one and the turn has none.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\) | the matrix only stretches or shrinks \\(\\mathbf{v}\\), without taking it off its line |
| eigenvector | the direction the matrix keeps; any nonzero multiple will do |
| eigenvalue \\(\\lambda\\) | what that direction gets multiplied by |
| \\(\\det(A - \\lambda I) = 0\\) | the equation that gives the eigenvalues |
| \\(A^n\\mathbf{v} = \\lambda^n\\mathbf{v}\\) | applying \\(n\\) times raises the eigenvalue to the power \\(n\\) |
| power iteration | multiply and normalize until only the direction of the eigenvalue of largest size is left |
| \\(A = Q\\Lambda Q^{\\top}\\) | symmetric matrix: perpendicular eigenvectors in \\(Q\\), eigenvalues in \\(\\Lambda\\) |
| Hessian \\(H\\) | table of the second derivatives; its eigenvalues are curvatures |
| \\(\\eta < 2 / \\lambda\_{\\max}\\) | limit of the learning rate in a bowl |
| \\(\\kappa = \\lambda\_{\\max} / \\lambda\_{\\min}\\) | condition number: how stretched the valley is |

# Exercises

**1.** For the matrix with rows \\((4, \\; 1)\\) and \\((2, \\; 3)\\), test the vectors \\((1, \\; 1)\\), \\((1, \\; -2)\\) and \\((1, \\; 0)\\). Which ones are eigenvectors, and with what eigenvalue?

{% solution() %}
\\((1, \\; 1)\\) goes to \\((4 + 1, \\; 2 + 3) = (5, \\; 5)\\): an eigenvector, with eigenvalue 5.  
\\((1, \\; -2)\\) goes to \\((4 - 2, \\; 2 - 6) = (2, \\; -4) = 2 \\cdot (1, \\; -2)\\): an eigenvector, with eigenvalue 2.  
\\((1, \\; 0)\\) goes to \\((4, \\; 2)\\), which is not a multiple of \\((1, \\; 0)\\): not an eigenvector.
{% end %}

**2.** Without setting up an equation, say what the eigenvectors and the eigenvalues of the diagonal matrix with rows \\((2, \\; 0)\\) and \\((0, \\; 5)\\) are.

{% solution() %}
It takes \\((1, \\; 0)\\) to \\((2, \\; 0)\\) and \\((0, \\; 1)\\) to \\((0, \\; 5)\\). The eigenvectors are the two axes, with eigenvalues 2 and 5. In a diagonal matrix, the eigenvalues are in plain sight, on the diagonal. That is why the \\(\\Lambda\\) of the lesson is diagonal.
{% end %}

**3.** Find the eigenvalues of the matrix with rows \\((1, \\; 2)\\) and \\((3, \\; 2)\\) by completing the square. What does the negative eigenvalue do to the eigenvector \\((1, \\; -1)\\)?

{% solution() %}
\\[
\\begin{aligned}
(1 - \\lambda)(2 - \\lambda) - 2 \\cdot 3 &= 0 \\\\
\\lambda^2 - 3\\lambda - 4 &= 0 \\\\
(\\lambda - 1.5)^2 - 2.25 - 4 &= 0 \\\\
(\\lambda - 1.5)^2 &= 6.25 \\\\
\\lambda - 1.5 &= 2.5 \\text{ or } -2.5 \\\\
\\lambda &= 4 \\text{ or } -1
\\end{aligned}
\\]

The matrix takes \\((1, \\; -1)\\) to \\((1 - 2, \\; 3 - 2) = (-1, \\; 1)\\). The arrow flipped to the opposite side and stayed on the same line.
{% end %}

**4.** In another city, with 400 bikes, 30% of those at station 1 go to station 2 every day, and 10% of those at station 2 go to station 1. Find the eigenvalues and the equilibrium.

{% solution() %}
The matrix has rows \\((0.7, \\; 0.1)\\) and \\((0.3, \\; 0.9)\\).

\\[
\\begin{aligned}
(0.7 - \\lambda)(0.9 - \\lambda) - 0.1 \\cdot 0.3 &= 0 \\\\
\\lambda^2 - 1.6\\lambda + 0.6 &= 0 \\\\
(\\lambda - 0.8)^2 - 0.64 + 0.6 &= 0 \\\\
(\\lambda - 0.8)^2 &= 0.04 \\\\
\\lambda - 0.8 &= 0.2 \\text{ or } -0.2 \\\\
\\lambda &= 1 \\text{ or } 0.6
\\end{aligned}
\\]

For \\(\\lambda = 1\\), the first row of the matrix minus \\(I\\) is \\((-0.3, \\; 0.1)\\): \\(v\_2 = 3v\_1\\), the vector \\((1, \\; 3)\\). With 400 bikes, the equilibrium is 100 and 300, and the distance to it is multiplied by 0.6 every day.
{% end %}

**5.** Compute \\(A^{10}\\mathbf{x}\\) for \\(\\mathbf{x} = (3, \\; 1)\\) and the matrix \\(A\\) of the lesson, without multiplying matrices ten times.

{% solution() %}
As a mix of the eigenvectors, \\((3, \\; 1) = 2 \\cdot (1, \\; 1) + 1 \\cdot (1, \\; -1)\\). The first part is multiplied by \\(3^{10} = 59{,}049\\) and the second by \\(1^{10} = 1\\):

\\[
A^{10}\\mathbf{x} = 2 \\cdot 59{,}049 \\cdot (1, \\; 1) + (1, \\; -1) = (118{,}099, \\; 118{,}097)
\\]

The two components are almost equal: practically only the direction \\((1, \\; 1)\\) is left.
{% end %}

**6.** The weight matrix of a recurrent network has eigenvalues 1.1 and 0.5. The gradient crosses 50 steps, multiplied by the matrix at each one (ignore the activations). What happens to each part? And with eigenvalues 0.9 and 0.5?

{% solution() %}
The part with eigenvalue 1.1 is multiplied by \\(1.1^{50} \\approx 117\\), and the other by \\(0.5^{50} \\approx 9 \\cdot 10^{-16}\\), zero for practical purposes. The gradient arrives large and almost entirely along the first eigenvector: that is the exploding gradient.

With 0.9 and 0.5, both parts shrink, and the network learns almost nothing from what is 50 steps back: that is the vanishing gradient.
{% end %}

**7.** Find the Hessian of \\(L(x, y) = 2x^2 + 2xy + 2y^2\\), its eigenvalues, the limit of the learning rate and the condition number. What happens with \\(\\eta = 0.4\\)?

{% solution() %}
The partial derivatives are \\(4x + 2y\\) and \\(2x + 4y\\), and the Hessian has rows \\((4, \\; 2)\\) and \\((2, \\; 4)\\). From \\((4 - \\lambda)^2 - 2 \\cdot 2 = 0\\) comes \\(4 - \\lambda = 2\\) or \\(-2\\), so \\(\\lambda = 2\\) or \\(\\lambda = 6\\).

The limit is \\(2/6 \\approx 0.33\\), and \\(\\kappa = 6/2 = 3\\).

With \\(\\eta = 0.4\\), the factor of the steep direction is \\(1 - 0.4 \\cdot 6 = -1.4\\), and training diverges, even with the other direction converging (factor \\(1 - 0.4 \\cdot 2 = 0.2\\)).
{% end %}

**8.** The matrix \\(M\\) with rows \\((3, \\; 0)\\) and \\((4, \\; 5)\\) is not symmetric. Compute \\(M^{\\top}M\\) and find its eigenvalues and eigenvectors.

{% solution() %}
\\(M^{\\top}\\) has rows \\((3, \\; 4)\\) and \\((0, \\; 5)\\). Row by column, the entries of \\(M^{\\top}M\\) are \\(9 + 16 = 25\\), \\(0 + 20 = 20\\), \\(0 + 20 = 20\\) and \\(0 + 25 = 25\\): rows \\((25, \\; 20)\\) and \\((20, \\; 25)\\). It came out symmetric.

From \\((25 - \\lambda)^2 - 20 \\cdot 20 = 0\\) comes \\(25 - \\lambda = 20\\) or \\(-20\\), so \\(\\lambda = 5\\) or \\(\\lambda = 45\\). With \\(\\lambda = 45\\), the first row is \\((-20, \\; 20)\\): the vector \\((1, \\; 1)\\). With \\(\\lambda = 5\\), it is \\((20, \\; 20)\\): the vector \\((1, \\; -1)\\).

Hold on to these numbers. The transpose of a matrix times the matrix itself is always symmetric, and that is the route the next lesson takes to decompose matrices that are not symmetric, or even square.
{% end %}
