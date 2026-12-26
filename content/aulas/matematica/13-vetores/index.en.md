+++
title = "Vectors"
description = "A list of numbers is also an arrow. How to add, stretch and measure vectors, where the Pythagorean theorem comes from, and what the L1 and L2 norms do when a network is trained."
date = "2026-12-24"
weight = 13
slug = "vetores"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-vectors"
math = true
toc = true
+++

# The courier

A courier leaves the pizzeria, rides 3 blocks east, turns left and rides 4 blocks north. The app logs 7 blocks. A drone would make the same delivery in a straight line and fly 5.

The 7 is a sum. The 5 comes from the Pythagorean theorem, which lesson 11 used without explaining and which gets its proof today.

Before that, look at the instruction "3 east, 4 north". It is a list of two numbers in an agreed order. Lists like this have been around for a while: the area and the bedrooms of an apartment, the parameters of a model, the gradient. They are called vectors, and this lesson shows how to add, stretch and measure one.

# A list with an order

A **vector** is a list of numbers in which the order matters. The courier's trip is

\\[
\\mathbf{v} = (3, \\; 4)
\\]

The letter of a vector is bold and lowercase, so that nobody takes it for a single number. Each number in the list is a **component**, and the index from lesson 5 says which is which: \\(v\_1 = 3\\) and \\(v\_2 = 4\\).

The number of components is the **dimension** of the vector. The trip has dimension 2. So does the apartment of lesson 2, with 60 m² and 2 bedrooms: \\(\\mathbf{x} = (60, \\; 2)\\). Swapping the order changes the apartment, because \\((2, \\; 60)\\) would have 2 m² and 60 bedrooms.

Add the floor and the distance to the subway, and the apartment becomes \\((60, \\; 2, \\; 7, \\; 400)\\), of dimension 4. Papers say this with two symbols:

\\[
\\mathbf{x} \\in \\mathbb{R}^{4}
\\]

The \\(\\mathbb{R}\\) is the set of real numbers, which are all the numbers on the number line. The \\(\\mathbb{R}^4\\) is the set of lists of 4 of them, and the \\(\\in\\) is the "belongs to" of lesson 5. It reads "x belongs to R four", and the meaning is modest: \\(\\mathbf{x}\\) is a list of 4 numbers. When a paper writes \\(\\mathbf{h} \\in \\mathbb{R}^{768}\\), it is telling you the size of the list.

The same vector can also be written standing up:

\\[
\\mathbf{v} = \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}
\\]

This is the column form, which will matter in lesson 16, when vectors meet matrices.

# Arrow or point

With two components, you can draw it. The instruction "3 to the right, 4 up" becomes an arrow:

{{ result_chart(id="seta", title="A vector drawn as an arrow", description="Interactive figure: an arrow from (0, 0) to (3, 4), with a draggable tail and tip. Moving the tail somewhere else doesn't change the vector, which is still (3, 4).") }}

Drag the tail of the arrow. The two numbers don't change, because the instruction doesn't say where you start from. The vector is the displacement, and the arrow can be drawn anywhere. Now drag the tip. That does change the vector.

There is a second reading. If every arrow starts at the same place, the **origin** \\((0, \\; 0)\\), each vector is marked by its tip, and you can think of it as a point. With the pizzeria at the origin, \\((3, \\; 4)\\) is the customer's address. In ML, a piece of data is usually read as a point, and a change as an arrow: the gradient of lesson 11 was an arrow drawn from the point where you stood.

With 768 components, nobody draws anything, and nothing is lost: the calculations of this lesson are done component by component and work the same way with 2 or with 768. The drawing in two dimensions is there to show what the calculation does.

# Adding

After the first delivery, the courier goes on to a second customer: 2 more blocks east and 1 block south. South is north with a minus sign, so the second leg is \\((2, \\; -1)\\). Counting from the pizzeria, the courier is now \\(3 + 2 = 5\\) blocks east and \\(4 + (-1) = 3\\) blocks north.

That is what adding vectors is, adding component to component:

