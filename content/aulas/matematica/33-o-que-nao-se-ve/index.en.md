+++
title = "What you can't see"
description = "Two ovens, one scale and no labels. What to do when part of the story is hidden, and how to read the loss of a VAE."
date = "2026-12-24"
weight = 33
slug = "o-que-nao-se-ve"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-latent"
math = true
toc = true
+++

# Two ovens and a scale

The bakery from lesson 1 has grown and now runs two ovens. The new one bakes 60% of the bread rolls, and they come out at 50 g on average. The old one bakes the other 40%. It runs cooler, and its rolls come out heavier, at 59 g on average. Within each oven, the weight varies from one roll to the next like a bell curve (lesson 27), with a standard deviation of 3 g. The numbers are made up.

| Oven | Share of the rolls | Mean weight | Standard deviation |
|---|---|---|---|
| new | 60% | 50 g | 3 g |
| old | 40% | 59 g | 3 g |

The rolls from both ovens go into the same basket, and nobody writes down where each one came from. You pick up a roll and put it on the scale: 56 g. Which oven did it come from?

The scale alone can't answer. The new oven makes more rolls, but 56 g is two standard deviations above its mean. The old one makes fewer, and 56 g is one deviation from its mean. Anyone training a model that generates images is in the same spot: the image is on the table, and whatever produced it was never written down.

# The variable nobody wrote down

Every roll in the basket comes from two draws. First comes the oven, with chances 0.6 and 0.4. Then comes the weight, from that oven's bell curve. With the tilde of lesson 23:

\\[
z \\sim p(z) \\qquad\\qquad x \\sim p(x \\mid z)
\\]

The \\(x\\) is the weight, which you see. The \\(z\\) is the oven, which took part in the draw and was never recorded. A variable like this is called a **latent variable**, and latent means hidden. The usual letter is \\(z\\). It has already been the score of a class (lesson 6) and the distance in standard deviations (lesson 25), and here it is neither.

A 56 g roll can have come about in two ways: new oven and 56 g, or old oven and 56 g. The product rule of lesson 24 gives the number for each, \\(p(x, z) = p(z) \\, p(x \\mid z)\\), and the ways add up:

\\[
p(x) = \\sum\_{z} p(z) \\, p(x \\mid z)
\\]

It is read "p of x is the sum, over the values of z, of p of z times p of x given z". The \\(p(x \\mid z)\\) is a density (lesson 26): the height of the bell of oven \\(z\\) at weight \\(x\\). By the formula of lesson 27, the bell of the new oven has height 0.01800 at 56 g, and the bell of the old one, 0.08066. So

\\[
\\begin{aligned}
p(56) &= 0.6 \\cdot 0.01800 + 0.4 \\cdot 0.08066 \\\\
&\\approx 0.01080 + 0.03226 = 0.04306
\\end{aligned}
\\]

A density built this way, as a weighted sum of others, is a **mixture**. I carry five decimal places because, further on, the difference between close numbers is what matters.

Bayes' rule from lesson 24 answers the opening question. The prior is the chance of each oven before the scale, 0.6 and 0.4. The posterior is the chance after it:

\\[
p(z \\mid x) = \\frac{p(z) \\, p(x \\mid z)}{p(x)}
\\]

\\[
\\begin{aligned}
p(\\text{new} \\mid 56) &= \\frac{0.01080}{0.04306} \\approx 0.251 \\\\[6pt]
p(\\text{old} \\mid 56) &= \\frac{0.03226}{0.04306} \\approx 0.749
\\end{aligned}
\\]

The bet was 60% on the new oven. After the scale, it is 75% on the old one.

{{ result_chart(id="fornos", title="The basket as a mixture of two ovens", description="Interactive figure: the weight curves of the rolls from each oven, already multiplied by each oven's share, and their sum, with two humps. For a 56 g roll, with 60% of the rolls in the new oven, the two terms are 0.01080 and 0.03226, the density of the mixture is 0.04306 and the chance that the roll came from the old oven is 74.9%.") }}

Move the weight to 54.5 g. The reading gives the two bells the same height: the scale can't tell the ovens apart, and the posterior equals the prior. Then put 95% of the rolls in the new oven and go back to 56 g: the same roll now has an 81% chance of coming from the new one.

# The log of a sum

The 60%, the 50 g and the 59 g were handed to you. In practice they are parameters to be found, and all you have is a list of weights. Lesson 29 said how to look: choose the parameters that make the sum of the \\(\\ln p(x\_i)\\) as high as possible. The 56 g roll enters that sum with

\\[
\\ln p(56) = \\ln(0.01080 + 0.03226) = \\ln(0.04306) \\approx -3.145
\\]

In lesson 29 the log opened everything up. The product became a sum, the exponential of the bell vanished and a parabola was left. Here it stops at the door: the log of a product is the sum of the logs (lesson 4), but there is no rule for the log of a sum. The exponentials of the two bells stay locked inside.

With two ovens, that only gets in the way of the algebra. You add two terms and take the log. Now swap the roll for a photo and the oven for a continuous number \\(z\\) that describes what is in the photo. A neural network with parameters \\(\\theta\\) takes \\(z\\) and returns the density \\(p\_\\theta(x \\mid z)\\). The sum over \\(z\\) becomes the integral that lesson 26 warned would come back:

\\[
p\_\\theta(x) = \\int p(z) \\, p\_\\theta(x \\mid z) \\, dz
\\]

With a network inside, no formula solves this integral. With a single \\(z\\), you could slice it. Real models use dozens: with 20 numbers and 100 slices on each, that makes \\(100^{20} = 10^{40}\\) combinations, and each one costs a pass through the network.

So the roll stays as the answer key: its true value is known, −3.145, and any approximation can be measured against it. The rest of the lesson builds an approximation that still stands when the sum can't be done.

# The chord stays under the curve

Take two numbers, 2 and 8, and do two calculations.

- The log of the mean: \\(\\ln\\left(\\frac{2 + 8}{2}\\right) = \\ln 5 \\approx 1.609\\).
- The mean of the logs: \\(\\frac{\\ln 2 + \\ln 8}{2} \\approx \\frac{0.693 + 2.079}{2} = 1.386\\).

The log of the mean won, by 0.223, and it would win with any two different positive numbers. The curve of \\(\\ln\\) is an upside-down bowl (lesson 10): the second derivative, \\(-1/x^2\\), is negative everywhere. A curve like that is called **concave**. Join the point of the curve at \\(x = 2\\) to the point at \\(x = 8\\) with a straight line. That piece of line is a chord. The mean of the logs, 1.386, is the height of the middle of the chord, at \\(x = 5\\). The log of the mean, 1.609, is the height of the curve at the same \\(x\\). On a concave curve, the chord runs underneath.

{{ result_chart(id="jensen", title="The log of the mean and the mean of the logs", description="Interactive figure: the curve of the natural logarithm and a chord between two of its points. With the points at 2 and 8 and equal weights, the log of the mean is 1.609, the mean of the logs is 1.386, and the chord is 0.223 below the curve.") }}

Bring the two numbers closer and the difference shrinks, because a short chord barely leaves the curve. Change the weight and the point slides along the chord, always underneath.

A mean with weights that add up to 1 is the expected value of lesson 25. Written that way, the result holds for any number of positive values:

\\[
\\ln \\mathbb{E}[X] \\; \\geq \\; \\mathbb{E}[\\ln X]
\\]

This is **Jensen's inequality**, and it is read "the log of the expected value is greater than or equal to the expected value of the log". The two sides are equal only when \\(X\\) is always the same number. It trades the log of a sum, which was stuck, for a sum of logs, and charges for it: the equals sign becomes \\(\\geq\\).

# A guess in place of the answer

What got stuck was \\(\\ln p(x) = \\ln \\sum\_z p(x, z)\\). Jensen asks for a mean inside the log, and \\(0.01080 + 0.03226\\) is a sum with no weights. The way out is to manufacture the weights. Choose any distribution over the ovens, \\(q(z)\\), with no zero chance for either of them, which I'll call the guess. Multiply and divide each term by it:

\\[
\\begin{aligned}
\\ln p(x) &= \\ln \\sum\_z q(z) \\, \\frac{p(x, z)}{q(z)} && \\text{multiply and divide by } q(z) \\\\
&= \\ln \\mathbb{E}\_{z \\sim q}\\left[ \\frac{p(x, z)}{q(z)} \\right] && \\text{a sum with weights } q(z) \\\\
&\\geq \\mathbb{E}\_{z \\sim q}\\left[ \\ln \\frac{p(x, z)}{q(z)} \\right] && \\text{Jensen}
\\end{aligned}
\\]

The last line is the **ELBO**, short for evidence lower bound. Evidence is another name for \\(p(x)\\). A lower bound is a number that is guaranteed not to go above \\(\\ln p(x)\\). A floor.

With the dullest guess, fifty-fifty:

\\[
\\begin{aligned}
\\text{ELBO} &= 0.5 \\ln\\frac{0.01080}{0.5} + 0.5 \\ln\\frac{0.03226}{0.5} \\\\[4pt]
&\\approx 0.5 \\cdot (-3.835) + 0.5 \\cdot (-2.741) \\\\
&= -3.288
\\end{aligned}
\\]

It came out below −3.145, as promised, with a gap of 0.143.

## How much is missing

That 0.143 has a name. Open \\(p(x, z)\\) from the other side of the product rule, \\(p(x, z) = p(x) \\, p(z \\mid x)\\):

\\[
\\begin{aligned}
\\text{ELBO} &= \\sum\_z q(z) \\ln \\frac{p(x) \\, p(z \\mid x)}{q(z)} \\\\
&= \\sum\_z q(z) \\ln p(x) + \\sum\_z q(z) \\ln \\frac{p(z \\mid x)}{q(z)} && \\text{log of the product} \\\\
&= \\ln p(x) + \\sum\_z q(z) \\ln \\frac{p(z \\mid x)}{q(z)} && q \\text{ adds up to 1} \\\\
&= \\ln p(x) - \\sum\_z q(z) \\ln \\frac{q(z)}{p(z \\mid x)} && \\text{fraction flipped, sign changed} \\\\
&= \\ln p(x) - D\_{\\text{KL}}(q(z) \\parallel p(z \\mid x))
\\end{aligned}
\\]

