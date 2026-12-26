+++
title = "Probability as area"
description = "The chance of the bus arriving in exactly 4 minutes is zero. When the outcome is continuous, probability becomes area."
date = "2026-12-24"
weight = 26
slug = "probabilidade-como-area"

[taxonomies]
tags = ["mathematics", "probability"]

[extra]
d3 = true
chart_script = "lesson-density"
math = true
toc = true
+++

# The bus that comes every ten minutes

The bus comes every 10 minutes, and you walk to the stop without checking the schedule. Your wait can be anything between 0 and 10 minutes, and no part of that range is more likely than another.

What is the chance of waiting exactly 4 minutes? It depends on the clock.

| The clock measures in | Possible readings | Chance of each one |
|---|---|---|
| whole minutes | 10 | 0.1 |
| tenths of a minute | 100 | 0.01 |
| seconds | 600 | about 0.0017 |
| thousandths of a second | 600,000 | about 0.0000017 |

On the clock that counts minutes, reading 4 means that the wait was between 4 and 5. With every better clock, a reading covers a shorter stretch, and its chance shrinks. A perfect clock would have decimal places without end, and the chance of "exactly 4" would fall below any positive number you care to pick. Only zero is left.

That sounds as if nothing could ever happen, but the trouble was in the question. Try this one: what is the chance of waiting between 4 and 6 minutes? The clock that counts minutes shows 5 from minute 5 until almost 6, so the readings that qualify are 4 and 5: 2 cases out of 10, a chance of 0.2. On the one that counts seconds, they are the readings from 4:00 to 5:59: 120 cases out of 600, a chance of 0.2. The answer does not depend on the clock. The stretch from 4 to 6 takes up 2 of the 10 minutes, and the chance is that fraction.

In lessons 23 to 25, a random variable had a list of values and a chance for each one, like the faces of a die. The wait for the bus is a **continuous random variable**: it can land on any point of an interval. The table of chances stops being useful, because it would have a zero on every row. What you can ask for is the chance of a stretch.

# A height instead of a chance

Draw a rectangle with its base running from 0 to 10 on the axis of the wait. I want its area to be the total chance, which is 1. The height has to be 0.1, because \\(10 \\times 0.1 = 1\\). Once that is done, the chance of a stretch is the area above it. The stretch from 4 to 6 has width 2:

\\[
P(4 \\leq X \\leq 6) = \\underbrace{2}\_{\\text{width}} \\times \\underbrace{0.1}\_{\\text{height}} = 0.2
\\]

The height of the rectangle is called the **probability density**, and it is written with a lowercase \\(p\\):

\\[
p(x) = 0.1 \\quad \\text{for } x \\text{ between 0 and 10}
\\]

Outside that interval, \\(p(x) = 0\\). This is a textbook bus, and it is never late. A flat density like this one, the same over the whole interval, is called **uniform**.

A density has a unit: here, 0.1 per minute. Multiplied by a width in minutes, it turns into a plain number, which is the chance. A 1-kilogram iron bar that is 10 centimeters long has 0.1 kilogram per centimeter. A single point of the bar weighs nothing, and a 2-centimeter piece weighs 0.2 kilogram. The chance is spread along the axis the way the iron is spread along the bar.

{{ result_chart(id="densidade", title="The chance of a stretch is an area", description="Interactive figure: a rectangle with its base from 0 to 10 minutes and height 0.1. The stretch from 4 to 6 minutes is shaded, and its area is 2 times 0.1, which is 0.2. With both ends of the stretch in the same place, the area is zero.") }}

Bring the two ends together. The width goes to zero, and the area goes with it. That is the "exactly 4 minutes" from the beginning.

## Density is not chance

At rush hour, the subway comes every half minute. The wait is between 0 and 0.5, and the height has to be 2 for the area to come out as 1: \\(0.5 \\times 2 = 1\\). A density of 2 is not a 200% chance. The chance of waiting between 0.1 and 0.2 minute is \\(0.1 \\times 2 = 0.2\\), a perfectly ordinary number.

Remember this: the density can go above 1, and the area cannot. You read a density by comparing heights. Where \\(p(x)\\) is twice as tall, a narrow stretch gets twice the chance of an equal stretch somewhere else.

