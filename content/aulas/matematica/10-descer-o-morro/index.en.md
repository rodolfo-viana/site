+++
title = "Going downhill"
description = "How to find the lowest point of a function by following the derivative: gradient descent, the size of the step, false valleys and the rent model trained step by step"
date = "2026-12-22"
weight = 10
slug = "descer-o-morro"

[taxonomies]
tags = ["mathematics", "derivatives"]

[extra]
d3 = true
chart_script = "lesson-descent"
math = true
toc = true
+++

# Fog in the hills

You are on a hill, at night, in the fog, and you want to get down to the valley. You can't see anything beyond your own feet. What you can do is feel the slope of the ground, take a step downhill, and feel it again.

Training a model is like this. The height is the loss, your position is the value of the parameter, and the slope of the ground is the derivative. Training doesn't see the landscape. It only measures the place where it stands.

In lesson 7 you saw how to choose which way to go:

| Derivative at \\(w\\) | The terrain | To go down |
|---|---|---|
| negative | goes down to the right | increase \\(w\\) |
| positive | goes up to the right | decrease \\(w\\) |

In both cases, the step has the **opposite** sign to the derivative. That fits in one line.

# The step rule

\\[
w\_{\\text{new}} = w - \\eta \\cdot L^{\\prime}(w)
\\]

The \\(\\eta\\) is the Greek letter eta. It is the **learning rate**, a positive number that controls the size of the step. The minus sign makes you walk against the climb, that is, downhill. The algorithm is called **gradient descent**, and it consists of repeating this line.

Test it with a simple loss, \\(L(w) = (w - 3)^2\\). The bottom is at \\(w = 3\\), but pretend you don't know that. By the chain rule, \\(L^{\\prime}(w) = 2(w - 3)\\). Start at \\(w = 0\\) with \\(\\eta = 0.1\\):

\\[
\\begin{aligned}
L^{\\prime}(0) &= 2 \\cdot (0 - 3) = -6 & w &= 0 - 0.1 \\cdot (-6) = 0.6 \\\\
L^{\\prime}(0.6) &= 2 \\cdot (0.6 - 3) = -4.8 & w &= 0.6 - 0.1 \\cdot (-4.8) = 1.08 \\\\
L^{\\prime}(1.08) &= 2 \\cdot (1.08 - 3) = -3.84 & w &= 1.08 + 0.384 = 1.464
\\end{aligned}
\\]

The \\(w\\) keeps getting closer to 3. The steps get smaller on their own: 0.6, then 0.48, then 0.384. You didn't touch \\(\\eta\\). What shrank was the derivative, because the ground gets flatter near the bottom.

Take the steps here and change \\(\\eta\\):

{{ result_chart(id="descida", title="Gradient descent on a parabola", description="Interactive figure: the loss (w − 3) squared and the steps of gradient descent starting from w equal to 0. With learning rate 0.1, the first three steps lead to 0.6, 1.08 and 1.464. With 1.1, the steps move away from the bottom.") }}

# The size of the step

Try 0.02, 0.5, 0.9, 1 and 1.1. They behave in five different ways, and one calculation explains them all. Look at what one step does to \\(w - 3\\). The size of this number is the distance to the bottom, and its sign tells which side you are on:

\\[
\\begin{aligned}
w\_{\\text{new}} - 3 &= w - \\eta \\cdot 2(w - 3) - 3 \\\\
&= (w - 3) - 2\\eta \\cdot (w - 3) \\\\
&= (1 - 2\\eta) \\cdot (w - 3)
\\end{aligned}
\\]

Each step **multiplies** \\(w - 3\\) by \\(1 - 2\\eta\\). If the factor is negative, the step crosses the bottom. It is an exponential, and everything depends on that factor:

| \\(\\eta\\) | Factor \\(1 - 2\\eta\\) | What happens |
|---|---|---|
| 0.02 | 0.96 | gets there, but slowly |
| 0.1 | 0.8 | gets there |
| 0.5 | 0 | lands on the bottom in one step |
| 0.9 | −0.8 | goes past the bottom and comes back, closer each time |
| 1 | −1 | keeps jumping from one side to the other |
| 1.1 | −1.2 | each jump is bigger than the last |

The last case is called **diverging**. The loss goes up instead of down, faster and faster. If nobody stops the run, it ends up exceeding the largest number the computer can hold. When the loss of a training run turns into `nan`, a learning rate that is too high is one of the first suspects.

