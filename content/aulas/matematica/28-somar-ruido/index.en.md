+++
title = "Adding noise"
description = "How to add noise of the right size, why a thousand steps fit into one, and what that has to do with generating images."
date = "2026-12-24"
weight = 28
slug = "somar-ruido"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-noise"
math = true
toc = true
+++

# A photo in the dark

You take a picture of the Moon with your phone. In daylight the photo would come out clean. At night it comes out grainy, with a fine speckle over everything. Little light reaches the sensor, and each pixel records the right brightness plus an error that changes with every shot.

Take a pixel that should be 150, on the scale from 0 to 255, and suppose the sensor's error has standard deviation 3 (made-up numbers). The pixel may come out 156, 147 or 151.5.

People who design cameras work to remove that noise. Diffusion models, which generate images, do the opposite during training: they add noise on purpose, a little per step, until the photo disappears into the speckle. Then a network learns to undo the damage. This lesson teaches how to add noise of the right size. By the end of it, you can read the forward equations of a diffusion paper.

# Noise with a formula

Lesson 27 showed how to make any normal from the standard normal: \\(X = \\mu + \\sigma Z\\). Papers write the same line with other letters:

\\[
x = \\mu + \\sigma \\, \\varepsilon \\qquad\\qquad \\varepsilon \\sim \\mathcal{N}(0, 1)
\\]

The \\(\\varepsilon\\) is the Greek letter epsilon, which some papers draw as \\(\\epsilon\\). It is the pure noise, with mean 0 and standard deviation 1. For the pixel, \\(\\mu = 150\\) and \\(\\sigma = 3\\):

| \\(\\varepsilon\\) drawn | 2 | −1 | 0.5 |
|---|---|---|---|
| \\(x = 150 + 3\\varepsilon\\) | 156 | 147 | 151.5 |

The result is the same as drawing straight from \\(\\mathcal{N}(150, 9)\\). What changes is where the chance lives. In this form all of it is in \\(\\varepsilon\\), which knows nothing about \\(\\mu\\) or \\(\\sigma\\). The rest is one multiplication and one addition. Writing a draw this way is called **reparameterization**.

{{ result_chart(id="reparam", title="The same noise, another mean and another deviation", description="Interactive figure: on top, eleven draws of epsilon on the standard normal; below, the same draws carried to x equals mu plus sigma times epsilon. With mean 150 and standard deviation 3, the epsilon 2 becomes x = 156. Changing the mean shifts every x together, and changing the standard deviation moves each x away from the mean in proportion to its epsilon.") }}

The points on top are the draws of \\(\\varepsilon\\), and they never move. Change \\(\\mu\\): every \\(x\\) moves together, by the same distance. Change \\(\\sigma\\): each \\(x\\) moves away from \\(\\mu\\) or back toward it, and the one with the largest \\(\\varepsilon\\) moves the most. A point with \\(\\varepsilon = 0\\) would stay put.

## Where the gradient gets through

In lesson 27, a model returned \\(\\mu\\) and \\(\\sigma\\). Suppose now that training draws an \\(x\\) with those two numbers and only then computes the loss, from \\(x\\). To adjust the weights, the backpropagation of lesson 12 has to cross the draw and reach \\(\\mu\\) and \\(\\sigma\\). An ordinary draw does not allow it: `rng.normal(150, 3)` returns 156 and does not say how much that 156 would change if \\(\\mu\\) were 150.1.

The reparameterized form does. With \\(\\varepsilon\\) held still, \\(x = \\mu + \\sigma\\varepsilon\\) is an ordinary function of \\(\\mu\\) and \\(\\sigma\\), with the partial derivatives of lesson 11:

\\[
\\frac{\\partial x}{\\partial \\mu} = 1 \\qquad\\qquad \\frac{\\partial x}{\\partial \\sigma} = \\varepsilon
\\]

An example. The target is 160 and the loss is \\(L = (x - 160)^2\\). The draw gave \\(\\varepsilon = 2\\), so \\(x = 156\\) and \\(L = (-4)^2 = 16\\). The derivative of the loss with respect to \\(x\\) is \\(2(x - 160) = -8\\). The chain rule of lesson 9 carries that −8 backward:

\\[
\\frac{\\partial L}{\\partial \\mu} = -8 \\cdot 1 = -8 \\qquad\\qquad \\frac{\\partial L}{\\partial \\sigma} = -8 \\cdot 2 = -16
\\]

Check it with a little nudge. With \\(\\mu = 150.1\\), \\(x\\) becomes 156.1 and the loss becomes \\(3.9^2 = 15.21\\): it fell by 0.79, close to \\(8 \\cdot 0.1\\). With \\(\\sigma = 3.1\\), \\(x\\) becomes 156.2 and the loss becomes \\(3.8^2 = 14.44\\): it fell by 1.56, close to \\(16 \\cdot 0.1\\).

The idea became known through Kingma and Welling (2014, "Auto-Encoding Variational Bayes", ICLR). The model it was created for appears in lesson 33.

# Two noises in a row

The grainy photo goes to a messaging app, which compresses it. Compression gets each pixel a little more wrong. It is a second noise, independent of the first, with standard deviation 4 (also made up). The pixel arrives like this:

\\[
x = 150 + 3\\varepsilon\_1 + 4\\varepsilon\_2
\\]

The two epsilons are independent draws from the standard normal. What is the standard deviation of the total error?

By lesson 25, multiplying a variable by 3 multiplies its variance by 9. So \\(3\\varepsilon\_1\\) has variance 9 and \\(4\\varepsilon\_2\\) has variance 16. By lesson 27, the sum of two independent normals is normal, and the variances add: \\(9 + 16 = 25\\). The standard deviation is \\(\\sqrt{25} = 5\\), not 7.

It is the Pythagorean calculation of lesson 13, where the vector \\((3, \\; 4)\\) had length 5. For the total error to reach 7, the two noises would have to err in the same direction every time. Since they are independent, one often undoes part of the other.

So two draws can be swapped for one:

\\[
3\\varepsilon\_1 + 4\\varepsilon\_2 \\quad \\text{has the same distribution as} \\quad 5\\varepsilon
\\]

In general, \\(a\\varepsilon\_1 + b\\varepsilon\_2\\) has the same distribution as \\(\\sqrt{a^2 + b^2} \\; \\varepsilon\\). Remember this. The diffusion calculation, further on, is that swap done a thousand times.

# Noise in two dimensions

An image has many pixels, and its noise is a vector, with one number per pixel. Start with two pixels.

## The round cloud

Draw \\(\\varepsilon\_1\\) and \\(\\varepsilon\_2\\), independent, and put the two in the vector \\(\\boldsymbol{\\varepsilon} = (\\varepsilon\_1, \\; \\varepsilon\_2)\\). Each draw is a point on the plane, and many draws form a round cloud, denser in the middle. It is written

\\[
\\boldsymbol{\\varepsilon} \\sim \\mathcal{N}(\\mathbf{0}, I)
\\]

The \\(\\mathbf{0}\\) is the vector of means, \\((0, \\; 0)\\). The \\(I\\) is the identity matrix of lesson 16, which here works as a covariance matrix: on the diagonal are the variances, 1 and 1, and off it the covariances, 0 and 0. Lesson 25 called this matrix \\(\\Sigma\\), the capital sigma. It is the letter of the summation, used as the name of a matrix.

## The tilted cloud

In a real photo, neighboring pixels look alike: if one is bright, the other tends to be bright. Suppose two neighboring pixels, already standardized, each with variance 1, and with correlation 0.6 (made up). The covariance matrix is

\\[
\\Sigma = \\begin{bmatrix} 1 & 0.6 \\\\ 0.6 & 1 \\end{bmatrix}
\\]

To make this cloud from pure noise, the \\(\\sigma\\) of the reparameterization becomes a matrix \\(L\\):

\\[
\\mathbf{x} = \\boldsymbol{\\mu} + L\\boldsymbol{\\varepsilon} \\qquad\\qquad L = \\begin{bmatrix} 1 & 0 \\\\ 0.6 & 0.8 \\end{bmatrix}
\\]

With \\(\\boldsymbol{\\mu} = \\mathbf{0}\\) and row by row, \\(x\_1 = \\varepsilon\_1\\) and \\(x\_2 = 0.6\\,\\varepsilon\_1 + 0.8\\,\\varepsilon\_2\\). The first pixel is pure noise. The second copies 0.6 of the first and fills in the rest with new noise. The variance of \\(x\_2\\) comes from the calculation of the previous section: \\(0.6^2 + 0.8^2 = 0.36 + 0.64 = 1\\). It is the triangle with sides 3, 4 and 5, divided by 5. The covariance between the two pixels comes from the piece they have in common, \\(1 \\cdot 0.6 = 0.6\\).

The general rule is \\(\\Sigma = LL^{\\top}\\). Checking, with the matrix product of lesson 17:

\\[
LL^{\\top} = \\begin{bmatrix} 1 & 0 \\\\ 0.6 & 0.8 \\end{bmatrix} \\begin{bmatrix} 1 & 0.6 \\\\ 0 & 0.8 \\end{bmatrix} = \\begin{bmatrix} 1 & 0.6 \\\\ 0.6 & 0.36 + 0.64 \\end{bmatrix} = \\begin{bmatrix} 1 & 0.6 \\\\ 0.6 & 1 \\end{bmatrix}
\\]

Going the other way, from \\(\\Sigma\\) to \\(L\\), libraries use the Cholesky decomposition (`np.linalg.cholesky`), which returns a triangular \\(L\\) like this one.

{{ result_chart(id="nuvem", title="The cloud of a normal in two dimensions", description="Interactive figure: 300 points drawn from a normal in two dimensions, with two ellipses: the solid one marks 1 standard deviation in each direction, and the dashed one marks 2. With standard deviations 1 and 1 and correlation 0.6, the cloud is a tilted ellipse. Its axes point along (1, 1) and (1, −1), with standard deviations 1.26 and 0.63.") }}

Take the correlation to 0: the cloud becomes round. Change only one standard deviation: it stretches along one axis of the plot. The correlation is what tilts it. The points are always the same 300 draws of \\(\\boldsymbol{\\varepsilon}\\), passed through a different \\(L\\).

