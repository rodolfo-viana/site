+++
title = "The slope of a curve"
description = "What a speedometer measures, why a curve looks straight up close and how this becomes the derivative, worked out step by step from its definition"
date = "2026-12-22"
weight = 7
slug = "a-inclinacao-de-uma-curva"

[taxonomies]
tags = ["mathematics", "derivatives"]

[extra]
d3 = true
chart_script = "lesson-slope"
math = true
toc = true
+++

# The speedometer

A car is stopped at a red light. The light turns green, the car pulls away, and someone writes down the distance covered at each second:

| Time \\(t\\) (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Distance \\(d\\) (m) | 0 | 1 | 4 | 9 | 16 |
| How far it went in the last second (m) | | 1 | 3 | 5 | 7 |

The distance is \\(d(t) = t^2\\), a curve from lesson 3. The car covers more ground each second, because it is picking up speed.

Speed is distance divided by time. It is the slope from lesson 2, with meters on top and seconds at the bottom:

\\[
\\text{average speed} = \\frac{\\Delta d}{\\Delta t}
\\]

Over the whole 4 seconds, the car did \\(16 / 4 = 4\\) meters per second. But that number is an average. At the start the car was going slower than that, and at the end it was going faster.

The speedometer answers a different question. At the instant \\(t = 3\\), the needle points to a number, and that number holds for that instant, not for the whole stretch. I want to know which number it is.

The difficulty is that the formula needs two instants. With only one, the car went 0 meters in 0 seconds, and \\(0/0\\) gives no answer at all. This whole lesson is about getting around that.

# Shrinking the interval

If you can't use one instant, use two that are very close together. Start with an interval of 1 second, from \\(t = 3\\) to \\(t = 4\\):

\\[
\\frac{d(4) - d(3)}{4 - 3} = \\frac{16 - 9}{1} = 7 \\text{ m/s}
\\]

During that second the car kept speeding up, so 7 is a bit too much. Cut the interval down to a tenth of a second. Since \\(3.1^2 = 9.61\\):

\\[
\\frac{d(3.1) - d(3)}{0.1} = \\frac{9.61 - 9}{0.1} = \\frac{0.61}{0.1} = 6.1 \\text{ m/s}
\\]

Keep shrinking. The size of the interval is usually called \\(h\\):

| \\(h\\) (s) | 1 | 0.1 | 0.01 | 0.001 |
|---|---|---|---|---|
| Average speed from 3 to \\(3 + h\\) (m/s) | 7 | 6.1 | 6.01 | 6.001 |

You could bet on the next number in the table. And if you look backward instead of forward, from 2.9 to 3 seconds, the average is 5.9. From 2.99 to 3, it is 5.99. Both sides squeeze the same value, **6 meters per second** (about 22 km/h). That is what the speedometer shows.

This number is the **derivative** of the distance at instant 3.

# On the graph

Mark two points on the curve and draw a line through them. The slope of that line is the average speed over the stretch. It is called a **secant line**. Now bring the second point closer to the first:

{{ result_chart(id="secante", title="The secant that turns into a tangent", description="Interactive figure: the distance curve, with one point fixed at 3 seconds and another h seconds away from it. With h equal to 1, the line through both has slope 7. With h equal to 0.1, the slope is 6.1. The smaller h is, the closer the slope gets to 6.") }}

The line turns and settles into a position. In that position it goes through the point in the same direction the curve is heading there, and it is called the **tangent line**. The derivative is the slope of the tangent line.

{{ lesson_video(name="secant-to-tangent-en", title="Animation: the second point slides to the first one, and the secant line becomes the tangent line", caption="The second point slides to the first one. The slope of the line leaves 7 and approaches 6.") }}

## Up close, everything looks straight

There is another way to see the same thing. The Earth is round, but the ground on your street looks flat, because you see a piece too small to notice the curvature. The same happens with a curve. Zoom in around the point \\((3, 9)\\):

{{ result_chart(id="lupa", title="A curve seen up close", description="Interactive figure: the curve t squared magnified around the point (3, 9). With no zoom the curvature is visible. With a 50 times zoom, the curve and the tangent line of slope 6 lie on top of each other.") }}

Close enough, you can't tell the curve from the tangent. That is why the derivative is so useful: it swaps a complicated curve for a line, and you already know how to work with lines. The swap only holds in the neighborhood of the point.

# The calculation without guessing

The table *suggests* that the answer is 6. You can be sure of it by doing the calculation just once, with \\(h\\) as a letter instead of a number:

\\[
\\begin{aligned}
\\frac{d(3 + h) - d(3)}{h} &= \\frac{(3 + h)^2 - 9}{h} \\\\
&= \\frac{9 + 6h + h^2 - 9}{h} && \\text{square of a sum, lesson 3} \\\\
&= \\frac{6h + h^2}{h} && \\text{the 9 canceled} \\\\
&= 6 + h && \\text{divided each term by } h
\\end{aligned}
\\]

Check it against the table: \\(h = 0.1\\) gives 6.1, and \\(h = 0.01\\) gives 6.01. The last line explains the whole table.

The delicate step is dividing by \\(h\\). It is only allowed because \\(h\\) is not zero. The interval is small, but it exists. After the division, the expression left over is \\(6 + h\\), and as \\(h\\) shrinks, it gets as close to 6 as you like. That destination is called a **limit**, and it is written like this:

\\[
\\lim\_{h \\to 0} (6 + h) = 6
\\]

Read it as "the limit of \\(6 + h\\) as \\(h\\) goes to zero". The arrow means "approaches". The limit is the number that the output approaches. The \\(h\\) gets as close to zero as you like, but never gets there.

## For any instant

Nothing in the calculation depended on it being instant 3. Redo it with \\(x\\) in its place:

\\[
\\frac{(x + h)^2 - x^2}{h} = \\frac{x^2 + 2xh + h^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h
\\]

As \\(h\\) goes to zero, \\(2x\\) is left. Now you have the speed at every instant: at \\(t = 1\\) it is 2 m/s, at \\(t = 3\\) it is 6, at \\(t = 10\\) it would be 20.

The answer is no longer a number. It is a **function**: a place on the curve goes in, the slope at that place comes out. It is also called the derivative.

# The definition

For any function \\(f\\), the derivative is

\\[
f^{\\prime}(x) = \\lim\_{h \\to 0} \\frac{f(x + h) - f(x)}{h}
\\]

Read \\(f^{\\prime}(x)\\) as "f prime of x". There is nothing in the formula that you haven't used:

- \\(f(x)\\) is the output at the point you care about
- \\(f(x + h)\\) is the output a little further on
- the fraction is \\(\\Delta y / \\Delta x\\), the slope from lesson 2
- the limit tells you to shrink the step

The same derivative is written in several ways, and in papers you will find them all:

\\[
f^{\\prime}(x) \\qquad\\qquad \\frac{dy}{dx} \\qquad\\qquad \\frac{df}{dx} \\qquad\\qquad \\frac{d}{dx} f(x)
\\]

The \\(d\\) plays the part of \\(\\Delta\\), for tiny changes. Just like \\(\\Delta x\\), \\(dx\\) is a single symbol, not a multiplication. The second form is read "dee y dee x" and keeps the memory of the fraction: how much \\(y\\) changes, divided by how much \\(x\\) changed. The \\(\\frac{d}{dx}\\) in the last one is an order: "differentiate what comes next, with respect to \\(x\\)".

# Reading the derivative

Pick a function and take the point for a walk. The function is at the top. At the bottom is the derivative, which records the slope at each place:

{{ result_chart(id="derivada", title="A function and its derivative", description="Interactive figure with two graphs. The top one shows a function and the tangent line at an adjustable point. The bottom one shows the derivative. For x squared, at x equal to 1 the function is 1 and the derivative is 2. At x equal to 0 the tangent is flat and the derivative is zero.") }}

The **sign** tells you where the function is heading:

| Derivative | What the function is doing |
|---|---|
| positive | going up (from left to right) |
| negative | going down |
| zero | neither: the tangent is flat |

The **size** tells you how fast. And the **unit** is, as in lesson 2, "so much of the output per so much of the input".

Pay attention to what the derivative does *not* say. It doesn't tell you the height of the function. At \\(x = -3\\), the function \\(x^2\\) is 9, a high value, and the derivative is −6, because the function is going down there. A bank balance can be huge and falling.

For the line \\(wx + b\\), the slope is the same everywhere, so the derivative is \\(w\\), a constant. And a constant function, a flat one, has derivative zero.

## The little nudge

This is the reading you will use most in ML. If \\(f^{\\prime}(x)\\) is the slope, then a small nudge \\(\\Delta x\\) in the input changes the output by roughly

\\[
\\Delta y \\approx f^{\\prime}(x) \\cdot \\Delta x
\\]

The derivative is the **multiplier of the nudge**. For the car, at \\(t = 3\\), the derivative is 6. In another 0.1 second it goes about \\(6 \\cdot 0.1 = 0.6\\) meters. The exact value is 0.61. With a step of 1 second, the prediction would be 6 and the right answer is 7. The bigger the step, the worse the prediction, because the curve moves away from the tangent.

This also explains the pizza table. In lesson 3, with \\(r^2\\) starting from 10, the increases were +21, +23, +25 and +27. The derivative \\(2r\\) at \\(r = 10\\) is 20, and the true increase for a step of 1 is \\(2 \\cdot 10 + 1 = 21\\).

# When there is no derivative

The derivative needs both sides to agree. At a corner, they don't. Take the absolute value, \\(|x|\\), at the point zero:

- with \\(h\\) positive, \\(\\frac{|h| - 0}{h} = \\frac{h}{h} = 1\\)
- with \\(h\\) negative, \\(\\frac{|h| - 0}{h} = \\frac{-h}{h} = -1\\)

One side says 1 and the other says −1, however small \\(h\\) is. There is no single number, so \\(|x|\\) has no derivative at zero. Everywhere else it does: −1 on the left and 1 on the right. Zooming in shows this too. However close you bring the lens, the corner is still a corner.

ReLU has the same problem at zero:

\\[
\\text{ReLU}^{\\prime}(x) = \\begin{cases} 1 & \\text{if } x > 0 \\\\ 0 & \\text{if } x < 0 \\end{cases}
\\]

At exactly \\(x = 0\\), programs adopt a value by convention. PyTorch, for example, uses 0. In practice this causes almost no trouble, because the input rarely lands exactly on zero.

Remember the second row. When the input of ReLU is negative, the derivative is zero: a little nudge in the input changes nothing in the output. A neuron in that situation gives no clue about how to improve.

# On the computer

You can check any derivative without algebra. Choose a small \\(h\\) and divide:

```python
def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

slope(lambda x: x**2, 3)  # 6.00000000004
```

The code walks \\(h\\) to each side, and the distance between the two points is \\(2h\\). This way the error is usually much smaller than when you only walk forward. Use this function to check the exercises from here on.

Don't overdo the smallness of \\(h\\). Python's `float` keeps about 16 digits of each number, and with \\(h = 10^{-16}\\) the sum \\(3 + h\\) gives exactly 3. The calculation returns 0, and the right answer is 6. Something like \\(10^{-5}\\) works well for numbers of ordinary size.

Watch out for corners too. At zero, `slope` returns 0 for \\(|x|\\) and 0.5 for ReLU, and neither has a derivative there. The calculation mixes the two sides and hides the fact that they disagree. If you suspect a corner, measure each side separately.

People who write a derivative by hand in code often compare it with this calculation. The procedure is called **gradient checking**.

# Why ML wants this

Go back to the valley from lesson 3: the error of the rents as a function of the slope \\(w\\), with the bottom at \\(w = 28\\). There you could see the whole graph. Real training can't. It knows the loss at the point where it stands and has to decide which way to go.

Suppose it is at \\(w = 20\\). Give it a little nudge and measure:

| \\(w\\) | 20 | 20.01 |
|---|---|---|
| MSE | 219,433 | 218,903 |

The change was −530 for a step of 0.01, and \\(-530 / 0.01 = -53{,}000\\). The derivative is negative. Increasing \\(w\\) makes the loss fall, so the way is to the right. At \\(w = 36\\), the same measurement gives about +53,000, and the way is to the left.

Training a network means repeating this for each parameter, many times. What is missing is a way to calculate the derivative without having to measure, which is the subject of the next two lessons.

# Where people stumble

The first mistake is replacing \\(h\\) with zero right away. The fraction becomes \\(0/0\\) and the calculation dies. Simplify first, until the \\(h\\) at the bottom is gone, and only then shrink it.

The second is confusing the value with the slope. "The loss is high" talks about \\(f(x)\\). "The loss is falling" talks about \\(f^{\\prime}(x)\\). One says nothing about the other.

The third is calculating \\(f(3)\\) and then differentiating. You would get the derivative of a constant, which is zero. To find \\(f^{\\prime}(3)\\), differentiate first and put in the 3 afterwards.

The last one is using the derivative to predict far away. It holds near the point. A car going 6 m/s at the 3-second mark will not be going 6 m/s a minute from now.

# Summary

| Symbol or term | What it means |
|---|---|
| secant line | line through two points of the curve |
| tangent line | position the secant approaches as the two points come together |
| \\(\\lim\_{h \\to 0}\\) | the value the expression approaches as \\(h\\) shrinks |
| \\(f^{\\prime}(x)\\) or \\(\\frac{dy}{dx}\\) | derivative: slope of the curve at \\(x\\) |
| \\(\\Delta y \\approx f^{\\prime}(x) \\cdot \\Delta x\\) | the derivative multiplies the nudge |
| derivative of \\(x^2\\) | \\(2x\\) |
| derivative of \\(wx + b\\) | \\(w\\) |
| corner | a place where the derivative does not exist |

# Exercises

**1.** A cyclist is at kilometer 10 at 8 a.m., at 25 at 9 a.m. and at 34 at 10 a.m. What was the average speed in each hour and over the whole ride? Can you tell the speed at 9 a.m. sharp?

{% solution() %}
In the first hour, \\(25 - 10 = 15\\) km/h. In the second, \\(34 - 25 = 9\\) km/h. Overall, \\((34 - 10) / 2 = 12\\) km/h.

The speed at 9 a.m. sharp can't be found from this data. You would have to measure the position at instants very close to 9 a.m.
{% end %}

**2.** For \\(f(x) = x^2\\), calculate \\(\\frac{f(5 + h) - f(5)}{h}\\) with \\(h = 1\\), \\(h = 0.1\\) and \\(h = 0.01\\). What number do the results approach? Check with the formula \\(2x\\).

{% solution() %}
\\[
\\begin{aligned}
h = 1: \\quad & (36 - 25) / 1 = 11 \\\\
h = 0.1: \\quad & (26.01 - 25) / 0.1 = 10.1 \\\\
h = 0.01: \\quad & (25.1001 - 25) / 0.01 = 10.01
\\end{aligned}
\\]

They approach 10, which is \\(2 \\cdot 5\\).
{% end %}

**3.** Use the definition to find the derivative of \\(f(x) = 3x + 6\\), the taxi ride.

{% solution() %}
\\[
\\frac{3(x + h) + 6 - (3x + 6)}{h} = \\frac{3x + 3h + 6 - 3x - 6}{h} = \\frac{3h}{h} = 3
\\]

There wasn't even an \\(h\\) left to shrink. The slope is 3 everywhere, the fare per kilometer.
{% end %}

**4.** Use the definition to find the derivative of \\(f(x) = 5x^2\\). Compare it with that of \\(x^2\\).

{% solution() %}
\\[
\\frac{5(x + h)^2 - 5x^2}{h} = \\frac{5x^2 + 10xh + 5h^2 - 5x^2}{h} = 10x + 5h
\\]

As \\(h\\) goes to zero, \\(10x\\) is left, which is 5 times \\(2x\\). The 5 that multiplied the function now multiplies the derivative.
{% end %}

**5.** The temperature of an oven, in degrees, is \\(T(t)\\), with \\(t\\) in minutes. What does \\(T(10) = 180\\) mean? And \\(T^{\\prime}(10) = 4\\)? Estimate the temperature at minute 10.5.

{% solution() %}
At 10 minutes the oven is at 180 degrees, and at that instant it is heating at a rate of 4 degrees per minute.

Half a minute later, the change is about \\(4 \\cdot 0.5 = 2\\) degrees. The estimate is 182 degrees. It is an estimate because the rate may change in the meantime.
{% end %}

**6.** Without a calculator, estimate \\(4.1^2\\) using the derivative of \\(x^2\\) at \\(x = 4\\). Then compare it with the exact value.

{% solution() %}
The derivative at 4 is \\(2 \\cdot 4 = 8\\). A step of 0.1 changes the output by about \\(8 \\cdot 0.1 = 0.8\\). The estimate is \\(16 + 0.8 = 16.8\\).

The exact value is 16.81. The difference, 0.01, is the \\(h^2\\) that the tangent ignores.
{% end %}

**7.** The area of a pizza of radius \\(r\\) is \\(A(r) = \\pi r^2\\). Calculate \\(A^{\\prime}(r)\\) from the definition. What does the result measure on the pizza?

{% solution() %}
\\[
\\frac{\\pi(r + h)^2 - \\pi r^2}{h} = \\frac{2 \\pi r h + \\pi h^2}{h} = 2 \\pi r + \\pi h
\\]

In the limit, \\(A^{\\prime}(r) = 2 \\pi r\\), which is the length of the crust: one full lap around a circle of radius \\(r\\) measures \\(2 \\pi r\\). It makes sense: increasing the radius a little adds a thin strip that goes all the way around the pizza. The area of the strip is the length of the crust times its width.
{% end %}

**8.** During training, the derivative of the loss with respect to a parameter \\(w\\) is 0.8. To reduce the loss, do you increase or decrease \\(w\\)? If you change \\(w\\) by −0.01, by how much should the loss change, roughly?

{% solution() %}
The derivative is positive: increasing \\(w\\) increases the loss. To reduce the loss, decrease \\(w\\).

The predicted change is \\(0.8 \\cdot (-0.01) = -0.008\\).
{% end %}