\\[
\\begin{aligned}
\\mathbf{a} + \\mathbf{b} &= (a\_1 + b\_1, \\; a\_2 + b\_2) \\\\
(3, \\; 4) + (2, \\; -1) &= (3 + 2, \\; 4 - 1) = (5, \\; 3)
\\end{aligned}
\\]

In the drawing, put the tail of the second arrow at the tip of the first. The sum is the arrow that goes from the tail of the first to the tip of the second. The order makes no difference: someone who rides leg \\(\\mathbf{b}\\) first and leg \\(\\mathbf{a}\\) afterwards takes other streets and ends at the same corner, because \\(2 + 3\\) and \\(3 + 2\\) give the same number.

{{ lesson_video(name="vetores-en", title="Animation: two arrows added in both orders reach the same point and draw a parallelogram", caption="First a and then b, or first b and then a: both paths end at (5, 3). The sum is the diagonal of the parallelogram.") }}

Only vectors of the same dimension can be added. In \\((3, \\; 4) + (1, \\; 2, \\; 3)\\), the third component would be left without a partner, and NumPy and PyTorch answer with an error that complains about the size (`shapes` in NumPy, `size` in PyTorch).

# Stretching

Doubling the trip means riding \\((6, \\; 8)\\): the same direction, twice the length. Multiplying a vector by a number is multiplying each component by it, \\(c\\,\\mathbf{v} = (c\\,v\_1, \\; c\\,v\_2)\\).

With \\(0.5\\), the arrow has half the length, \\((1.5, \\; 2)\\). With \\(-1\\), it turns around: \\((-3, \\; -4)\\) is the way back. With 0, what is left is the **zero vector** \\((0, \\; 0)\\), which goes nowhere.

The number that multiplies changes the scale of the arrow, and that is why a number on its own is called a **scalar**. Papers use the word to warn you that something is a number and not a vector: the loss is a scalar, and so is the learning rate. Multiplying a vector by another vector is a different story, and it waits for lesson 15.

## Subtracting

Subtraction is also done component by component. More useful than the calculation is how to read the result: **\\(\\mathbf{b} - \\mathbf{a}\\) is the path from \\(\\mathbf{a}\\) to \\(\\mathbf{b}\\)**.

Counting from the pizzeria, the first customer lives at \\(\\mathbf{p} = (3, \\; 4)\\) and the second at \\(\\mathbf{q} = (5, \\; 3)\\). To go from one house to the other:

\\[
\\mathbf{q} - \\mathbf{p} = (5 - 3, \\; 3 - 4) = (2, \\; -1)
\\]

It is the courier's second leg, as it had to be. Check it by adding back: \\(\\mathbf{p} + (\\mathbf{q} - \\mathbf{p}) = \\mathbf{q}\\). A handy rule is "arrival minus departure", the same order as the \\(\\Delta\\) of lesson 2. With the order swapped, you get the arrow of the way back.

## Mixing

A sum of vectors, each multiplied by a scalar, is a **linear combination**: \\(2\\,\\mathbf{a} + 3\\,\\mathbf{b}\\), for example. The most common case is the one in which the scalars are not negative and add up to 1. It is the weighted mean of lesson 5, with vectors in place of the grades:

\\[
(1 - t)\\,\\mathbf{a} + t\\,\\mathbf{b}
\\]

With \\(t = 0\\), you are left with \\(\\mathbf{a}\\). With \\(t = 1\\), you are left with \\(\\mathbf{b}\\). With \\(t = 0.5\\), \\(\\mathbf{a} = (3, \\; 4)\\) and \\(\\mathbf{b} = (2, \\; -1)\\), it is the simple mean of the two:

\\[
0.5 \\cdot (3, \\; 4) + 0.5 \\cdot (2, \\; -1) = (1.5, \\; 2) + (1, \\; -0.5) = (2.5, \\; 1.5)
\\]

With the parentheses opened, the same calculation gets another reading:

\\[
(1 - t)\\,\\mathbf{a} + t\\,\\mathbf{b} = \\mathbf{a} - t\\,\\mathbf{a} + t\\,\\mathbf{b} = \\mathbf{a} + t\\,(\\mathbf{b} - \\mathbf{a})
\\]

