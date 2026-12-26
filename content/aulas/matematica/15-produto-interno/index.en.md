+++
title = "The dot product"
description = "Multiply in pairs and add. The calculation on a grocery receipt also measures how much two arrows agree, and compares embeddings."
date = "2026-12-24"
weight = 15
slug = "produto-interno"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-dot-product"
math = true
toc = true
+++

# The receipt again

In lesson 5, the grocery register multiplied each price by its quantity and added everything up. Look at the same calculation with the eyes of lesson 13. The prices form a vector, \\(\\mathbf{p} = (6, \\; 5, \\; 18, \\; 4)\\), and the quantities form another, \\(\\mathbf{q} = (2, \\; 4, \\; 1, \\; 3)\\). The total uses both:

\\[
6 \\cdot 2 + 5 \\cdot 4 + 18 \\cdot 1 + 4 \\cdot 3 = 12 + 20 + 18 + 12 = 62
\\]

Multiplying the components in pairs and adding the results is the **dot product** of two vectors. It is written with a dot between them:

\\[
\\mathbf{a} \\cdot \\mathbf{b} = \\sum\_{i=1}^{n} a\_i b\_i = a\_1 b\_1 + a\_2 b\_2 + \\dots + a\_n b\_n
\\]

It reads "a dot b". Two vectors with the same number of components go in, and a scalar, a single number, comes out. On the receipt, \\(\\mathbf{p} \\cdot \\mathbf{q} = 62\\). The name comes from the dot, and papers also write *inner product* for the same thing. Lesson 13 warned that multiplying a vector by another vector would have to wait, and this is the calculation it was waiting for.

Seen this way, it looks like nothing more than a way to ring up a purchase. This lesson shows that the same number measures how much two arrows point the same way. That is enough to pay two debts: the one from lesson 11, which claimed without proof that the gradient points to the steepest climb, and the one from lesson 14, about the cosine of a difference.

# A score for agreement

On the receipt, every number was positive. With negatives, the calculation gets more interesting. A made-up streaming service describes each movie with two numbers from 0 to 5: how much action it has and how much romance. One viewer's taste is the vector \\(\\mathbf{u} = (4, \\; -3)\\): she likes action a lot and doesn't like romance. The score the service predicts for a movie \\(\\mathbf{f}\\) is \\(\\mathbf{u} \\cdot \\mathbf{f}\\).

| Movie | \\(\\mathbf{f}\\) = (action, romance) | Score \\(\\mathbf{u} \\cdot \\mathbf{f}\\) |
|---|---|---|
| A, almost all action | \\((4, \\; 1)\\) | \\(4 \\cdot 4 + (-3) \\cdot 1 = 13\\) |
| B, almost all romance | \\((1, \\; 5)\\) | \\(4 \\cdot 1 + (-3) \\cdot 5 = -11\\) |
| C, a bit more romance | \\((3, \\; 4)\\) | \\(12 - 12 = 0\\) |
| D, a lot of both | \\((5, \\; 4)\\) | \\(20 - 12 = 8\\) |

Each term is positive when taste and movie agree on that component, and negative when they don't. The total settles the account. In movie C, the action she wants and the romance she can do without cancel out, and the score is zero.

Real recommender systems score this way, with dozens of components learned in training instead of two picked by hand (Koren, Bell and Volinsky, 2009, "Matrix Factorization Techniques for Recommender Systems", Computer magazine, IEEE).

# Three rules

The dot product inherits rules from ordinary multiplication. The examples use \\(\\mathbf{a} = (3, \\; 4)\\), \\(\\mathbf{b} = (5, \\; 0)\\) and \\(\\mathbf{c} = (1, \\; 2)\\).

The order doesn't matter: \\(\\mathbf{a} \\cdot \\mathbf{b} = 3 \\cdot 5 + 4 \\cdot 0 = 15\\) and \\(\\mathbf{b} \\cdot \\mathbf{a} = 5 \\cdot 3 + 0 \\cdot 4 = 15\\). Each term is a product of two numbers, and for those the order never mattered.

The calculation distributes over addition. Since \\(\\mathbf{b} + \\mathbf{c} = (6, \\; 2)\\), we get \\(\\mathbf{a} \\cdot (\\mathbf{b} + \\mathbf{c}) = 18 + 8 = 26\\). Done separately, \\(\\mathbf{a} \\cdot \\mathbf{b} + \\mathbf{a} \\cdot \\mathbf{c} = 15 + 11 = 26\\). A scalar can also be pulled out: \\((2\\mathbf{a}) \\cdot \\mathbf{b} = 6 \\cdot 5 + 8 \\cdot 0 = 30\\), twice 15.

A vector with itself gives the norm squared: \\(\\mathbf{a} \\cdot \\mathbf{a} = 3 \\cdot 3 + 4 \\cdot 4 = 25\\). It is the Pythagorean calculation of lesson 13 before the square root is taken.