The leftover sum is the KL divergence of lesson 32, between the guess and the posterior. Moving it to the other side:

\\[
\\ln p(x) = \\text{ELBO} + D\_{\\text{KL}}(q(z) \\parallel p(z \\mid x))
\\]

Check it with the fifty-fifty guess: \\(0.5 \\ln\\frac{0.5}{0.251} + 0.5 \\ln\\frac{0.5}{0.749} \\approx 0.345 - 0.202 = 0.143\\).

Lesson 32 showed that the KL is never negative and is zero only when the two tables are the same. So the ELBO is a floor, this time without needing Jensen, and it touches \\(\\ln p(x)\\) when the guess is the posterior. Whoever raises the ELBO by changing \\(q\\) is pushing the guess toward the posterior without ever computing it.

Lesson 32 also left, in exercise 8, a question about the order. The guess goes in the first place because the mean in the KL is taken with the weights of whoever sits there, and \\(q\\) is the distribution you chose and can draw from. In the other order, the mean would ask for the posterior, which is what's missing.

{{ lesson_video(name="piso-da-elbo-en", title="Animation: the guess changes, the ELBO rises and touches ln p(x) when the guess is the posterior", caption="With 90% of the guess on the new oven, the ELBO sits at −4.094. With fifty-fifty, it rises to −3.288. At 25.1% and 74.9%, which is the posterior, it touches −3.145. Past that point, it comes down again.") }}

In the figure, the guess is a single number, the chance you give the old oven:

{{ result_chart(id="elbo", title="The ELBO as a function of the guess", description="Interactive figure: the ELBO of the roll as a function of the guess, an arc that never goes above the line of ln p(x). For the 56 g roll and the fifty-fifty guess, the ELBO is −3.288, ln p(x) is −3.145 and the gap, 0.143, is the KL between the guess and the posterior. The arc touches the line at 74.9% of old oven.") }}

Run the guess from one end to the other: the point travels along the arc and never goes above the line. Then change the weight of the roll. The line and the arc change, and they meet somewhere else. Each roll asks for its own guess.

```python
import numpy as np

prior = np.array([0.6, 0.4])             # new oven, old oven
height = np.array([0.01800, 0.08066])    # p(x | z) at x = 56 g
joint = prior * height                   # p(x, z)
evidence = joint.sum()                   # p(x)
posterior = joint / evidence

q = np.array([0.5, 0.5])                 # the guess
elbo = np.sum(q * np.log(joint / q))
gap = np.sum(q * np.log(q / posterior))  # KL from the guess to the posterior
print(np.log(evidence).round(3), elbo.round(3), gap.round(3))  # -3.145 -3.288 0.143
```

# From the roll to the VAE

Still missing is a form of the ELBO that does without the posterior. Go back to the first way of opening the product, \\(p(x, z) = p(z) \\, p(x \\mid z)\\):

\\[
\\begin{aligned}
\\text{ELBO} &= \\mathbb{E}\_{z \\sim q}\\left[ \\ln \\frac{p(z) \\, p(x \\mid z)}{q(z)} \\right] \\\\
&= \\mathbb{E}\_{z \\sim q}\\left[ \\ln p(x \\mid z) \\right] + \\mathbb{E}\_{z \\sim q}\\left[ \\ln \\frac{p(z)}{q(z)} \\right] && \\text{log of the product} \\\\
&= \\mathbb{E}\_{z \\sim q}\\left[ \\ln p(x \\mid z) \\right] - D\_{\\text{KL}}(q(z) \\parallel p(z)) && \\text{fraction flipped}
\\end{aligned}
\\]

This KL is a different one: from the guess to the prior, not to the posterior. For the roll, the logs of the two heights are −4.018 and −2.518. With the fifty-fifty guess, the first term is \\(0.5 \\cdot (-4.018) + 0.5 \\cdot (-2.518) = -3.268\\). The KL to the prior is \\(0.5 \\ln\\frac{0.5}{0.6} + 0.5 \\ln\\frac{0.5}{0.4} \\approx 0.020\\). And \\(-3.268 - 0.020 = -3.288\\), the same ELBO as before.

Nothing in this form asks for \\(p(x)\\) or the posterior. The first term asks whether the ovens drawn from the guess explain the weight the scale showed. The second charges for the distance between the guess and what was believed before the weighing.

A **VAE**, short for variational autoencoder (Kingma and Welling, 2014, "Auto-Encoding Variational Bayes", ICLR), is this calculation with three swaps. The \\(z\\) becomes a list of continuous numbers, each with prior \\(\\mathcal{N}(0, 1)\\). The \\(p\_\\theta(x \\mid z)\\) is a neural network, the **decoder**. And the guess also comes out of a network, the **encoder**, with parameters \\(\\phi\\), the Greek letter phi. In the figure, the right guess changed with the roll's weight. The encoder learns that dependence: it takes \\(x\\) and returns, for each number of \\(z\\), a mean \\(\\mu\\) and a standard deviation \\(\\sigma\\). The guess is \\(q\_\\phi(z \\mid x) = \\mathcal{N}(\\mu, \\sigma^2)\\).

