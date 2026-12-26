+++
title = "The chain rule"
description = "How to differentiate chained functions, with gears, gas and a neuron: rates in sequence multiply, and that is how the error travels back through the layers of a network"
date = "2026-12-22"
weight = 9
slug = "a-regra-da-cadeia"

[taxonomies]
tags = ["mathematics", "derivatives"]

[extra]
d3 = true
chart_script = "lesson-chain"
math = true
toc = true
+++

# Three gears

A gear with 40 teeth meshes with one with 20. When the big one makes one turn, 40 teeth go through the point of contact, and the small one has to make two turns. The one with 20 meshes with another one, with 10, which for the same reason spins twice as much.

{{ result_chart(id="engrenagens", title="Three gears in contact", description="Interactive figure: gears with 40, 20 and 10 teeth. One turn of the first makes the second turn 2 times and the third turn 4 times, because 2 times 2 is 4.") }}

One turn of the first makes the last one turn \\(2 \\cdot 2 = 4\\) times. The rates **multiply**. (The direction of the spin flips at each contact. Here I count only the turns.)

Another example, with units. A car uses 0.1 liter per kilometer, and a liter costs $6. How much does each kilometer cost?

\\[
0.1 \\; \\frac{\\text{liter}}{\\text{km}} \\cdot 6 \\; \\frac{\\text{dollars}}{\\text{liter}} = 0.6 \\; \\frac{\\text{dollars}}{\\text{km}}
\\]

The liter is at the bottom of one rate and at the top of the other, and it cancels out. If the car goes at 80 km per hour, multiply once more: \\(0.6 \\cdot 80 = 48\\) dollars per hour.

That is the chain rule. If you understood the gas, the rest of the lesson is notation and practice.

# The rule

In lesson 1, you chained machines: the output of one goes into the next. Give the value in the middle a name:

\\[
u = f(x) \\qquad\\qquad y = g(u)
\\]

Give \\(x\\) a small nudge. The first machine multiplies it, roughly, by its own derivative, \\(\\frac{du}{dx}\\), and hands the result to the second. The second multiplies what it got by its own derivative, \\(\\frac{dy}{du}\\):

{{ lesson_video(name="chain-nudges-en", title="Animation: a nudge of 0.1 in x becomes 0.3 in u and 1.2 in y", caption="The nudge goes through two machines. The first triples its size, the second quadruples it, and the total effect is 12 times.") }}

In the end, the nudge was multiplied twice. This is the **chain rule**:

\\[
\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}
\\]

The \\(du\\) seems to cancel out, like the liter. Derivatives are limits of fractions, not fractions, but the picture works as a way to remember the formula. Written with functions:

\\[
\\bigl( g(f(x)) \\bigr)^{\\prime} = g^{\\prime}(f(x)) \\cdot f^{\\prime}(x)
\\]

In words: differentiate the outer function **without touching what is inside**, and multiply by the derivative of what is inside.

## An example you can check

Differentiate \\(y = (3x + 1)^2\\). The first thing that happens to \\(x\\) is that it becomes \\(3x + 1\\). Then comes the square:

\\[
\\begin{aligned}
u &= 3x + 1 & \\frac{du}{dx} &= 3 \\\\
y &= u^2 & \\frac{dy}{du} &= 2u
\\end{aligned}
\\]

Multiply and replace \\(u\\) with what it stands for:

\\[
\\frac{dy}{dx} = 2u \\cdot 3 = 6u = 6(3x + 1) = 18x + 6
\\]

Now do it without the rule. Expanding the square, \\((3x + 1)^2 = 9x^2 + 6x + 1\\), and the derivative is \\(18x + 6\\). It matches.

With the square you can expand. With \\((3x + 1)^{50}\\) you would spend the afternoon on it, and with the rule it takes one line: \\(50(3x + 1)^{49} \\cdot 3\\).

## Four more

| Function | Inner (\\(u\\)) | Outer | Derivative |
|---|---|---|---|
| \\(e^{-x}\\) | \\(-x\\) | \\(e^u\\) | \\(e^{-x} \\cdot (-1) = -e^{-x}\\) |
| \\(\\ln(x^2 + 1)\\) | \\(x^2 + 1\\) | \\(\\ln(u)\\) | \\(\\frac{1}{x^2 + 1} \\cdot 2x\\) |
| \\(\\sqrt{5x}\\) | \\(5x\\) | \\(\\sqrt{u}\\) | \\(\\frac{1}{2\\sqrt{5x}} \\cdot 5\\) |
| \\(a^x = e^{x \\ln(a)}\\) | \\(x \\ln(a)\\) | \\(e^u\\) | \\(e^{x \\ln(a)} \\cdot \\ln(a) = a^x \\ln(a)\\) |

