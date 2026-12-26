+++
title = "The chain rule with several paths"
description = "What to do when a variable affects the result along more than one path: the computational graph, backpropagation in a tiny network and the derivative of the softmax"
date = "2026-12-22"
weight = 12
slug = "a-cadeia-com-varios-caminhos"

[taxonomies]
tags = ["mathematics", "derivatives"]

[extra]
d3 = true
chart_script = "lesson-paths"
math = true
toc = true
+++

# Gas went up

The price of gas went up by $1 per liter. You fill a 40-liter tank once a month, so you spend $40 more. But food also arrives by truck, and the grocery bill goes up along with it. Suppose it goes up $20 a month for each extra dollar per liter.

The increase reaches your wallet along two paths, and the total effect is the sum: \\(40 + 20 = 60\\) dollars a month.

{{ result_chart(id="caminhos", title="One increase, two paths to your wallet", description="Interactive figure: the price of gas affects the monthly spending through the tank and through the groceries. With a 40-liter tank and groceries going up 20 dollars per dollar, the total effect is 60 dollars a month for each dollar on the liter.") }}

The chain rule from lesson 9 dealt with a single path, and along it the rates multiply. What was left to say fits in one sentence: **along a path, multiply; across paths, add.**

# The full rule

Suppose \\(x\\) affects \\(y\\) through two intermediate values, \\(u\\) and \\(v\\):

\\[
\\frac{dy}{dx} = \\frac{\\partial y}{\\partial u} \\cdot \\frac{du}{dx} + \\frac{\\partial y}{\\partial v} \\cdot \\frac{dv}{dx}
\\]

Each term is a path. The rule is not a new invention. It joins two things you have already seen. A nudge \\(\\Delta x\\) pushes \\(u\\) by \\(\\frac{du}{dx} \\Delta x\\) and \\(v\\) by \\(\\frac{dv}{dx} \\Delta x\\), as in lesson 7. And in the last lesson the effects of two nudges added up:

\\[
\\Delta y \\approx \\frac{\\partial y}{\\partial u} \\Delta u + \\frac{\\partial y}{\\partial v} \\Delta v
\\]

Replace \\(\\Delta u\\) and \\(\\Delta v\\), divide by \\(\\Delta x\\), and the rule appears. With \\(K\\) paths, the sum gets compact:

\\[
\\frac{dy}{dx} = \\sum\_{k=1}^{K} \\frac{\\partial y}{\\partial u\_k} \\cdot \\frac{du\_k}{dx}
\\]

## A familiar test

Pretend you forgot the derivative of \\(x^2\\). Write \\(y = u \\cdot v\\), with \\(u = x\\) and \\(v = x\\). The \\(x\\) enters the calculation twice, so there are two paths:

\\[
\\frac{dy}{dx} = \\underbrace{v \\cdot 1}\_{\\text{through } u} + \\underbrace{u \\cdot 1}\_{\\text{through } v} = x + x = 2x
\\]

They are the two strips of the square from lesson 8. The whole product rule comes out of this, with \\(u = f(x)\\) and \\(v = g(x)\\).

# The graph of calculations

When the formula grows, it pays to draw it. Each value becomes a node, and an arrow links each value to the ones calculated from it. The drawing is called a **computational graph**. Use the function

\\[
a = x^2 \\qquad\\qquad b = 3x \\qquad\\qquad f = a \\cdot b
\\]

The \\(x\\) feeds \\(a\\) and \\(b\\), and the two meet at \\(f\\). Write on each arrow the local derivative, that is, the derivative of the value the arrow reaches with respect to the value it leaves:

{{ result_chart(id="grafo", title="A graph of calculations with two paths", description="Interactive figure: x feeds a = x squared and b = 3x, and f is the product of the two. With x equal to 2, the path through a contributes 24, the path through b contributes 12, and the total derivative is 36.") }}

With \\(x = 2\\), the forward pass gives \\(a = 4\\), \\(b = 6\\) and \\(f = 24\\). The local derivatives are:

\\[
\\frac{\\partial f}{\\partial a} = b = 6 \\qquad \\frac{da}{dx} = 2x = 4 \\qquad \\frac{\\partial f}{\\partial b} = a = 4 \\qquad \\frac{db}{dx} = 3
\\]

The path through \\(a\\) contributes \\(6 \\cdot 4 = 24\\), and the path through \\(b\\) contributes \\(4 \\cdot 3 = 12\\). The total is 36.

Check it without the graph. The function is \\(x^2 \\cdot 3x = 3x^3\\), the derivative is \\(9x^2\\), and at \\(x = 2\\) that gives 36.

