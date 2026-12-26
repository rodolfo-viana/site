+++
title = "The chain rule with matrices"
description = "The table with every derivative of a layer, the gradient of a weight matrix, and backpropagation in four lines."
date = "2026-12-24"
weight = 18
slug = "a-regra-da-cadeia-com-matrizes"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-matrix-chain"
math = true
toc = true
+++

# The shower, again

The shower in lesson 11 mixed hot water, at 60 degrees, with cold water, at 20, and the lesson looked only at the temperature. Anyone taking a shower also notices how much water comes down. With \\(q\\) liters per minute of hot and \\(f\\) of cold, there are two outputs:

\\[
T = \\frac{60q + 20f}{q + f} \\qquad\\qquad V = q + f
\\]

With 2 liters per minute from each tap, out come \\(T = 40\\) degrees and a flow of \\(V = 4\\) liters per minute. The question "how much does the output change if I move the input?" now has four answers. Two came from lesson 11: the temperature rises 5 degrees for each extra liter per minute of hot and drops 5 for each extra liter of cold. The ones for the flow are easy, because one more liter from either tap is one more liter in the shower:

| | Hot \\(q\\) | Cold \\(f\\) |
|---|---|---|
| Temperature \\(T\\) | 5 | −5 |
| Flow \\(V\\) | 1 | 1 |

Each row is an output, and each column, a tap. A layer of a network is a shower with more taps and more outputs, and the backpropagation of lesson 12 walks through tables like this one from back to front. This lesson does that calculation with matrices, and in the end it fits in four lines.

# The table of nudges

This table of partial derivatives, with one row per output and one column per input, is called the **Jacobian matrix**, or just the **Jacobian**. The name comes from the mathematician Carl Jacobi. It is written \\(J\\) or \\(\\frac{\\partial \\mathbf{y}}{\\partial \\mathbf{x}}\\). Read it as "the Jacobian of y with respect to x". In the shower, the inputs are \\(\\mathbf{x} = (q, \\; f)\\) and the outputs are \\(\\mathbf{y} = (T, \\; V)\\):

\\[
J = \\begin{bmatrix} \\frac{\\partial T}{\\partial q} & \\frac{\\partial T}{\\partial f} \\\\[6pt] \\frac{\\partial V}{\\partial q} & \\frac{\\partial V}{\\partial f} \\end{bmatrix} = \\begin{bmatrix} 5 & -5 \\\\ 1 & 1 \\end{bmatrix}
\\]

The entry \\(J\_{ij}\\) says how much output \\(i\\) changes for each extra unit of input \\(j\\). It is the convention of the \\(W\_{ij}\\) from lesson 16: the first index says where the effect arrives, and the second, where it comes from. With \\(m\\) outputs and \\(n\\) inputs, the Jacobian is \\(m \\times n\\).

The table predicts the effect of any nudge. Open both taps by another 0.1 liter per minute. In lesson 11, the effects of two nudges added up, each multiplied by its derivative, and that holds for each output:

\\[
\\begin{aligned}
\\Delta T &\\approx 5 \\cdot 0.1 + (-5) \\cdot 0.1 = 0 \\\\
\\Delta V &\\approx 1 \\cdot 0.1 + 1 \\cdot 0.1 = 0.2
\\end{aligned}
\\]

Each row of the table took a dot product with the vector of nudges. That is the matrix-vector product of lesson 16:

\\[
\\Delta \\mathbf{y} \\approx J \\, \\Delta \\mathbf{x}
\\]

The \\(\\Delta \\mathbf{x}\\) is the vector of nudges to the inputs, and the \\(\\Delta \\mathbf{y}\\), the vector of changes in the outputs. The result \\((0, \\; 0.2)\\) is what you would expect, more water at the same temperature. Opening the hot tap by 0.1 and closing the cold one by 0.1, the calculation gives \\((1, \\; 0)\\), one more degree with the same flow.

The \\(\\approx\\) is there because the table was measured at one point and holds only near it. Opening only the hot tap by 0.1, it predicts 0.5 degrees more, and the formula gives \\(166 / 4.1 \\approx 40.49\\). With a whole liter, the prediction is 5 degrees and the real increase is 4. Change the point and the nudge:

{{ result_chart(id="empurrao", title="The Jacobian of the shower and a nudge to the taps", description="Interactive figure: adjustable flows of hot and cold water and four nudges to choose from. With 2 liters per minute from each tap, the Jacobian has 5 and −5 in the temperature row and 1 and 1 in the flow row. Opening only the hot tap by 0.1 changes the temperature by about 0.5 degrees and the flow by 0.1 liter per minute.") }}

With both taps at the maximum, the first row shrinks to 2.5 and −2.5: in the middle of so much water, the same nudge warms less. The Jacobian depends on the point, like the derivative in lesson 7.

# One function after another

Many showers have a single handle. Lifting it opens the water, and turning it picks the mix. In an idealized single-handle shower, call \\(a\\) the opening, in liters per minute, and \\(g\\) the turn, the fraction of the water that comes from the hot side:

\\[
q = a \\cdot g \\qquad\\qquad f = a \\cdot (1 - g)
\\]

With \\(a = 4\\) and \\(g = 0.5\\), out come the same 2 liters from each side. The handle has its own table of nudges. Differentiate as in lesson 11, with the other letter held still:

\\[
K = \\begin{bmatrix} \\frac{\\partial q}{\\partial a} & \\frac{\\partial q}{\\partial g} \\\\[6pt] \\frac{\\partial f}{\\partial a} & \\frac{\\partial f}{\\partial g} \\end{bmatrix} = \\begin{bmatrix} g & a \\\\ 1 - g & -a \\end{bmatrix} = \\begin{bmatrix} 0.5 & 4 \\\\ 0.5 & -4 \\end{bmatrix}
\\]