Start at \\(\\mathbf{a}\\) and walk a fraction \\(t\\) of the way to \\(\\mathbf{b}\\). That is why the result always lands on the segment that joins the two tips. This mixture is called **interpolation**. The figure puts the three calculations together:

{{ result_chart(id="soma", title="Adding, subtracting and mixing two arrows", description="Interactive figure: two draggable arrows, a = (3, 4) and b = (2, −1). One button shows the sum (5, 3) as the diagonal of the parallelogram, another the difference b − a = (−1, −5), and the third the mixture, which gives (2.5, 1.5) with t = 0.5.") }}

On the first button, the dashed arrows are copies of \\(\\mathbf{a}\\) and \\(\\mathbf{b}\\), each placed at the tip of the other. On the second, the difference joins the two tips and points to \\(\\mathbf{b}\\). On the third, move \\(t\\) and watch the tip of the mixture walk from one arrow to the other. The output of the attention mechanism, in lesson 19, is one of these mixtures: a weighted mean of vectors, with weights that add up to 1.

# Measuring

The drone's 5 is still missing. The leg to the east and the leg to the north meet at a **right angle**, the corner of a sheet of paper. Together with the drone's straight line, they form a triangle with one right corner, a **right triangle**. The two sides that make the right corner are the **legs**, and the side facing it, the longest of the three, is the **hypotenuse**. The legs measure 3 and 4. I want the hypotenuse.

The idea is to draw a square of side \\(3 + 4 = 7\\) and fit four copies of the triangle into its corners:

{{ result_chart(id="pitagoras", title="The Pythagorean theorem with areas", description="Interactive figure: a square of side 7 with four triangles of legs 3 and 4 in its corners. A tilted square of area 49 − 24 = 25, of side 5, is left in the middle. In another arrangement, the same triangles leave two squares free, of areas 9 and 16.") }}

Read the figure in four steps.

1. The big square has side 7 and area \\(7 \\cdot 7 = 49\\).
2. Each triangle is half of a 3 by 4 rectangle, and has area \\(12 / 2 = 6\\). The four together take up 24.
3. A tilted shape with four sides is left in the middle. Each of its sides is the hypotenuse of one of the triangles, so the four have the same length, which I will call \\(c\\). The four corners are equal too: turn the page a quarter of a turn, and the drawing lands on top of itself. Four equal sides and four equal corners make a square, of area \\(c^2\\).
4. That area is what is left of the big square: \\(c^2 = 49 - 24 = 25\\), and \\(c = \\sqrt{25} = 5\\).

Now press the second button. The same triangles slide inside the same square and pair up into two rectangles. What is left is now a pair of squares, of sides 3 and 4, with areas 9 and 16. The triangles didn't change size, so the leftover is the same: \\(9 + 16 = 25\\).

Nothing depended on the 3 and the 4. With any legs \\(a\\) and \\(b\\):

\\[
\\begin{aligned}
c^2 &= (a + b)^2 - 4 \\cdot \\frac{a \\, b}{2} && \\text{big square minus four triangles} \\\\
&= a^2 + 2ab + b^2 - 2ab && \\text{the square of the sum, from lesson 3} \\\\
&= a^2 + b^2
\\end{aligned}
\\]

This is the **Pythagorean theorem**: in a right triangle, the square of the hypotenuse is the sum of the squares of the legs. It only holds when there is a right corner.

## The norm

The length of a vector is called its **norm** and is written with double bars:

\\[
\\lVert \\mathbf{v} \\rVert = \\sqrt{v\_1^2 + v\_2^2}
\\]

It reads "norm of v". For the trip, \\(\\sqrt{3^2 + 4^2} = 5\\). The bars look like those of the absolute value of lesson 3 on purpose: both measure size and ignore the sign. The vector \\((-3, \\; 4)\\) also has norm 5.

With more components, the recipe is the same. Square each one, add everything up and take the root:

\\[
\\lVert \\mathbf{v} \\rVert = \\sqrt{\\sum\_{i=1}^{n} v\_i^2}
\\]