\\[
\\mathbf{a} \\cdot \\mathbf{b} = \\mathbf{b} \\cdot \\mathbf{a}
\\qquad
\\mathbf{a} \\cdot (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\cdot \\mathbf{b} + \\mathbf{a} \\cdot \\mathbf{c}
\\qquad
\\mathbf{a} \\cdot \\mathbf{a} = \\lVert \\mathbf{a} \\rVert^2
\\]

With them, an expression with vectors expands like one with numbers. The one we will need in a moment is the square of a difference, a relative of the \\((a + b)^2\\) of lesson 3:

\\[
\\begin{aligned}
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= (\\mathbf{a} - \\mathbf{b}) \\cdot (\\mathbf{a} - \\mathbf{b}) && \\text{third rule} \\\\
&= \\mathbf{a} \\cdot \\mathbf{a} - \\mathbf{a} \\cdot \\mathbf{b} - \\mathbf{b} \\cdot \\mathbf{a} + \\mathbf{b} \\cdot \\mathbf{b} && \\text{second rule} \\\\
&= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\, \\mathbf{a} \\cdot \\mathbf{b} && \\text{first and third}
\\end{aligned}
\\]

With the numbers: \\(\\mathbf{a} - \\mathbf{b} = (-2, \\; 4)\\), and \\((-2)^2 + 4^2 = 20\\). From the other side, \\(25 + 25 - 2 \\cdot 15 = 20\\).

# The angle between two arrows

Draw \\(\\mathbf{a} = (3, \\; 4)\\) and \\(\\mathbf{b} = (5, \\; 0)\\) starting at the origin. From lesson 14, the angle \\(\\theta\\) between them is already known, because \\(\\mathbf{b}\\) lies along the horizontal axis: \\(\\cos\\theta = 3/5 = 0.6\\) and \\(\\sin\\theta = 4/5 = 0.8\\). The two arrows and the path from the tip of \\(\\mathbf{b}\\) to the tip of \\(\\mathbf{a}\\), which is \\(\\mathbf{a} - \\mathbf{b}\\), close a triangle.

## Pythagoras for any triangle

This triangle has no right angle, so Pythagoras can't be applied directly. To create a right angle, drop a line from the tip of \\(\\mathbf{a}\\) that meets \\(\\mathbf{b}\\) at a right angle. Here it is vertical and lands on the point \\((3, \\; 0)\\). By the definitions of lesson 14, the height is the opposite leg, \\(\\lVert \\mathbf{a} \\rVert \\sin\\theta = 5 \\cdot 0.8 = 4\\), and the stretch from the origin to the foot of the line is the adjacent leg, \\(\\lVert \\mathbf{a} \\rVert \\cos\\theta = 5 \\cdot 0.6 = 3\\). From the foot to the tip of \\(\\mathbf{b}\\), what is left is \\(\\lVert \\mathbf{b} \\rVert - \\lVert \\mathbf{a} \\rVert \\cos\\theta = 5 - 3 = 2\\).

The third side is the hypotenuse of a right triangle with legs 4 and 2, and its square is \\(4^2 + 2^2 = 20\\), the number from before. Now the same calculation with letters:

\\[
\\begin{aligned}
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= (\\lVert \\mathbf{a} \\rVert \\sin\\theta)^2 + (\\lVert \\mathbf{b} \\rVert - \\lVert \\mathbf{a} \\rVert \\cos\\theta)^2 && \\text{Pythagoras} \\\\
&= \\lVert \\mathbf{a} \\rVert^2 \\sin^2\\theta + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta + \\lVert \\mathbf{a} \\rVert^2 \\cos^2\\theta && \\text{expanding the square} \\\\
&= \\lVert \\mathbf{a} \\rVert^2 (\\sin^2\\theta + \\cos^2\\theta) + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta && \\text{collecting the terms with } \\lVert \\mathbf{a} \\rVert^2 \\\\
&= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta && \\sin^2\\theta + \\cos^2\\theta = 1 \\text{, from lesson 14}
\\end{aligned}
\\]

This is the **law of cosines**. It is Pythagoras with a correction term, which vanishes when \\(\\theta = 90°\\), because \\(\\cos 90° = 0\\). The calculation was done with the foot of the line landing on the arrow \\(\\mathbf{b}\\), and it holds in the other two cases. If the foot lands beyond the tip of \\(\\mathbf{b}\\), the bottom leg gets its sign flipped, and its square doesn't change. If the angle is larger than 90°, the foot lands behind the origin. By the circle definition of lesson 14, \\(\\lVert \\mathbf{a} \\rVert \\cos\\theta\\) is negative and still marks where the foot is, the height is still \\(\\lVert \\mathbf{a} \\rVert \\sin\\theta\\), and the bottom leg measures \\(\\lVert \\mathbf{b} \\rVert - \\lVert \\mathbf{a} \\rVert \\cos\\theta\\), now larger than \\(\\lVert \\mathbf{b} \\rVert\\). With \\(\\mathbf{a} = (-3, \\; 4)\\) and \\(\\mathbf{b} = (5, \\; 0)\\), it measures \\(5 - 5 \\cdot (-0.6) = 8\\), and \\(8^2 + 4^2 = 80\\), the same as the components give. The lines of the calculation stay the same.

## The two calculations side by side

There are now two expressions for the same squared length, one from the components and one from the triangle:

\\[
\\begin{aligned}
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\, \\mathbf{a} \\cdot \\mathbf{b} \\\\
\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 &= \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta
\\end{aligned}
\\]

The left sides are equal, and the right sides differ only in the last term. So \\(-2 \\, \\mathbf{a} \\cdot \\mathbf{b}\\) and \\(-2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta\\) are the same number. Dividing both by −2:

\\[
\\mathbf{a} \\cdot \\mathbf{b} = \\lVert \\mathbf{a} \\rVert \\, \\lVert \\mathbf{b} \\rVert \\cos\\theta
\\]

The dot product is the length of one arrow, times the length of the other, times the cosine of the angle between them. In the example, \\(5 \\cdot 5 \\cdot 0.6 = 15\\), the same as \\(3 \\cdot 5 + 4 \\cdot 0\\). The register's arithmetic knows nothing about angles and arrives at the same number.

The drawing had two components, but the argument only used the triangle. Two arrows that start at the same point fit on a flat sheet of paper even when they have 768 components, and on that sheet everything repeats. In high dimension there is no drawing to check against, and the formula becomes the definition of angle.

{{ result_chart(id="angulo", title="The dot product by the components and by the angle", description="Interactive figure: two draggable arrows, a = (3, 4) and b = (5, 0). By the components, a · b = 3 · 5 + 4 · 0 = 15. By the angle of 53.13° between them, 5 · 5 · 0.6 = 15.") }}

## The sign

Isolating the cosine, \\(\\cos\\theta = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lVert \\mathbf{a} \\rVert \\, \\lVert \\mathbf{b} \\rVert}\\). In the table, every arrow \\(\\mathbf{b}\\) has norm 5, like \\(\\mathbf{a} = (3, \\; 4)\\), and only the angle changes:

