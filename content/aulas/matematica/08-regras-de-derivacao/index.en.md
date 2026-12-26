+++
title = "Differentiation rules"
description = "The few rules that spare you the limit calculation: power, sum, product, quotient, exponential and logarithm, each with its reason and an everyday example"
date = "2026-12-22"
weight = 8
slug = "regras-de-derivacao"

[taxonomies]
tags = ["mathematics", "derivatives"]

[extra]
d3 = true
chart_script = "lesson-rules"
math = true
toc = true
+++

# The growing garden

In the last lesson, each derivative cost you a calculation with \\(h\\). It always works, but nobody does it that way. As with the multiplication table, some calculations are done once and the result is kept. You need just a few rules, and with them, plus the chain rule from the next lesson, you can differentiate almost any formula that shows up in this course. Sine and cosine wait for lesson 14.

Start with a square garden of side \\(x\\). The area is \\(x^2\\). You push the fence and increase the side by \\(h\\). How much land did you gain?

{{ lesson_video(name="square-growth-en", title="Animation: a square of side x grows by h and gains two strips and a small square in the corner", caption="The new land is two strips of x by h and a corner of h by h. As h shrinks, the corner vanishes much faster than the strips.") }}

You gained two long strips, each with area \\(x \\cdot h\\), and a small square in the corner, with area \\(h^2\\). Dividing everything by \\(h\\), the gain per meter the fence moved is \\(2x + h\\). If \\(x = 10\\) and \\(h = 0.1\\), the strips add up to 2 m² and the corner has 0.01 m². As \\(h\\) shrinks, the corner stops mattering, and \\(2x\\) is left.

You already knew this result. What is new is the drawing: the derivative of \\(x^2\\) is \\(2x\\) because the square grows on **two sides**.

# Powers

Do the same with a cube of side \\(x\\). It grows on three faces, each with area \\(x^2\\), so the derivative of the volume \\(x^3\\) should be \\(3x^2\\). The algebra confirms it. To expand the cube, multiply the square from lesson 3 by one more \\(x + h\\): \\((x + h)^3 = (x + h)(x^2 + 2xh + h^2) = x^3 + 3x^2 h + 3xh^2 + h^3\\). Now the definition:

\\[
\\begin{aligned}
\\frac{(x + h)^3 - x^3}{h} &= \\frac{x^3 + 3x^2 h + 3xh^2 + h^3 - x^3}{h} \\\\
&= 3x^2 + 3xh + h^2
\\end{aligned}
\\]

The last two terms still have \\(h\\) and vanish in the limit. What is left is \\(3x^2\\).

Put the results side by side. The one for \\(x^4\\) comes out the same way:

| Function | \\(x\\) | \\(x^2\\) | \\(x^3\\) | \\(x^4\\) |
|---|---|---|---|---|
| Derivative | \\(1\\) | \\(2x\\) | \\(3x^2\\) | \\(4x^3\\) |

The exponent comes down and becomes a multiplier, and in its place stays an exponent that is one unit smaller. This is the **power rule**:

\\[
\\frac{d}{dx} x^n = n \\, x^{n-1}
\\]

For \\(n = 1\\), it gives \\(1 \\cdot x^0 = 1\\), the slope of the line \\(y = x\\).

The rule also holds for the negative and fractional exponents from lesson 3, wherever the derivative exists. I won't prove it here, but you can check it with the `slope` function from the last lesson. Two cases show up all the time:

\\[
\\begin{aligned}
\\frac{d}{dx} \\frac{1}{x} &= \\frac{d}{dx} x^{-1} = -1 \\cdot x^{-2} = -\\frac{1}{x^2} \\\\
\\frac{d}{dx} \\sqrt{x} &= \\frac{d}{dx} x^{1/2} = \\frac{1}{2} \\, x^{-1/2} = \\frac{1}{2\\sqrt{x}}
\\end{aligned}
\\]

Read the second one with a number. At \\(x = 9\\), the derivative is \\(1 / (2 \\cdot 3) \\approx 0.167\\). At \\(x = 100\\), it is \\(1 / 20 = 0.05\\). The root climbs more and more slowly.