The loss is the ELBO with the sign flipped, because a loss gets minimized:

\\[
\\begin{aligned}
L(\\theta, \\phi; x) = {} & -\\mathbb{E}\_{z \\sim q\_\\phi(z \\mid x)}\\left[ \\ln p\_\\theta(x \\mid z) \\right] \\\\
& + D\_{\\text{KL}}(q\_\\phi(z \\mid x) \\parallel p(z))
\\end{aligned}
\\]

The first term is the **reconstruction**: encode \\(x\\), draw a \\(z\\), decode and see whether \\(x\\) came back. If the decoder returns the mean of a normal with a fixed deviation, lesson 29 turns this term into a squared error. The second has a closed formula. With densities, the sum in the KL becomes an integral, and between two normals the integral can be solved:

\\[
D\_{\\text{KL}}(\\mathcal{N}(\\mu, \\sigma^2) \\parallel \\mathcal{N}(0, 1)) = \\tfrac{1}{2} \\left( \\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1 \\right)
\\]

Exercise 6 gets to it. A few values:

| \\(\\mu\\) | \\(\\sigma\\) | KL |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 0.5 |
| 0 | 0.5 | 0.318 |
| 0 | 2 | 0.807 |

With \\(\\mu = 0\\) and \\(\\sigma = 1\\), the guess is the prior itself, and the KL is zero. Moving the mean away costs something. So does narrowing or widening the bell. When \\(z\\) has several numbers, independent of each other in the prior and in the guess, as in the VAE of the paper, you add one of these KLs per number.

# The gradient of a sampled average

Gradient descent (lesson 10) needs the derivative of the loss with respect to \\(\\theta\\) and \\(\\phi\\). The reconstruction is an expected value, and nobody actually computes that mean: you draw one \\(z\\) and use its value, the Monte Carlo of lesson 26. With \\(\\theta\\) there is no problem, because it sits inside the brackets. But \\(\\phi\\) is in the draw. Changing \\(\\mu\\) changes which \\(z\\) come out, and a drawn number carries no derivative.

An example with a known answer: draw \\(z \\sim \\mathcal{N}(\\mu, 1)\\) and compute \\(f(z) = z^2\\). By lesson 25, \\(\\mathbb{E}[z^2]\\) is the variance plus the square of the mean, \\(1 + \\mu^2\\). The derivative with respect to \\(\\mu\\) is \\(2\\mu\\), and at \\(\\mu = 1.5\\) it is 3. Now pretend you don't know that and try to get to 3 with draws alone.

The first route is the reparameterization of lesson 28. Write \\(z = \\mu + \\varepsilon\\), with \\(\\varepsilon \\sim \\mathcal{N}(0, 1)\\). The draw is now of \\(\\varepsilon\\), which does not depend on \\(\\mu\\), and \\(\\mu\\) comes in through an ordinary addition. So \\(f = (\\mu + \\varepsilon)^2\\), and the chain rule gives

\\[
\\frac{\\partial f}{\\partial \\mu} = 2(\\mu + \\varepsilon) = 2z
\\]

Each draw yields the estimate \\(2z\\).

The second route differentiates the density. Write the expected value as an integral and differentiate inside it. In a sum, that is the rule of lesson 8. In an integral, the density has to vary smoothly with \\(\\mu\\), and the stretch where it is not zero cannot move. The normal meets both conditions:

\\[
\\frac{\\partial}{\\partial \\mu} \\, \\mathbb{E}[f(z)] = \\frac{\\partial}{\\partial \\mu} \\int p\_\\mu(z) \\, f(z) \\, dz = \\int \\frac{\\partial p\_\\mu(z)}{\\partial \\mu} \\, f(z) \\, dz
\\]

The result is no longer an expected value, because the density is gone from the front, and without it there is nothing to draw from. The fix comes from the derivative of the log (lesson 8) and the chain rule:

\\[
\\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu} = \\frac{1}{p\_\\mu(z)} \\cdot \\frac{\\partial p\_\\mu(z)}{\\partial \\mu}
\\qquad \\text{so} \\qquad
\\frac{\\partial p\_\\mu(z)}{\\partial \\mu} = p\_\\mu(z) \\cdot \\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu}
\\]

Substitute it into the integral, and the density reappears:

\\[
\\frac{\\partial}{\\partial \\mu} \\, \\mathbb{E}[f(z)] = \\int p\_\\mu(z) \\, f(z) \\, \\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu} \\, dz = \\mathbb{E}\\left[ f(z) \\, \\frac{\\partial \\ln p\_\\mu(z)}{\\partial \\mu} \\right]
\\]

This is the **log-derivative trick**. In the example, \\(\\ln p\_\\mu(z) = -\\frac{(z - \\mu)^2}{2}\\) plus a constant (lesson 27), and its derivative in \\(\\mu\\) is \\(z - \\mu\\). Each draw yields \\(z^2 (z - \\mu)\\).

```python
import numpy as np

rng = np.random.default_rng(0)
mu = 1.5
eps = rng.standard_normal(100_000)
z = mu + eps                          # z ~ N(mu, 1)

path = 2 * z                          # reparameterization
score = z**2 * (z - mu)               # log-derivative trick
print(path.mean().round(2), path.std().round(2))    # 3.0 2.0
print(score.mean().round(2), score.std().round(2))  # 2.99 7.21
```