| \\(\\mathbf{b}\\) | \\(\\mathbf{a} \\cdot \\mathbf{b}\\) | \\(\\cos\\theta = \\mathbf{a} \\cdot \\mathbf{b} / 25\\) | \\(\\theta\\) |
|---|---|---|---|
| \\((3, \\; 4)\\) | 25 | 1 | 0° |
| \\((4, \\; 3)\\) | 24 | 0.96 | 16.26° |
| \\((5, \\; 0)\\) | 15 | 0.6 | 53.13° |
| \\((4, \\; -3)\\) | 0 | 0 | 90° |
| \\((0, \\; -5)\\) | −20 | −0.8 | 143.13° |
| \\((-3, \\; -4)\\) | −25 | −1 | 180° |

The angles come from the \\(\\arccos\\) of lesson 14, which always answers between 0° and 180°. Norms are never negative, so the sign of the dot product is the sign of the cosine. Positive means the arrows open less than 90°. Negative means more than 90°. Zero means a right angle, and two such vectors are called **perpendicular** or **orthogonal**, the word papers prefer. The taste \\((4, \\; -3)\\) and movie C, \\((3, \\; 4)\\), are orthogonal. The extremes are \\(\\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert\\), with the arrows aligned, and the same number with a minus sign, with the arrows opposed.

The recipe works for any two arrows: dot product, division by the norms, and \\(\\arccos\\). Between the taste \\((4, \\; -3)\\) and movie A, \\((4, \\; 1)\\), neither of them lying along an axis, the cosine is \\(13 / (5 \\cdot \\sqrt{17}) \\approx 0.631\\), and the angle is about 50.9°.

# The shadow

Group the formula another way: \\(\\mathbf{a} \\cdot \\mathbf{b} = \\lVert \\mathbf{b} \\rVert \\cdot (\\lVert \\mathbf{a} \\rVert \\cos\\theta)\\). The piece in parentheses showed up in the proof: it is the stretch from the origin to the foot of the line dropped from the tip of \\(\\mathbf{a}\\). With light falling at a right angle onto \\(\\mathbf{b}\\), that stretch is the shadow of \\(\\mathbf{a}\\) on the ground.

{{ lesson_video(name="projecao-en", title="Animation: an arrow turns, and its shadow on the other one shrinks, vanishes and changes sides", caption="The shadow of a on b measures ‖a‖ cos θ. The dot product is the length of b times that shadow, and it turns negative when the shadow falls on the side opposite to b.") }}

The length of the shadow, with its sign, is the **scalar projection** of \\(\\mathbf{a}\\) onto \\(\\mathbf{b}\\):