# Constants and sums

**A number that multiplies stays where it is.** If the garden costs $5 per square meter, the cost is \\(5x^2\\) and grows 5 times as fast as the area: \\(5 \\cdot 2x = 10x\\).

\\[
\\frac{d}{dx} \\bigl( c \\cdot f(x) \\bigr) = c \\cdot f^{\\prime}(x)
\\]

**The derivative of a sum is the sum of the derivatives.** If your salary goes up $100 a year and your side jobs go up $40 a year, your income goes up $140 a year.

\\[
\\frac{d}{dx} \\bigl( f(x) + g(x) \\bigr) = f^{\\prime}(x) + g^{\\prime}(x)
\\]

**An added constant disappears.** The base fare of the taxi doesn't change with the distance, so its derivative is zero.

With these three and the power rule, you can differentiate a long expression without fear. Go term by term:

\\[
\\begin{aligned}
f(x) &= 4x^3 - 2x^2 + 7x - 5 \\\\
f^{\\prime}(x) &= 4 \\cdot 3x^2 - 2 \\cdot 2x + 7 \\cdot 1 - 0 \\\\
&= 12x^2 - 4x + 7
\\end{aligned}
\\]

A sum like this one, of numbers times \\(x\\), \\(x^2\\), \\(x^3\\) and so on, with or without a constant, is called a **polynomial**. The line and the parabola are the simplest ones. The derivative of a polynomial is another polynomial, and the largest exponent drops by 1.

The popcorn from lesson 3 brought in \\(R(p) = 100p - 10p^2\\). Now it takes one line: \\(R^{\\prime}(p) = 100 - 20p\\). At a price of $2 the derivative is +60, and raising the price brings in more money. At $8 it is −60, and raising the price makes things worse. At $5 it is zero, the top of the parabola. You found the best price with no table and no graph.

# Product

Now the garden is a rectangle, and both sides grow at the same time, each at its own pace. Move the time:

{{ result_chart(id="retangulo", title="A rectangle with two growing sides", description="Interactive figure: a rectangle of 6 by 4 meters. The width grows 2 meters per hour and the height grows 1 meter per hour. After 0.1 hour, the two strips add up to 1.4 square meters and the corner has 0.02.") }}

Once again the new land has two strips and a corner. The strip on the right is the old height times how much the width grew. The one at the top is the old width times how much the height grew. The corner is the product of two small numbers and vanishes in the limit. Writing \\(f\\) for the width and \\(g\\) for the height:

\\[
\\frac{d}{dx} \\bigl( f(x) \\cdot g(x) \\bigr) = f^{\\prime}(x) \\cdot g(x) + f(x) \\cdot g^{\\prime}(x)
\\]

In words: differentiate the first and leave the second alone, then differentiate the second and leave the first alone. Add them up. For the rectangle in the figure, \\(2 \\cdot 4 + 6 \\cdot 1 = 14\\) square meters per hour.

Check it with the popcorn, which is a product of price and number of customers, \\(p \\cdot (100 - 10p)\\):

\\[
R^{\\prime}(p) = \\underbrace{1 \\cdot (100 - 10p)}\_{\\text{I charge each one more}} + \\underbrace{p \\cdot (-10)}\_{\\text{I lose customers}} = 100 - 20p
\\]

It is the same result, and this time each part has a story. Raising the price by $1 brings in about $1 more from each customer who stays, and scares away 10 customers who would have paid \\(p\\).

# Quotient

A barbecue costs $200 to rent the place, plus $20 per person. With \\(x\\) people, each one's share is

\\[
c(x) = \\frac{200 + 20x}{x}
\\]

How much does that share change if one more person comes? There is a rule for divisions, and it follows from the product rule. Call the quotient \\(q\\):

\\[
\\begin{aligned}
q &= \\frac{f}{g} \\\\
q \\cdot g &= f && \\text{multiplied both sides by } g \\\\
q^{\\prime} \\cdot g + q \\cdot g^{\\prime} &= f^{\\prime} && \\text{differentiated both sides} \\\\
q^{\\prime} &= \\frac{f^{\\prime} - q \\cdot g^{\\prime}}{g} && \\text{isolated } q^{\\prime} \\\\
q^{\\prime} &= \\frac{f^{\\prime} \\cdot g - f \\cdot g^{\\prime}}{g^2} && \\text{replaced } q \\text{ with } f/g \\text{ and combined}
\\end{aligned}
\\]