# When the height changes

A delivery app promises your order within 1 hour. I will call \\(X\\) the time until the delivery, in hours. I took the history of 1,000 orders (made-up numbers) and counted how many arrived in each bin of 0.2 hour, which is 12 minutes:

| Arrived between (h) | 0 and 0.2 | 0.2 and 0.4 | 0.4 and 0.6 | 0.6 and 0.8 | 0.8 and 1 |
|---|---|---|---|---|---|
| Orders | 43 | 128 | 200 | 274 | 355 |
| Fraction | 0.043 | 0.128 | 0.2 | 0.274 | 0.355 |
| Height of the bar | 0.215 | 0.64 | 1 | 1.37 | 1.775 |

Hardly anyone gets the order early, and more than a third of the orders arrive in the last 12 minutes.

The last row uses the rectangle of the bus in reverse. I want the area of each bar to be the fraction of the orders. The width is 0.2, so the height is the fraction divided by 0.2. In the last bin, \\(0.355 / 0.2 = 1.775\\). A bar chart in which each bar covers a range of values is a **histogram**.

Thinner bins show more detail. But each one holds fewer orders, and chance starts to show in the drawing.

{{ result_chart(id="histograma", title="From the histogram to the density", description="Interactive figure: histogram of 1,000 delivery times in 5 bins of 0.2 hour, with heights 0.215, 0.64, 1, 1.37 and 1.775. With 100,000 orders and 50 bins, the tops of the bars follow the line p(x) = 2x.") }}

With 100,000 orders and 50 bins, the tops of the bars hug a line that leaves 0 and reaches 2. That line is the density:

\\[
p(x) = 2x \\quad \\text{for } x \\text{ between 0 and 1}
\\]

The density is the histogram of an ideal world, with endless orders and bins of almost no width. Here the match is no surprise, because I drew the orders of the figure on the computer from that very line. With real data, the density is a model that someone picks because the histogram looks like it.

# The area under a slanted line

What is the chance that the order arrives in the first half hour? It is the area under \\(p(x) = 2x\\), from 0 to 0.5. The region is a triangle with base 0.5 and height \\(p(0.5) = 1\\). A triangle like that is half of a rectangle, so the area is \\(0.5 \\times 1 / 2 = 0.25\\). A quarter of the orders.

The triangle was luck. Almost every density is curved, and school geometry has no formula for curves. The method that works every time is the one from the histogram: cover the region with thin rectangles and add up the areas.

## Four slices

I will test the method on the total area, from 0 to 1, which I already know is 1. Cut the interval into 4 slices of width 0.25. On each one, raise a rectangle as tall as the line at the right end of the slice:

| Slice | Right end \\(x\\) | Height \\(2x\\) | Area: 0.25 × height |
|---|---|---|---|
| 1 | 0.25 | 0.5 | 0.125 |
| 2 | 0.5 | 1 | 0.25 |
| 3 | 0.75 | 1.5 | 0.375 |
| 4 | 1 | 2 | 0.5 |

The sum is 1.25. It went over 1 because each rectangle has a corner above the line.

{{ result_chart(id="fatias", title="Slices under the line", description="Interactive figure: the line p(x) = 2x between 0 and 1, covered by rectangles. With 4 slices of width 0.25, the sum of the areas is 1.25. With 100 slices, it is 1.01. The exact area is 1.") }}

Raise the number of slices. The corners shrink, and the sum comes down toward 1.

## Many slices

To find out how far down it comes, do the calculation with \\(n\\) slices. Each one has width \\(1/n\\). The right end of slice \\(i\\) is at \\(i/n\\), and the height of the line there is \\(2i/n\\). The area of the slice is width times height:

\\[
\\frac{1}{n} \\cdot \\frac{2i}{n} = \\frac{2i}{n^2}
\\]

Add up the \\(n\\) slices, with the \\(\\Sigma\\) from lesson 5. The \\(2/n^2\\) shows up in every term, so it moves out front:

\\[
\\sum\_{i=1}^{n} \\frac{2i}{n^2} = \\frac{2}{n^2} \\, (1 + 2 + \\cdots + n)
\\]