\\[
\\lVert \\mathbf{a} \\rVert \\cos\\theta = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lVert \\mathbf{b} \\rVert}
\\]

For \\(\\mathbf{a} = (3, \\; 4)\\) and \\(\\mathbf{b} = (5, \\; 0)\\), it is \\(15/5 = 3\\): with \\(\\mathbf{b}\\) lying along the axis, the shadow is the first component of \\(\\mathbf{a}\\). With \\(\\mathbf{b} = (4, \\; 3)\\), the drawing no longer hands over the answer, and the calculation does: \\(24/5 = 4.8\\).

The shadow can also be written as an arrow. It has the direction of \\(\\mathbf{b}\\), so it is the unit vector \\(\\mathbf{b} / \\lVert \\mathbf{b} \\rVert\\) stretched to the length of the shadow. The two divisions by \\(\\lVert \\mathbf{b} \\rVert\\) combine into \\(\\lVert \\mathbf{b} \\rVert^2\\), which is \\(\\mathbf{b} \\cdot \\mathbf{b}\\):

\\[
\\text{proj}\_{\\mathbf{b}} \\, \\mathbf{a} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lVert \\mathbf{b} \\rVert} \\cdot \\frac{\\mathbf{b}}{\\lVert \\mathbf{b} \\rVert} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{b} \\cdot \\mathbf{b}} \\, \\mathbf{b}
\\]

It reads "the projection of a onto b". With \\(\\mathbf{b} = (4, \\; 3)\\), it gives \\(\\frac{24}{25} (4, \\; 3) = (3.84, \\; 2.88)\\). What is left of \\(\\mathbf{a}\\) is \\((3, \\; 4) - (3.84, \\; 2.88) = (-0.84, \\; 1.12)\\), and that leftover is orthogonal to \\(\\mathbf{b}\\): \\(4 \\cdot (-0.84) + 3 \\cdot 1.12 = 0\\). The projection splits a vector into one part along \\(\\mathbf{b}\\) and another at a right angle to it.

{{ result_chart(id="projecao", title="The shadow of one arrow on the other", description="Interactive figure: the arrows a = (3, 4) and b = (5, 0), with the shadow of a on the direction of b. The shadow measures a · b / ‖b‖ = 15 / 5 = 3 and the projection arrow is (3, 0). With b = (4, 3), the shadow measures 4.8.") }}

When \\(\\mathbf{b}\\) is a unit vector, the division disappears: the dot product with a unit vector is the shadow itself, that is, how much of \\(\\mathbf{a}\\) goes in that direction.

# The steepest direction

In lesson 11, the gradient at some point was \\((3, \\; 4)\\), and a step \\((\\Delta x, \\; \\Delta y)\\) made the function climb by about \\(3\\,\\Delta x + 4\\,\\Delta y\\). That calculation is a dot product. With \\(\\mathbf{g}\\) for the gradient and \\(\\mathbf{d}\\) for the step, the predicted climb is \\(\\mathbf{g} \\cdot \\mathbf{d}\\). The table in that lesson compared five steps of length 1. Here it is again, with the angle between each step and the gradient:

| Step \\(\\mathbf{d}\\) | Climb \\(\\mathbf{g} \\cdot \\mathbf{d}\\) | Angle \\(\\theta\\) with the gradient | \\(5 \\cos\\theta\\) |
|---|---|---|---|
| \\((1, \\; 0)\\) | 3 | 53.13° | \\(5 \\cdot 0.6 = 3\\) |
| \\((0, \\; 1)\\) | 4 | 36.87° | \\(5 \\cdot 0.8 = 4\\) |
| \\((0.8, \\; 0.6)\\) | 4.8 | 16.26° | \\(5 \\cdot 0.96 = 4.8\\) |
| \\((0.6, \\; 0.8)\\) | 5 | 0° | \\(5 \\cdot 1 = 5\\) |
| \\((0.8, \\; -0.6)\\) | 0 | 90° | \\(5 \\cdot 0 = 0\\) |

The best one was \\((0.6, \\; 0.8)\\), but five steps are not all the steps. What was missing was showing that no other step of length 1 beats it. The last column already gives the reason away, and the proof fits on one line:

\\[
\\mathbf{g} \\cdot \\mathbf{d} = \\lVert \\mathbf{g} \\rVert \\, \\lVert \\mathbf{d} \\rVert \\cos\\theta = 5 \\cdot 1 \\cdot \\cos\\theta
\\]

The norm of the gradient is 5 and doesn't depend on the step. The length of the step was fixed at 1. Only the angle \\(\\theta\\) between the step and the gradient is left, and the climb is the shadow of the gradient along the step. The cosine never goes above 1, and it equals 1 only at \\(\\theta = 0°\\). So the largest possible climb is 5, and it happens when the step points where the gradient points: \\(\\mathbf{d} = \\mathbf{g} / \\lVert \\mathbf{g} \\rVert = (0.6, \\; 0.8)\\).