The two straight lines are the eigenvectors of \\(\\Sigma\\) (lesson 21). The matrix is symmetric, so they are perpendicular, and they are the axes of the ellipse. In the example, they point along \\((1, \\; 1)\\) and \\((1, \\; -1)\\). Check the first: \\(\\Sigma\\) times \\((1, \\; 1)\\) gives \\((1.6, \\; 1.6)\\), the same vector multiplied by 1.6. The other eigenvalue is 0.4. Each eigenvalue is the variance of the cloud along its eigenvector: standard deviation \\(\\sqrt{1.6} \\approx 1.26\\) along the length of the ellipse and \\(\\sqrt{0.4} \\approx 0.63\\) across its width.

The solid ellipse is the circle of radius 1 of the pure noise after going through \\(L\\), and the dashed one is the circle of radius 2. In two dimensions they hold about 39% and 86% of the points, not the 68% and 95% of lesson 27.

## The density formula

In papers, the density of this cloud appears like this, for \\(d\\) dimensions:

\\[
p(\\mathbf{x}) = \\frac{1}{\\sqrt{(2\\pi)^d \\det \\Sigma}} \\, \\exp\\left(-\\frac{1}{2} (\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})\\right)
\\]

I will not derive it. It can be read, with the formula of lesson 27 beside it:

- \\(\\mathbf{x} - \\boldsymbol{\\mu}\\) is the arrow that goes from the center to the point.
- \\(\\Sigma^{-1}\\) is the inverse of the covariance matrix (lesson 20). In lesson 27, the squared distance was divided by \\(\\sigma^2\\). A matrix does not divide, and multiplying by the inverse plays that role.
- \\((\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})\\) is a single number: the square of the distance to the center, counted in standard deviations along the axes of the ellipse. It is the \\(z^2\\) of lesson 27.
- \\(\\det \\Sigma\\) is the determinant, the area factor of lesson 20. Its square root takes the place of the \\(\\sigma\\) that divided the height: a more spread-out cloud has a lower density.

In the example, \\(\\det \\Sigma = 1 \\cdot 1 - 0.6 \\cdot 0.6 = 0.64\\), and the formula for the inverse of a 2 by 2 matrix gives

\\[
\\Sigma^{-1} = \\frac{1}{0.64} \\begin{bmatrix} 1 & -0.6 \\\\ -0.6 & 1 \\end{bmatrix}
\\]

Compare two points at the same distance from the center, \\((1, \\; 1)\\) and \\((1, \\; -1)\\). For the first, \\(\\Sigma^{-1}\\) times \\((1, \\; 1)\\) gives \\((0.4, \\; 0.4)/0.64 = (0.625, \\; 0.625)\\), and the dot product with \\((1, \\; 1)\\) gives 1.25. For the second, \\(\\Sigma^{-1}\\) times \\((1, \\; -1)\\) gives \\((1.6, \\; -1.6)/0.64 = (2.5, \\; -2.5)\\), and the dot product with \\((1, \\; -1)\\) gives 5.

The point \\((1, \\; 1)\\) lies along the cloud, \\(\\sqrt{1.25} \\approx 1.1\\) deviations from the center. The point \\((1, \\; -1)\\) lies across it, \\(\\sqrt{5} \\approx 2.2\\) deviations away. On a ruler they are equally far from the center, and the density at the first is \\(e^{(5 - 1.25)/2} = e^{1.875} \\approx 6.5\\) times larger.

When \\(\\Sigma = I\\), the inverse is \\(I\\), the determinant is 1 and the exponent becomes \\(-\\frac{1}{2}(\\varepsilon\_1^2 + \\varepsilon\_2^2)\\). The density is the product of two standard normals, one per axis, as independence requires (lesson 24).

## Many dimensions

A 64 by 64 pixel image, with three colors, has 12,288 numbers. Its noise \\(\\boldsymbol{\\varepsilon}\\) has 12,288 independent components. That cloud does not fit in a drawing, but the length of \\(\\boldsymbol{\\varepsilon}\\) can be measured.

The square of the norm is the sum of the squares of the components (lesson 13). Each \\(\\varepsilon\_i^2\\) has mean 1: by the shortcut of lesson 25, the mean of the square is the variance plus the square of the mean, \\(1 + 0\\). With \\(d\\) components, the sum of the squares has mean \\(d\\), and the length stays close to \\(\\sqrt{d}\\).

In two dimensions the lengths vary a lot, from almost 0 to more than 3. In 1,000 dimensions, \\(\\sqrt{1000} \\approx 31.6\\), and in 10,000 draws 99% of the lengths fell between 29.7 and 33.4. In high dimension the cloud is a thin shell. The center is still the point of highest density, and almost no draw lands near it, because there is far more room far from the center than near it. The square root of \\(d\\) from lessons 19 and 25 is back, by another route. There it measured how much a sum of \\(d\\) independent terms swings around zero. Here the terms are squares with mean 1, the sum stays close to \\(d\\), and the norm takes the square root. The independence of the terms is what makes the shell thin.

# One diffusion step

Now the noise goes in on purpose. In "Denoising Diffusion Probabilistic Models" (Ho, Jain and Abbeel, 2020, NeurIPS), the original image is called \\(\\mathbf{x}\_0\\), and the pixels are rescaled to lie between −1 and 1. Each step makes an image a little noisier than the one before:

\\[
\\mathbf{x}\_t = \\sqrt{1 - \\beta\_t} \\; \\mathbf{x}\_{t-1} + \\sqrt{\\beta\_t} \\; \\boldsymbol{\\varepsilon}\_t \\qquad\\qquad \\boldsymbol{\\varepsilon}\_t \\sim \\mathcal{N}(\\mathbf{0}, I)
\\]

- \\(t\\) counts the steps, from 1 to \\(T\\). In the paper, \\(T = 1000\\).
- \\(\\mathbf{x}\_{t-1}\\) is the image before the step, and \\(\\mathbf{x}\_t\\) the one after. They are vectors with one number per pixel.
- \\(\\beta\_t\\), the Greek letter beta, is a small number between 0 and 1, chosen before training. It is the variance of the noise of step \\(t\\). In the paper, it rises in a straight line from 0.0001, at step 1, to 0.02, at step 1,000. That list is the *noise schedule*.
- \\(\\boldsymbol{\\varepsilon}\_t\\) is new noise at every step, independent of everything that came before.
- \\(\\sqrt{1 - \\beta\_t}\\) shrinks the image a little before the noise goes in.

A pixel at the last step, where \\(\\beta = 0.02\\): the two coefficients are \\(\\sqrt{0.98} \\approx 0.990\\) and \\(\\sqrt{0.02} \\approx 0.1414\\). If the pixel was 0.5 and the draw gave \\(\\varepsilon = -1.2\\), it becomes \\(0.990 \\cdot 0.5 + 0.1414 \\cdot (-1.2) \\approx 0.495 - 0.170 = 0.325\\).

Papers write the same step as a distribution:

\\[
q(\\mathbf{x}\_t \\mid \\mathbf{x}\_{t-1}) = \\mathcal{N}\\left(\\mathbf{x}\_t; \\; \\sqrt{1 - \\beta\_t} \\, \\mathbf{x}\_{t-1}, \\; \\beta\_t I\\right)
\\]

It is read "given x t minus 1, x t follows a normal with mean square root of 1 minus beta t times x t minus 1 and covariance beta t times I". The \\(q\\) is the name of the distribution that adds noise, because \\(p\\) is kept for the model. Before the semicolon comes the variable being drawn, and after it the mean and the covariance matrix. The \\(\\beta\_t I\\) says that each pixel gets noise of variance \\(\\beta\_t\\), independent of the noise of the others. It is the line \\(x = \\mu + \\sigma\\varepsilon\\) with \\(\\mu = \\sqrt{1 - \\beta\_t} \\, \\mathbf{x}\_{t-1}\\) and \\(\\sigma = \\sqrt{\\beta\_t}\\).

## Why shrink

Suppose the pixels of \\(\\mathbf{x}\_{t-1}\\) have variance 1. After the step, the variance is

\\[
(1 - \\beta\_t) \\cdot 1 + \\beta\_t \\cdot 1 = 1
\\]

The first term is the shrunken image: multiplying by \\(\\sqrt{1 - \\beta\_t}\\) multiplies the variance by \\(1 - \\beta\_t\\). The second is the noise. The two are independent, so the variances add. The coefficients were chosen so that their squares add up to 1. With an exaggerated \\(\\beta\\) of 0.64, they would be 0.6 and 0.8: the 3, 4, 5 triangle again.

Without the shrinking, each step would add \\(\\beta\_t\\) to the variance. With the paper's list, it would go from 1 to 11 in a thousand steps. With the shrinking, the network gets numbers of the same size at every step.

# A thousand steps in one

Training needs the image at step 300, at step 700, at any \\(t\\). Taking 700 steps for each example would be expensive. Swapping two noises for one solves that.

To shorten the writing, the paper defines \\(\\alpha\_t = 1 - \\beta\_t\\), with the Greek letter alpha. The first two steps are

\\[
\\begin{aligned}
\\mathbf{x}\_1 &= \\sqrt{\\alpha\_1} \\; \\mathbf{x}\_0 + \\sqrt{1 - \\alpha\_1} \\; \\boldsymbol{\\varepsilon}\_1 \\\\
\\mathbf{x}\_2 &= \\sqrt{\\alpha\_2} \\; \\mathbf{x}\_1 + \\sqrt{1 - \\alpha\_2} \\; \\boldsymbol{\\varepsilon}\_2
\\end{aligned}
\\]

Put the first line inside the second and distribute the \\(\\sqrt{\\alpha\_2}\\):

\\[
\\mathbf{x}\_2 = \\sqrt{\\alpha\_1 \\alpha\_2} \\; \\mathbf{x}\_0 + \\underbrace{\\sqrt{\\alpha\_2 (1 - \\alpha\_1)} \\; \\boldsymbol{\\varepsilon}\_1 + \\sqrt{1 - \\alpha\_2} \\; \\boldsymbol{\\varepsilon}\_2}\_{\\text{two independent noises}}
\\]

Two independent noises become one, and the variances add:

\\[
\\alpha\_2 (1 - \\alpha\_1) + (1 - \\alpha\_2) = \\alpha\_2 - \\alpha\_1 \\alpha\_2 + 1 - \\alpha\_2 = 1 - \\alpha\_1 \\alpha\_2
\\]