Both are right on average. The second one spreads 3.6 times as much. Since the error of a mean shrinks with \\(\\sqrt{n}\\) (lesson 30), it needs \\(3.6^2 \\approx 13\\) times as many draws for the same precision.

{{ result_chart(id="dois-gradientes", title="Two estimates of the same gradient", description="Interactive figure: estimates of the derivative by the two routes, with z drawn from a normal with mean 1.5 and f(z) = z². Both clouds of dots are centered near 3, the true value. The one from the reparameterization has a standard deviation near 2, and the one from the log-derivative trick, near 7.") }}

Set it to 10 draws and draw again a few times: the mean on top strays little from 3, and the one below jumps from side to side. The first route uses the derivative of \\(f\\) and knows which way it climbs at each \\(z\\). The second only sees the value of \\(f\\).

That is why the VAE draws \\(z = \\mu + \\sigma \\varepsilon\\), and not `rng.normal(mu, sigma)`. The second route is for when the first doesn't exist: a discrete \\(z\\), which can't be written as \\(\\mu + \\varepsilon\\), or an \\(f\\) with no derivative. In reinforcement learning, where a program learns to act by trial and reward, \\(z\\) is the chosen action and \\(f\\) is the reward, which the environment hands over with no derivative. The **policy gradient** is the formula above: reward times the gradient of the log of the action's probability (Williams, 1992, "Simple statistical gradient-following algorithms for connectionist reinforcement learning", Machine Learning).

The second route had a condition: the stretch where the density is not zero cannot move. See what happens without it. Draw \\(z\\) from a uniform between 0 and \\(a\\), with \\(f(z) = z\\). The mean is \\(a/2\\), and its derivative in \\(a\\) is \\(1/2\\). The density is \\(1/a\\), its log is \\(-\\ln(a)\\), and the derivative of the log is \\(-1/a\\). The second route would give \\(\\mathbb{E}[z \\cdot (-1/a)] = -\\frac{a/2}{a} = -\\frac{1}{2}\\), with the wrong sign. Increasing \\(a\\) pushes the edge to the right, and the calculation done inside the integral does not see the edge move. The first route gets it right: with \\(z = a u\\) and \\(u\\) uniform between 0 and 1, the derivative of \\(z\\) in \\(a\\) is \\(u\\), which has mean \\(1/2\\).

The diffusion model of lesson 28 is a relative of the VAE with a thousand latent variables in a row, the noisier and noisier versions of the image, and with a guess that isn't learned: it is the noise-adding process itself. The loss \\(\\lVert \\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}\_\\theta(\\mathbf{x}\_t, t) \\rVert^2\\) read there is a simplified version of that model's ELBO, with the sign flipped and without the weights the calculation gives each step (Ho, Jain and Abbeel, 2020, "Denoising Diffusion Probabilistic Models", NeurIPS).

# A real equation

This is equation (3) of the VAE paper:

\\[
\\begin{aligned}
\\mathcal{L}(\\boldsymbol{\\theta}, \\boldsymbol{\\phi}; \\mathbf{x}^{(i)}) = {} & -D\_{\\text{KL}}\\big(q\_{\\boldsymbol{\\phi}}(\\mathbf{z} \\mid \\mathbf{x}^{(i)}) \\parallel p\_{\\boldsymbol{\\theta}}(\\mathbf{z})\\big) \\\\
& + \\mathbb{E}\_{q\_{\\boldsymbol{\\phi}}(\\mathbf{z} \\mid \\mathbf{x}^{(i)})}\\big[ \\log p\_{\\boldsymbol{\\theta}}(\\mathbf{x}^{(i)} \\mid \\mathbf{z}) \\big]
\\end{aligned}
\\]

From left to right:

- \\(\\mathcal{L}\\) is the script L that lesson 29 said serves more than one purpose. Here it is the ELBO, which the paper maximizes. The code minimizes \\(-\\mathcal{L}\\).
- \\(\\boldsymbol{\\theta}\\) and \\(\\boldsymbol{\\phi}\\) are the weights of the decoder and the encoder, in bold because they are lists (lesson 13). The semicolon separates those knobs from the data, in the reverse order of lesson 29.
- \\(\\mathbf{x}^{(i)}\\) is example number \\(i\\), with parentheses to warn that it is not a power (lesson 5).
- \\(D\_{\\text{KL}}\\) is the divergence of lesson 32, with the guess in the first place. Between normals, it is the closed formula from a moment ago. The minus sign is there because \\(\\mathcal{L}\\) is meant to go up.
- \\(q\_{\\boldsymbol{\\phi}}(\\mathbf{z} \\mid \\mathbf{x}^{(i)})\\) is the encoder's guess about the latent variable \\(\\mathbf{z}\\). The bar is read "given" (lesson 24). It is a normal (lesson 27) whose mean and deviation come out of matrices multiplying vectors (lesson 16).
- \\(p\_{\\boldsymbol{\\theta}}(\\mathbf{z})\\) is the prior (lesson 24), in the paper a standard normal in each coordinate. The \\(\\boldsymbol{\\theta}\\) there is decoration: that normal has nothing to adjust.
- \\(\\mathbb{E}\\) with the guess underneath is the expected value (lesson 25) over the \\(\\mathbf{z}\\) that the guess draws. In practice it is a single draw (lesson 30), made as \\(\\boldsymbol{\\mu} + \\boldsymbol{\\sigma} \\odot \\boldsymbol{\\varepsilon}\\) so the gradient gets through (lessons 17 and 28).
- \\(\\log\\), with no base, is the natural logarithm (lesson 4).
- \\(p\_{\\boldsymbol{\\theta}}(\\mathbf{x}^{(i)} \\mid \\mathbf{z})\\) is the decoder's likelihood (lesson 29). With a normal output with a fixed deviation, raising its log is lowering a squared error. With an output of zeros and ones, it is lowering the cross-entropy of lesson 32.