The last line is the **quotient rule**. It holds where \\(g(x)\\) is not zero. For the barbecue, \\(f = 200 + 20x\\) and \\(g = x\\):

\\[
c^{\\prime}(x) = \\frac{20 \\cdot x - (200 + 20x) \\cdot 1}{x^2} = -\\frac{200}{x^2}
\\]

With 5 people, the derivative is \\(-200/25 = -8\\): one more person saves each of the others about $8. With 20, it is \\(-0.50\\). The sixth guest helps much more than the twenty-first. (People don't come in fractions, so here the derivative is only an approximation: from 5 to 6 people, the share falls from $60 to $53.33.)

The order matters. The term with \\(f^{\\prime}\\) comes first, and the other one gets the minus sign.

# Exponential

The $1 in safe B doubled every day. Apply the definition to the function \\(2^x\\):

\\[
\\frac{2^{x + h} - 2^x}{h} = \\frac{2^x \\cdot 2^h - 2^x}{h} = 2^x \\cdot \\frac{2^h - 1}{h}
\\]

The \\(2^x\\) came out of the fraction because it has no \\(h\\). The fraction that is left has no \\(x\\). If it approaches some number as \\(h\\) shrinks, that number is the same at every point of the curve. Calculate it for two bases and watch it settle:

| \\(h\\) | \\(\\frac{2^h - 1}{h}\\) | \\(\\frac{3^h - 1}{h}\\) |
|---|---|---|
| 1 | 1 | 2 |
| 0.1 | 0.718 | 1.161 |
| 0.01 | 0.696 | 1.105 |
| 0.001 | 0.693 | 1.099 |

For base 2, the number is about 0.693. For base 3, about 1.099. The derivative of an exponential is the exponential itself times a number that depends on the base. Whoever has more grows faster, like money earning interest.

Somewhere between 2 and 3 there should be a base for which this number is exactly 1. Get as close as you can:

{{ result_chart(id="base", title="The base that makes the function equal to its derivative", description="Interactive figure: the curve of a to the power x and its derivative, with an adjustable base a. With base 2, the derivative is below the function. With base 3, it is above. With a base close to 2.718, the two coincide.") }}

It is the \\(e\\) from lesson 4, the one from interest paid in installments. If \\(\\frac{a^h - 1}{h}\\) is close to 1, then \\(a^h\\) is close to \\(1 + h\\). With \\(h = 1/n\\), that is \\(a^{1/n} \\approx 1 + 1/n\\), and raising both sides to \\(n\\) gives \\(a \\approx (1 + 1/n)^n\\), the calculation with \\(n\\) installments. And that explains why everyone prefers it:

\\[
\\frac{d}{dx} e^x = e^x
\\]

The height of the curve at each point is also its slope there. At \\(x = 0\\), height 1 and slope 1. At \\(x = 2\\), both are 7.39.

And the numbers 0.693 and 1.099? They are \\(\\ln(2)\\) and \\(\\ln(3)\\). This is no coincidence, and the next lesson shows why. For any positive base:

\\[
\\frac{d}{dx} a^x = a^x \\cdot \\ln(a)
\\]

With a base smaller than 1, \\(\\ln(a)\\) is negative and the function goes down, like the caffeine.

# Logarithm

If one dollar costs 5 reais, one real costs 1/5 of a dollar. Turning the question around inverts the rate. The same happens with inverse functions, and the logarithm is the inverse of the exponential.

Let \\(y = \\ln(x)\\). Then \\(x = e^y\\). The derivative of \\(x\\) with respect to \\(y\\) is \\(e^y\\), that is, \\(x\\) itself. Since \\(e^y\\) is never zero, the rate can be inverted:

\\[
\\frac{d}{dx} \\ln(x) = \\frac{1}{x}
\\]

Check it at \\(x = 2\\), with a step of 0.001: \\(\\ln(2.001) - \\ln(2) \\approx 0.0004999\\), and dividing by 0.001 gives 0.4999. The formula says \\(1/2\\).

The meaning is that the logarithm measures proportion. Gaining $100 weighs a lot for someone who has $1,000 and almost nothing for someone who has $100,000. The bigger \\(x\\) is, the less the logarithm moves for the same step.

Now differentiate the loss from lesson 4, \\(-\\ln(p)\\), where \\(p\\) is the probability given to the correct answer. The minus is a −1 that multiplies:

\\[
\\frac{d}{dp} \\bigl( -\\ln(p) \\bigr) = -\\frac{1}{p}
\\]

| \\(p\\) | 0.9 | 0.5 | 0.1 | 0.01 |
|---|---|---|---|---|
| Derivative of the loss | −1.11 | −2 | −10 | −100 |

The sign is always negative, since raising the probability of the correct answer lowers the loss. The size shows the urgency. With \\(p\\) at 1%, the derivative is 90 times as large as with \\(p\\) at 90%. How much of that push reaches the parameters depends on the calculations that come before \\(p\\), and the next lesson deals with that.

# The rules in one table

Pick a function and compare the curve with its derivative:

{{ result_chart(id="regras", title="Functions from the lesson and their derivatives", description="Interactive figure: graph of a function and its derivative, for 1/x, square root of x, natural logarithm and x cubed. At x equal to 2, 1/x is 0.5 and has derivative −0.25, and the logarithm is 0.69 and has derivative 0.5.") }}

| Function | Derivative |
|---|---|
| \\(c\\) (constant) | \\(0\\) |
| \\(x^n\\) | \\(n \\, x^{n-1}\\) |
| \\(1/x\\) | \\(-1/x^2\\) |
| \\(\\sqrt{x}\\), with \\(x > 0\\) | \\(1/(2\\sqrt{x})\\) |
| \\(e^x\\) | \\(e^x\\) |
| \\(a^x\\) | \\(a^x \\ln(a)\\) |
| \\(\\ln(x)\\), with \\(x > 0\\) | \\(1/x\\) |
| \\(c \\cdot f\\) | \\(c \\cdot f^{\\prime}\\) |
| \\(f + g\\) | \\(f^{\\prime} + g^{\\prime}\\) |
| \\(f \\cdot g\\) | \\(f^{\\prime} g + f g^{\\prime}\\) |
| \\(f / g\\), where \\(g\\) is not zero | \\((f^{\\prime} g - f g^{\\prime})/g^2\\) |

Nobody memorizes this by reading it. Do the exercises with the table next to you, and in a week you won't need it anymore.

One situation is missing: chained functions, such as \\(e^{-x}\\) or \\((3x + 1)^2\\). No row of the table applies to them directly, and almost everything in a neural network is of this kind. That is the next lesson.

# Where people stumble

The champion is differentiating a product by multiplying the derivatives. Test it with \\(x \\cdot x\\): the right answer is \\(2x\\), and the product of the derivatives would give \\(1 \\cdot 1 = 1\\).

The second is using the power rule on an exponential. The derivative of \\(2^x\\) is **not** \\(x \\cdot 2^{x-1}\\). The power rule works when the variable is in the base. Before you differentiate, look at where the \\(x\\) is.

The third is not recognizing a constant. In \\(f(x) = e^2 + \\ln(5)\\) there is no \\(x\\). It is a number in party clothes, and its derivative is zero.

The last one is swapping the order in the quotient. If your answer came out with the opposite sign to what common sense says, start looking there.

# Exercises

**1.** Differentiate: a) \\(x^6\\), b) \\(3x^4\\), c) \\(x^2 + 5x - 8\\), d) \\(\\frac{1}{x^2}\\).