{{ result_chart(id="direcao", title="The predicted climb in each direction of the step", description="Interactive figure: the gradient (3, 4) and a step of length 1 that turns. With the step (1, 0), at 53.13° from the gradient, the predicted climb is 3 = 5 · cos 53.13°. The curve of the climb as a function of the direction has its highest point, 5, in the direction of the gradient.") }}

The same line explains the rest of the table. With \\(\\theta = 90°\\), the cosine is 0: whoever takes a small step at a right angle to the gradient follows the contour line. With \\(\\theta = 180°\\), the cosine is −1 and the function drops by 5, the steepest descent possible. That is why gradient descent subtracts the gradient instead of looking for some other direction. And the climb in the best direction is the norm \\(\\lVert \\mathbf{g} \\rVert\\) itself, which explains the long arrow where the contour lines are tightly packed.

Nothing in the calculation depended on there being two components. With the millions of parameters of a network, the proof is the same. The warning from lesson 11 still holds: the prediction \\(\\mathbf{g} \\cdot \\mathbf{d}\\) works for small steps.

You can see the error in numbers. In \\(x^2 + y^2\\), at the point \\((1, \\; 0)\\), the gradient is \\((2, \\; 0)\\), and the step \\((0, \\; 0.1)\\) is at a right angle to it. The predicted climb is 0, but the height goes from 1 to \\(1 + 0.1^2 = 1.01\\). With the step \\((0, \\; 1)\\), ten times larger, it goes to 2, and the error is a hundred times larger. The contour line there is a circle: it bends, and the step goes straight.

# The cosine of a difference

Lesson 14 checked with two examples, without proving it, that \\(\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b\\). Here \\(a\\) and \\(b\\) are angles, as they were there. Take the points of the unit circle at those angles, \\(\\mathbf{p} = (\\cos a, \\; \\sin a)\\) and \\(\\mathbf{q} = (\\cos b, \\; \\sin b)\\), and compute \\(\\mathbf{p} \\cdot \\mathbf{q}\\) both ways.

By the components, \\(\\mathbf{p} \\cdot \\mathbf{q} = \\cos a \\cos b + \\sin a \\sin b\\). By the angle, both arrows have norm 1 and the opening between them is \\(a - b\\), so \\(\\mathbf{p} \\cdot \\mathbf{q} = 1 \\cdot 1 \\cdot \\cos(a - b)\\). These are two calculations of the same number, and the equality is proved. With \\(a = 80°\\) and \\(b = 20°\\), one of the examples of lesson 14, the arrows are 60° apart and the dot product is \\(\\cos 60° = 0.5\\). If the difference is negative or goes past 180°, the symmetries of lesson 14 guarantee the same cosine.

# The neuron and the boundary

The first half of a neuron, which lesson 5 wrote as \\(\\sum\_j w\_j x\_j + b\\), now fits in \\(\\mathbf{w} \\cdot \\mathbf{x} + b\\). The viewer from the beginning is a neuron: the weights are her taste, \\(\\mathbf{w} = (4, \\; -3)\\), and the input \\(\\mathbf{x}\\) is the movie. The **decision boundary** separates the movies with a positive score from those with a negative one. It is made of the points where \\(\\mathbf{w} \\cdot \\mathbf{x} + b = 0\\).

With \\(b = 0\\), the condition is \\(\\mathbf{w} \\cdot \\mathbf{x} = 0\\): every \\(\\mathbf{x}\\) orthogonal to \\(\\mathbf{w}\\). They form a line that passes through the origin, at a right angle to \\(\\mathbf{w}\\), and movie C sits right on it.

With a bias, the condition becomes \\(\\mathbf{w} \\cdot \\mathbf{x} = -b\\). By the section on the shadow, \\(\\mathbf{w} \\cdot \\mathbf{x}\\) is \\(\\lVert \\mathbf{w} \\rVert\\) times the shadow of \\(\\mathbf{x}\\) on \\(\\mathbf{w}\\). The boundary gathers the points with the same shadow, \\(-b / \\lVert \\mathbf{w} \\rVert\\), and it is still a line at a right angle to \\(\\mathbf{w}\\), now pushed away from the origin. With \\(b = -5\\) and \\(\\lVert \\mathbf{w} \\rVert = 5\\), it moves 1 unit in the direction of \\(\\mathbf{w}\\), and the scores become 8, −16, −5 and 3. With \\(b = -10\\), it moves 2, and movie D crosses to the negative side, with −2.

{{ result_chart(id="gosto", title="The taste, the movies and the boundary", description="Interactive figure: the movies A = (4, 1), B = (1, 5), C = (3, 4) and D = (5, 4) as points, the arrow of the taste w = (4, −3) and the boundary, a line at a right angle to w. With bias 0, the scores are 13, −11, 0 and 8, and the boundary passes through the origin and through movie C.") }}

