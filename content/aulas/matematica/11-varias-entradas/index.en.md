+++
title = "Several inputs"
description = "Partial derivatives and the gradient explained with a two-tap shower and a trail map, up to finding the best line for the rents without trial and error"
date = "2026-12-22"
weight = 11
slug = "varias-entradas"

[taxonomies]
tags = ["mathematics", "derivatives"]

[extra]
d3 = true
chart_script = "lesson-gradient"
math = true
toc = true
+++

# The shower with two taps

A shower mixes hot water, at 60 degrees Celsius, with cold water, at 20. You open the hot tap to \\(q\\) liters per minute and the cold one to \\(f\\). The temperature of the mix is a weighted average, as in lesson 5:

\\[
T(q, f) = \\frac{60q + 20f}{q + f}
\\]

With 2 liters of each, it comes out at 40 degrees. There are two inputs, and the question "how much does the output change if I move the input?" is now incomplete. It doesn't say **which** tap.

The fix is what you already do in the shower: move one tap at a time and leave the other alone.

{{ result_chart(id="chuveiro", title="Temperature of a shower with two taps", description="Interactive figure: adjustable flow of hot and cold water. With 2 liters per minute of each, the temperature is 40 degrees. The derivative with respect to the hot water is 5 degrees per liter per minute, and with respect to the cold water it is −5.") }}

# Partial derivative

The derivative with respect to one input, with the others frozen, is called a **partial derivative**. The symbol is a rounded d:

\\[
\\frac{\\partial T}{\\partial q} \\qquad\\qquad \\frac{\\partial T}{\\partial f}
\\]

The \\(\\partial\\) warns you that there are other variables, and that they are standing still. There is no new rule. Treat the other letters as numbers and differentiate the usual way.

Practice with a simpler function, \\(g(x, y) = x^2 y + 3y\\):

- with respect to \\(x\\), the \\(y\\) is a number. The term \\(x^2 y\\) is "a number times \\(x^2\\)", and the derivative is \\(2xy\\). The term \\(3y\\) has no \\(x\\), so it is a constant, and the derivative is zero. Result: \\(\\frac{\\partial g}{\\partial x} = 2xy\\).
- with respect to \\(y\\), the \\(x\\) is a number. The term \\(x^2 y\\) is "a number times \\(y\\)", and the derivative is \\(x^2\\). The other one gives 3. Result: \\(\\frac{\\partial g}{\\partial y} = x^2 + 3\\).

If you get stuck, replace the frozen letter with any number, differentiate, and then put the letter back.

The shower calls for the quotient rule. With respect to \\(q\\), the derivative of the top is 60 and that of the bottom is 1:

\\[
\\frac{\\partial T}{\\partial q} = \\frac{60(q + f) - (60q + 20f) \\cdot 1}{(q + f)^2} = \\frac{40f}{(q + f)^2}
\\]

With \\(q = 2\\) and \\(f = 2\\), that is \\(80 / 16 = 5\\) degrees for each extra liter per minute of hot water. The same calculation for the cold tap gives \\(-\\frac{40q}{(q + f)^2} = -5\\). Notice that the answer depends on both taps. With everything wide open, a quarter turn barely changes the temperature. With little water, the same turn scalds you.

## The picture

With one input, the graph is a curve. With two, it is a surface, a landscape with latitude, longitude and altitude. Freezing one input means cutting the landscape with a straight knife. On the edge of the cut an ordinary curve appears, and the partial derivative is its slope:

{{ lesson_video(name="partial-slices-en", title="Animation: a plane cuts through a surface, and the cut shows a curve with its tangent line", caption="With y held still, the cut through the surface is a curve that depends only on x. The partial derivative is the slope of the tangent to that curve.") }}

# The gradient

Put the partial derivatives together in a list, in the order of the inputs. That list is the **gradient**, and its symbol is an upside-down triangle, called nabla:

\\[
\\nabla g = \\left( \\frac{\\partial g}{\\partial x}, \\; \\frac{\\partial g}{\\partial y} \\right)
\\]

For \\(g(x, y) = x^2 y + 3y\\) at the point \\((2, 1)\\), it is \\((2 \\cdot 2 \\cdot 1, \\; 2^2 + 3) = (4, 7)\\).