With \\(\\alpha\_1 = 0.9\\) and \\(\\alpha\_2 = 0.8\\), the variances are \\(0.8 \\cdot 0.1 = 0.08\\) and 0.2. The sum is 0.28, which is \\(1 - 0.72\\). So

\\[
\\mathbf{x}\_2 = \\sqrt{\\alpha\_1 \\alpha\_2} \\; \\mathbf{x}\_0 + \\sqrt{1 - \\alpha\_1 \\alpha\_2} \\; \\boldsymbol{\\varepsilon} \\qquad\\qquad \\boldsymbol{\\varepsilon} \\sim \\mathcal{N}(\\mathbf{0}, I)
\\]

It came out in the form of a single step, with the product \\(\\alpha\_1 \\alpha\_2\\) in place of one alpha. Repeating the calculation with the third step puts \\(\\alpha\_3\\) into the product, and so on. The product of the alphas up to step \\(t\\) gets its own name:

\\[
\\bar{\\alpha}\_t = \\prod\_{s=1}^{t} \\alpha\_s = \\prod\_{s=1}^{t} (1 - \\beta\_s)
\\]

It is read "alpha bar t", and the \\(\\prod\\) is the capital pi of lesson 5, for product. The result is the most used equation in diffusion papers:

\\[
\\mathbf{x}\_t = \\sqrt{\\bar{\\alpha}\_t} \\; \\mathbf{x}\_0 + \\sqrt{1 - \\bar{\\alpha}\_t} \\; \\boldsymbol{\\varepsilon}
\\]

The image at step \\(t\\) is the original multiplied by \\(\\sqrt{\\bar{\\alpha}\_t}\\), the signal, plus a single noise multiplied by \\(\\sqrt{1 - \\bar{\\alpha}\_t}\\). The squares of the two coefficients add up to 1. As a distribution, \\(q(\\mathbf{x}\_t \\mid \\mathbf{x}\_0) = \\mathcal{N}\\left(\\mathbf{x}\_t; \\; \\sqrt{\\bar{\\alpha}\_t} \\, \\mathbf{x}\_0, \\; (1 - \\bar{\\alpha}\_t) I\\right)\\). With the paper's list of betas:

| Step \\(t\\) | 1 | 100 | 250 | 500 | 1,000 |
|---|---|---|---|---|---|
| \\(\\bar{\\alpha}\_t\\) | 0.9999 | 0.897 | 0.524 | 0.079 | 0.00004 |
| signal, \\(\\sqrt{\\bar{\\alpha}\_t}\\) | 1.000 | 0.947 | 0.724 | 0.280 | 0.006 |
| noise, \\(\\sqrt{1 - \\bar{\\alpha}\_t}\\) | 0.010 | 0.321 | 0.690 | 0.960 | 1.000 |

At step 1,000, each pixel of the image comes in multiplied by 0.006, under noise of standard deviation 1. Whatever the photo, \\(\\mathbf{x}\_{1000}\\) is in practice a draw from \\(\\mathcal{N}(\\mathbf{0}, I)\\).

{{ result_chart(id="difusao", title="A small image along the steps", description="Interactive figure: a 16 by 16 pixel drawing of the Moon gets noise according to the step t. At step 250 of 1,000, the signal is 0.724 and the noise 0.69, and the Moon can still be made out. A marked pixel, which was 1 and got epsilon −0.5, is now 0.38. At step 1,000 there is only noise.") }}

The figure uses the jump formula and keeps the \\(\\varepsilon\\) of each pixel at every step, so that you can compare. Going from one step to the next, new noise would come in each time. The marked pixel was 1 and got \\(\\varepsilon = -0.5\\). At step 250, it is \\(0.724 \\cdot 1 + 0.690 \\cdot (-0.5) \\approx 0.38\\). Move the control: at 100 the Moon is almost whole, at 250 you can still make it out, near 500 only someone who knows where it was can see it, and at the end nothing is left. To paint, the figure clips the values at −1 and 1, as is done when saving an image.

{{ lesson_video(name="dado-vira-ruido-en", title="Animation: points that draw a crescent moon turn into a round cloud of noise while the step goes from 0 to 1,000", caption="Each point is a piece of data with two numbers, and all of them move by the jump formula. The signal bar shrinks, the noise bar grows, and the squares of the two always add up to 1. The dashed circle has radius 2. At the end, the cloud is that of N(0, I), and the shape it started with left no trace.") }}

# What the network learns

On the way forward there is nothing to learn, because it is a formula. What gets trained is a network that looks at the noisy image and guesses the noise that was added. The loss the paper trains with, which it calls \\(L\_{\\text{simple}}\\), is

\\[
L(\\theta) = \\mathbb{E}\_{t, \\, \\mathbf{x}\_0, \\, \\boldsymbol{\\varepsilon}} \\left[ \\, \\left\\lVert \\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}\_\\theta\\left(\\sqrt{\\bar{\\alpha}\_t} \\, \\mathbf{x}\_0 + \\sqrt{1 - \\bar{\\alpha}\_t} \\, \\boldsymbol{\\varepsilon}, \\; t\\right) \\right\\rVert^2 \\, \\right]
\\]