{% solution() %}
a) \\(6x^5\\)

b) \\(3 \\cdot 4x^3 = 12x^3\\)

c) \\(2x + 5\\)

d) It is \\(x^{-2}\\). The derivative is \\(-2x^{-3} = -\\frac{2}{x^3}\\).
{% end %}

**2.** A ball is thrown upward, and its height in meters is \\(a(t) = 20t - 5t^2\\), with \\(t\\) in seconds. What is its speed at \\(t = 1\\)? At what instant does it stop rising, and how high is it?

{% solution() %}
The speed is the derivative: \\(a^{\\prime}(t) = 20 - 10t\\). At \\(t = 1\\), it is 10 m/s, upward.

It stops rising when the speed is zero: \\(20 - 10t = 0\\), that is, \\(t = 2\\) seconds. The height is \\(a(2) = 40 - 20 = 20\\) meters.
{% end %}

**3.** Differentiate \\(f(x) = x^2 \\cdot (x + 3)\\) in two ways: with the product rule and by expanding the multiplication first.

{% solution() %}
With the product rule:

\\[
2x \\cdot (x + 3) + x^2 \\cdot 1 = 2x^2 + 6x + x^2 = 3x^2 + 6x
\\]

Expanding first, \\(f(x) = x^3 + 3x^2\\), and the derivative is \\(3x^2 + 6x\\). Both ways agree.
{% end %}