The gradient has one item for each input. When a model has 7 billion parameters, the gradient of the loss has 7 billion numbers, one for each of them. That is why it takes as much memory as the model itself.

If you move both inputs a little at the same time, the effects add up:

\\[
\\Delta g \\approx \\frac{\\partial g}{\\partial x} \\cdot \\Delta x + \\frac{\\partial g}{\\partial y} \\cdot \\Delta y
\\]

It is the little nudge from lesson 7, one for each input. Starting from \\((2, 1)\\), increase \\(x\\) by 0.01 and \\(y\\) by 0.02. The prediction is \\(4 \\cdot 0.01 + 7 \\cdot 0.02 = 0.18\\). The exact calculation gives 0.1809.

## Where it points

A trail map shows the landscape with **contour lines**. Each line connects points of the same altitude, and from one line to the next the altitude always changes by the same amount. That is why, where the lines are tightly packed, the climb is steep. Walking along a line, you go neither up nor down.

The gradient is a list of two numbers, and you can draw it on the map as an arrow: so much sideways, so much upward. The map below belongs to another function, \\(x^2 + 3y^2\\), with gradient \\((2x, \\; 6y)\\). Drag the point:

{{ result_chart(id="mapa", title="Contour lines and the gradient", description="Interactive figure: contour lines of the function x squared plus 3 y squared, with a point you can drag. The gradient arrow crosses the contour lines at a right angle. At the point (2, 1), the gradient is (4, 6).") }}

The solid arrow is the gradient, and the dashed one points the opposite way. You probably noticed two things. The arrow crosses the lines at a right angle. And it is long where the lines are tightly packed.

**The gradient points to where the function climbs fastest.** You can check this with numbers. Suppose that, at some point, the gradient is \\((3, 4)\\), and you are going to take a step of length 1. The step is \\((\\Delta x, \\Delta y)\\): some amount sideways and some amount up. Those two stretches and the step itself form a triangle with a square corner, and the Pythagorean theorem says that the square of the long side is the sum of the squares of the other two (lesson 13 shows why). For the step to have length 1, \\(\\Delta x^2 + \\Delta y^2\\) has to be 1, as in \\(0.6^2 + 0.8^2 = 0.36 + 0.64 = 1\\). Compare a few directions:

| Step of length 1 | Predicted climb |
|---|---|
| \\((1, 0)\\), just to the right | \\(3 \\cdot 1 + 4 \\cdot 0 = 3\\) |
| \\((0, 1)\\), just upward | \\(3 \\cdot 0 + 4 \\cdot 1 = 4\\) |
| \\((0.8, \\; 0.6)\\) | \\(2.4 + 2.4 = 4.8\\) |
| \\((0.6, \\; 0.8)\\), along the gradient | \\(1.8 + 3.2 = 5\\) |
| \\((0.8, \\; -0.6)\\), at a right angle to it: the row above with its numbers swapped and one sign flipped | \\(2.4 - 2.4 = 0\\) |

Adding up the effects works for small moves, and a step of length 1 may not be small. Picture every step in the table shrunk a hundred times: the climbs shrink along with it, and the comparison between directions stays the same.

The fourth row wins. The step \\((0.6, \\; 0.8)\\) is \\((3, 4)\\) itself divided by 5, so it points the same way. The last row follows the contour line: at a right angle to the gradient, the predicted climb is zero. In a large step a difference is left over, because the line bends and the step goes straight. The proof for any direction uses the dot product, a topic of the next module.

# Going down with two parameters

If the gradient points to the steepest climb, its opposite points to the steepest descent. The rule from the last lesson holds for each parameter:

\\[
\\begin{aligned}
w\_{\\text{new}} &= w - \\eta \\cdot \\frac{\\partial L}{\\partial w} \\\\
b\_{\\text{new}} &= b - \\eta \\cdot \\frac{\\partial L}{\\partial b}
\\end{aligned}
\\]

Calculate both partial derivatives **before** updating any parameter. If you update \\(w\\) first and use the new \\(w\\) in the derivative for \\(b\\), you are no longer at the same point of the landscape.

Papers gather all the parameters in \\(\\theta\\) and write everything at once:

\\[
\\theta\_{\\text{new}} = \\theta - \\eta \\, \\nabla\_\\theta L
\\]

The small \\(\\theta\\) below the nabla tells you what you are differentiating with respect to. It is the parameters, and not the data.