- \\(\\boldsymbol{\\varepsilon}\\) is the noise that was drawn. It is the answer key.
- \\(\\boldsymbol{\\varepsilon}\_\\theta\\) is the network, and \\(\\theta\\) is the list of all its weights (lesson 1). The similar name is on purpose: the network returns a guess of \\(\\boldsymbol{\\varepsilon}\\), with the same shape as the image.
- The network receives two things. The first is the noisy image, the \\(\\mathbf{x}\_t\\) of the jump formula, written out in full. The second is the step number, \\(t\\).
- \\(\\lVert \\cdot \\rVert^2\\) is the squared norm of lesson 13: the sum of the squares of the differences, pixel by pixel. It is the squared error of lesson 2.
- The \\(\\mathbb{E}\\) with three names under it is the mean over three draws: a step \\(t\\) from 1 to \\(T\\), all equally likely, an image \\(\\mathbf{x}\_0\\) from the training set and a noise \\(\\boldsymbol{\\varepsilon}\\).

One training step goes like this: take a photo, draw \\(t\\), draw \\(\\boldsymbol{\\varepsilon}\\), build \\(\\mathbf{x}\_t\\) with the jump formula, ask the network for its guess, compute the squared error and follow the gradient downhill (lesson 11). In a two-pixel image, if the noise was \\((1, \\; -2)\\) and the guess was \\((0.5, \\; -1)\\), the difference is \\((0.5, \\; -1)\\) and the loss of this example is \\(0.25 + 1 = 1.25\\).

The guess cannot always be right. Different photos, each with its own noise, can give the same noisy image, and the network only sees the result. With the squared error, the best guess is the mean of the noises that are possible for that \\(\\mathbf{x}\_t\\), weighted by the chance of each one. That is why the loss doesn't reach zero even with a perfect network.

## The way back

Generating an image is walking in reverse. Draw \\(\\mathbf{x}\_T\\) from \\(\\mathcal{N}(\\mathbf{0}, I)\\), pure noise. At each step, from \\(T\\) down to 1, the network points out the noise it sees in \\(\\mathbf{x}\_t\\), part of it is removed and a little new noise is added, except at the last step. A thousand steps later, out comes a new image, which as a rule is not a copy of any image in the training set.

The calculation for each step back is in the paper, and does not fit here. The reason the loss is this one goes through an idea from lesson 33.

# On the computer

The sum of two noises and the tilted cloud, with 100,000 draws:

```python
import numpy as np

rng = np.random.default_rng(0)
e1 = rng.standard_normal(100_000)
e2 = rng.standard_normal(100_000)
print((3 * e1 + 4 * e2).std())                  # 5.0117..., not 7

L = np.array([[1.0, 0.0], [0.6, 0.8]])
x = rng.standard_normal((100_000, 2)) @ L.T     # each row is L times one eps
print(np.cov(x.T).round(2))                     # [[1.  0.6]
                                                #  [0.6 1. ]]
```

Each row of the table of draws is an \\(\\boldsymbol{\\varepsilon}\\) lying down, and that is why \\(L\\) goes in transposed, on the right.

Now diffusion on a pixel worth 0.8, copied 100,000 times. First 500 small steps, then a single jump:

```python
T = 1000
betas = np.linspace(0.0001, 0.02, T)            # the schedule of the paper
alpha_bar = np.cumprod(1 - betas)               # running product of the alphas
print(alpha_bar[[99, 249, 499]].round(3))       # steps 100, 250, 500: [0.897 0.524 0.079]

rng = np.random.default_rng(0)
x = np.full(100_000, 0.8)
for t in range(500):
    x = np.sqrt(1 - betas[t]) * x + np.sqrt(betas[t]) * rng.standard_normal(100_000)
print(x.mean(), x.std())                        # 0.2274... 0.9637...

signal, noise = np.sqrt(alpha_bar[499]), np.sqrt(1 - alpha_bar[499])
jump = signal * 0.8 + noise * rng.standard_normal(100_000)
print(jump.mean(), jump.std())                  # 0.2256... 0.9537...
```

The formula predicted mean \\(0.280 \\cdot 0.8 = 0.224\\) and standard deviation 0.960. Both routes get there, and the jump costs one draw instead of 500. The differences in the third decimal place are the luck of 100,000 draws, the subject of lesson 30.

# Where this shows up in ML

In the code of a VAE, the model of lesson 33, the reparameterization is one line: `z = mu + np.exp(0.5 * logvar) * eps`. The `logvar` is the \\(\\ln \\sigma^2\\) of lesson 27, and \\(e\\) raised to half of it gives back \\(\\sigma\\).

In the training of a diffusion model, the jump formula is also one line, much like the `jump` line above, and the `eps` that was drawn goes straight into the loss, as the answer key. A good share of today's image generators are diffusion models. Papers change the list of betas, the network and what it tries to guess, and keep the same computation: signal times \\(\\mathbf{x}\_0\\) plus noise times \\(\\boldsymbol{\\varepsilon}\\). The letters change from paper to paper, and in some the plain \\(\\alpha\_t\\) already stands for the product.

# Where people stumble

The most common mistake is adding standard deviations. Noises of 3 and 4 give 5. For the same reason, the coefficients \\(\\sqrt{1 - \\beta}\\) and \\(\\sqrt{\\beta}\\) do not add up to 1: \\(0.6 + 0.8 = 1.4\\). What adds up to 1 is the squares.