These are two functions, one after the other: the handle, then the shower. I want to know how much the temperature changes when I turn the handle. The turn reaches the temperature along two paths, the hot water and the cold, and lesson 12 said to multiply along each path and add across the paths:

\\[
\\frac{\\partial T}{\\partial g} = \\underbrace{\\frac{\\partial T}{\\partial q} \\cdot \\frac{\\partial q}{\\partial g}}\_{\\text{through the hot}} + \\underbrace{\\frac{\\partial T}{\\partial f} \\cdot \\frac{\\partial f}{\\partial g}}\_{\\text{through the cold}} = 5 \\cdot 4 + (-5) \\cdot (-4) = 40
\\]

The 5 and the −5 are the temperature row of \\(J\\). The 4 and the −4 are the turn column of \\(K\\). A row times a column, with one term for each value in the middle, is the rule of the matrix product from lesson 17. The four combinations make the whole product:

\\[
JK = \\begin{bmatrix} 5 & -5 \\\\ 1 & 1 \\end{bmatrix} \\begin{bmatrix} 0.5 & 4 \\\\ 0.5 & -4 \\end{bmatrix} = \\begin{bmatrix} 5 \\cdot 0.5 + (-5) \\cdot 0.5 & 5 \\cdot 4 + (-5) \\cdot (-4) \\\\ 1 \\cdot 0.5 + 1 \\cdot 0.5 & 1 \\cdot 4 + 1 \\cdot (-4) \\end{bmatrix} = \\begin{bmatrix} 0 & 40 \\\\ 1 & 0 \\end{bmatrix}
\\]

Check it with no matrix at all. Substituting \\(q\\) and \\(f\\) into the formulas of the shower, the flow is \\(ag + a(1 - g) = a\\), and the temperature is \\(\\frac{60ag + 20a(1 - g)}{a} = 20 + 40g\\). The temperature depends only on the turn, with derivative 40, and the flow depends only on the opening, with derivative 1. The two zeros are the reason the single handle exists: each movement of the hand changes one thing only.

**The Jacobian of two functions applied one after the other is the product of their Jacobians**, with the function that acts first on the right. The chain rule of lesson 9 multiplied derivatives, and the one in lesson 12 added paths. The matrix product does both.

# The Jacobian of a layer

Go back to the network that lesson 16 asked you to keep, with input \\(\\mathbf{x} = (1, \\; 2)\\) and right answer \\(y = 3\\):

\\[
\\begin{aligned}
\\mathbf{z} &= W\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix} \\\\[4pt]
\\mathbf{h} &= \\text{ReLU}(\\mathbf{z}) = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix} \\\\[4pt]
\\hat{y} &= \\mathbf{v}^{\\top}\\mathbf{h} = 1 \\cdot 4 + (-2) \\cdot 1 = 2 \\\\[4pt]
L &= (\\hat{y} - y)^2 = (2 - 3)^2 = 1
\\end{aligned}
\\]

What is new is the name \\(\\mathbf{z}\\) for the vector that leaves the layer before the activation. Each step is a function with its own Jacobian.

**The layer.** Written out, \\(\\mathbf{z} = W\\mathbf{x} + \\mathbf{b}\\) is

\\[
\\begin{aligned}
z\_1 &= 1 \\cdot x\_1 + 2 \\cdot x\_2 - 1 \\\\
z\_2 &= 3 \\cdot x\_1 - 1 \\cdot x\_2 + 0
\\end{aligned}
\\]

The derivative of \\(z\_1\\) with respect to \\(x\_1\\) is the number that multiplies \\(x\_1\\), which is 1. With respect to \\(x\_2\\), it is 2. In the second row, 3 and −1. The table of nudges is the weight matrix itself:

\\[
\\frac{\\partial \\mathbf{z}}{\\partial \\mathbf{x}} = W
\\]

The bias disappears, because it multiplies nothing. And there is no \\(\\approx\\): the layer is made of straight lines, and the table holds at every point.

**The activation.** The ReLU acts elementwise. The \\(h\_1\\) depends only on \\(z\_1\\), and the \\(h\_2\\), on \\(z\_2\\), so off the diagonal the Jacobian has only zeros. On the diagonal sits the derivative of the ReLU from lesson 9: 1 when the input is positive, 0 when it is negative. With \\(\\mathbf{z} = (4, \\; 1)\\), that gives the identity. With \\(\\mathbf{z} = (4, \\; -1)\\), it would be

\\[
\\frac{\\partial \\mathbf{h}}{\\partial \\mathbf{z}} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}
\\]

Lesson 16 showed that a diagonal matrix multiplies each item of the vector by its own number, with no mixing. So nobody stores this matrix. You store the vector of derivatives, \\(\\text{ReLU}^{\\prime}(\\mathbf{z})\\), and use the position-by-position product of lesson 17, the \\(\\odot\\). This holds for any activation that acts elementwise, such as the sigmoid. The softmax of lesson 6 is left out: each of its outputs depends on all the scores, and its Jacobian has numbers off the diagonal.

**The output and the loss.** The \\(\\hat{y} = \\mathbf{v}^{\\top}\\mathbf{h}\\) has one output and two inputs. Its Jacobian is a row with the numbers that multiply \\(h\_1\\) and \\(h\_2\\), which is \\(\\mathbf{v}^{\\top} = \\begin{bmatrix} 1 & -2 \\end{bmatrix}\\). The Jacobian of the loss is a single number, the derivative \\(2(\\hat{y} - y) = -2\\).