The weights choose the tilt of the boundary, and the bias pushes it without turning it. With three inputs the boundary is a plane, and with more it is called a hyperplane. A single neuron can only separate with a straight boundary, and the folds of lesson 3 appear when several of them work together.

# On the computer

In NumPy, the dot product is the `@` operator or the function `np.dot`:

```python
import numpy as np

a = np.array([3.0, 4.0])
b = np.array([5.0, 0.0])

a @ b                                     # 15.0
np.dot(a, b)                              # 15.0
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
cos                                       # 0.6
np.degrees(np.arccos(cos))                # 53.13...
(a @ b) / (b @ b) * b                     # [3. 0.]
```

Watch out for `a * b`, which multiplies component by component and doesn't add: it returns `[15. 0.]`. In PyTorch, `torch.dot(a, b)` does the first calculation, and `torch.nn.functional.cosine_similarity(a, b, dim=0)` returns the cosine.

# In ML: comparing embeddings

## Cosine similarity

Lesson 13 compared embeddings by distance. The other common way is by angle, and the cosine between two embeddings earned a name of its own, **cosine similarity**. With the made-up embeddings of that lesson, cat \\(= (2, \\; 6)\\), dog \\(= (2.6, \\; 6.8)\\) and truck \\(= (8, \\; -2)\\):

\\[
\\frac{\\text{cat} \\cdot \\text{dog}}{\\lVert \\text{cat} \\rVert \\, \\lVert \\text{dog} \\rVert} = \\frac{46}{6.325 \\cdot 7.280} \\approx 0.999
\\qquad
\\frac{\\text{cat} \\cdot \\text{truck}}{\\lVert \\text{cat} \\rVert \\, \\lVert \\text{truck} \\rVert} = \\frac{4}{6.325 \\cdot 8.246} \\approx 0.077
\\]

Cat and dog point almost the same way, and cat and truck are almost at a right angle. The measure goes from −1 to 1 and ignores length. The vector \\((4, \\; 12)\\), twice cat, has similarity 1 with cat, even though it is 6.32 away and its dot product with cat is 80, against the 40 of cat with itself. That is good when length only reflects something like the size of the text, and bad when it carries information.

With normalized vectors, of norm 1, dot product and cosine are the same number. CLIP, which learns embeddings of images and of captions in the same space, normalizes both sides and compares each image with each caption this way (Radford et al., 2021, "Learning Transferable Visual Models From Natural Language Supervision", ICML).

## Softmax of dot products

Compare a vector \\(\\mathbf{q} = (2, \\; 1)\\) with three others: \\((1, \\; 0)\\), \\((0, \\; 1)\\) and \\((-1, \\; 1)\\). The dot products are 2, 1 and −1. Run through the softmax of lesson 6, they become 70.5%, 25.9% and 3.5%: positive weights that add up to 1, larger for whoever agrees more with \\(\\mathbf{q}\\). Using those weights in a weighted mean is the core of the attention mechanism (Vaswani et al., 2017, "Attention Is All You Need", NeurIPS). Lesson 19 assembles the whole mechanism.

## In high dimension, almost everything is orthogonal

Draw two vectors at random, with each component picked between −1 and 1, and measure the cosine between them. The code repeats this a thousand times for each dimension \\(d\\) and takes the mean of the absolute value:

```python
rng = np.random.default_rng(0)

def cosine(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

for d in [2, 10, 100, 1000]:
    values = [abs(cosine(rng.uniform(-1, 1, d), rng.uniform(-1, 1, d))) for _ in range(1000)]
    print(d, round(float(np.mean(values)), 3))
# 2 0.64
# 10 0.26
# 100 0.076
# 1000 0.026
```

With two components, any angle can come out. With a thousand, the typical size of the cosine is 0.026, an angle of 88.5° or 91.5°, and the largest of the thousand draws was 0.12. Two directions drawn at random in high dimension are almost orthogonal. That is why so much fits in a space like that: there are far more directions that are almost orthogonal to each other than there are components. Two vectors of 768 components drawn this way almost never reach a cosine of 0.3. But that is not enough to judge a 0.3 between two embeddings. They are not drawn at random, and in many models even unrelated texts have a cosine well above zero. What counts is the comparison with the other pairs from the same model. The drop has a pace: when \\(d\\) is multiplied by 100, the typical cosine is divided by 10, as from 0.26 to 0.026. Lesson 25 shows that the dot product of randomly drawn vectors grows like \\(\\sqrt{d}\\). The two norms multiplied together grow like \\(d\\), and the ratio of the two falls like \\(1/\\sqrt{d}\\).

# Where people stumble

The most common mistake is expecting a vector as the answer. The dot product of \\((3, \\; 4)\\) with \\((5, \\; 0)\\) is the number 15, not \\((15, \\; 0)\\). In code, it is the difference between `a @ b` and `a * b`.