The second is reading \\(\\beta\_t\\) as a standard deviation. In \\(\\mathcal{N}(\\mathbf{x}\_t; \\; \\ldots, \\; \\beta\_t I)\\), the last slot is for the variance, as in lesson 27. The standard deviation of the step's noise is \\(\\sqrt{\\beta\_t}\\).

The third is thinking that the jump returns the same image the \\(t\\) steps would return. It returns a draw from the same distribution. The \\(\\boldsymbol{\\varepsilon}\\) of the jump is a new noise, not the sum of the noises of each step.

The last is picturing the noise of an image as points piled up near zero. Zero is the point of highest density, and even so an \\(\\boldsymbol{\\varepsilon}\\) with 12,288 components has length close to \\(\\sqrt{12288} \\approx 110.9\\), give or take one or two units.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(x = \\mu + \\sigma\\varepsilon\\), with \\(\\varepsilon \\sim \\mathcal{N}(0, 1)\\) | reparameterization: the chance stays in \\(\\varepsilon\\), and \\(\\mu\\) and \\(\\sigma\\) enter an ordinary calculation |
| \\(\\frac{\\partial x}{\\partial \\mu} = 1\\), \\(\\frac{\\partial x}{\\partial \\sigma} = \\varepsilon\\) | what lets the gradient cross the draw |
| \\(\\sqrt{a^2 + b^2}\\) | standard deviation of the sum of two independent noises with deviations \\(a\\) and \\(b\\) |
| \\(\\mathcal{N}(\\boldsymbol{\\mu}, \\Sigma)\\) | normal in several dimensions, with vector of means \\(\\boldsymbol{\\mu}\\) and covariance matrix \\(\\Sigma\\) |
| \\(\\mathbf{x} = \\boldsymbol{\\mu} + L\\boldsymbol{\\varepsilon}\\) | how to make that normal from pure noise, with \\(\\Sigma = LL^{\\top}\\) |
| \\((\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})\\) | square of the distance to the center, in standard deviations |
| \\(\\beta\_t\\) | variance of the noise added at step \\(t\\) |
| \\(\\alpha\_t\\), \\(\\bar{\\alpha}\_t\\) | \\(1 - \\beta\_t\\), and the product of the alphas from step 1 to \\(t\\) |
| \\(q(\\mathbf{x}\_t \\mid \\mathbf{x}\_{t-1})\\) | distribution of one step: \\(\\mathbf{x}\_t = \\sqrt{1 - \\beta\_t} \\, \\mathbf{x}\_{t-1} + \\sqrt{\\beta\_t} \\, \\boldsymbol{\\varepsilon}\_t\\) |
| \\(\\mathbf{x}\_t = \\sqrt{\\bar{\\alpha}\_t} \\, \\mathbf{x}\_0 + \\sqrt{1 - \\bar{\\alpha}\_t} \\, \\boldsymbol{\\varepsilon}\\) | the direct jump from the original image to step \\(t\\) |
| \\(\\lVert \\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}\_\\theta(\\mathbf{x}\_t, t) \\rVert^2\\) | loss: squared error between the noise that was drawn and the network's guess |

# Exercises

**1.** With \\(\\mu = 2\\) and \\(\\sigma = 0.5\\), what value of \\(x\\) comes out of \\(\\varepsilon = -1.2\\)? What \\(\\varepsilon\\) was drawn if \\(x = 3\\) came out?

{% solution() %}
\\(x = 2 + 0.5 \\cdot (-1.2) = 2 - 0.6 = 1.4\\).

For \\(x = 3\\), solve \\(3 = 2 + 0.5\\,\\varepsilon\\): \\(\\varepsilon = (3 - 2)/0.5 = 2\\). It is the standardization of lesson 27.
{% end %}

**2.** A signal gets two independent noises, with standard deviations 6 and 8. What is the standard deviation of the total error? And with three independent noises, with deviations 1, 2 and 2?

{% solution() %}
The variances add: \\(36 + 64 = 100\\), and the standard deviation is \\(\\sqrt{100} = 10\\). It is the 3, 4, 5 triangle doubled.

With three noises, \\(1 + 4 + 4 = 9\\), and the standard deviation is 3. Adding the deviations would give 5.
{% end %}

**3.** In the pixel example, \\(\\mu = 150\\), \\(\\sigma = 3\\) and \\(L = (x - 160)^2\\). Now the draw gave \\(\\varepsilon = -1\\). Compute \\(x\\), \\(\\frac{\\partial L}{\\partial \\mu}\\) and \\(\\frac{\\partial L}{\\partial \\sigma}\\). For this draw, does increasing \\(\\sigma\\) help or hurt?

{% solution() %}
\\(x = 150 + 3 \\cdot (-1) = 147\\). The derivative of the loss with respect to \\(x\\) is \\(2(147 - 160) = -26\\).

\\(\\frac{\\partial L}{\\partial \\mu} = -26 \\cdot 1 = -26\\) and \\(\\frac{\\partial L}{\\partial \\sigma} = -26 \\cdot (-1) = 26\\).