**4.** Differentiate \\(f(x) = x \\cdot e^x\\). What is the derivative at \\(x = 0\\)? And at \\(x = -1\\)?

{% solution() %}
\\[
f^{\\prime}(x) = 1 \\cdot e^x + x \\cdot e^x = e^x (1 + x)
\\]

At \\(x = 0\\), \\(f^{\\prime}(0) = 1 \\cdot 1 = 1\\). At \\(x = -1\\), \\(f^{\\prime}(-1) = e^{-1} \\cdot 0 = 0\\). The curve is flat there.
{% end %}

**5.** Differentiate \\(f(x) = \\frac{x}{x + 1}\\). Does the function go up or down?

{% solution() %}
\\[
f^{\\prime}(x) = \\frac{1 \\cdot (x + 1) - x \\cdot 1}{(x + 1)^2} = \\frac{1}{(x + 1)^2}
\\]

The square at the bottom is positive over the whole domain (which doesn't include \\(x = -1\\)). The derivative is always positive, and the function goes up on each of the two sides of −1.
{% end %}

**6.** A debt of $1,000 grows as \\(1000 \\cdot 1.1^x\\), with \\(x\\) in years. How fast is it growing at the instant \\(x = 0\\)? And at \\(x = 10\\)? Use \\(\\ln(1.1) \\approx 0.0953\\) and \\(1.1^{10} \\approx 2.594\\).

{% solution() %}
The derivative is \\(1000 \\cdot 1.1^x \\cdot \\ln(1.1) \\approx 95.3 \\cdot 1.1^x\\).

At \\(x = 0\\), about $95 a year. At \\(x = 10\\), \\(95.3 \\cdot 2.594 \\approx 247\\) dollars a year.

In the first year it grows by $100, and not by $95, because the pace picks up during the year.
{% end %}

**7.** Find the derivative of each function at the point \\(x = 4\\): a) \\(\\sqrt{x}\\), b) \\(\\ln(x)\\), c) \\(\\frac{1}{x}\\). Which one changes fastest there?

{% solution() %}
a) \\(\\frac{1}{2\\sqrt{4}} = \\frac{1}{4} = 0.25\\)

b) \\(\\frac{1}{4} = 0.25\\)

c) \\(-\\frac{1}{16} = -0.0625\\)

The first two are tied. The last one changes the least, and it is the only one going down.
{% end %}

**8.** The squared error of a prediction \\(\\hat{y}\\) is \\((\\hat{y} - y)^2\\), with \\(y\\) fixed. Expand the square, differentiate with respect to \\(\\hat{y}\\) and show that the result is \\(2(\\hat{y} - y)\\).

{% solution() %}
\\[
(\\hat{y} - y)^2 = \\hat{y}^2 - 2 y \\hat{y} + y^2
\\]

The variable is \\(\\hat{y}\\), and \\(y\\) is a constant. Term by term:

\\[
2\\hat{y} - 2y + 0 = 2(\\hat{y} - y)
\\]

The derivative is proportional to the error: a big miss gets a big push, and a perfect prediction gets zero. This is the convenience of the square that lesson 2 promised.
{% end %}