What is missing is the sum \\(1 + 2 + \\cdots + n\\). Write it twice, once in each order. With \\(n = 4\\):

\\[
\\begin{array}{ccccccc}
1 & + & 2 & + & 3 & + & 4 \\\\
4 & + & 3 & + & 2 & + & 1
\\end{array}
\\]

Each column adds up to 5, which is \\(n + 1\\). There are 4 columns, for a total of 20. That is twice the sum, so the sum is 10. For any \\(n\\), there are \\(n\\) columns of \\(n + 1\\):

\\[
1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}
\\]

Take that back to the sum of the slices:

\\[
\\frac{2}{n^2} \\cdot \\frac{n(n+1)}{2} = \\frac{n(n+1)}{n^2} = \\frac{n+1}{n} = 1 + \\frac{1}{n}
\\]

| Slices \\(n\\) | 4 | 10 | 100 | 1,000 |
|---|---|---|---|---|
| Sum of the areas | 1.25 | 1.1 | 1.01 | 1.001 |

It is the scene from lesson 7, where the average speed went from 7 to 6.1 and 6.01. The excess \\(1/n\\) gets as small as you like, and the limit of the sum is 1.

{{ lesson_video(name="fatias-en", title="Animation: thinner and thinner rectangles under the line p(x) = 2x, and the sum of the areas closing in on 1", caption="With 4 slices the sum is 1.25. With 100, it is 1.01. The limit is the exact area, 1.") }}

## Stopping early

Repeat the calculation stopping at some \\(x\\) instead of at 1. The \\(n\\) slices have width \\(x/n\\). The right end of slice \\(i\\) is at \\(ix/n\\), and the height there is \\(2ix/n\\):

\\[
\\sum\_{i=1}^{n} \\frac{x}{n} \\cdot \\frac{2ix}{n} = \\frac{2x^2}{n^2} \\cdot \\frac{n(n+1)}{2} = x^2 \\left(1 + \\frac{1}{n}\\right)
\\]

In the limit, \\(x^2\\) is what remains. The area under \\(p(x) = 2x\\), from 0 to \\(x\\), is \\(x^2\\). With \\(x = 0.5\\) it gives 0.25, the value from the triangle.

# The integral sign

The limit of the sum of the slices has a symbol of its own:

\\[
\\int\_{a}^{b} p(x) \\, dx
\\]

It is read "the integral from \\(a\\) to \\(b\\) of \\(p\\) of \\(x\\), dee x". Each piece came from the sum:

- \\(\\int\\) is a stretched S, for sum. The \\(\\Sigma\\) adds up a list, and the \\(\\int\\) adds up slices too thin to list.
- \\(a\\) and \\(b\\) are the **limits of integration**: where the area starts and where it ends.
- \\(p(x)\\) is the height of the slice that sits at \\(x\\).
- \\(dx\\) is the width of the slice, the \\(\\Delta x\\) after it has shrunk. It is the same \\(d\\) as in the \\(\\frac{dy}{dx}\\) of lesson 7.

So \\(p(x) \\, dx\\) is height times width, the area of one slice, and the \\(\\int\\) adds them all up. The calculations of this lesson, in the new notation:

\\[
P(a \\leq X \\leq b) = \\int\_{a}^{b} p(x) \\, dx
\\qquad\\qquad
\\int\_{0}^{0.5} 2x \\, dx = 0.25
\\]

A function only works as a density if it meets two requirements: it never goes below zero, and its total area is 1.

# The derivative, run backward

Call \\(F(x)\\) the area from 0 to \\(x\\). For the delivery, \\(F(x) = x^2\\). Take the derivative with the rule from lesson 8: \\(F^{\\prime}(x) = 2x\\). Out comes the density.

That was no coincidence. Give \\(x\\) a little nudge of size \\(\\Delta x\\). The area gains one thin slice, of width \\(\\Delta x\\) and height \\(p(x)\\):

\\[
\\Delta F \\approx p(x) \\cdot \\Delta x
\\]

In lesson 7, the little nudge was \\(\\Delta F \\approx F^{\\prime}(x) \\cdot \\Delta x\\). The two lines only agree if

\\[
F^{\\prime}(x) = p(x)
\\]