The derivative with respect to \\(\\sigma\\) is positive: increasing \\(\\sigma\\) increases the loss. With a negative \\(\\varepsilon\\), a larger \\(\\sigma\\) throws \\(x\\) further down, away from the target. In the example in the text, with \\(\\varepsilon = 2\\), it was the opposite. Increasing \\(\\mu\\) helps in both cases.
{% end %}

**4.** With \\(\\boldsymbol{\\mu} = \\mathbf{0}\\) and the matrix \\(L\\) with rows \\((2, \\; 0)\\) and \\((1, \\; 1)\\), write \\(x\_1\\) and \\(x\_2\\) in terms of \\(\\varepsilon\_1\\) and \\(\\varepsilon\_2\\). Compute \\(\\Sigma = LL^{\\top}\\) and the correlation between \\(x\_1\\) and \\(x\_2\\).

{% solution() %}
\\(x\_1 = 2\\varepsilon\_1\\) and \\(x\_2 = \\varepsilon\_1 + \\varepsilon\_2\\).

\\(L^{\\top}\\) has rows \\((2, \\; 1)\\) and \\((0, \\; 1)\\). Row by column, \\(\\Sigma\\) has the entries \\(4 + 0 = 4\\), \\(2 + 0 = 2\\), \\(2 + 0 = 2\\) and \\(1 + 1 = 2\\): rows \\((4, \\; 2)\\) and \\((2, \\; 2)\\).

The variances are 4 and 2, and the covariance is 2. The correlation is the covariance divided by the two standard deviations: \\(2 / (2 \\cdot \\sqrt{2}) \\approx 0.71\\).
{% end %}

**5.** A diffusion step with \\(\\beta = 0.36\\) starts from a pixel worth 0.5, and the draw gives \\(\\varepsilon = -1\\). What is the pixel worth after the step? In another process, without the shrinking, each step only adds noise of variance 0.02. If the variance starts at 1, what is it after 100 steps?

{% solution() %}
The coefficients are \\(\\sqrt{0.64} = 0.8\\) and \\(\\sqrt{0.36} = 0.6\\). The pixel goes to \\(0.8 \\cdot 0.5 + 0.6 \\cdot (-1) = 0.4 - 0.6 = -0.2\\).

Without shrinking, the variances only add: \\(1 + 100 \\cdot 0.02 = 3\\). The standard deviation goes from 1 to \\(\\sqrt{3} \\approx 1.73\\), and keeps growing.
{% end %}

**6.** Three steps have \\(\\alpha\_1 = 0.9\\), \\(\\alpha\_2 = 0.8\\) and \\(\\alpha\_3 = 0.5\\). Compute \\(\\bar{\\alpha}\_3\\) and write \\(\\mathbf{x}\_3\\) in terms of \\(\\mathbf{x}\_0\\) and a single \\(\\boldsymbol{\\varepsilon}\\).

{% solution() %}
\\(\\bar{\\alpha}\_3 = 0.9 \\cdot 0.8 \\cdot 0.5 = 0.36\\).

The signal is \\(\\sqrt{0.36} = 0.6\\) and the noise is \\(\\sqrt{1 - 0.36} = \\sqrt{0.64} = 0.8\\):

\\[
\\mathbf{x}\_3 = 0.6 \\, \\mathbf{x}\_0 + 0.8 \\, \\boldsymbol{\\varepsilon}
\\]
{% end %}

**7.** An image has two pixels. The noise that was drawn was \\(\\boldsymbol{\\varepsilon} = (0.3, \\; -1.1)\\), and a lazy network always answers \\((0, \\; 0)\\). What is the loss of this example? On average over many draws, what is the loss of this network? And for an image of 12,288 numbers?

{% solution() %}
The difference is the noise itself, and the loss is \\(0.3^2 + (-1.1)^2 = 0.09 + 1.21 = 1.3\\).

On average, the loss is the mean of \\(\\varepsilon\_1^2 + \\varepsilon\_2^2\\). Each square has mean 1, so the average loss is 2. With 12,288 numbers, it is 12,288. That is the square of the typical length of the noise, \\(\\sqrt{d}\\). A network that has learned anything has to come in below that.
{% end %}

**8.** Every step of a process uses \\(\\beta = 0.01\\). At which step does the signal \\(\\sqrt{\\bar{\\alpha}\_t}\\) fall to half? On the computer, check with 100,000 copies of a pixel worth 1.

{% solution() %}
With equal betas, \\(\\bar{\\alpha}\_t = 0.99^t\\). Signal at half means \\(\\sqrt{\\bar{\\alpha}\_t} = 0.5\\), or \\(0.99^t = 0.25\\). Taking the logarithm of both sides (lesson 4), \\(t \\cdot \\ln 0.99 = \\ln 0.25\\), and \\(t = \\ln 0.25 / \\ln 0.99 \\approx 137.9\\). At step 138.

```python
import numpy as np

rng = np.random.default_rng(0)
x = np.full(100_000, 1.0)
for _ in range(138):
    x = np.sqrt(0.99) * x + np.sqrt(0.01) * rng.standard_normal(100_000)

print(x.mean(), x.std())     # 0.4970... 0.8675...
```

The mean fell to about 0.5, and the standard deviation ended up close to \\(\\sqrt{1 - 0.25} \\approx 0.866\\).
{% end %}