The line doesn't show the training: the gradient of \\(\\mathcal{L}\\) with respect to \\(\\boldsymbol{\\theta}\\) and \\(\\boldsymbol{\\phi}\\) (lesson 11), computed by backpropagation (lessons 12 and 18) and used by gradient descent, one mini-batch at a time (lesson 10).

Lesson 1 started in this bakery, with a scale that turned weight into price: a function. The line above uses almost everything that came after, and you just read every piece of it.

The course ends here. Pick up a paper you dropped on the second page and try again, with pencil and paper. When a symbol stops you, the summary table of the lesson where it appeared usually sorts it out. When the text says "it is easy to see that", do the calculation. It is almost never easy, but now it can be done.

# Where people stumble

The most common mistake is mixing up the two KLs. The one that measures the gap goes from the guess to the posterior, and in a real model nobody can compute it. The one in the loss goes from the guess to the prior and has a closed formula. For the roll, with the fifty-fifty guess, they are 0.143 and 0.020.

The second is reading the ELBO as if it were \\(\\ln p(x)\\). A higher ELBO can come from a better model or just from a tighter guess. Comparing two models by their ELBOs is comparing two floors, each with its own gap. And the floor is the mean. A single draw can go above \\(\\ln p(x)\\): for the 56 g roll, with the fifty-fifty guess, the old oven alone gives \\(\\ln(0.03226/0.5) \\approx -2.741\\), above −3.145.

The last is passing \\(\\sigma\\) where the formula asks for \\(\\sigma^2\\), the stumble of lesson 27 again. The encoder usually returns the `logvar` of that lesson, \\(\\ln \\sigma^2\\). In the KL, the \\(\\sigma^2\\) is `exp(logvar)` and the \\(\\ln \\sigma^2\\) is `logvar` itself.

# Summary

| Symbol or term | What it means |
|---|---|
| latent variable, \\(z\\) | takes part in the draw of the data and is not observed |
| mixture | \\(p(x) = \\sum\_z p(z) \\, p(x \\mid z)\\) |
| concave | a curve like an upside-down bowl; every chord runs underneath |
| Jensen's inequality | \\(\\ln \\mathbb{E}[X] \\geq \\mathbb{E}[\\ln X]\\) |
| \\(q(z)\\) | the guess: a distribution over \\(z\\) that you choose |
| ELBO | \\(\\mathbb{E}\_{z \\sim q}[\\ln p(x, z) - \\ln q(z)]\\), a floor for \\(\\ln p(x)\\) |
| gap | \\(\\ln p(x) - \\text{ELBO} = D\_{\\text{KL}}(q(z) \\parallel p(z \\mid x))\\) |
| encoder, decoder | the networks that give \\(q\_\\phi(z \\mid x)\\) and \\(p\_\\theta(x \\mid z)\\) |
| VAE loss | reconstruction plus KL to the prior; it is the ELBO with the sign flipped |
| KL to \\(\\mathcal{N}(0, 1)\\) | \\(\\tfrac{1}{2}(\\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1)\\) per number of \\(z\\) |
| reparameterization | \\(z = \\mu + \\sigma \\varepsilon\\); the derivative goes through the calculation |
| log-derivative trick | \\(\\frac{\\partial p}{\\partial \\mu} = p \\, \\frac{\\partial \\ln p}{\\partial \\mu}\\); only needs the value of \\(f\\) |

# Exercises

**1.** Another roll from the basket weighs 53 g. (a) How many standard deviations is it from each oven's mean? (b) Compute the two heights with the formula of lesson 27. (c) Compute \\(p(53)\\) and the posterior.

{% solution() %}
(a) One deviation above the new oven's mean and two below the old one's.

(b) The peak of each bell is \\(1/(3\\sqrt{2\\pi}) \\approx 0.13298\\). For the new oven, \\(0.13298 \\cdot e^{-1/2} \\approx 0.13298 \\cdot 0.60653 \\approx 0.08066\\). For the old one, \\(0.13298 \\cdot e^{-2} \\approx 0.13298 \\cdot 0.13534 \\approx 0.01800\\). These are the heights of the 56 g roll with the ovens swapped.