The area grows at the speed set by the height of the curve. This result is the **fundamental theorem of calculus**. It trades the sum of slices for a question about derivatives: which function has \\(p\\) as its derivative? Once you have found \\(F\\), the area from \\(a\\) to \\(b\\) is the area up to \\(b\\) minus the area up to \\(a\\):

\\[
\\int\_{a}^{b} p(x) \\, dx = F(b) - F(a)
\\]

The chance that the order arrives between 0.5 and 0.8 hour:

\\[
\\int\_{0.5}^{0.8} 2x \\, dx = \\Big[ x^2 \\Big]\_{0.5}^{0.8} = 0.8^2 - 0.5^2 = 0.64 - 0.25 = 0.39
\\]

The brackets say: compute \\(x^2\\) at the top number, then at the bottom one, and subtract.

The table of derivatives from lesson 8, read from right to left, becomes a table of integrals:

| The curve | A function with that derivative | Checking |
|---|---|---|
| \\(1\\) | \\(x\\) | the line \\(x\\) has slope 1 |
| \\(x^n\\) | \\(\\frac{x^{n+1}}{n+1}\\) | the exponent \\(n + 1\\) comes down and cancels the division (except for \\(n = -1\\), which would divide by zero) |
| \\(e^x\\) | \\(e^x\\) | the exponential is its own derivative |
| \\(e^{-x}\\) | \\(-e^{-x}\\) | chain rule: \\(-e^{-x} \\cdot (-1) = e^{-x}\\) |

As with derivatives, a number that multiplies keeps multiplying, and a sum is integrated term by term.

Any function with the right derivative will do, even if it is not the area counted from 0. Two functions with the same derivative differ only by a fixed number, and it cancels in the subtraction \\(F(b) - F(a)\\). That is why \\(-e^{-x}\\) is in the table, although it equals −1 at \\(x = 0\\).

Not every curve has a row in that table. The one in lesson 27, the most famous density of all, does not. For that one the slices come back, done by the computer.

# The cumulative function

The function \\(F(x)\\) answers "what is the chance that \\(X\\) stays below \\(x\\)?", and it has a name: the **cumulative distribution function**. In code and in papers it shows up as the CDF.

\\[
F(x) = P(X \\leq x)
\\]

For the delivery, \\(F(x) = x^2\\) for \\(x\\) from 0 to 1 hour. For the bus, \\(F(x) = x/10\\) for \\(x\\) from 0 to 10 minutes, and the chance of waiting up to 4 minutes is 0.4. Before that stretch the cumulative function is 0, and after it, 1: the chance of waiting up to 12 minutes is 1. Every cumulative function goes from 0 up to 1 and never goes down, because no area is lost by moving to the right. For some, like the wait with no ceiling further down, the 1 is only reached in the limit. The density is its slope.

{{ result_chart(id="acumulada", title="The density and the cumulative function", description="Interactive figure with two plots. In the upper one, the density of the delivery, p(x) = 2x, with the area up to 0.5 hour shaded. In the lower one, the cumulative function x squared, which at 0.5 is 0.25, the shaded area. The slope of the cumulative function at that point is 1, the height of the density.") }}

For the delivery, the cumulative function climbs slowly at first, where the density is low, and fast at the end. For the bus, the density is flat and the cumulative function is a straight line.

# Mean and variance with an integral

In lesson 25, the expected value was each value times its chance, all added up. With a density, each slice has a value \\(x\\) and a chance \\(p(x) \\, dx\\), and the sum becomes an integral:

\\[
\\mathbb{E}[X] = \\int x \\, p(x) \\, dx
\\]

With no limits written, the integral covers every possible value. For the delivery, from 0 to 1:

\\[
\\mathbb{E}[X] = \\int\_{0}^{1} x \\cdot 2x \\, dx = \\int\_{0}^{1} 2x^2 \\, dx = \\Big[ \\frac{2x^3}{3} \\Big]\_{0}^{1} = \\frac{2}{3}
\\]

Two thirds of an hour is 40 minutes. It is more than half an hour because the density weighs more toward the end.

The variance comes from the shortcut of lesson 25, \\(\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2\\). The expected value of \\(X^2\\) weighs \\(x^2\\) by the same density:

\\[
\\mathbb{E}[X^2] = \\int\_{0}^{1} x^2 \\cdot 2x \\, dx = \\int\_{0}^{1} 2x^3 \\, dx = \\Big[ \\frac{x^4}{2} \\Big]\_{0}^{1} = \\frac{1}{2}
\\]

\\[
\\operatorname{Var}(X) = \\frac{1}{2} - \\left(\\frac{2}{3}\\right)^2 = \\frac{9}{18} - \\frac{8}{18} = \\frac{1}{18} \\approx 0.056
\\]

The standard deviation is \\(\\sigma = \\sqrt{1/18} \\approx 0.236\\) hour, about 14 minutes.

# A wait with no ceiling

Messages reach your phone on no schedule, one per minute on average. The wait until the next one has no upper limit: it is almost always short, and once in a while it goes past 5 minutes. The density used for this kind of wait is the exponential from lesson 4, going downhill. I will not derive where it comes from:

\\[
p(x) = e^{-x} \\quad \\text{for } x \\geq 0
\\]

The curve never touches the axis, and the area under it is finite all the same. Up to a point \\(b\\):

\\[
\\int\_{0}^{b} e^{-x} \\, dx = \\Big[ -e^{-x} \\Big]\_{0}^{b} = -e^{-b} - (-e^{0}) = 1 - e^{-b}
\\]

With \\(b = 5\\), the area is 0.9933. With \\(b = 10\\), it is 0.99995. The larger the \\(b\\), the smaller the \\(e^{-b}\\), and the area tends to 1. This is written with the infinity symbol as the upper limit:

\\[
\\int\_{0}^{\\infty} e^{-x} \\, dx = 1
\\]

The \\(\\infty\\) is not a number. It says that \\(b\\) grows without stopping and that the result is the limit. The chance of waiting more than 3 minutes is what the cumulative function, here \\(F(x) = 1 - e^{-x}\\), still lacks to reach 1: \\(1 - F(3) = e^{-3} \\approx 0.05\\).

# On the computer

The slices fit in a few lines of NumPy:

```python
import numpy as np

n = 1000
x = np.arange(1, n + 1) / n          # right end of each slice
print(np.sum(2 * x * (1 / n)))       # 1.0010000000000001
```

To draw delivery times, the computer starts from what it knows how to do, which is to draw numbers between 0 and 1 with no preference for any of them. The cumulative function \\(F(x) = x^2\\) takes a time \\(x\\) to the fraction of the orders that arrive before it. Go the other way: draw the fraction \\(u\\) and find the \\(x\\) with \\(F(x) = u\\), which is \\(x = \\sqrt{u}\\).

```python
rng = np.random.default_rng(0)
u = rng.random(100_000)              # uniform numbers between 0 and 1
x = np.sqrt(u)                       # undo F(x) = x^2

print(x.mean())                      # 0.6663..., close to 2/3
print(x.var())                       # 0.0555..., close to 1/18
print(np.mean(x <= 0.5))             # 0.25015
```

It works because the chance that \\(u\\) lands below a number \\(c\\) between 0 and 1 is \\(c\\) itself. Asking for \\(\\sqrt{u} \\leq x\\) is the same as asking for \\(u \\leq x^2\\), and the chance of that is \\(x^2\\), the cumulative function of the delivery.

The last three lines found a mean, a variance and a chance with no integral at all, just the average of many draws. The name for this is **Monte Carlo**. Lesson 30 shows how far the result can be trusted.

# Where this shows up in ML

In papers, the expected value usually comes with the distribution hanging underneath:

\\[
\\mathbb{E}\_{x \\sim p}[f(x)] = \\int f(x) \\, p(x) \\, dx
\\]

It is the mean of \\(f\\), with the density \\(p\\) playing the part of the weights. Nobody computes this integral when \\(x\\) is an image. The loss that training tries to bring down is an expected value of this kind, over every example that could exist, and the batch does Monte Carlo: it averages the loss over a few examples drawn at random.