With three, you can see why. In a box that is 2 by 3 on the floor and 6 high, the diagonal of the floor measures \\(\\sqrt{2^2 + 3^2} = \\sqrt{13}\\). It lies flat and the height stands upright, so the two make another right corner, and the diagonal of the box is \\(\\sqrt{13 + 6^2} = \\sqrt{49} = 7\\). The vector \\((2, \\; 3, \\; 6)\\) has norm 7. With more than three components there is no box to look at, and the formula stands as the definition of length.

Stretching the vector stretches the norm with it: \\((6, \\; 8)\\) measures \\(\\sqrt{36 + 64} = 10\\). In general, \\(\\lVert c\\,\\mathbf{v} \\rVert = \\lvert c \\rvert \\cdot \\lVert \\mathbf{v} \\rVert\\), with the absolute value because a length is never negative.

## Distance

The distance between two points is the length of the way from one to the other, \\(\\lVert \\mathbf{q} - \\mathbf{p} \\rVert\\). Between the houses of the two customers, \\(\\lVert (2, \\; -1) \\rVert = \\sqrt{4 + 1} = \\sqrt{5} \\approx 2.24\\) blocks.

The mean squared error is a distance in disguise: its square, divided by \\(n\\). With the predictions in a vector \\(\\hat{\\mathbf{y}}\\) and the answers in a vector \\(\\mathbf{y}\\), one component for each example, it is \\(\\frac{1}{n} \\lVert \\hat{\\mathbf{y}} - \\mathbf{y} \\rVert^2\\). Training with MSE brings the point of the predictions closer to the point of the answers.

## Other rulers

And the 7 blocks of the app? They also measure the size of \\((3, \\; 4)\\), with another ruler. Three rulers show up in papers:

| Name | Calculation | For \\((3, \\; 4)\\) | In the city |
|---|---|---|---|
| L1, \\(\\lVert \\mathbf{v} \\rVert\_1\\) | sum of the absolute values | \\(3 + 4 = 7\\) | the route along the streets |
| L2, \\(\\lVert \\mathbf{v} \\rVert\_2\\) | root of the sum of the squares | \\(\\sqrt{9 + 16} = 5\\) | the straight line |
| L∞, \\(\\lVert \\mathbf{v} \\rVert\_\\infty\\) | the largest absolute value | 4 | the longest leg |

The \\(\\infty\\) is the symbol for infinity, and here it works only as the name of the ruler. Bars with no number underneath almost always mean L2. In the figure, the colored line goes through all the points that have the same norm as your vector:

{{ result_chart(id="normas", title="Three ways of measuring the same vector", description="Interactive figure: a draggable vector, initially (3, 4), and the line of the points with the same norm: a circle of radius 5 for L2, a diamond reaching 7 for L1 and a square reaching 4 for L∞.") }}

For L2, the line is a circle, because the length in a straight line doesn't depend on the direction. For L1, it is a diamond, and for L∞, a square. Drag the arrow onto one of the axes, and the three rulers agree. Away from the axes, L1 gives the largest number and L∞ the smallest: \\(4 \\le 5 \\le 7\\).

You have already used two of them. The MAE of lesson 3 is the L1 norm of the vector of errors, divided by \\(n\\), and the MSE is the L2 norm squared, divided by \\(n\\).

## Direction only

Divide the vector by its own norm, that is, multiply it by the scalar \\(1/5\\):

\\[
\\frac{\\mathbf{v}}{\\lVert \\mathbf{v} \\rVert} = \\frac{(3, \\; 4)}{5} = (0.6, \\; 0.8)
\\]

The result has norm 1, because \\(0.36 + 0.64 = 1\\). A vector of norm 1 is a **unit vector**. It keeps the direction and throws the size away. You have seen this one in the table of lesson 11, where the step \\((0.6, \\; 0.8)\\) was the gradient \\((3, \\; 4)\\) divided by 5. Every vector, except the zero vector, splits like this into a size and a direction: \\((3, \\; 4) = 5 \\cdot (0.6, \\; 0.8)\\).

Papers call this division **normalizing** the vector. In lesson 11, normalizing meant subtracting the mean and dividing by the spread: these are different operations with the same name, and only the context tells you which one it is. The zero vector has no direction and cannot be normalized, because the calculation would be a division by zero.

# On the computer