# The best line, without trial and error

In lesson 2 I said that the best line for the rents was \\(28x + 460\\) and promised to show where it came from. Now I can. The loss depends on two parameters:

\\[
L(w, b) = \\frac{1}{n} \\sum\_{i=1}^{n} (w x\_i + b - y\_i)^2
\\]

The partial derivatives come from the chain rule. You already calculated the one for \\(w\\), with 460 in place of \\(b\\). The one for \\(b\\) is the same, with 1 in place of \\(x\_i\\):

\\[
\\frac{\\partial L}{\\partial w} = \\frac{2}{n} \\sum\_{i=1}^{n} (w x\_i + b - y\_i) \\, x\_i
\\qquad\\qquad
\\frac{\\partial L}{\\partial b} = \\frac{2}{n} \\sum\_{i=1}^{n} (w x\_i + b - y\_i)
\\]

At the bottom of the valley, the ground is flat in both directions, and both are zero. In the last lesson you saw that flat ground is not always the bottom of a valley. Here it is. Each error, \\(w x\_i + b - y\_i\\), is a straight line in \\(w\\) and in \\(b\\), and a sum of squares of lines like these is a bowl with no hills, where the only flat place is the bottom. A neural network loses this: its loss also adds up squares, but the errors are no longer straight lines in the weights.

Start with the second. It says that the sum of the errors is zero, and so is their average. Split the average into pieces:

\\[
w \\bar{x} + b - \\bar{y} = 0 \\quad \\Rightarrow \\quad b = \\bar{y} - w \\bar{x}
\\]

The best line goes through the average point of the data, \\((\\bar{x}, \\bar{y})\\). Here, the average area is 55 and the average rent is 2,000.

Now replace \\(b\\) with \\(\\bar{y} - w\\bar{x}\\) in the error of each apartment. It becomes

\\[
w x\_i + \\bar{y} - w \\bar{x} - y\_i = w(x\_i - \\bar{x}) - (y\_i - \\bar{y})
\\]

Only the distances to the average remain. The \\(x\_i\\) that multiplies the error in the first equation still needs the same treatment. Without the \\(2/n\\), which doesn't change where they are zero, the two equations say

\\[
\\sum\_i \\text{error}\_i \\, x\_i = 0 \\qquad\\qquad \\sum\_i \\text{error}\_i = 0
\\]

Multiply the second by \\(\\bar{x}\\), which is the same number in every term. It is still zero, and taking zero away from the first doesn't change it:

\\[
\\sum\_i \\text{error}\_i \\, x\_i - \\sum\_i \\text{error}\_i \\, \\bar{x} = \\sum\_i \\text{error}\_i \\, (x\_i - \\bar{x}) = 0
\\]

Now write the error out in full. In the second line, I expanded the parenthesis, split it into two sums and took the \\(w\\) out of the sum, because it is the same in every term:

\\[
\\begin{aligned}
\\sum\_i \\bigl( w(x\_i - \\bar{x}) - (y\_i - \\bar{y}) \\bigr) (x\_i - \\bar{x}) &= 0 \\\\
w \\sum\_i (x\_i - \\bar{x})^2 - \\sum\_i (x\_i - \\bar{x})(y\_i - \\bar{y}) &= 0 \\\\
w \\sum\_i (x\_i - \\bar{x})^2 &= \\sum\_i (x\_i - \\bar{x})(y\_i - \\bar{y}) \\\\
w &= \\frac{\\sum\_i (x\_i - \\bar{x})(y\_i - \\bar{y})}{\\sum\_i (x\_i - \\bar{x})^2}
\\end{aligned}
\\]

Fill in the table:

| \\(x\_i - 55\\) | \\(y\_i - 2{,}000\\) | Product | \\((x\_i - 55)^2\\) |
|---|---|---|---|
| −25 | −700 | 17,500 | 625 |
| −15 | −500 | 7,500 | 225 |
| −5 | −50 | 250 | 25 |
| 5 | 100 | 500 | 25 |
| 15 | 550 | 8,250 | 225 |
| 25 | 600 | 15,000 | 625 |
| | **Sum** | **49,000** | **1,750** |

\\[
w = \\frac{49{,}000}{1{,}750} = 28 \\qquad\\qquad b = 2{,}000 - 28 \\cdot 55 = 460
\\]