The second is reading a large dot product as a sign of similar directions. It also grows with the lengths: twice cat has a dot product of 80 with cat, more than dog, which has 46. To compare directions only, divide by the norms.

The last is confusing a cosine of zero with opposite vectors. Zero is a right angle, the case in which one vector says nothing about the other. Opposite vectors give −1.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\mathbf{a} \\cdot \\mathbf{b} = \\sum\_i a\_i b\_i\\) | dot product (or inner product): multiply in pairs and add, with one number as the result |
| \\(\\mathbf{a} \\cdot \\mathbf{a} = \\lVert \\mathbf{a} \\rVert^2\\) | a vector with itself gives the norm squared |
| law of cosines | \\(\\lVert \\mathbf{a} - \\mathbf{b} \\rVert^2 = \\lVert \\mathbf{a} \\rVert^2 + \\lVert \\mathbf{b} \\rVert^2 - 2 \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta\\) |
| \\(\\mathbf{a} \\cdot \\mathbf{b} = \\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert \\cos\\theta\\) | the same calculation seen through the lengths and the angle |
| orthogonal, perpendicular | vectors with dot product zero, at a right angle |
| scalar projection, \\(\\mathbf{a} \\cdot \\mathbf{b} / \\lVert \\mathbf{b} \\rVert\\) | length, with its sign, of the shadow of \\(\\mathbf{a}\\) on \\(\\mathbf{b}\\) |
| \\(\\text{proj}\_{\\mathbf{b}} \\, \\mathbf{a} = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{b} \\cdot \\mathbf{b}} \\, \\mathbf{b}\\) | the shadow written as a vector |
| \\(\\mathbf{g} \\cdot \\mathbf{d} = \\lVert \\mathbf{g} \\rVert \\cos\\theta\\), with \\(\\lVert \\mathbf{d} \\rVert = 1\\) | predicted climb for a step of length 1, which is largest in the direction of the gradient |
| cosine similarity | \\(\\mathbf{a} \\cdot \\mathbf{b} / (\\lVert \\mathbf{a} \\rVert \\lVert \\mathbf{b} \\rVert)\\), from −1 to 1, with no regard for length |
| \\(\\mathbf{w} \\cdot \\mathbf{x} + b = 0\\) | decision boundary of a neuron: a line (or hyperplane) at a right angle to \\(\\mathbf{w}\\) |
| `a @ b`, `np.dot(a, b)` | dot product in NumPy |

# Exercises

**1.** Compute \\((2, \\; -1, \\; 3) \\cdot (4, \\; 5, \\; 1)\\) and \\((1, \\; 2) \\cdot (-4, \\; 2)\\). What does the second result say about the two arrows?

{% solution() %}
The first is \\(8 - 5 + 3 = 6\\). The second is \\(-4 + 4 = 0\\): the arrows are orthogonal.
{% end %}

**2.** What is the angle between \\(\\mathbf{a} = (3, \\; 1)\\) and \\(\\mathbf{b} = (1, \\; 2)\\)?

{% solution() %}
The dot product is \\(3 + 2 = 5\\). The norms are \\(\\sqrt{10}\\) and \\(\\sqrt{5}\\), and their product is \\(\\sqrt{50} \\approx 7.071\\). So \\(\\cos\\theta = 5 / 7.071 \\approx 0.707\\), the value lesson 14 kept for 45°.
{% end %}

**3.** Compute the scalar projection and the projection vector of \\(\\mathbf{a} = (2, \\; 4)\\) onto \\(\\mathbf{b} = (4, \\; 3)\\). Check that the leftover is orthogonal to \\(\\mathbf{b}\\).

{% solution() %}
\\(\\mathbf{a} \\cdot \\mathbf{b} = 8 + 12 = 20\\) and \\(\\lVert \\mathbf{b} \\rVert = 5\\), so the shadow measures \\(20/5 = 4\\). The vector is \\(\\frac{20}{25} (4, \\; 3) = (3.2, \\; 2.4)\\). The leftover is \\((2, \\; 4) - (3.2, \\; 2.4) = (-1.2, \\; 1.6)\\), and \\(4 \\cdot (-1.2) + 3 \\cdot 1.6 = 0\\).
{% end %}

**4.** At some point, the gradient of a loss is \\(\\mathbf{g} = (-6, \\; 8)\\). For a step of length 1, which direction makes the loss drop the most, and by how much does it drop? Give a direction in which the predicted change is zero.

{% solution() %}
The norm is \\(\\sqrt{36 + 64} = 10\\). The loss climbs the most in the direction \\(\\mathbf{g}/10 = (-0.6, \\; 0.8)\\) and drops the most in the opposite one, \\((0.6, \\; -0.8)\\), where the predicted drop is 10. The predicted change is zero at a right angle to the gradient, for example along \\((0.8, \\; 0.6)\\): \\(-4.8 + 4.8 = 0\\). The actual change may not be zero, because the prediction only works for small steps.
{% end %}