{{ lesson_video(name="learning-rates-en", title="Animation: three balls go down the same parabola with learning rates 0.1, 0.9 and 1.05", caption="The same parabola with three learning rates: 0.1 gets there little by little, 0.9 crosses the bottom several times, and 1.05 leaves the valley.") }}

The limit of 1 holds only for this parabola. In a narrower one, the derivative grows faster, and the step has to be smaller. You will see this in a moment with the rents. That is why no learning rate is good for everything, and why almost every training project starts with a search for one.

# Where the derivative is zero

At the bottom of the valley the ground is flat, and the derivative is zero. That gives you a shortcut for simple functions. Instead of going down, solve the equation:

\\[
L^{\\prime}(w) = 0 \\quad \\Rightarrow \\quad 2(w - 3) = 0 \\quad \\Rightarrow \\quad w = 3
\\]

The arrow \\(\\Rightarrow\\) means "therefore". This is how you found the price of the popcorn in lesson 8.

But flat ground is not always the bottom of a valley. There are three possibilities:

{{ result_chart(id="planos", title="Three places where the derivative is zero", description="Interactive figure: x squared has a minimum at zero, minus x squared has a maximum, and x cubed has a flat stretch in the middle of the climb. In all three cases the derivative at zero is zero.") }}

To know which one you are in, look at the derivative a little before and a little after. At a minimum it goes from negative to positive: the function was going down and starts going up. At a maximum it is the other way around. If the sign is the same on both sides, it is just a flat stretch along the way.

## The derivative of the derivative

There is a way to summarize this. The derivative is a function, so it has a derivative too, the **second derivative**, written \\(f^{\\prime\\prime}(x)\\). For the car in lesson 7, the first one is the speed, and the second is the acceleration, which tells you how the speed changes.

- \\(f^{\\prime\\prime} > 0\\): the slope is increasing, and the curve has the shape of a bowl. If \\(f^{\\prime} = 0\\) there, it is a minimum.
- \\(f^{\\prime\\prime} < 0\\): the shape of an upside-down bowl. If \\(f^{\\prime} = 0\\), it is a maximum.
- \\(f^{\\prime\\prime} = 0\\): you can't conclude anything, and you have to look at both sides.

For \\(L(w) = (w - 3)^2\\), the first is \\(2w - 6\\) and the second is 2, positive everywhere. The number also measures how narrow the bowl is. The limit of the learning rate on a parabola is \\(2 / f^{\\prime\\prime}\\), which here gives \\(2/2 = 1\\).

# More than one valley

The parabola has only one bottom. Many functions have several, and the descent stops at the first one it finds. Choose the starting point:

{{ result_chart(id="relevo", title="A landscape with two valleys", description="Interactive figure: a function with two valleys, a deeper one near w equal to −2.1 and a shallower one near w equal to 1.9, separated by a hill near 0.25. The starting point decides in which of them the descent ends.") }}

The deepest valley of all is the **global minimum**. The others are **local minima**. Starting from the right side of the hill, the descent ends in the shallow valley and never leaves. The derivative there is zero, and as far as it can tell there is nothing left to do.

A neural network is not a parabola and can have many flat places. The descent doesn't guarantee the best of them all. In practice, large networks usually reach low losses anyway, and understanding exactly why is still a research topic.

# Training on the rents

Time to use data. These are the six apartments from lesson 2, with the intercept held at 460 and only \\(w\\) to adjust. The loss is the MSE:

\\[
L(w) = \\frac{1}{n} \\sum\_{i=1}^{n} (w x\_i + 460 - y\_i)^2
\\]

(I wrote the predicted value minus the true one. Once squared, the order makes no difference.) To differentiate, use what you already have. The derivative of a sum is the sum of the derivatives, and the \\(\\frac{1}{n}\\) stays where it is. Inside the square, the chain rule gives \\(2 \\cdot (\\text{error}) \\cdot x\_i\\), as in the neuron from the last lesson:

\\[
L^{\\prime}(w) = \\frac{2}{n} \\sum\_{i=1}^{n} (w x\_i + 460 - y\_i) \\cdot x\_i
\\]

At \\(w = 19\\), the calculation for each apartment is:

| \\(x\_i\\) | \\(y\_i\\) | Predicted \\(19x\_i + 460\\) | Predicted − true | Times \\(x\_i\\) |
|---|---|---|---|---|
| 30 | 1,300 | 1,030 | −270 | −8,100 |
| 40 | 1,500 | 1,220 | −280 | −11,200 |
| 50 | 1,950 | 1,410 | −540 | −27,000 |
| 60 | 2,100 | 1,600 | −500 | −30,000 |
| 70 | 2,550 | 1,790 | −760 | −53,200 |
| 80 | 2,600 | 1,980 | −620 | −49,600 |

The last column adds up to −179,100, and \\(L^{\\prime}(19) = \\frac{2}{6} \\cdot (-179{,}100) = -59{,}700\\).

The derivative is huge, because the rents and the areas are large numbers. With \\(\\eta = 0.1\\), the step would be 5,970, and \\(w\\) would land on 5,989. The bottom is at 28. Here the learning rate has to be tiny. With \\(\\eta = 0.0001\\):

\\[
w = 19 - 0.0001 \\cdot (-59{,}700) = 19 + 5.97 = 24.97
\\]

Keep going:

{{ result_chart(id="treino", title="Training the slope of the rents", description="Interactive figure: gradient descent on the error of the rents, starting from w equal to 19. With learning rate 0.0001, the steps lead to 24.97, 26.98, 27.66 and 27.88, toward 28. With 0.0004, the training diverges.") }}

In eight steps, \\(w\\) gets within 0.01 of 28. With 0.00001, ten times smaller, after eight steps it is still at 22.8. With 0.0003, just below the limit for this problem, it bounces from side to side and barely advances. With 0.0004, it diverges. The same learning rate that is timid in one problem is a disaster in another, depending on the scale of the data. This is one of the reasons for putting the inputs on a similar scale before training, a subject that comes back in the next lesson.

The full training, in Python:

```python
areas = [30, 40, 50, 60, 70, 80]
rents = [1300, 1500, 1950, 2100, 2550, 2600]

w, lr = 19, 0.0001
for step in range(8):
    grad = 2 / 6 * sum((w * x + 460 - y) * x for x, y in zip(areas, rents))
    w = w - lr * grad

print(w)  # 27.998...
```

The name `grad` comes from gradient, which is what the derivative is called when there is more than one parameter.

# What changes in a real network

The update line is the same, with three adaptations you will find in almost any deep learning paper.

**Mini-batch.** Adding up the errors of millions of examples to take a single step is expensive. Training draws a few at random, say 64, and uses the derivative calculated on them. It comes out noisy, but it points in the right direction on average. This is called **stochastic gradient descent**, or SGD. One pass over all the data is an **epoch**.

**A learning rate that changes.** Big steps help at the beginning and get in the way near the bottom. Many training runs reduce \\(\\eta\\) over time, following a plan called a _schedule_.

**Adjustment per parameter.** Optimizers such as Adam keep a history of the derivatives and use a step of a different size for each parameter.

# Where people stumble

The most common mistake is forgetting the minus and adding the derivative. The model climbs the hill with great efficiency.

The second is thinking that zero derivative means zero loss. At the bottom of the rents valley the derivative is zero and the MSE is 7,167. At the bottom of the valley, it only says that small moves of \\(w\\) can't improve the loss.

The third is confusing what varies. In \\(L(w)\\), the variable is the parameter. The \\(x\_i\\) and \\(y\_i\\) are data, and nobody differentiates with respect to them during training.

The last one is lowering the learning rate every time something goes wrong. A rate that is too low also looks like a problem in the model: the loss falls so slowly that you conclude it isn't learning.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(w - \\eta \\, L^{\\prime}(w)\\) | one step of gradient descent |
| \\(\\eta\\), learning rate | regulates the size of the step |
| diverging | the steps grow and the loss goes up |
| \\(f^{\\prime}(x) = 0\\) | flat tangent: minimum, maximum or flat stretch |
| \\(f^{\\prime\\prime}(x)\\) | second derivative: positive in a bowl, negative in an upside-down bowl |
| local and global minimum | bottom of a valley and bottom of the deepest valley |
| mini-batch, SGD | derivative calculated on a few examples drawn at random |
| epoch | one pass over all the data |

# Exercises

**1.** The loss is \\(L(w) = w^2\\). Start at \\(w = 4\\) with \\(\\eta = 0.25\\) and take three steps.

{% solution() %}
The derivative is \\(2w\\), and the step is \\(w - 0.25 \\cdot 2w = w - 0.5w = 0.5w\\). Each step divides \\(w\\) by 2:

\\[
4 \\to 2 \\to 1 \\to 0.5
\\]
{% end %}

**2.** With the same loss, what happens with \\(\\eta = 1.5\\), starting from \\(w = 1\\)?

{% solution() %}
The step is \\(w - 1.5 \\cdot 2w = -2w\\):

\\[
1 \\to -2 \\to 4 \\to -8
\\]

The distance to zero doubles at each step, switching sides. The training diverges.
{% end %}

**3.** You have 40 meters of fencing for a rectangular flower bed. If one side measures \\(x\\), the other measures \\(20 - x\\). Which value of \\(x\\) gives the largest area?

{% solution() %}
\\[
A(x) = x(20 - x) = 20x - x^2 \\qquad\\qquad A^{\\prime}(x) = 20 - 2x
\\]

The derivative is zero at \\(x = 10\\). The second derivative is −2, negative, so it is a maximum. The best flower bed is a 10 by 10 square, with 100 m².
{% end %}

**4.** Find the points where the derivative of \\(f(x) = x^3 - 3x\\) is zero and say whether each one is a minimum or a maximum.

{% solution() %}
\\[
f^{\\prime}(x) = 3x^2 - 3 = 0 \\quad \\Rightarrow \\quad x^2 = 1 \\quad \\Rightarrow \\quad x = 1 \\text{ or } x = -1
\\]

The second derivative is \\(6x\\). At \\(x = 1\\) it is 6, and the point is a minimum, with \\(f(1) = -2\\). At \\(x = -1\\) it is −6, and the point is a maximum, with \\(f(-1) = 2\\).

They are a local minimum and a local maximum. The function as a whole has neither, because it goes up and down without limit at the ends.
{% end %}

**5.** For \\(L(w) = 5(w - 2)^2\\), with which learning rates does training reach the bottom? With which does it diverge? Which one gets there in one step?

{% solution() %}
The derivative is \\(10(w - 2)\\). Redoing the calculation of the lesson:

\\[
w\_{\\text{new}} - 2 = (1 - 10\\eta)(w - 2)
\\]

To get there, the factor has to stay between −1 and 1, without being either of them. That gives \\(0 < \\eta < 0.2\\). At \\(\\eta = 0.2\\) the factor is −1, and training keeps jumping from one side to the other, always at the same distance: it doesn't get there, but it doesn't diverge either. Above 0.2, it diverges. The limit is \\(2 / f^{\\prime\\prime}\\), with \\(f^{\\prime\\prime} = 10\\).

To get there in one step, the factor has to be zero: \\(\\eta = 0.1\\).
{% end %}

**6.** Solve \\(L^{\\prime}(w) = 0\\) for the rents, with the intercept at 460. Use \\(\\sum x\_i y\_i = 709{,}000\\), \\(\\sum x\_i = 330\\) and \\(\\sum x\_i^2 = 19{,}900\\).

{% solution() %}
\\[
\\begin{aligned}
\\sum\_i (w x\_i + 460 - y\_i) \\cdot x\_i &= 0 \\\\
w \\sum\_i x\_i^2 + 460 \\sum\_i x\_i - \\sum\_i x\_i y\_i &= 0 && \\text{split the sum} \\\\
19{,}900\\,w + 151{,}800 - 709{,}000 &= 0 \\\\
w &= \\frac{557{,}200}{19{,}900} = 28
\\end{aligned}
\\]

The factor \\(\\frac{2}{n}\\) doesn't show up because you can divide both sides by it. This is the bottom that the training was looking for.
{% end %}

**7.** A training run shows this loss at each step: 2.0, 2.6, 4.1, 9.8, `nan`. What would you try first? And if it were 2.000, 1.999, 1.998, 1.997?

{% solution() %}
In the first case the loss grows faster and faster, a sign of divergence. The first thing to try is lowering the learning rate, for example dividing it by 10.

In the second, the loss falls very slowly. A learning rate that is too low is one possible explanation, and a higher one is worth a try. There are others, such as a flat stretch of the landscape or a mistake in the code, so change one thing at a time.
{% end %}

**8.** In the step rule, why do we use the value of the derivative, and not just its sign?

{% solution() %}
With the sign alone, every step would have the same size, \\(\\eta\\). Near the bottom, the step would go over it and come back, without ever settling.

With the value, the step shrinks as the terrain gets flat. The other side of this choice is that, on a flat stretch far from the bottom, the step also gets small, and training takes a long time.
{% end %}