NumPy does these calculations in a way that looks like the formulas:

```python
import numpy as np

a = np.array([3.0, 4.0])
b = np.array([2.0, -1.0])

a + b                           # [5. 3.]
b - a                           # [-1. -5.]
0.5 * a + 0.5 * b               # [2.5 1.5]
np.linalg.norm(a)               # 5.0
np.linalg.norm(a, ord=1)        # 7.0
np.linalg.norm(a, ord=np.inf)   # 4.0
a / np.linalg.norm(a)           # [0.6 0.8]
```

A plain Python list is not a vector. With lists, `[3, 4] + [2, -1]` gives `[3, 4, 2, -1]`, because the `+` glues one to the other, and `2 * [3, 4]` gives `[3, 4, 3, 4]`. The program doesn't complain.

# Vectors in ML

## Embeddings

A network doesn't read words. Each word is replaced by a vector, its **embedding**, and the components of these vectors are parameters that training adjusts. After training, words used in similar contexts tend to end up with vectors that are close together. An example with made-up numbers and only two components:

| Word | Embedding |
|---|---|
| cat | \\((2, \\; 6)\\) |
| dog | \\((2.6, \\; 6.8)\\) |
| truck | \\((8, \\; -2)\\) |

From cat to dog, the difference is \\((0.6, \\; 0.8)\\), and the distance is 1. From cat to truck, the difference is \\((6, \\; -8)\\), and the distance is \\(\\sqrt{36 + 64} = 10\\).

Don't take the example literally. Real embeddings have hundreds or thousands of components, and the axes have no meaning that anyone can name. What the example shows is the use: the question "are these two words alike?" becomes a calculation with vectors.

## The training step

In lesson 11, the rule of gradient descent fit in one line, with all the parameters inside \\(\\theta\\). Now that line can be read as a calculation with vectors:

\\[
\\boldsymbol{\\theta} \\leftarrow \\boldsymbol{\\theta} - \\eta \\, \\nabla L
\\]

The arrow pointing left means "becomes", like the `=` of a program, and plays the part of the "new" that appeared in lesson 11. The \\(\\boldsymbol{\\theta}\\) is the vector with all the parameters, and the \\(\\nabla L\\) is another vector of the same dimension, with one partial derivative for each parameter. The scalar \\(\\eta\\) shrinks the gradient, the minus sign turns the arrow around, and the sum moves the point \\(\\boldsymbol{\\theta}\\).

On the map of lesson 11, the gradient at the point \\((2, \\; 1)\\) was \\((4, \\; 6)\\). With \\(\\eta = 0.1\\):

\\[
(2, \\; 1) - 0.1 \\cdot (4, \\; 6) = (2, \\; 1) - (0.4, \\; 0.6) = (1.6, \\; 0.4)
\\]

The displacement was \\((-0.4, \\; -0.6)\\), of length \\(0.1 \\cdot \\lVert (4, \\; 6) \\rVert = 0.1 \\cdot \\sqrt{52} \\approx 0.72\\). The size of the step is the learning rate **times the norm of the gradient**. The learning rate alone doesn't tell you how far the parameters move.

## The size of the weights

In the last exercise of lesson 5, the loss gained a regularization term, \\(\\lambda \\sum\_j w\_j^2\\). That sum of squares is the norm of the vector of weights, squared:

\\[
L = \\text{MSE} + \\lambda \\, \\lVert \\mathbf{w} \\rVert^2
\\]

For \\(\\mathbf{w} = (3, \\; -1, \\; 2)\\), \\(\\lVert \\mathbf{w} \\rVert^2 = 9 + 1 + 4 = 14\\), the same 14 of that exercise. The name "L2 regularization" comes from here. The partial derivative of this term with respect to \\(w\_j\\) is \\(2 \\lambda w\_j\\), so gradient descent pulls each weight back toward zero, with a force proportional to the size of the weight.

## Gradient clipping

In lesson 9, you met the exploding gradient, the product of many factors larger than 1 that grows out of control. When it shows up, the norm of the gradient becomes huge, and a single step wrecks the training. The remedy proposed by Pascanu, Mikolov and Bengio (2013, "On the difficulty of training recurrent neural networks", ICML) is to put a ceiling on the norm. If it goes over a limit, the gradient \\(\\mathbf{g}\\) is shrunk until its norm equals the limit:

\\[
\\mathbf{g} \\leftarrow \\frac{\\text{limit}}{\\lVert \\mathbf{g} \\rVert} \\, \\mathbf{g} \\qquad \\text{if } \\lVert \\mathbf{g} \\rVert > \\text{limit}
\\]

With \\(\\mathbf{g} = (3, \\; 4)\\) and a limit of 2.5, the norm is 5, the factor is \\(2.5 / 5 = 0.5\\) and the gradient becomes \\((1.5, \\; 2)\\). This is **gradient clipping**. Move the limit and the arrow:

{{ result_chart(id="clipping", title="Gradient clipping by the norm", description="Interactive figure: a draggable gradient, initially (3, 4), and a circle whose radius is the limit, 2.5. The norm 5 goes over the limit, and the gradient is multiplied by 0.5 and becomes (1.5, 2), in the same direction.") }}

The circle is the line of the vectors whose norm equals the limit. A gradient that ends inside it goes through untouched. One that ends outside is pulled back to the edge, along its own arrow. The direction never changes, only the size.

In PyTorch, it is one line between `loss.backward()` and `optimizer.step()`:

```python
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
```

The function treats the gradients of all the parameters as a single long vector and shrinks them all by the same factor.

# Where people stumble

The most common mistake is adding lengths. The norm of the sum is not the sum of the norms: \\((3, \\; 0)\\) has length 3, \\((0, \\; 4)\\) has length 4, and the sum of the two, \\((3, \\; 4)\\), has length 5, not 7. The straight line is never longer than the route with a stop, so \\(\\lVert \\mathbf{a} + \\mathbf{b} \\rVert \\le \\lVert \\mathbf{a} \\rVert + \\lVert \\mathbf{b} \\rVert\\), and the two sides are equal only when the two arrows point the same way.

The second is mixing up the norm and its square. For \\(\\mathbf{w} = (3, \\; -1, \\; 2)\\), \\(\\lVert \\mathbf{w} \\rVert^2 = 14\\) and \\(\\lVert \\mathbf{w} \\rVert = \\sqrt{14} \\approx 3.74\\). In \\(\\lVert \\mathbf{w} \\rVert\_2^2\\), the 2 at the bottom says which ruler it is and the one at the top is an exponent. The square does not even behave like a distance. From point 0 to point 2, the distance is 2, and its square is 4. With a stop at 1, the squares of the two stretches add up to \\(1 + 1 = 2\\), and no trip gets shorter because of a stop. The MSE is made of these squares. If you want a distance, take the root, as in the RMSE of lesson 3.

The last is forgetting what normalization erases. Once divided by their norms, \\((3, \\; 4)\\) and \\((30, \\; 40)\\) are the same vector. Sometimes that is what you want. Other times the size was the information.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\mathbf{v} = (v\_1, \\; v\_2)\\) | vector: a list of numbers with an order; \\(v\_i\\) is component \\(i\\) |
| \\(\\mathbf{v} \\in \\mathbb{R}^n\\) | \\(\\mathbf{v}\\) is a list of \\(n\\) numbers |
| \\(\\mathbf{a} + \\mathbf{b}\\) and \\(c\\,\\mathbf{v}\\) | sum and product by a scalar \\(c\\), component by component |
| \\(\\mathbf{b} - \\mathbf{a}\\) | the path from \\(\\mathbf{a}\\) to \\(\\mathbf{b}\\) |
| \\((1 - t)\\,\\mathbf{a} + t\\,\\mathbf{b}\\) | interpolation between \\(\\mathbf{a}\\) and \\(\\mathbf{b}\\) |
| \\(a^2 + b^2 = c^2\\) | Pythagorean theorem, for legs \\(a\\) and \\(b\\) and hypotenuse \\(c\\) |
| \\(\\lVert \\mathbf{v} \\rVert\\) or \\(\\lVert \\mathbf{v} \\rVert\_2\\) | L2 norm: root of the sum of the squares, the length of the arrow |
| \\(\\lVert \\mathbf{v} \\rVert\_1\\) and \\(\\lVert \\mathbf{v} \\rVert\_\\infty\\) | sum of the absolute values and largest absolute value |
| \\(\\lVert \\mathbf{q} - \\mathbf{p} \\rVert\\) | distance between \\(\\mathbf{p}\\) and \\(\\mathbf{q}\\) |
| unit vector | vector of norm 1; \\(\\mathbf{v} / \\lVert \\mathbf{v} \\rVert\\) keeps only the direction |
| \\(\\boldsymbol{\\theta} \\leftarrow \\boldsymbol{\\theta} - \\eta \\, \\nabla L\\) | gradient descent; the step measures \\(\\eta \\, \\lVert \\nabla L \\rVert\\) |
| gradient clipping | shrinking the gradient when its norm goes over a limit |