(c) \\(p(53) \\approx 0.6 \\cdot 0.08066 + 0.4 \\cdot 0.01800 \\approx 0.0484 + 0.0072 = 0.0556\\). The posterior of the new oven is \\(0.0484 / 0.0556 \\approx 0.87\\), and that of the old one, 0.13.
{% end %}

**2.** (a) For the values 1, 4 and 16, with equal weights, compute the log of the mean and the mean of the logs. (b) Repeat with 5, 5 and 5. (c) The parabola \\(x^2\\) is a bowl with its mouth facing up, a **convex** curve, and on it the inequality flips: \\(\\mathbb{E}[X^2] \\geq (\\mathbb{E}[X])^2\\). Check it with 1, 4 and 16. What name did lesson 25 give to the difference?

{% solution() %}
(a) The mean is 7, and \\(\\ln 7 \\approx 1.946\\). The mean of the logs is \\((0 + 1.386 + 2.773)/3 \\approx 1.386\\).

(b) Both calculations give \\(\\ln 5 \\approx 1.609\\). With no variation, there is no chord.

(c) \\(\\mathbb{E}[X^2] = (1 + 16 + 256)/3 = 91\\) and \\((\\mathbb{E}[X])^2 = 49\\). The difference, 42, is the variance.
{% end %}

**3.** For the 56 g roll, compute the ELBO and the gap with two guesses. (a) \\(q(\\text{new}) = 0.2\\) and \\(q(\\text{old}) = 0.8\\). (b) \\(q(\\text{new}) = 1\\), with no doubt at all. A term with \\(q(z) = 0\\) is worth zero, as in lesson 32. Compare the gap with \\(-\\ln p(\\text{new} \\mid 56)\\).

{% solution() %}
(a) \\(0.2 \\ln\\frac{0.01080}{0.2} + 0.8 \\ln\\frac{0.03226}{0.8} \\approx 0.2 \\cdot (-2.9188) + 0.8 \\cdot (-3.2108) \\approx -3.152\\). The gap is \\(-3.145 + 3.152 = 0.007\\): the guess is almost at the posterior.

(b) Only one term is left: \\(1 \\cdot \\ln\\frac{0.01080}{1} \\approx -4.528\\). The gap is \\(-3.145 + 4.528 = 1.383\\), and \\(-\\ln(0.2508) \\approx 1.383\\). Whoever bets everything on one oven pays the surprise the posterior gives that oven. The lesson's program returns `nan` with this guess, because for NumPy zero times infinity is not zero. Add only the terms with `q > 0`. The `q[keep]` holds the positions where `keep` is true:

```python
q = np.array([1.0, 0.0])
keep = q > 0                                               # [True, False]
elbo = np.sum(q[keep] * np.log(joint[keep] / q[keep]))
gap = np.sum(q[keep] * np.log(q[keep] / posterior[keep]))
print(elbo.round(3), gap.round(3))                         # -4.528 1.383
```
{% end %}

**4.** Redo the ELBO of exercise 3(a) with the other form. (a) Compute the reconstruction, with the logs of the heights, −4.0176 and −2.5176. (b) Compute the KL from the guess to the prior and check the total. (c) Which guess makes that KL zero, and what ELBO does it give?

{% solution() %}
(a) \\(0.2 \\cdot (-4.0176) + 0.8 \\cdot (-2.5176) \\approx -2.8176\\).

(b) \\(0.2 \\ln\\frac{0.2}{0.6} + 0.8 \\ln\\frac{0.8}{0.4} \\approx 0.2 \\cdot (-1.0986) + 0.8 \\cdot 0.6931 \\approx 0.3348\\). The total is \\(-2.8176 - 0.3348 \\approx -3.152\\), as before.

(c) The prior itself, 0.6 and 0.4. The ELBO is \\(0.6 \\cdot (-4.0176) + 0.4 \\cdot (-2.5176) \\approx -3.418\\), worse than the fifty-fifty one. Training raises the sum of the two terms, and zeroing one of them can cost a lot in the other.
{% end %}

**5.** (a) Compute the KL from \\(\\mathcal{N}(2, \\; 0.25)\\) to \\(\\mathcal{N}(0, 1)\\). Watch the second number. (b) An encoder returns, for a \\(z\\) of two numbers, `mu = (0.5, -1)` and `logvar = (0, -2)`. What is the KL in the loss?

{% solution() %}
(a) The 0.25 is the variance, \\(\\sigma^2\\). So \\(\\tfrac{1}{2}(4 + 0.25 - \\ln 0.25 - 1) \\approx \\tfrac{1}{2}(4 + 0.25 + 1.386 - 1) = 2.318\\).

(b) For the first number, \\(\\sigma^2 = e^0 = 1\\) and the KL is \\(\\tfrac{1}{2}(0.25 + 1 - 0 - 1) = 0.125\\). For the second, \\(\\sigma^2 = e^{-2} \\approx 0.1353\\) and the KL is \\(\\tfrac{1}{2}(1 + 0.1353 + 2 - 1) \\approx 1.068\\). The sum is 1.193.
{% end %}