The last row is the one lesson 8 owed you. Since \\(a = e^{\\ln(a)}\\), the function \\(a^x\\) is \\(e^{x \\ln(a)}\\), and the \\(\\ln(a)\\) that came out of nowhere is the derivative of what is inside.

To find what is inside, ask yourself what you would calculate first if you had a number in place of \\(x\\).

# Long chains

With three machines, there are three factors. With a hundred, a hundred:

\\[
\\frac{dy}{dx} = \\frac{dy}{dv} \\cdot \\frac{dv}{du} \\cdot \\frac{du}{dx}
\\]

In practice, make two passes. On the way **forward**, calculate the values, from the input to the output. On the way **backward**, calculate the derivatives and keep multiplying. Move \\(x\\) and follow along:

{{ result_chart(id="cadeia", title="Forward and backward through a chain of three functions", description="Interactive figure: x goes through u = 2x − 1, v = u squared and y = v/4 + 1. With x equal to 2, u is 3, v is 9 and y is 3.25. The derivatives are 2, 6 and 0.25, and their product is 3.") }}

Notice that the derivative of a machine can depend on the value that went into it. The one for the square is \\(2u\\), and to know how much that is, you need to have kept the \\(u\\) from the forward pass. That is why training a network takes much more memory than just using it: the intermediate values have to be kept until the backward pass.

# The derivative of the sigmoid

In lesson 4, the sigmoid was made of pieces: \\(\\sigma(x) = \\frac{1}{1 + e^{-x}}\\). Call the denominator \\(u = 1 + e^{-x}\\), and the outer function is \\(1/u\\).

\\[
\\begin{aligned}
\\frac{d\\sigma}{du} &= -\\frac{1}{u^2} && \\text{derivative of } 1/u \\\\
\\frac{du}{dx} &= -e^{-x} && \\text{the one in the table above} \\\\
\\frac{d\\sigma}{dx} &= -\\frac{1}{u^2} \\cdot (-e^{-x}) = \\frac{e^{-x}}{(1 + e^{-x})^2}
\\end{aligned}
\\]

That is right, but it can be tidied up. Split the fraction in two:

\\[
\\frac{e^{-x}}{(1 + e^{-x})^2} = \\frac{1}{1 + e^{-x}} \\cdot \\frac{e^{-x}}{1 + e^{-x}}
\\]

The first one is \\(\\sigma(x)\\). The second is what is missing to reach 1, that is, \\(1 - \\sigma(x)\\), because both have the same denominator, and the numerators, 1 and \\(e^{-x}\\), add up to that denominator. Therefore:

\\[
\\sigma^{\\prime}(x) = \\sigma(x) \\cdot \\bigl( 1 - \\sigma(x) \\bigr)
\\]

If you already calculated the sigmoid on the way forward, you get the derivative almost for free.

{{ result_chart(id="sigmoid-derivada", title="The sigmoid and its derivative", description="Interactive figure: the sigmoid, the tangent line and the derivative at an adjustable point. At x equal to 0 the derivative is 0.25, the largest possible value. At x equal to 4 it is 0.018 and at x equal to 6 it is 0.002.") }}

The largest value of the derivative is 0.25, in the middle. At the ends it is almost zero. That is the flat part that lesson 4 called a problem for training, and now you can see how big the problem is.

# Small factors vanish, large factors explode

In a network, each layer contributes factors to the multiplication. If each one goes through the sigmoid, one of those factors is at most 0.25. With 10 layers, that part of the product alone is at most \\(0.25^{10}\\), about 0.000001. The other factors, which come from the weights, can make up for it: in \\(\\sigma(4x - 2)\\), the derivative at the point \\(x = 0.5\\) is \\(4 \\cdot 0.25 = 1\\). If they don't, a change in a parameter of the first layer barely shows up in the loss, and training is left with almost no signal to adjust it.

{{ result_chart(id="camadas", title="The product of one factor per layer", description="Interactive figure: the running product of the same factor over up to 50 layers, on a logarithmic scale. With factor 0.9, after 50 layers 0.005 is left. With factor 1.1, the product reaches 117. With factor 1, it stays at 1.") }}

This is the **vanishing gradient**. (For now, read "gradient" as "derivative". Lesson 11 explains the difference.) The opposite case also exists: factors a bit larger than 1 grow out of control, and then people talk about an **exploding gradient**. It is the exponential from lesson 4 again. The \\(0.9^{50} \\approx 0.005\\) that I asked you to remember was this.