Models that give a density to continuous data, such as the brightness of a pixel or an audio sample, bring a surprise. In lesson 4, \\(-\\ln p\\) was never negative, because a probability does not go above 1. A density does. For the subway, \\(p(x) = 2\\) and \\(\\ln 2 \\approx 0.69\\). A loss of the form \\(-\\ln p(x)\\) can drop below zero with nothing wrong in the code.

The density also depends on the unit. Measured in hours, the bus comes every \\(1/6\\) of an hour, and the height of the rectangle becomes 6. The bus is the same, and so is the chance of each stretch. The same happens with images: depending on whether a pixel runs from 0 to 255 or from 0 to 1, the log-density of each pixel changes by \\(\\ln 255 \\approx 5.54\\). Comparing the log-densities of two papers only makes sense if both use the same scale.

Finally, the sum that removed a variable from the table, in lesson 24, becomes an integral when the variable is continuous: \\(p(x) = \\int p(x, z) \\, dz\\), where \\(p(x, z)\\) is the joint density, a surface with volume 1 in place of a curve with area 1. Lesson 33 depends on that line.

# Where people stumble

The most common mistake is reading \\(p(x)\\) as a chance. For the delivery, \\(p(0.9) = 1.8\\), and that is not the chance of anything. The chance is in the area: a stretch of width 0.01 around 0.9 gets \\(1.8 \\times 0.01 = 0.018\\).

The second is forgetting the width. Adding only the heights \\(2i/n\\) gives 5 with 4 slices and 101 with 100 slices, a number that grows without end. The \\(dx\\) is part of the calculation.

The third is fretting over \\(<\\) and \\(\\leq\\). For a continuous variable, \\(P(X < 4)\\) and \\(P(X \\leq 4)\\) are equal, because the point 4 alone has zero chance. For a die, the difference is real.

The last is concluding that zero chance means impossible. Every exact wait has zero chance, and some wait does happen. Zero is the area of a stretch with no width.

# Summary

| Symbol or term | What it means |
|---|---|
| continuous random variable | it can land on any point of an interval |
| density \\(p(x)\\) | height of the curve; the chance of a stretch is the area above it |
| uniform | flat density, the same over the whole interval |
| \\(\\int\_{a}^{b} p(x) \\, dx\\) | integral: the area from \\(a\\) to \\(b\\), the limit of the sum of the slices |
| \\(F^{\\prime}(x) = p(x)\\) | the derivative of the area is the height of the curve |
| \\(\\int\_{a}^{b} p(x) \\, dx = F(b) - F(a)\\) | integral computed with a function whose derivative is \\(p\\) |
| \\(F(x) = P(X \\leq x)\\) | cumulative distribution function (CDF) |
| \\(\\mathbb{E}[X] = \\int x \\, p(x) \\, dx\\) | expected value of a continuous variable |
| \\(1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}\\) | sum of the first \\(n\\) whole numbers |
| Monte Carlo | trading an integral for the average of many draws |

# Exercises

**1.** The bus comes every 10 minutes and you arrive at random. What is the chance of waiting a) more than 7 minutes, b) between 2.5 and 4 minutes, c) exactly 2.5 minutes?

{% solution() %}
a) The stretch runs from 7 to 10 and has width 3: \\(3 \\times 0.1 = 0.3\\).

b) The width is 1.5: \\(1.5 \\times 0.1 = 0.15\\).

c) Zero. The stretch has no width.
{% end %}

**2.** Measure the wait for the same bus in hours. What is the height of the density? Redo the chance of waiting between 4 and 6 minutes.

{% solution() %}
Ten minutes is \\(1/6\\) of an hour. The height has to be 6, because \\(\\frac{1}{6} \\times 6 = 1\\).

The stretch from 4 to 6 minutes is 2 minutes wide, which is \\(2/60 = 1/30\\) of an hour:

\\[
\\frac{1}{30} \\times 6 = \\frac{6}{30} = 0.2
\\]

The density changed from 0.1 to 6, and the chance stayed at 0.2.
{% end %}

**3.** Redo the slices of \\(p(x) = 2x\\) between 0 and 1 with 5 slices, using the height of the line at the left end of each slice. Does the sum come out above or below 1?

{% solution() %}
The width is 0.2. The left ends are at 0, 0.2, 0.4, 0.6 and 0.8, and the heights are 0, 0.4, 0.8, 1.2 and 1.6.