The effect of \\(\\mathbf{x}\\) on the loss is the product of the four Jacobians, with the first step on the right:

\\[
\\underbrace{\\begin{bmatrix} -2 \\end{bmatrix}}\_{\\text{loss}} \\; \\underbrace{\\begin{bmatrix} 1 & -2 \\end{bmatrix}}\_{\\text{output}} \\; \\underbrace{\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}}\_{\\text{ReLU}} \\; \\underbrace{\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix}}\_{\\text{layer}}
\\]

# From back to front

Lesson 17 warned that the parentheses do not change the result of a product, but they change the work. Start from the left, from the side of the loss:

\\[
\\begin{aligned}
\\begin{bmatrix} -2 \\end{bmatrix} \\begin{bmatrix} 1 & -2 \\end{bmatrix} &= \\begin{bmatrix} -2 & 4 \\end{bmatrix} \\\\[4pt]
\\begin{bmatrix} -2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} &= \\begin{bmatrix} -2 & 4 \\end{bmatrix} \\\\[4pt]
\\begin{bmatrix} -2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} &= \\begin{bmatrix} -2 \\cdot 1 + 4 \\cdot 3 & \\; -2 \\cdot 2 + 4 \\cdot (-1) \\end{bmatrix} = \\begin{bmatrix} 10 & -8 \\end{bmatrix}
\\end{aligned}
\\]

The loss is a single number, so the Jacobian on the left has one row. A row times a matrix gives another row, and the whole calculation carries only vectors. From the right, the calculation would start with a product of two matrices and carry a whole matrix until it met the row of the loss, at the last step. With layers of 1,000 neurons, each step costs 1 million multiplications one way and 1 billion the other, lesson 17's difference. Starting at the loss and walking backward is backpropagation.

Each row along the way is the gradient of the loss with respect to one vector of the network. The last one is with respect to \\(\\mathbf{x}\\). The one in the middle, with −2 and 4, is with respect to \\(\\mathbf{z}\\), and it gets a letter of its own:

\\[
\\boldsymbol{\\delta} = \\frac{\\partial L}{\\partial \\mathbf{z}} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix}
\\]

Read it as "delta". It is the gradient of the loss at the output of the layer, before the activation. These are the numbers that lesson 12 stored at each node of the graph, now in a vector.

I wrote \\(\\boldsymbol{\\delta}\\) standing because the custom is to store a gradient in the shape of its variable, and \\(\\mathbf{z}\\) is a standing vector. The calculation above used the row \\(\\boldsymbol{\\delta}^{\\top}\\), to the left of \\(W\\). To stand the result up, transpose it, and the rule \\((AB)^{\\top} = B^{\\top}A^{\\top}\\) from lesson 17 reverses the order:

\\[
\\frac{\\partial L}{\\partial \\mathbf{x}} = (\\boldsymbol{\\delta}^{\\top} W)^{\\top} = W^{\\top} \\boldsymbol{\\delta} = \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot (-2) + 3 \\cdot 4 \\\\ 2 \\cdot (-2) + (-1) \\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 10 \\\\ -8 \\end{bmatrix}
\\]

Be suspicious of the transpose and check one entry. The \\(x\_1\\) feeds both neurons through the weights 1 and 3, column 1 of \\(W\\). That makes two paths:

\\[
\\frac{\\partial L}{\\partial x\_1} = \\underbrace{\\delta\_1 \\cdot W\_{11}}\_{\\text{through neuron 1}} + \\underbrace{\\delta\_2 \\cdot W\_{21}}\_{\\text{through neuron 2}} = -2 \\cdot 1 + 4 \\cdot 3 = 10
\\]

On the way forward, each row of \\(W\\) gathers the inputs that arrive at one neuron. On the way back, each column gathers the neurons that one input feeds. Swapping rows for columns is what the transpose does.

# The gradient of a weight matrix

Training does not move \\(\\mathbf{x}\\). It moves the weights, and \\(W\\) has four. Before looking for a formula, look at a single weight.

Take \\(W\_{12}\\), which connects input 2 to neuron 1 and is worth 2. It appears in a single place in the network:

\\[
z\_1 = W\_{11} \\, x\_1 + W\_{12} \\, x\_2 + b\_1
\\]

The derivative of \\(z\_1\\) with respect to \\(W\_{12}\\) is what multiplies it, \\(x\_2 = 2\\). There is only one path from \\(W\_{12}\\) to the loss, through \\(z\_1\\), and the rest of that path is already stored in \\(\\delta\_1\\):

\\[
\\frac{\\partial L}{\\partial W\_{12}} = \\delta\_1 \\cdot x\_2 = -2 \\cdot 2 = -4
\\]

Check it as in lesson 12. With \\(W\_{12} = 2.001\\), the \\(z\_1\\) becomes 4.002, the \\(\\hat{y}\\) becomes 2.002 and the loss becomes \\((-0.998)^2 = 0.996004\\). It fell by 0.003996 for a step of 0.001, a rate of −3.996.

The other three weights follow the same reasoning. The weight \\(W\_{ij}\\) appears only in \\(z\_i\\), multiplying \\(x\_j\\), so its gradient is \\(\\delta\_i \\cdot x\_j\\). Arrange the four in the shape of \\(W\\), each one in the position of its weight:

\\[
\\frac{\\partial L}{\\partial W} = \\begin{bmatrix} \\delta\_1 x\_1 & \\delta\_1 x\_2 \\\\ \\delta\_2 x\_1 & \\delta\_2 x\_2 \\end{bmatrix} = \\begin{bmatrix} -2 \\cdot 1 & -2 \\cdot 2 \\\\ 4 \\cdot 1 & 4 \\cdot 2 \\end{bmatrix} = \\begin{bmatrix} -2 & -4 \\\\ 4 & 8 \\end{bmatrix}
\\]

A table in which each entry is a number from one vector times a number from another showed up in lesson 17. It is the product of a column and a row:

\\[
\\frac{\\partial L}{\\partial W} = \\boldsymbol{\\delta} \\, \\mathbf{x}^{\\top} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\end{bmatrix}
\\]

{{ lesson_video(name="gradiente-externo-en", title="Animation: the delta vector, standing, and the input, lying down, fill the four positions of the gradient of the weight matrix", caption="Each position of the gradient is the delta of its row times the input of its column, with no sum at all.") }}

The gradient of a weight is the \\(\\delta\\) of the neuron where it arrives times the value of the input it leaves from. The shapes agree, \\((2 \\times 1)(1 \\times 2) \\rightarrow (2 \\times 2)\\), the shape of \\(W\\). Move the two vectors:

{{ result_chart(id="externo", title="The gradient of the weights, from a column and a row", description="Interactive figure: the delta vector, with −2 and 4, standing, the input, with 1 and 2, lying down, and the table of the four products. The gradient of the weight in row 1, column 2, is −2 times 2, which gives −4. The whole table has −2 and −4 in the first row and 4 and 8 in the second.") }}

Set an input to zero, and its column in the gradient goes to zero with it. A weight that multiplied zero had no part in the error of this example. Set a \\(\\delta\\) to zero, and the whole row disappears. That is what happens to a neuron whose ReLU received a negative number.

The bias is simpler. The \\(b\_i\\) appears only in \\(z\_i\\), added, with derivative 1:

\\[
\\frac{\\partial L}{\\partial \\mathbf{b}} = \\boldsymbol{\\delta}
\\]

# Backpropagation in four lines

Put the pieces together in a network with two layers, \\(\\mathbf{z}\_1 = W\_1\\mathbf{x} + \\mathbf{b}\_1\\), \\(\\mathbf{h} = f(\\mathbf{z}\_1)\\) and \\(\\mathbf{z}\_2 = W\_2\\mathbf{h} + \\mathbf{b}\_2\\), with an activation \\(f\\) that acts elementwise and the loss computed from \\(\\mathbf{z}\_2\\):

\\[
\\begin{aligned}
\\boldsymbol{\\delta}\_2 &= \\frac{\\partial L}{\\partial \\mathbf{z}\_2} && \\text{comes from the loss} \\\\[4pt]
\\frac{\\partial L}{\\partial W\_2} &= \\boldsymbol{\\delta}\_2 \\, \\mathbf{h}^{\\top} \\qquad \\frac{\\partial L}{\\partial \\mathbf{b}\_2} = \\boldsymbol{\\delta}\_2 && \\text{gradients of layer 2} \\\\[4pt]
\\boldsymbol{\\delta}\_1 &= (W\_2^{\\top} \\boldsymbol{\\delta}\_2) \\odot f^{\\prime}(\\mathbf{z}\_1) && \\text{one step back} \\\\[4pt]
\\frac{\\partial L}{\\partial W\_1} &= \\boldsymbol{\\delta}\_1 \\, \\mathbf{x}^{\\top} \\qquad \\frac{\\partial L}{\\partial \\mathbf{b}\_1} = \\boldsymbol{\\delta}\_1 && \\text{gradients of layer 1}
\\end{aligned}
\\]

The first line depends on the loss. With the squared error, it is \\(2(\\hat{y} - y)\\). With softmax and cross-entropy, it is the \\(\\mathbf{p} - \\mathbf{y}\\) of lesson 12, probability minus answer. The third line is the only one that travels: it takes the \\(\\boldsymbol{\\delta}\\) of one layer to the layer before it, through the transpose of the weights and the derivative of the activation. In a network with more layers, the last two lines repeat all the way to the input.

In this lesson's network, the second layer is the output neuron, with \\(W\_2 = \\mathbf{v}^{\\top}\\) and no bias. In the four lines, the number under \\(\\boldsymbol{\\delta}\\), \\(W\\), \\(\\mathbf{z}\\) and \\(\\mathbf{b}\\) names the layer. Earlier, \\(\\delta\_1\\) and \\(\\delta\_2\\), without bold, were the two numbers of a single \\(\\boldsymbol{\\delta}\\). The four lines give \\(\\boldsymbol{\\delta}\_2 = \\frac{\\partial L}{\\partial \\hat{y}} = -2\\), a single number because layer 2 has one neuron, then \\(\\frac{\\partial L}{\\partial \\mathbf{v}} = -2 \\cdot (4, \\; 1) = (-8, \\; -2)\\), then \\(\\boldsymbol{\\delta}\_1 = (-2, \\; 4) \\odot (1, \\; 1) = (-2, \\; 4)\\), and finally the matrix of the previous section. Move forward one step at a time. Then switch to example 2, which has input \\((2, \\; -1)\\) and answer −13:

{{ result_chart(id="rede", title="Forward and back through the network, one step at a time", description="Interactive figure: the lesson's network with the input (1, 2), step by step. On the way forward, z and h are (4, 1), the prediction is 2 and the loss is 1. On the way back, the derivative at the output is −2, the delta is (−2, 4), the gradient of W has −2 and −4 in the first row and 4 and 8 in the second, and the gradient of the input is (10, −8).") }}