It is the line from lesson 2, exact, in a single calculation. This is called the method of **least squares**. It works for linear regression because the equations are simple. All it asks is that the \\(x\_i\\) are not all the same. If the six apartments had 55 m², the sum at the bottom would be zero, and the data would say nothing about the slope: every line through the mean rent at 55 would have the same MSE. For a neural network there is no formula like this, and what is left is going down step by step.

# Ravines

With one parameter, the rent training reached the bottom in eight steps. With both free, starting from \\(w = 0\\) and \\(b = 0\\), the story is different. With the same learning rate of 0.0001, after 100 thousand steps the training is at \\(w \\approx 29.3\\) and \\(b \\approx 381\\). The right answer is 28 and 460.

The landscape is to blame. Moving \\(w\\) by 1 changes the prediction by some 55 dollars, because it multiplies the area. Moving \\(b\\) by 1 changes it by 1 dollar. The valley becomes a ravine: very steep walls in the direction of \\(w\\), and a long, almost flat floor. The wall forces the learning rate to be tiny, and with it the walk along the floor never ends.

{{ result_chart(id="ravina", title="Gradient descent in a round valley and in a ravine", description="Interactive figure: 30 steps of gradient descent on the contour lines of a loss with two inputs. With stretch 1 the lines are circles, and the path goes straight to the center. With stretch 20, even with the best fixed learning rate, the path zigzags, and after 30 steps 5% of the distance is still left.") }}

The remedy is to change the scale of the data. Replace the area with \\(u = \\frac{x - 55}{10}\\), which counts how many tens of square meters the apartment is above the average. The values of \\(u\\) go from −2.5 to 2.5. The landscape becomes much rounder, the learning rate can go up to 0.1, and in about 40 steps the training reaches the bottom. The line you get is the same, written in a different way.

This is the **normalization** of the inputs. In general, you subtract the average and divide by a measure of how spread out the data are. The normalization layers inside networks, such as batch norm and layer norm, do something similar to the intermediate values.

{% note(header="What a saddle point is") %}
With two inputs, a new kind of flat place appears: a minimum in one direction and a maximum in the other, like a horse saddle or a Pringles chip. The gradient is zero, but there is a way down. In networks with many parameters, such points are believed to be far more common than bad local minima, because for a minimum the landscape has to climb in **every** direction at the same time.
{% end %}

# Where people stumble

The most common mistake is differentiating the letter that should be standing still. In \\(\\frac{\\partial}{\\partial x}(x^2 y)\\), the \\(y\\) comes out untouched, like the 5 in \\(5x^2\\).

The second is erasing a term that multiplies. An **added** constant disappears, a **multiplying** constant stays. In \\(3y\\), differentiating with respect to \\(x\\), everything disappears. In \\(x^2 y\\), the \\(y\\) stays.

The third is thinking that the gradient points to the bottom of the valley. It points to the steepest climb *at that point*. Its opposite is the best direction for a small step, and in a ravine it barely looks toward the bottom.

The last one is picturing the gradient as an arrow on the landscape, going up the hillside. It lives on the map, and it has one coordinate per input. The height is not part of it.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\frac{\\partial f}{\\partial x}\\) | partial derivative: only \\(x\\) varies, the rest stands still |
| \\(\\nabla f\\) | gradient: the list of partial derivatives |
| \\(\\Delta f \\approx \\frac{\\partial f}{\\partial x} \\Delta x + \\frac{\\partial f}{\\partial y} \\Delta y\\) | the effects of the nudges add up |
| contour line | points with the same output, at a right angle to the gradient |
| \\(\\theta - \\eta \\, \\nabla\_\\theta L\\) | gradient descent with all the parameters |
| least squares | the best line, by solving gradient equal to zero |
| normalization | putting the inputs on a similar scale to make the valley rounder |
| saddle point | zero gradient, a minimum in one direction and a maximum in another |

# Exercises

**1.** Calculate the partial derivatives: a) \\(f(x, y) = 3x + 5y\\), b) \\(f(x, y) = x y^2\\), c) \\(f(x, y) = x^2 + y^2 - 4x\\).

{% solution() %}
a) \\(\\frac{\\partial f}{\\partial x} = 3\\) and \\(\\frac{\\partial f}{\\partial y} = 5\\)