\\[
0.2 \\times (0 + 0.4 + 0.8 + 1.2 + 1.6) = 0.2 \\times 4 = 0.8
\\]

Below 1, because now each rectangle sits entirely under the line. With the right end, the sum would be \\(1 + \\frac{1}{5} = 1.2\\). The exact area lies between the two.
{% end %}

**4.** Compute: a) \\(\\int\_{0}^{3} x^2 \\, dx\\), b) \\(\\int\_{1}^{2} 2x \\, dx\\), c) the chance that the next message takes between 1 and 2 minutes, with \\(p(x) = e^{-x}\\).

{% solution() %}
a) \\(\\Big[ \\frac{x^3}{3} \\Big]\_{0}^{3} = \\frac{27}{3} - 0 = 9\\)

b) \\(\\Big[ x^2 \\Big]\_{1}^{2} = 4 - 1 = 3\\)

c) \\(\\Big[ -e^{-x} \\Big]\_{1}^{2} = -e^{-2} + e^{-1} \\approx -0.135 + 0.368 = 0.233\\)
{% end %}

**5.** For the delivery, the cumulative function is \\(F(x) = x^2\\). a) What is the chance that the order arrives in the last 6 minutes? b) By what time have half of the orders arrived?

{% solution() %}
a) Six minutes is 0.1 hour, so the question is the chance that \\(X\\) goes past 0.9. It is what the cumulative function still lacks to reach 1:

\\[
1 - F(0.9) = 1 - 0.81 = 0.19
\\]

b) I am looking for the \\(x\\) with \\(F(x) = 0.5\\):

\\[
x^2 = 0.5 \\quad \\Rightarrow \\quad x = \\sqrt{0.5} \\approx 0.707
\\]

About 42 minutes. This point is called the median, and it does not match the mean, which came out as 40 minutes.
{% end %}

**6.** Does the function \\(p(x) = 3x^2\\), for \\(x\\) between 0 and 1, work as a density? Find the cumulative function, the chance that \\(X \\leq 0.5\\) and the expected value.

{% solution() %}
It is never negative, and the total area is

\\[
\\int\_{0}^{1} 3x^2 \\, dx = \\Big[ x^3 \\Big]\_{0}^{1} = 1
\\]

It works. The cumulative function is \\(F(x) = x^3\\), and \\(P(X \\leq 0.5) = 0.5^3 = 0.125\\).

\\[
\\mathbb{E}[X] = \\int\_{0}^{1} x \\cdot 3x^2 \\, dx = \\int\_{0}^{1} 3x^3 \\, dx = \\Big[ \\frac{3x^4}{4} \\Big]\_{0}^{1} = \\frac{3}{4}
\\]
{% end %}

**7.** A model returns \\(\\ln p(x) = 1.2\\) for a point \\(x\\). A colleague says there is a bug, because "a log-probability is never positive". Who is right?

{% solution() %}
If \\(x\\) is continuous, the model may well be right. The \\(p(x)\\) is a density, and \\(e^{1.2} \\approx 3.32\\) is a possible height. A uniform density between 0 and 0.3 has height \\(1 / 0.3 \\approx 3.33\\), with a logarithm close to 1.2.

The colleague would be right if \\(x\\) came from a list of values, like the tokens of a vocabulary. Then \\(p(x)\\) is a probability and does not go above 1.
{% end %}

**8.** The curve \\(e^{-x^2/2}\\) has no row in the table of integrals. Use slices, on the computer, to compute the area under it between −5 and 5, and compare it with \\(\\sqrt{2\\pi}\\).

{% solution() %}
```python
import numpy as np

n = 10_000
width = 10 / n
x = -5 + width * np.arange(1, n + 1)        # right end of each slice
print(np.sum(np.exp(-x**2 / 2) * width))    # 2.5066268...
print(np.sqrt(2 * np.pi))                   # 2.5066282...
```

The two numbers agree up to the fifth decimal place. Outside the stretch from −5 to 5 the curve is almost lying on the axis, and the area that is missing is tiny.

Divided by \\(\\sqrt{2\\pi}\\), this curve has area 1 and becomes a density. It is the bell curve of lesson 27.
{% end %}