In example 2, the first neuron receives −1 and the ReLU zeroes it. On the way back, the derivative 0 zeroes its \\(\\delta\\), and the first row of the gradient of \\(W\\) is all zeros. The weights of that neuron learn nothing from this example.

Applied to the network of lesson 12, the same four lines return the −4, −8, −24 and 8 computed there node by node.

The \\(\\odot\\) only works for activations that act element by element. With one that mixes the positions, like the softmax, the whole Jacobian \\(J\\) comes in, transposed: \\(\\boldsymbol{\\delta}\_1 = J^{\\top}(W\_2^{\\top}\\boldsymbol{\\delta}\_2)\\). A small case shows the difference. With scores \\((0, \\; 0)\\), the softmax gives \\((0.5, \\; 0.5)\\), and by the derivatives of lesson 12 the Jacobian has \\(0.5 \\cdot 0.5 = 0.25\\) on the diagonal and \\(-0.5 \\cdot 0.5 = -0.25\\) off it. If \\(W\_2^{\\top}\\boldsymbol{\\delta}\_2\\) is \\((-2, \\; 0)\\), the right calculation gives \\((-0.5, \\; 0.5)\\). The \\(\\odot\\) would use only the diagonal and give \\((-0.5, \\; 0)\\), as if the second score had no effect on the loss.

At the output with cross-entropy, this calculation is already done. If the first class is the correct one, the derivative of the loss at the probabilities is \\((-1/0.5, \\; 0) = (-2, \\; 0)\\), and the \\((-0.5, \\; 0.5)\\) that comes out of the Jacobian is the \\(\\mathbf{p} - \\mathbf{y}\\) of lesson 12. If you start the way back from \\(\\mathbf{p} - \\mathbf{y}\\), you don't multiply by the Jacobian again.

# With a batch

In training, the layer receives a batch, with one example per row of \\(X\\), as in lesson 17. Each example has its own \\(\\boldsymbol{\\delta}\\). Stack them all, lying down, in a matrix \\(\\Delta\\), the capital delta. Here \\(\\Delta\\) on its own is the name of a matrix. Attached to another letter, as in \\(\\Delta \\mathbf{x}\\), it still means "change in". For the two examples of the figure:

\\[
X = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix} \\qquad\\qquad \\Delta = \\begin{bmatrix} -2 & 4 \\\\ 0 & 4 \\end{bmatrix}
\\]

The loss of the batch is the sum of the losses of the examples. The same \\(W\\) served both, and lesson 12 already said what to do with a weight used twice: add the contributions. For the weight \\(W\_{21}\\), example 1 gives the \\(\\delta\\) of neuron 2 times \\(x\_1\\), which is \\(4 \\cdot 1\\), example 2 gives \\(4 \\cdot 2\\), and the total is 12. The two 4s are in column 2 of \\(\\Delta\\), and the 1 and the 2, in column 1 of \\(X\\). That sum of products is one entry of a matrix product. The product goes row by column, so column 2 of \\(\\Delta\\) comes in lying down, as row 2 of \\(\\Delta^{\\top}\\), and the result lands in row 2, column 1, the place of \\(W\_{21}\\):

\\[
\\frac{\\partial L}{\\partial W} = \\Delta^{\\top} X = \\begin{bmatrix} -2 & 0 \\\\ 4 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix} = \\begin{bmatrix} -2 & -4 \\\\ 12 & 4 \\end{bmatrix}
\\]

The bias was also used once per example, and its gradient is the sum of the examples' \\(\\boldsymbol{\\delta}\\), the rows of \\(\\Delta\\) added to one another: \\((-2 + 0, \\; 4 + 4) = (-2, \\; 8)\\). When the loss of the batch is the mean, as in the MSE of lesson 2, everything is divided by the number of examples.

# What PyTorch does

In training, no library builds the Jacobians of this lesson, because of their size. In a layer with 1,000 inputs and 1,000 neurons, \\(W\\) has 1 million weights, and the Jacobian of \\(\\mathbf{z}\\) with respect to them would have 1,000 rows and 1 million columns. That is 1 billion numbers, nearly all of them zero, because each weight moves only one neuron. The product \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) reaches the same gradient with 1 million multiplications.

So each operation in PyTorch comes with two functions. One does the forward pass. The other receives the gradient of the loss with respect to the output of the operation and returns the gradient with respect to its inputs: \\(W^{\\top}\\boldsymbol{\\delta}\\) and \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) in the layer, a \\(\\odot\\) in the activation. The Jacobian is never written down. The `.backward()` walks the graph from back to front calling these functions. The technique is called reverse-mode automatic differentiation, and it became known in neural networks through the paper by Rumelhart, Hinton and Williams, "Learning representations by back-propagating errors" (Nature, 1986).

The backward pass has a price. The gradient of \\(W\\) uses the \\(\\mathbf{x}\\) that entered the layer, and the derivative of the activation uses the \\(\\mathbf{z}\\). The forward pass has to keep the values of every layer until the backward pass has gone by, and that is why training takes far more memory than using the model.

And it has a risk. Each step back multiplies the gradient by \\(W^{\\top}\\) and by the derivative of the activation. With many layers, that is a product of many matrices, which can shrink until it vanishes or grow until it blows up. These are the vanishing gradient and the exploding gradient of lesson 9, which had one number per layer there. Lesson 21 shows what, in a matrix, decides which way the product goes.

# In code

The lines of the backward pass in NumPy, with the check from lesson 7. There, the function `slope` nudged one number. Here the loop nudges one weight at a time:

```python
import numpy as np

W = np.array([[1.0, 2.0], [3.0, -1.0]])
b = np.array([-1.0, 0.0])
v = np.array([1.0, -2.0])
x = np.array([1.0, 2.0])
y = 3.0

def loss(W):
    h = np.maximum(0, W @ x + b)
    return (v @ h - y) ** 2

# backward pass, with the formulas
z = W @ x + b
h = np.maximum(0, z)
delta_out = 2 * (v @ h - y)        # -2.0
delta = (v * delta_out) * (z > 0)  # [-2.  4.]
grad_W = np.outer(delta, x)        # delta times x lying down

# gradient check: nudge one weight at a time
check = np.zeros_like(W)
eps = 1e-5
for i in range(2):
    for j in range(2):
        up, down = W.copy(), W.copy()
        up[i, j] += eps
        down[i, j] -= eps
        check[i, j] = (loss(up) - loss(down)) / (2 * eps)

print(grad_W)
print(check.round(6))
```

The two printed tables are the same:

```
[[-2. -4.]
 [ 4.  8.]]
```

This check is called **gradient checking**, and it is the test of anyone who writes a backpropagation by hand. It redoes the forward pass twice for each weight, which is far too slow for training.

In PyTorch, nobody writes the backward pass:

```python
import torch

W = torch.tensor([[1.0, 2.0], [3.0, -1.0]], requires_grad=True)
b = torch.tensor([-1.0, 0.0], requires_grad=True)
v = torch.tensor([1.0, -2.0], requires_grad=True)
x = torch.tensor([1.0, 2.0], requires_grad=True)

h = torch.relu(W @ x + b)
loss = (v @ h - 3.0) ** 2
loss.backward()

print(W.grad)  # tensor([[-2., -4.], [ 4.,  8.]])
print(b.grad)  # tensor([-2.,  4.])
print(v.grad)  # tensor([-8., -2.])
print(x.grad)  # tensor([10., -8.])
```

The `requires_grad=True` asks PyTorch to keep track of the forward pass. Each `.grad` has the shape of its variable.

# Where people stumble

The most common mistake is building the product in the wrong order, with \\(\\mathbf{x}\\boldsymbol{\\delta}^{\\top}\\) in place of \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\), or \\(W\\boldsymbol{\\delta}\\) in place of \\(W^{\\top}\\boldsymbol{\\delta}\\). The defense is to remember that a gradient has the shape of its variable and to apply the shape rule of lesson 17. With square matrices the shape gives nothing away, and what is left is gradient checking.

The second is thinking that the transpose undoes the layer. The \\(W^{\\top}\\) takes the gradient from the output to the input. It does not recover \\(\\mathbf{x}\\) from \\(\\mathbf{z}\\). The matrix that does that, when it exists, is a subject for lesson 20.

The third is computing the derivative of the activation in the wrong place. The \\(f^{\\prime}\\) is applied to \\(\\mathbf{z}\\), the vector from before the activation, with the values of the forward pass, and it enters the calculation with \\(\\odot\\).

The last one is losing the sum over the batch. A bias gradient with shape `(32, 128)` instead of `(128,)` is a sign that the sum over the examples is missing.

# Summary

| Symbol or term | What it means |
|---|---|
| Jacobian \\(J = \\frac{\\partial \\mathbf{y}}{\\partial \\mathbf{x}}\\) | table of partial derivatives, with one row per output and one column per input |
| \\(\\Delta \\mathbf{y} \\approx J \\, \\Delta \\mathbf{x}\\) | the effect of a small nudge to the inputs |
| functions one after the other | the Jacobian is the product of the Jacobians, with the one that acts first on the right |
| \\(\\frac{\\partial \\mathbf{z}}{\\partial \\mathbf{x}} = W\\) | Jacobian of the layer \\(\\mathbf{z} = W\\mathbf{x} + \\mathbf{b}\\) |
| \\(\\odot \\, f^{\\prime}(\\mathbf{z})\\) | the Jacobian of an elementwise activation is diagonal, and multiplying position by position is enough |
| \\(\\boldsymbol{\\delta} = \\frac{\\partial L}{\\partial \\mathbf{z}}\\) | gradient of the loss at the output of the layer, before the activation |
| \\(\\frac{\\partial L}{\\partial W} = \\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) | gradient of the weights: the \\(\\delta\\) of where the weight arrives times the value of where it leaves from |
| \\(\\frac{\\partial L}{\\partial \\mathbf{b}} = \\boldsymbol{\\delta}\\) | gradient of the biases |
| \\(\\frac{\\partial L}{\\partial \\mathbf{x}} = W^{\\top}\\boldsymbol{\\delta}\\) | gradient of the input, what the previous layer receives on the way back |
| \\(\\frac{\\partial L}{\\partial W} = \\Delta^{\\top}X\\) | gradient of the weights in a batch, added over the examples |
| gradient checking | checking a gradient by nudging one parameter at a time |

# Exercises

**1.** A function receives \\((x\_1, \\; x\_2)\\) and returns \\(y\_1 = x\_1 x\_2\\) and \\(y\_2 = x\_1 + 3x\_2\\). Build the Jacobian at the point \\((2, \\; 1)\\) and use it to predict the effect of the nudge \\((0.1, \\; -0.1)\\).

{% solution() %}
With the other letter held still, \\(\\frac{\\partial y\_1}{\\partial x\_1} = x\_2 = 1\\) and \\(\\frac{\\partial y\_1}{\\partial x\_2} = x\_1 = 2\\). In the second output, the derivatives are the numbers that multiply each input, 1 and 3:

\\[
J = \\begin{bmatrix} 1 & 2 \\\\ 1 & 3 \\end{bmatrix} \\qquad\\qquad J \\begin{bmatrix} 0.1 \\\\ -0.1 \\end{bmatrix} = \\begin{bmatrix} 1 \\cdot 0.1 + 2 \\cdot (-0.1) \\\\ 1 \\cdot 0.1 + 3 \\cdot (-0.1) \\end{bmatrix} = \\begin{bmatrix} -0.1 \\\\ -0.2 \\end{bmatrix}
\\]

The exact calculation gives \\(2.1 \\cdot 0.9 = 1.89\\) and \\(2.1 + 2.7 = 4.8\\), against 2 and 5 at the starting point. The changes are −0.11 and −0.2. The second output is made of straight lines, and the prediction is exactly right.
{% end %}

**2.** With the shower at \\(q = 3\\) and \\(f = 1\\), out come 50 degrees and 4 liters per minute.  
a) Build the Jacobian with the formulas from lesson 11, \\(\\frac{\\partial T}{\\partial q} = \\frac{40f}{(q + f)^2}\\) and \\(\\frac{\\partial T}{\\partial f} = -\\frac{40q}{(q + f)^2}\\).  
b) Which nudge lowers the temperature by 1 degree without changing the flow?

{% solution() %}
a) \\(\\frac{\\partial T}{\\partial q} = \\frac{40 \\cdot 1}{16} = 2.5\\) and \\(\\frac{\\partial T}{\\partial f} = -\\frac{40 \\cdot 3}{16} = -7.5\\). The flow row does not change:

\\[
J = \\begin{bmatrix} 2.5 & -7.5 \\\\ 1 & 1 \\end{bmatrix}
\\]

b) For the flow to stay still, \\(\\Delta q + \\Delta f = 0\\), that is, \\(\\Delta f = -\\Delta q\\). In the temperature row:

\\[
2.5 \\, \\Delta q - 7.5 \\, \\Delta f = 2.5 \\, \\Delta q + 7.5 \\, \\Delta q = 10 \\, \\Delta q = -1
\\]

So \\(\\Delta q = -0.1\\) and \\(\\Delta f = 0.1\\): close the hot tap a little and open the cold one by the same amount. Checking, \\(T = \\frac{60 \\cdot 2.9 + 20 \\cdot 1.1}{4} = 49\\).
{% end %}

**3.** Take one step of gradient descent on \\(W\\), and only on it, in the lesson's network, with \\(\\eta = 0.01\\). Redo the forward pass with example 1. Did the loss fall?

{% solution() %}
The step is \\(W - \\eta \\frac{\\partial L}{\\partial W}\\):

\\[
\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix} - 0.01 \\begin{bmatrix} -2 & -4 \\\\ 4 & 8 \\end{bmatrix} = \\begin{bmatrix} 1.02 & 2.04 \\\\ 2.96 & -1.08 \\end{bmatrix}
\\]

The forward pass with \\(\\mathbf{x} = (1, \\; 2)\\):

\\[
\\mathbf{z} = \\begin{bmatrix} 1.02 \\cdot 1 + 2.04 \\cdot 2 - 1 \\\\ 2.96 \\cdot 1 - 1.08 \\cdot 2 + 0 \\end{bmatrix} = \\begin{bmatrix} 4.1 \\\\ 0.8 \\end{bmatrix}
\\]

Both are positive, and \\(\\mathbf{h} = \\mathbf{z}\\). The output is \\(\\hat{y} = 1 \\cdot 4.1 - 2 \\cdot 0.8 = 2.5\\), and the loss is \\((2.5 - 3)^2 = 0.25\\). It fell from 1 to 0.25.
{% end %}

**4.** A layer has 784 inputs and 128 neurons and receives a batch of 32 examples.  
a) What are the shapes of \\(X\\), of \\(\\Delta\\) and of \\(\\Delta^{\\top}X\\)?  
b) For a single example, how many numbers would the Jacobian of \\(\\mathbf{z}\\) with respect to the weights have? How many multiplications does \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) ask for?

{% solution() %}
a) \\(X\\) has one example per row and one input per column, \\(32 \\times 784\\). \\(\\Delta\\) has one example per row and one neuron per column, \\(32 \\times 128\\). In the product, \\((128 \\times 32)(32 \\times 784) \\rightarrow (128 \\times 784)\\). That is the shape of \\(W\\), and the 32 disappears in the middle.

b) There are \\(128 \\cdot 784 = 100{,}352\\) weights. The Jacobian would have 128 rows and 100,352 columns, \\(128 \\cdot 100{,}352 = 12{,}845{,}056\\) numbers. The product \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\) asks for one multiplication per weight, 100,352.
{% end %}

**5.** A classifier with three classes computes the scores \\(\\mathbf{z} = W\\mathbf{x}\\) and ends in softmax and cross-entropy. For the input \\(\\mathbf{x} = (1, \\; 2)\\), the scores came out 2, 1 and −1, the ones from lesson 12, with probabilities 0.705, 0.259 and 0.035, and the right class is the first. Compute \\(\\boldsymbol{\\delta}\\) and \\(\\frac{\\partial L}{\\partial W}\\). Which way does gradient descent take the first row of \\(W\\)?

{% solution() %}
With softmax and cross-entropy, \\(\\boldsymbol{\\delta} = \\mathbf{p} - \\mathbf{y} = (-0.295, \\; 0.259, \\; 0.035)\\). The gradient of the weights is \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\), with \\((3 \\times 1)(1 \\times 2) \\rightarrow (3 \\times 2)\\):