Many of today's deep networks were designed to keep this product close to 1. The derivative of ReLU is 1 on the positive side, and multiplying by 1 shrinks nothing. The residual connections of ResNet and of transformers add the input of the layer to its output: the layer computes \\(x + f(x)\\), the derivative becomes \\(1 + f^{\\prime}(x)\\), and the 1 opens a direct way through.

# A neuron from end to end

Put everything together in the smallest model possible. The prediction is \\(\\hat{y} = wx + b\\), and the loss is the squared error, \\(L = (\\hat{y} - y)^2\\). The data are \\(x = 3\\) and \\(y = 10\\). The parameters start at \\(w = 2\\) and \\(b = 1\\). I want to know how the loss reacts to \\(w\\).

**Forward:**

\\[
\\hat{y} = 2 \\cdot 3 + 1 = 7 \\qquad\\qquad L = (7 - 10)^2 = 9
\\]

**Backward:** \\(w\\) affects \\(\\hat{y}\\), which affects \\(L\\). There are two factors, and the first is the one from exercise 8 of the last lesson:

\\[
\\begin{aligned}
\\frac{dL}{d\\hat{y}} &= 2(\\hat{y} - y) = 2 \\cdot (7 - 10) = -6 \\\\
\\frac{d\\hat{y}}{dw} &= x = 3 \\\\
\\frac{dL}{dw} &= -6 \\cdot 3 = -18
\\end{aligned}
\\]

The second factor often looks strange. In \\(wx + b\\), the variable is now \\(w\\), and \\(x\\) is data, a fixed number. The derivative of \\(3w + 1\\) with respect to \\(w\\) is 3.

For \\(b\\), the first factor is the same, and \\(\\frac{d\\hat{y}}{db} = 1\\). So \\(\\frac{dL}{db} = -6\\).

Check it with a nudge. With \\(w = 2.01\\), the prediction is 7.03 and the loss is \\((-2.97)^2 = 8.8209\\). It fell by 0.1791, and \\(-0.1791 / 0.01 \\approx -17.9\\). It matches −18.

Both derivatives are negative, so increasing \\(w\\) and increasing \\(b\\) lower the loss. That makes sense, because the prediction was below the right answer.

Notice the reuse as well. The \\(-6\\) was calculated once and served both parameters. **Backpropagation** is this on a large scale: the chain rule, applied from the output to the input, keeping the pieces that repeat.

# Where people stumble

The most common mistake is forgetting the derivative of the inside. The derivative of \\((3x + 1)^2\\) is not \\(2(3x + 1)\\). The 3 is missing.

The second is calculating the outer derivative at the wrong place. In \\(g^{\\prime}(f(x))\\), what goes in is \\(f(x)\\), not \\(x\\). In the example, \\(2u\\) with \\(x = 2\\) is \\(2 \\cdot 7\\), not \\(2 \\cdot 2\\).

The third is confusing chaining with multiplying. \\(x^2 \\cdot e^x\\) is a product and calls for the rule from the last lesson. \\(e^{x^2}\\) is one function inside another and calls for the chain rule. Some formulas call for both.

The last one is losing the sign of \\(e^{-x}\\). The minus in the exponent is an inner function, with derivative −1.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}\\) | chain rule: rates in sequence multiply |
| \\(g^{\\prime}(f(x)) \\cdot f^{\\prime}(x)\\) | the same rule with functions |
| forward pass | calculating the values, from the input to the output |
| backward pass | multiplying the derivatives, from the output to the input |
| \\(\\sigma^{\\prime}(x) = \\sigma(x)(1 - \\sigma(x))\\) | derivative of the sigmoid, at most 0.25 |
| vanishing gradient | product of many factors below 1, which goes to zero |
| exploding gradient | product of many factors above 1, which grows out of control |
| backpropagation | chain rule from back to front, reusing calculations |

# Exercises

**1.** A cyclist pedals 60 strokes per minute. Each stroke makes the wheel turn 3 times, and each turn of the wheel moves the bike 2 meters. How fast is the cyclist going?

{% solution() %}
\\[
60 \\; \\frac{\\text{strokes}}{\\text{minute}} \\cdot 3 \\; \\frac{\\text{turns}}{\\text{stroke}} \\cdot 2 \\; \\frac{\\text{meters}}{\\text{turn}} = 360 \\; \\frac{\\text{meters}}{\\text{minute}}
\\]

That is 21.6 km/h.
{% end %}

**2.** Differentiate: a) \\((5x - 2)^3\\), b) \\(e^{4x}\\), c) \\(\\ln(3x)\\), d) \\((x^2 + 1)^5\\).