**6.** Get to the closed formula of the KL. (a) With the log of the bell from lesson 27, write \\(\\ln q(z) - \\ln p(z)\\) for \\(q = \\mathcal{N}(\\mu, \\sigma^2)\\) and \\(p = \\mathcal{N}(0, 1)\\). (b) Take the expected value with \\(z \\sim q\\). You will need \\(\\mathbb{E}[(z - \\mu)^2] = \\sigma^2\\) and \\(\\mathbb{E}[z^2] = \\sigma^2 + \\mu^2\\), both from lesson 25.

{% solution() %}
(a) The two logs have the same \\(-\\tfrac{1}{2}\\ln(2\\pi)\\), which cancels:

\\[
\\ln q(z) - \\ln p(z) = -\\ln \\sigma - \\frac{(z - \\mu)^2}{2\\sigma^2} + \\frac{z^2}{2}
\\]

(b) By linearity, the expected value goes into each term:

\\[
\\begin{aligned}
D\_{\\text{KL}} &= -\\ln \\sigma - \\frac{\\sigma^2}{2\\sigma^2} + \\frac{\\sigma^2 + \\mu^2}{2} \\\\
&= \\tfrac{1}{2}\\left( \\mu^2 + \\sigma^2 - 2\\ln \\sigma - 1 \\right) \\\\
&= \\tfrac{1}{2}\\left( \\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1 \\right) && \\text{the exponent came down (lesson 4)}
\\end{aligned}
\\]
{% end %}

**7.** A coin lands heads, \\(z = 1\\), with chance \\(p\\), and tails, \\(z = 0\\), with chance \\(1 - p\\). The prize is \\(f(1) = 5\\) and \\(f(0) = 1\\). (a) Compute \\(\\mathbb{E}[f(z)]\\) and its derivative with respect to \\(p\\). (b) The coin can't be written as \\(p + \\varepsilon\\). Compute the derivative of \\(\\ln P(z)\\) with respect to \\(p\\) for each of the two outcomes. (c) With \\(p = 0.25\\), check that the expected value of \\(f(z)\\) times that derivative is the answer to (a).

{% solution() %}
(a) \\(5p + 1 \\cdot (1 - p) = 1 + 4p\\). The derivative is 4.

(b) For heads, \\(\\ln P = \\ln p\\), and the derivative is \\(1/p\\). For tails, \\(\\ln P = \\ln(1 - p)\\), and the derivative is \\(-1/(1 - p)\\).

(c) Heads yields \\(5 \\cdot 4 = 20\\), with chance 0.25. Tails yields \\(1 \\cdot (-1.333) = -1.333\\), with chance 0.75. The mean is \\(0.25 \\cdot 20 + 0.75 \\cdot (-1.333) = 5 - 1 = 4\\). The prize was never differentiated.
{% end %}

**8.** The version of the ELBO that goes into the code is equation (10) of the VAE paper, here without the example's index:

\\[
\\begin{aligned}
\\mathcal{L} \\simeq {} & \\frac{1}{2} \\sum\_{j=1}^{J} \\left( 1 + \\log \\sigma\_j^2 - \\mu\_j^2 - \\sigma\_j^2 \\right) \\\\
& + \\frac{1}{L} \\sum\_{l=1}^{L} \\log p\_{\\boldsymbol{\\theta}}(\\mathbf{x} \\mid \\mathbf{z}^{(l)})
\\end{aligned}
\\]

with \\(\\mathbf{z}^{(l)} = \\boldsymbol{\\mu} + \\boldsymbol{\\sigma} \\odot \\boldsymbol{\\varepsilon}^{(l)}\\) and \\(\\boldsymbol{\\varepsilon}^{(l)} \\sim \\mathcal{N}(\\mathbf{0}, I)\\). (a) What do \\(j\\) and \\(l\\) count? (b) Which term of this lesson's loss is the first sum, and why are the signs reversed? (c) What do the \\(\\odot\\) and the \\(\\boldsymbol{\\varepsilon}^{(l)}\\) do? (d) The paper uses \\(L = 1\\), with mini-batches of 100 examples. Which lesson explains why a single draw is enough, and what is the \\(\\simeq\\) admitting?

{% solution() %}
(a) The \\(j\\) runs over the \\(J\\) numbers of \\(\\mathbf{z}\\). The \\(l\\) runs over the \\(L\\) draws of \\(\\mathbf{z}\\).

(b) It is the KL to the prior with the sign flipped: \\(\\tfrac{1}{2}(1 + \\ln \\sigma^2 - \\mu^2 - \\sigma^2) = -\\tfrac{1}{2}(\\mu^2 + \\sigma^2 - \\ln \\sigma^2 - 1)\\). The paper maximizes the ELBO, and the loss is the ELBO with a minus sign.

(c) The \\(\\odot\\) multiplies number by number (lesson 17). The \\(\\boldsymbol{\\varepsilon}^{(l)}\\) is a draw from the standard normal for each number of \\(\\mathbf{z}\\), and the \\(I\\) is the identity of lesson 16 in the role of covariance matrix (lesson 28). It is the reparameterization.

(d) Lesson 30. Training averages over a mini-batch at every step, and there are thousands of steps: noisy estimates that are right on average are enough. The \\(\\simeq\\) admits that the expected value was replaced by a mean of draws.
{% end %}