**5.** Three made-up embeddings: \\(\\mathbf{p} = (1, \\; 2)\\), \\(\\mathbf{q} = (3, \\; 6)\\) and \\(\\mathbf{r} = (2, \\; 1)\\). Which of the last two is more similar to \\(\\mathbf{p}\\) according to the dot product, the cosine similarity and the distance?

{% solution() %}
Dot product: \\(\\mathbf{p} \\cdot \\mathbf{q} = 15\\) and \\(\\mathbf{p} \\cdot \\mathbf{r} = 4\\), so \\(\\mathbf{q}\\) wins. Cosine: \\(\\mathbf{q}\\) is three times \\(\\mathbf{p}\\) and has similarity 1, and \\(\\mathbf{r}\\) has \\(4 / (\\sqrt{5} \\cdot \\sqrt{5}) = 0.8\\), so \\(\\mathbf{q}\\) wins. Distance: \\(\\lVert \\mathbf{q} - \\mathbf{p} \\rVert = \\lVert (2, \\; 4) \\rVert \\approx 4.47\\) and \\(\\lVert \\mathbf{r} - \\mathbf{p} \\rVert = \\lVert (1, \\; -1) \\rVert \\approx 1.41\\), so \\(\\mathbf{r}\\) wins. The measures disagree because of the length of \\(\\mathbf{q}\\): the dot product rewards it, the cosine ignores it, and the distance punishes it.
{% end %}

**6.** A neuron has \\(\\mathbf{w} = (1, \\; 2)\\) and \\(b = -4\\). On which side of the boundary are \\((2, \\; 2)\\) and \\((1, \\; 1)\\)? Find two points of the boundary, check that the path between them is orthogonal to \\(\\mathbf{w}\\), and say how far from the origin the boundary passes.

{% solution() %}
For \\((2, \\; 2)\\): \\(2 + 4 - 4 = 2\\), the positive side. For \\((1, \\; 1)\\): \\(1 + 2 - 4 = -1\\), the negative side. The points \\((4, \\; 0)\\) and \\((0, \\; 2)\\) give zero and are on the boundary. The path between them is \\((4, \\; -2)\\), and \\(1 \\cdot 4 + 2 \\cdot (-2) = 0\\). The distance to the origin is \\(-b / \\lVert \\mathbf{w} \\rVert = 4 / \\sqrt{5} \\approx 1.79\\).
{% end %}

**7.** Expand \\(\\lVert \\mathbf{a} + \\mathbf{b} \\rVert^2\\) with the three rules. Then compute \\(\\lVert \\mathbf{a} + \\mathbf{b} \\rVert\\) for \\(\\lVert \\mathbf{a} \\rVert = 3\\) and \\(\\lVert \\mathbf{b} \\rVert = 4\\) in two cases: orthogonal arrows, and arrows 60° apart.

{% solution() %}
\\((\\mathbf{a} + \\mathbf{b}) \\cdot (\\mathbf{a} + \\mathbf{b}) = \\lVert \\mathbf{a} \\rVert^2 + 2 \\, \\mathbf{a} \\cdot \\mathbf{b} + \\lVert \\mathbf{b} \\rVert^2\\). With orthogonal arrows, the middle term is zero and Pythagoras is what remains: \\(\\sqrt{9 + 16} = 5\\). At 60°, \\(\\mathbf{a} \\cdot \\mathbf{b} = 3 \\cdot 4 \\cdot 0.5 = 6\\), and the norm is \\(\\sqrt{9 + 12 + 16} = \\sqrt{37} \\approx 6.08\\).
{% end %}

**8.** A vector \\(\\mathbf{q} = (1, \\; 1)\\) is compared with \\((2, \\; 0)\\), \\((0, \\; 1)\\) and \\((-1, \\; -1)\\). Compute the three dot products and run them through the softmax. Then replace \\(\\mathbf{q}\\) with twice itself and repeat. What changes in the weights, and what does that have to do with the temperature of lesson 6?

{% solution() %}
The dot products are 2, 1 and −2. The exponentials are \\(e^2 \\approx 7.389\\), \\(e^1 \\approx 2.718\\) and \\(e^{-2} \\approx 0.135\\), the sum is about 10.243, and the weights are 72.1%, 26.5% and 1.3%. With \\(2\\mathbf{q} = (2, \\; 2)\\), the second rule doubles the products, which become 4, 2 and −4, and the weights turn into 88.1%, 11.9% and 0.03%. The order is the same, and the first one takes almost everything: doubling one of the vectors amounts to using temperature 0.5. The length of the vectors decides how concentrated the softmax gets, and lesson 19 shows what the attention formula does about it.
{% end %}