\\[
\\frac{\\partial L}{\\partial W} = \\begin{bmatrix} -0.295 \\\\ 0.259 \\\\ 0.035 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\end{bmatrix} = \\begin{bmatrix} -0.295 & -0.59 \\\\ 0.259 & 0.518 \\\\ 0.035 & 0.07 \\end{bmatrix}
\\]

Each row of the gradient is a multiple of \\(\\mathbf{x}\\). Gradient descent subtracts \\(\\eta\\) times this table, and the row of the right class gains \\(0.295 \\, \\eta \\, \\mathbf{x}\\). It becomes more aligned with the input, and the score of the right class goes up. The other two rows lose a little of \\(\\mathbf{x}\\).

Since each class has its own row of weights, the scores obey the push of lesson 12. Their change is \\(-\\eta \\, \\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\mathbf{x}\\), and \\(\\mathbf{x}^{\\top}\\mathbf{x} = 1 + 4 = 5\\). That gives \\(-5\\eta \\, \\boldsymbol{\\delta} = \\eta \\, (1.475, \\; -1.295, \\; -0.175)\\): the right score goes up, and the other two go down.
{% end %}

**6.** Swap the ReLU of the lesson's network for the sigmoid, set the bias to zero and use the input \\(\\mathbf{x} = (0, \\; 0)\\), with answer \\(y = 0.5\\). Compute the forward pass, the \\(\\boldsymbol{\\delta}\\) of the layer and the gradients of \\(W\\) and of \\(\\mathbf{b}\\). What does the layer learn from this example?

{% solution() %}
Forward: \\(\\mathbf{z} = (0, \\; 0)\\), \\(\\mathbf{h} = (\\sigma(0), \\; \\sigma(0)) = (0.5, \\; 0.5)\\) and \\(\\hat{y} = 1 \\cdot 0.5 - 2 \\cdot 0.5 = -0.5\\).

Backward: \\(\\boldsymbol{\\delta}\_2 = 2 \\cdot (-0.5 - 0.5) = -2\\), and \\(\\mathbf{v} \\, \\boldsymbol{\\delta}\_2 = (-2, \\; 4)\\). The derivative of the sigmoid is \\(\\sigma(z)(1 - \\sigma(z)) = 0.5 \\cdot 0.5 = 0.25\\) in both neurons:

\\[
\\boldsymbol{\\delta} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} \\odot \\begin{bmatrix} 0.25 \\\\ 0.25 \\end{bmatrix} = \\begin{bmatrix} -0.5 \\\\ 1 \\end{bmatrix}
\\]

The gradient of \\(W\\) is \\(\\boldsymbol{\\delta}\\mathbf{x}^{\\top}\\), and with \\(\\mathbf{x}\\) at zero the four products give zero. The gradient of \\(\\mathbf{b}\\) is \\(\\boldsymbol{\\delta}\\) itself. From this example, only the bias learns.
{% end %}

**7.** A colleague computed the gradient of \\(W\\) with `np.outer(x, delta)`. In the lesson's network, which matrix do they get? Why does checking the shape not catch the mistake? What would catch it?

{% solution() %}
They computed \\(\\mathbf{x}\\boldsymbol{\\delta}^{\\top}\\), the transpose of the right gradient:

\\[
\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\begin{bmatrix} -2 & 4 \\end{bmatrix} = \\begin{bmatrix} -2 & 4 \\\\ -4 & 8 \\end{bmatrix}
\\]

Since \\(W\\) is square, the two matrices have the same shape, and the code runs without complaining. In a layer with 784 inputs and 128 neurons, the shapes would be \\(784 \\times 128\\) and \\(128 \\times 784\\), and the gradient descent step would raise an error. Gradient checking catches it: for \\(W\_{12}\\), the nudge in the lesson measured −3.996, and the colleague's matrix says 4.
{% end %}

**8.** A residual connection, the one from lesson 9, adds the input of the layer to its output: \\(\\mathbf{h} = \\mathbf{x} + W\\mathbf{x}\\).  
a) What is the Jacobian of \\(\\mathbf{h}\\) with respect to \\(\\mathbf{x}\\)?  
b) If the gradient of the loss with respect to \\(\\mathbf{h}\\) is \\(\\boldsymbol{\\delta} = (-2, \\; 4)\\), what is it with respect to \\(\\mathbf{x}\\), with the \\(W\\) of the lesson?  
c) What is left of this gradient if all the weights are very small?

{% solution() %}
a) The identity returns the vector it received, so \\(\\mathbf{h} = I\\mathbf{x} + W\\mathbf{x} = (I + W)\\mathbf{x}\\). It is a layer with the matrix \\(I + W\\), and the Jacobian is that matrix.

b) The way back uses the transpose: \\((I + W)^{\\top}\\boldsymbol{\\delta} = \\boldsymbol{\\delta} + W^{\\top}\\boldsymbol{\\delta}\\). The second term is the \\((10, \\; -8)\\) of the lesson:

\\[
\\frac{\\partial L}{\\partial \\mathbf{x}} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} + \\begin{bmatrix} 10 \\\\ -8 \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ -4 \\end{bmatrix}
\\]

c) The term \\(W^{\\top}\\boldsymbol{\\delta}\\) gets close to zero, but the \\(\\boldsymbol{\\delta}\\) arrives whole along the direct path. It is the \\(1 + f^{\\prime}(x)\\) of lesson 9 in matrix form, with the identity in the role of the 1. The transformers of the next lesson have connections like this in every block.
{% end %}