# Why go from back to front

With two paths, you can list them all. In a network, you can't. With 20 layers of just 2 neurons, there are \\(2^{20}\\) paths from the input to the output, more than a million. Real networks have hundreds or thousands of neurons per layer.

The way out is not to list paths. Start at the end and walk backward. At each node, keep a single number: the derivative of the output with respect to that node. To calculate it, look only at the nodes right after it, which are already done:

- take the derivative stored at each of those nodes
- multiply it by the local derivative of the arrow that leads there
- add everything up

Each arrow is used once. The work grows with the number of arrows, and not with the number of paths. It is the saving you get when you calculate the distance to the beach from each town: if the next town already knows its distance, you just add your own stretch.

This procedure is **backpropagation**. The name comes from "propagating backward".

# A whole network, by hand

Time to do it once in your life, in a network with two **hidden** neurons. The name comes from their place between the input and the output: their values do not appear in the data.

\\[
\\begin{aligned}
h\_1 &= \\text{ReLU}(w\_1 x - 1) \\\\
h\_2 &= \\text{ReLU}(w\_2 x + 1) \\\\
\\hat{y} &= v\_1 h\_1 + v\_2 h\_2 \\\\
L &= (\\hat{y} - y)^2
\\end{aligned}
\\]

The data point is \\(x = 2\\), with answer \\(y = 3\\). The weights start at \\(w\_1 = 1\\), \\(w\_2 = 0.5\\), \\(v\_1 = 3\\) and \\(v\_2 = -1\\). The intercepts, −1 and 1, stay fixed so the calculation doesn't get too long.

**Forward:**

\\[
\\begin{aligned}
h\_1 &= \\text{ReLU}(1 \\cdot 2 - 1) = 1 \\\\
h\_2 &= \\text{ReLU}(0.5 \\cdot 2 + 1) = 2 \\\\
\\hat{y} &= 3 \\cdot 1 + (-1) \\cdot 2 = 1 \\\\
L &= (1 - 3)^2 = 4
\\end{aligned}
\\]

**Backward.** Start at the output:

\\[
\\frac{\\partial L}{\\partial \\hat{y}} = 2(\\hat{y} - y) = 2 \\cdot (1 - 3) = -4
\\]

Now the four values that go into \\(\\hat{y} = v\_1 h\_1 + v\_2 h\_2\\). The local derivative of each one is whatever multiplies it:

\\[
\\begin{aligned}
\\frac{\\partial L}{\\partial v\_1} &= -4 \\cdot h\_1 = -4 \\cdot 1 = -4 &
\\frac{\\partial L}{\\partial v\_2} &= -4 \\cdot h\_2 = -4 \\cdot 2 = -8 \\\\
\\frac{\\partial L}{\\partial h\_1} &= -4 \\cdot v\_1 = -4 \\cdot 3 = -12 &
\\frac{\\partial L}{\\partial h\_2} &= -4 \\cdot v\_2 = -4 \\cdot (-1) = 4
\\end{aligned}
\\]

One more step back. Both ReLUs received positive numbers (1 and 2), so their derivative is 1. The derivative of \\(w\_1 x - 1\\) with respect to \\(w\_1\\) is \\(x = 2\\):

\\[
\\frac{\\partial L}{\\partial w\_1} = -12 \\cdot 1 \\cdot 2 = -24 \\qquad\\qquad \\frac{\\partial L}{\\partial w\_2} = 4 \\cdot 1 \\cdot 2 = 8
\\]

Done. These are the four numbers that gradient descent needs.

{{ lesson_video(name="backward-pass-en", title="Animation: the values travel through the network from the input to the loss, and then the derivatives come back from the loss to the weights", caption="On the way forward, the values. On the way back, the derivatives, each one calculated from the one right ahead of it. The ReLUs are not drawn, because here they receive positive numbers and change nothing.") }}

And the second path? It shows up if you ask about \\(x\\), which feeds both neurons:

\\[
\\frac{\\partial L}{\\partial x} = \\underbrace{-12 \\cdot 1 \\cdot w\_1}\_{\\text{through } h\_1} + \\underbrace{4 \\cdot 1 \\cdot w\_2}\_{\\text{through } h\_2} = -12 + 2 = -10
\\]

During training nobody adjusts \\(x\\), which is data. But in a network with more layers, the place of \\(x\\) is taken by neurons of the previous layer, and each of them feeds all the ones ahead. The sum over paths happens at every one.