# Exercises

**1.** For \\(\\mathbf{a} = (2, \\; -1, \\; 4)\\) and \\(\\mathbf{b} = (0, \\; 3, \\; -2)\\), calculate \\(\\mathbf{a} + \\mathbf{b}\\), \\(\\mathbf{b} - \\mathbf{a}\\) and \\(3\\,\\mathbf{a} - 2\\,\\mathbf{b}\\).

{% solution() %}
\\[
\\begin{aligned}
\\mathbf{a} + \\mathbf{b} &= (2 + 0, \\; -1 + 3, \\; 4 - 2) = (2, \\; 2, \\; 2) \\\\
\\mathbf{b} - \\mathbf{a} &= (0 - 2, \\; 3 + 1, \\; -2 - 4) = (-2, \\; 4, \\; -6) \\\\
3\\,\\mathbf{a} - 2\\,\\mathbf{b} &= (6, \\; -3, \\; 12) - (0, \\; 6, \\; -4) = (6, \\; -9, \\; 16)
\\end{aligned}
\\]
{% end %}

**2.** Calculate the L1, L2 and L∞ norms of \\((-6, \\; 8)\\) and of \\((1, \\; -2, \\; 2)\\).

{% solution() %}
For \\((-6, \\; 8)\\): L1 \\(= 6 + 8 = 14\\), L2 \\(= \\sqrt{36 + 64} = 10\\) and L∞ \\(= 8\\).

For \\((1, \\; -2, \\; 2)\\): L1 \\(= 1 + 2 + 2 = 5\\), L2 \\(= \\sqrt{1 + 4 + 4} = 3\\) and L∞ \\(= 2\\).
{% end %}

**3.** The points \\(\\mathbf{p} = (1, \\; 2)\\) and \\(\\mathbf{q} = (4, \\; 6)\\) are two street corners. Calculate the distance between them and the unit vector that points from \\(\\mathbf{p}\\) to \\(\\mathbf{q}\\). Where are you after walking 2 blocks in a straight line in that direction, starting from \\(\\mathbf{p}\\)?

{% solution() %}
The way is \\(\\mathbf{q} - \\mathbf{p} = (3, \\; 4)\\), the distance is \\(\\sqrt{9 + 16} = 5\\), and the unit vector is \\((3, \\; 4) / 5 = (0.6, \\; 0.8)\\). Walking 2 in that direction is adding the unit vector twice:

\\[
(1, \\; 2) + 2 \\cdot (0.6, \\; 0.8) = (1 + 1.2, \\; 2 + 1.6) = (2.2, \\; 3.6)
\\]
{% end %}

**4.** With the made-up embeddings of the lesson, cat \\(= (2, \\; 6)\\) and truck \\(= (8, \\; -2)\\), calculate the interpolation with \\(t = 0.25\\), starting from cat. How far from cat is that point?

{% solution() %}
\\[
0.75 \\cdot (2, \\; 6) + 0.25 \\cdot (8, \\; -2) = (1.5, \\; 4.5) + (2, \\; -0.5) = (3.5, \\; 4)
\\]

The difference to cat is \\((3.5 - 2, \\; 4 - 6) = (1.5, \\; -2)\\), of norm \\(\\sqrt{2.25 + 4} = 2.5\\). That is a quarter of the total distance, which was 10, as \\(t = 0.25\\) promised.
{% end %}