b) \\(\\frac{\\partial f}{\\partial x} = y^2\\) and \\(\\frac{\\partial f}{\\partial y} = 2xy\\)

c) \\(\\frac{\\partial f}{\\partial x} = 2x - 4\\) and \\(\\frac{\\partial f}{\\partial y} = 2y\\)
{% end %}

**2.** The predicted rent was \\(\\hat{y} = 25 x\_1 + 300 x\_2 + 200\\), with \\(x\_1\\) in square meters and \\(x\_2\\) in bedrooms. What are the partial derivatives with respect to \\(x\_1\\) and to \\(x\_2\\)? And with respect to the weight \\(w\_1\\), for an apartment of 60 m² with 2 bedrooms?

{% solution() %}
With respect to the inputs, 25 dollars per square meter and 300 dollars per bedroom. They are the weights.

With respect to \\(w\_1\\), the term that matters is \\(w\_1 x\_1\\), and the derivative is \\(x\_1 = 60\\). Increasing the weight by 1 increases the prediction for this apartment by 60 dollars.
{% end %}

**3.** For \\(f(x, y) = x^2 + 3y^2\\), calculate the gradient at \\((2, 1)\\) and take one step of gradient descent with \\(\\eta = 0.1\\). Did the function decrease?

{% solution() %}
\\[
\\nabla f = (2x, \\; 6y) = (4, 6)
\\]

The new point is \\((2 - 0.4, \\; 1 - 0.6) = (1.6, \\; 0.4)\\). The function was \\(4 + 3 = 7\\) and became \\(2.56 + 0.48 = 3.04\\). It decreased.
{% end %}

**4.** At some point, the gradient of a function is \\((0.5, \\; -2)\\). Estimate the change in the output if the first input increases by 0.1 and the second increases by 0.05.

{% solution() %}
\\[
0.5 \\cdot 0.1 + (-2) \\cdot 0.05 = 0.05 - 0.1 = -0.05
\\]
{% end %}

**5.** Find the point where the gradient of \\(f(x, y) = x^2 + y^2 - 4x + 2y\\) is zero.

{% solution() %}
\\[
\\begin{aligned}
2x - 4 &= 0 \\quad \\Rightarrow \\quad x = 2 \\\\
2y + 2 &= 0 \\quad \\Rightarrow \\quad y = -1
\\end{aligned}
\\]

The point is \\((2, -1)\\), with \\(f = 4 + 1 - 8 - 2 = -5\\). It is a minimum, because the function is a parabola opening upward in each of the two inputs, with no term that mixes them.
{% end %}

**6.** Find the best line for the points \\((1, 2)\\), \\((2, 3)\\) and \\((3, 7)\\) with the least squares formulas.

{% solution() %}
The averages are \\(\\bar{x} = 2\\) and \\(\\bar{y} = 4\\). The distances are \\((-1, 0, 1)\\) in \\(x\\) and \\((-2, -1, 3)\\) in \\(y\\).

\\[
w = \\frac{(-1)(-2) + 0 \\cdot (-1) + 1 \\cdot 3}{1 + 0 + 1} = \\frac{5}{2} = 2.5
\\qquad\\qquad
b = 4 - 2.5 \\cdot 2 = -1
\\]

The line is \\(\\hat{y} = 2.5x - 1\\).
{% end %}

**7.** For \\(f(x, y) = x^2 - y^2\\), show that the gradient is zero at \\((0, 0)\\). Is it a minimum?

{% solution() %}
The gradient is \\((2x, \\; -2y)\\), which at \\((0, 0)\\) is \\((0, 0)\\).

It is not a minimum. Moving only in \\(x\\), the function goes up: \\(f(0.1, \\; 0) = 0.01\\). Moving only in \\(y\\), it goes down: \\(f(0, \\; 0.1) = -0.01\\). It is a saddle point.
{% end %}

**8.** A model takes the age (from 0 to 100) and the income in dollars (from 0 to 50,000). Which of the two inputs will dictate the size of the learning rate, if nothing is done? What would you do?

{% solution() %}
The income. The derivative with respect to its weight is multiplied by numbers of up to 50,000, so the wall of the valley in that direction is much steeper. The learning rate would have to be tiny, and the weight of the age would barely move.

The remedy is to normalize: subtract the average and divide by a measure of the spread, for both inputs.
{% end %}