Be suspicious of the result and check it. With \\(w\_1 = 1.001\\), \\(h\_1\\) becomes 1.002, \\(\\hat{y}\\) becomes 1.006 and the loss becomes \\((-1.994)^2 = 3.976036\\). It fell by 0.023964 for a step of 0.001, a rate of −23.96. Backpropagation said −24.

## A weight used twice

Sometimes the same parameter appears in several places in the network. In a convolutional layer, a filter is applied to each piece of the image. In a recurrent network, the same weights serve every word. Each use is a path, and the derivative of the parameter is the sum of the contributions of them all.

It is related to a PyTorch detail that catches many people out. `.backward()` **adds** what it calculated to `.grad`, instead of replacing it, and keeps adding from one call to the next. That is why the training loop has to zero the gradients at each step:

```python
optimizer.zero_grad()  # forget the gradients of the previous step
loss = loss_fn(model(x), y)
loss.backward()        # backpropagation: adds to .grad of every parameter
optimizer.step()       # w = w - lr * grad, or a variation of it
```

You just did the third line by hand.

# The derivative of the softmax

One piece is missing before you can train a classifier. In lesson 6, the scores \\(z\_1, \\dots, z\_K\\) became probabilities:

\\[
p\_i = \\frac{e^{z\_i}}{S} \\qquad\\qquad S = \\sum\_{j=1}^{K} e^{z\_j}
\\]

Here each input affects **all** the outputs, because the score \\(z\_k\\) is inside \\(S\\), and \\(S\\) divides everyone. I want to know how much \\(p\_i\\) changes when I move \\(z\_k\\). First, the derivative of \\(S\\): only one term of the sum contains \\(z\_k\\), so \\(\\frac{\\partial S}{\\partial z\_k} = e^{z\_k}\\).

**First case: its own score**, \\(i = k\\). The \\(z\_k\\) is on the top and on the bottom, and the quotient rule gives

\\[
\\begin{aligned}
\\frac{\\partial p\_k}{\\partial z\_k} &= \\frac{e^{z\_k} \\cdot S - e^{z\_k} \\cdot e^{z\_k}}{S^2} \\\\
&= \\frac{e^{z\_k}}{S} - \\left( \\frac{e^{z\_k}}{S} \\right)^2 && \\text{split into two fractions} \\\\
&= p\_k - p\_k^2 = p\_k (1 - p\_k)
\\end{aligned}
\\]

It is the derivative of the sigmoid once more.

**Second case: the score of another class**, \\(i \\neq k\\). (The symbol \\(\\neq\\) means "not equal to".) Now \\(z\_k\\) is only on the bottom, and the derivative of the numerator is zero:

\\[
\\frac{\\partial p\_i}{\\partial z\_k} = \\frac{0 \\cdot S - e^{z\_i} \\cdot e^{z\_k}}{S^2} = -p\_i \\, p\_k
\\]

With the scores 2, 1 and −1 for cat, dog and duck, the probabilities were 0.705, 0.259 and 0.035. If the cat's score goes up a tiny bit:

| | Cat | Dog | Duck |
|---|---|---|---|
| Derivative with respect to the cat's score | \\(0.705 \\cdot 0.295 \\approx 0.208\\) | \\(-0.259 \\cdot 0.705 \\approx -0.183\\) | \\(-0.035 \\cdot 0.705 \\approx -0.025\\) |

The sum is zero. It has to be, because the probabilities always add up to 1: what the cat gains comes out of the other two.

# The gradient of cross-entropy

Now connect the softmax to the loss. The correct answer comes in a list \\(y\\) with 1 in the correct class and 0 in the others, and the loss is \\(L = -\\sum\_i y\_i \\ln(p\_i)\\).

The score \\(z\_k\\) affects all the probabilities, and all of them enter the loss. That makes \\(K\\) paths:

\\[
\\frac{\\partial L}{\\partial z\_k} = \\sum\_{i=1}^{K} \\frac{\\partial L}{\\partial p\_i} \\cdot \\frac{\\partial p\_i}{\\partial z\_k}
\\]

The derivative of each term of the loss is \\(\\frac{\\partial L}{\\partial p\_i} = -\\frac{y\_i}{p\_i}\\). Separate the path \\(i = k\\) from the rest, because the derivative of the softmax is different there:

\\[
\\begin{aligned}
\\frac{\\partial L}{\\partial z\_k} &= -\\frac{y\_k}{p\_k} \\cdot p\_k (1 - p\_k) + \\sum\_{i \\neq k} \\left( -\\frac{y\_i}{p\_i} \\right) \\cdot (-p\_i \\, p\_k) \\\\
&= -y\_k (1 - p\_k) + \\sum\_{i \\neq k} y\_i \\, p\_k && \\text{the } p \\text{ canceled out} \\\\
&= -y\_k + y\_k \\, p\_k + p\_k \\sum\_{i \\neq k} y\_i && \\text{opened the parentheses} \\\\
&= -y\_k + p\_k \\sum\_{i} y\_i && \\text{put } k \\text{ together with the others} \\\\
&= p\_k - y\_k && \\text{the } y \\text{ add up to 1}
\\end{aligned}
\\]

A calculation of this size ends in a subtraction: **probability minus answer**. Move the scores and choose the correct class:

{{ result_chart(id="gradiente", title="The gradient of the loss at each score", description="Interactive figure: three adjustable scores, the correct class and the gradient of the cross-entropy at each score, equal to the probability minus the answer. With scores 2, 1 and −1 and cat as the correct answer, the gradient is −0.295, 0.259 and 0.035.") }}

If the correct class is cat, the gradient is \\((0.705 - 1, \\; 0.259, \\; 0.035) = (-0.295, \\; 0.259, \\; 0.035)\\). Gradient descent walks against it: it pushes the cat's score up and the other two down, as lesson 6 said it would, each one in proportion to its own error. When the model gives almost 100% to the correct answer, the gradient gets close to zero and there is nothing left to correct.

The push is not a guarantee, because training changes the weights, and a single weight can enter several scores. Here is a case where one of the scores does not obey. There are two classes, the first is the correct one, and the scores \\(2w\\) and \\(w\\) come from the same weight. At \\(w = 0\\), both scores are 0, the softmax gives 0.5 to each class, and the gradient on the scores is \\((-0.5, \\; 0.5)\\): raise the first, lower the second. The weight gets the sum of the two paths, \\(2 \\cdot (-0.5) + 1 \\cdot 0.5 = -0.5\\). A step with \\(\\eta = 0.2\\) takes the weight from 0 to 0.1, and the scores go to 0.2 and 0.1. Both went up, the second against the push, and the loss still dropped, from 0.693 to 0.644, because the first one pulled ahead of the second. In exercise 5 of lesson 18 each class has its own weights, and there the scores do obey.

The \\(p - y\\) is the starting point of backpropagation in almost every classifier and in every language model trained to predict the next word. From there backward, it is the chain rule, layer by layer.

# What is still missing

You now know what backpropagation does and how. What gets in the way is the notation: with a thousand neurons per layer, nobody goes one index at a time. Module 3 introduces vectors and matrices, which are a way to write and calculate all of this in one line.

# Where people stumble

The most common mistake is forgetting a path. If a variable appears twice in the calculation, there are two paths, even if in the formula it looks like a single one.

The second is swapping the operations: adding along the path and multiplying across paths. Go back to the gas. The effect of the tank *and* that of the groceries add up in your wallet.

The third is using the wrong values on the way back. The local derivatives are calculated with the numbers from the forward pass, before any weight is updated.

The last one is thinking that backpropagation and gradient descent are the same thing. Backpropagation **calculates** the gradient. Gradient descent **uses** the gradient to take the step.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(\\sum\_k \\frac{\\partial y}{\\partial u\_k} \\cdot \\frac{du\_k}{dx}\\) | multiply along each path, add across paths |
| computational graph | drawing of the calculations, with one node for each value |
| local derivative | derivative of the value the arrow reaches with respect to the value it leaves |
| backpropagation | going through the graph from back to front, keeping one derivative per node |
| \\(\\frac{\\partial p\_k}{\\partial z\_k} = p\_k(1 - p\_k)\\) | softmax: effect of its own score |
| \\(\\frac{\\partial p\_i}{\\partial z\_k} = -p\_i \\, p\_k\\) | softmax: effect of the score of another class |
| \\(\\frac{\\partial L}{\\partial z\_k} = p\_k - y\_k\\) | gradient of cross-entropy with softmax |

# Exercises

**1.** A bakery uses 0.5 kg of flour and 10 g of salt per loaf. Flour costs $6 a kilo and salt, $2 a kilo. The bakery decides to make more bread. By how much does the cost go up per loaf, and what are the two paths?

{% solution() %}
Through the flour: \\(0.5 \\cdot 6 = 3\\) dollars. Through the salt: \\(0.01 \\cdot 2 = 0.02\\) dollar. The total is $3.02 per loaf.
{% end %}

**2.** Let \\(y = u + v\\), with \\(u = x^2\\) and \\(v = 5x\\). Calculate \\(\\frac{dy}{dx}\\) through the paths and check it by differentiating directly.