{% solution() %}
a) \\(3(5x - 2)^2 \\cdot 5 = 15(5x - 2)^2\\)

b) \\(e^{4x} \\cdot 4 = 4e^{4x}\\)

c) \\(\\frac{1}{3x} \\cdot 3 = \\frac{1}{x}\\). It is the same derivative as that of \\(\\ln(x)\\), because \\(\\ln(3x) = \\ln(3) + \\ln(x)\\), and \\(\\ln(3)\\) is a constant.

d) \\(5(x^2 + 1)^4 \\cdot 2x = 10x(x^2 + 1)^4\\)
{% end %}

**3.** For \\(y = (2x - 6)^2\\), calculate \\(\\frac{dy}{dx}\\) at \\(x = 1\\), \\(x = 3\\) and \\(x = 5\\). What is special about \\(x = 3\\)?

{% solution() %}
The derivative is \\(2(2x - 6) \\cdot 2 = 4(2x - 6)\\).

\\[
4 \\cdot (-4) = -16 \\qquad\\qquad 4 \\cdot 0 = 0 \\qquad\\qquad 4 \\cdot 4 = 16
\\]

At \\(x = 3\\) the tangent is flat. It is the bottom of the parabola.
{% end %}

**4.** Calculate \\(\\sigma^{\\prime}(2)\\) using \\(\\sigma(2) \\approx 0.881\\). Then calculate \\(\\sigma^{\\prime}(-2)\\). What do you notice?

{% solution() %}
\\[
\\sigma^{\\prime}(2) \\approx 0.881 \\cdot (1 - 0.881) = 0.881 \\cdot 0.119 \\approx 0.105
\\]

For −2, the table in lesson 4 gives \\(\\sigma(-2) \\approx 0.119\\), and the calculation is \\(0.119 \\cdot 0.881\\), the same one. The derivative is symmetric around zero.
{% end %}

**5.** Differentiate \\(f(x) = x^2 \\cdot e^{-x}\\). You will need two rules.

{% solution() %}
It is a product, and one of the factors is a chained function:

\\[
f^{\\prime}(x) = 2x \\cdot e^{-x} + x^2 \\cdot (-e^{-x}) = e^{-x}(2x - x^2)
\\]
{% end %}

**6.** A neuron with ReLU computes \\(h = \\text{ReLU}(wx + b)\\), with \\(x = 2\\), \\(w = 1\\) and \\(b = -5\\). What is \\(\\frac{dh}{dw}\\)? And with \\(b = 1\\)?

{% solution() %}
With \\(b = -5\\), the value inside is \\(1 \\cdot 2 - 5 = -3\\), negative. The derivative of ReLU there is 0, and \\(\\frac{dh}{dw} = 0 \\cdot 2 = 0\\). Moving \\(w\\) a little has no effect at all.

With \\(b = 1\\), the value inside is 3, positive. The derivative of ReLU is 1, and \\(\\frac{dh}{dw} = 1 \\cdot 2 = 2\\).
{% end %}

**7.** Repeat the calculation of the neuron from end to end with \\(x = 2\\), \\(y = 1\\), \\(w = 3\\) and \\(b = 0\\). Should the parameters go up or down?

{% solution() %}
Forward: \\(\\hat{y} = 3 \\cdot 2 + 0 = 6\\) and \\(L = (6 - 1)^2 = 25\\).

Backward: \\(\\frac{dL}{d\\hat{y}} = 2 \\cdot 5 = 10\\). So \\(\\frac{dL}{dw} = 10 \\cdot 2 = 20\\) and \\(\\frac{dL}{db} = 10 \\cdot 1 = 10\\).

Both are positive. To lower the loss, both parameters should go down. The prediction was too high.
{% end %}

**8.** In logistic regression, \\(p = \\sigma(z)\\), and the loss when the correct answer is "yes" is \\(L = -\\ln(p)\\). Show that \\(\\frac{dL}{dz} = p - 1\\).

{% solution() %}
There are two machines: \\(z\\) becomes \\(p\\), and \\(p\\) becomes \\(L\\).

\\[
\\frac{dL}{dz} = \\frac{dL}{dp} \\cdot \\frac{dp}{dz} = -\\frac{1}{p} \\cdot p(1 - p) = -(1 - p) = p - 1
\\]

The \\(p\\) canceled out. With \\(p = 0.9\\) the derivative is −0.1, and with \\(p = 0.01\\) it is −0.99. The flat part of the sigmoid is no longer in the way: a bad miss gets a push close to the maximum. This is one of the reasons for using the two together.
{% end %}