**5.** Redo the four steps of the proof of the Pythagorean theorem for a triangle with legs 5 and 12. Then answer: does a triangle with sides 4, 5 and 6 have a right corner?

{% solution() %}
The big square has side \\(5 + 12 = 17\\) and area \\(17^2 = 289\\). Each triangle has area \\(5 \\cdot 12 / 2 = 30\\), and the four take up 120. That leaves \\(289 - 120 = 169\\) for the square in the middle, and the hypotenuse is \\(\\sqrt{169} = 13\\). By the theorem, \\(25 + 144 = 169\\).

If the triangle with sides 4, 5 and 6 had a right corner, the hypotenuse would be the longest side, 6, and \\(4^2 + 5^2 = 6^2\\) would hold. But \\(16 + 25 = 41\\), and \\(6^2 = 36\\). It doesn't.
{% end %}

**6.** A model has parameters \\(\\boldsymbol{\\theta} = (1, \\; -2, \\; 0.5)\\), and the gradient of the loss is \\(\\nabla L = (2, \\; -1, \\; 2)\\). Take one step of gradient descent with \\(\\eta = 0.1\\). What is the length of the step?

{% solution() %}
\\[
\\boldsymbol{\\theta} - \\eta \\, \\nabla L = (1, \\; -2, \\; 0.5) - (0.2, \\; -0.1, \\; 0.2) = (0.8, \\; -1.9, \\; 0.3)
\\]

The norm of the gradient is \\(\\sqrt{4 + 1 + 4} = 3\\), and the step measures \\(0.1 \\cdot 3 = 0.3\\).
{% end %}

**7.** Apply gradient clipping with a limit of 1 to the gradients \\((-12, \\; 5)\\) and \\((0.3, \\; -0.4)\\). With that limit and \\(\\eta = 0.01\\), what is the largest step the gradient descent of lesson 10 can take?

{% solution() %}
The norm of \\((-12, \\; 5)\\) is \\(\\sqrt{144 + 25} = 13\\), larger than 1. The factor is \\(1/13\\), and the gradient becomes \\((-12/13, \\; 5/13) \\approx (-0.923, \\; 0.385)\\), of norm 1.

The norm of \\((0.3, \\; -0.4)\\) is \\(\\sqrt{0.09 + 0.16} = 0.5\\), smaller than 1. The gradient goes through untouched.

After clipping, no gradient has a norm larger than 1, and the step measures at most \\(0.01 \\cdot 1 = 0.01\\).
{% end %}

**8.** A search engine compares three made-up embeddings: \\(\\mathbf{a} = (3, \\; 4)\\), \\(\\mathbf{b} = (6, \\; 8)\\) and \\(\\mathbf{c} = (4, \\; 3)\\). By distance, which of the other two is closer to \\(\\mathbf{a}\\)? Normalize the three and compare again. What changed?

{% solution() %}
Before: \\(\\lVert \\mathbf{b} - \\mathbf{a} \\rVert = \\lVert (3, \\; 4) \\rVert = 5\\) and \\(\\lVert \\mathbf{c} - \\mathbf{a} \\rVert = \\lVert (1, \\; -1) \\rVert = \\sqrt{2} \\approx 1.41\\). The closest is \\(\\mathbf{c}\\).

The norms are 5, 10 and 5. After normalizing, \\(\\mathbf{a}\\) and \\(\\mathbf{b}\\) become the same vector, \\((0.6, \\; 0.8)\\), and \\(\\mathbf{c}\\) becomes \\((0.8, \\; 0.6)\\). The distance from \\(\\mathbf{a}\\) to \\(\\mathbf{b}\\) drops to 0, and the one from \\(\\mathbf{a}\\) to \\(\\mathbf{c}\\) is \\(\\lVert (0.2, \\; -0.2) \\rVert = \\sqrt{0.08} \\approx 0.28\\).

Without the size, only the direction counts, and \\(\\mathbf{b}\\) points the same way as \\(\\mathbf{a}\\). To say how much two directions differ, we still need to measure the opening between two arrows. That takes angles, the subject of the next lesson.
{% end %}