{% solution() %}
The derivatives of \\(y\\) with respect to \\(u\\) and to \\(v\\) are 1:

\\[
\\frac{dy}{dx} = 1 \\cdot 2x + 1 \\cdot 5 = 2x + 5
\\]

Directly, \\(y = x^2 + 5x\\), with the same derivative. The sum rule is a case of the rule of paths.
{% end %}

**3.** Let \\(f = a \\cdot b\\), with \\(a = x + 1\\) and \\(b = x^2\\). At \\(x = 3\\), calculate the contribution of each path and the total.

{% solution() %}
Forward: \\(a = 4\\) and \\(b = 9\\).

Through \\(a\\): \\(\\frac{\\partial f}{\\partial a} \\cdot \\frac{da}{dx} = 9 \\cdot 1 = 9\\). Through \\(b\\): \\(\\frac{\\partial f}{\\partial b} \\cdot \\frac{db}{dx} = 4 \\cdot 6 = 24\\). The total is 33.

Check: \\(f = x^3 + x^2\\), the derivative is \\(3x^2 + 2x\\), and at 3 it gives \\(27 + 6 = 33\\).
{% end %}

**4.** A residual connection computes \\(y = x + g(x)\\). How many paths are there from \\(x\\) to \\(y\\)? What is \\(\\frac{dy}{dx}\\)? What happens if \\(g^{\\prime}(x)\\) is almost zero?

{% solution() %}
There are two paths: one goes straight through, with derivative 1, and the other goes through \\(g\\). The derivative is \\(1 + g^{\\prime}(x)\\).

If \\(g^{\\prime}(x)\\) is almost zero, the 1 is still left. The gradient crosses the layer along the direct path, and that is why residual connections help to train deep networks.
{% end %}

**5.** In the network done by hand, take one step of gradient descent with \\(\\eta = 0.01\\) on the four weights. Calculate the new prediction and the new loss.

{% solution() %}
\\[
\\begin{aligned}
w\_1 &= 1 - 0.01 \\cdot (-24) = 1.24 & w\_2 &= 0.5 - 0.01 \\cdot 8 = 0.42 \\\\
v\_1 &= 3 - 0.01 \\cdot (-4) = 3.04 & v\_2 &= -1 - 0.01 \\cdot (-8) = -0.92
\\end{aligned}
\\]

The new forward pass: \\(h\_1 = 1.24 \\cdot 2 - 1 = 1.48\\) and \\(h\_2 = 0.42 \\cdot 2 + 1 = 1.84\\).

\\[
\\hat{y} = 3.04 \\cdot 1.48 - 0.92 \\cdot 1.84 = 4.4992 - 1.6928 = 2.8064
\\]

The loss is \\((2.8064 - 3)^2 \\approx 0.037\\). It was 4.
{% end %}

**6.** In the same network, with the original weights, change the data to \\(x = 0.5\\). What happens to \\(\\frac{\\partial L}{\\partial w\_1}\\)?

{% solution() %}
The value that goes into the first ReLU is \\(1 \\cdot 0.5 - 1 = -0.5\\), negative. The output \\(h\_1\\) is 0, and the derivative of the ReLU is also 0.

The derivative of the loss with respect to \\(w\_1\\) is a product that contains this 0, so it is 0. This example teaches \\(w\_1\\) nothing.
{% end %}

**7.** A model with three classes gives probabilities \\((0.2, \\; 0.5, \\; 0.3)\\), and the correct answer is the third. Write the gradient of the cross-entropy with respect to the scores. If the scores themselves were the parameters, which ones would go up in one step of gradient descent?

{% solution() %}
\\[
p - y = (0.2, \\; 0.5, \\; 0.3 - 1) = (0.2, \\; 0.5, \\; -0.7)
\\]

The step goes against the gradient, so only the third score would go up. The second is the one that would go down the most, because it stole the most probability.
{% end %}

**8.** Show that the gradient \\(p - y\\) always adds up to zero. What does this have to do with the fact that adding the same number to all the scores doesn't change the softmax?

{% solution() %}
\\[
\\sum\_k (p\_k - y\_k) = \\sum\_k p\_k - \\sum\_k y\_k = 1 - 1 = 0
\\]

Increasing all the scores by \\(\\Delta\\) changes the loss by about \\(\\sum\_k \\frac{\\partial L}{\\partial z\_k} \\cdot \\Delta = 0 \\cdot \\Delta = 0\\). The derivative is saying the same as lesson 6: only the difference between the scores matters.
{% end %}
