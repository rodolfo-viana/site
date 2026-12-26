+++
title = "Curves"
description = "Powers, roots, parabolas and functions with a corner, explained with pizza, popcorn and a phone plan: why the loss is shaped like a valley and what ReLU does to a line"
date = "2026-12-22"
weight = 3
slug = "curvas"

[taxonomies]
tags = ["mathematics", "functions"]

[extra]
d3 = true
chart_script = "lesson-curves"
math = true
toc = true
+++

# The pizza that fools you

A pizzeria sells a 20 cm pizza for $25 and a 40 cm one for $70 (the size is the diameter). The second is twice as wide and costs almost three times as much. It looks like a bad deal, until you compare the amount of food:

{{ result_chart(id="pizza", title="Diameter and amount of pizza", description="Interactive figure: a pizza with adjustable diameter next to a 20 cm one. At 30 cm, it has 2.25 times the area of the small one. At 40 cm, it has 4 times.") }}

The 40 cm pizza is worth **four** small ones, which would cost $100. What you eat is the area, and it doesn't grow at the same pace as the diameter. The larger pizza is twice as wide and also twice as tall, and 2 times 2 is 4.

The area of a circle of radius \\(r\\) (the radius is half the diameter) is

\\[
A(r) = \\pi r^2
\\]

The \\(\\pi\\) (pi) is a fixed number, approximately 3.14. What matters here is the \\(r^2\\). Make the table as in the previous lesson and look at the last row:

| Radius (cm) | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|
| \\(r^2\\) | 100 | 121 | 144 | 169 | 196 |
| How much it went up | | +21 | +23 | +25 | +27 |

In the taxi, each kilometer always added $3. Here, each extra centimeter adds more than the one before, because the new edge goes around a larger pizza. When the increase changes from one stretch to the next, the points don't line up, and the graph is a curve.

# Powers

A power is shorthand for repeated multiplication:

\\[
2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32
\\]

The 2 is the **base** and the 5 is the **exponent**, which counts how many times the base appears. The exponent 2 is read "squared", because it gives the area of a square, and 3 is read "cubed", because it gives the volume of a cube. A box with 2-meter sides holds \\(2^3 = 8\\) cubic meters.

Choose the exponent and see the shape of each curve:

{{ result_chart(id="curvas-das-potencias", title="Curves of the powers of x", description="Interactive figure with the curve of x raised to n, for n from 1 to 4. With an even exponent, the curve stays above the axis on both sides. With an odd exponent, the negative side goes down.") }}

There are two things to notice. The first is the left side. With an even exponent, the minus signs cancel in pairs and the output is positive: \\((-2)^4 = 16\\). With an odd exponent, one is left over: \\((-2)^3 = -8\\).

The second is the stretch between 0 and 1. There, squaring *shrinks* the number: \\(0.5^2 = 0.25\\), which is half of a half. Above 1 the opposite happens, and the number grows. What holds at any size is the proportion: doubling the number multiplies the square by 4. That is why the squared error from the previous lesson gives more weight to large errors.

## Two rules that come from counting

You don't have to memorize the rules of powers. Just write the multiplications out and count. Multiplying two powers with the same base joins the two rows:

\\[
2^3 \\cdot 2^2 = (2 \\cdot 2 \\cdot 2) \\cdot (2 \\cdot 2) = 2^5
\\]

The exponents add up: \\(x^a \\cdot x^b = x^{a+b}\\). A power of a power, on the other hand, repeats the whole row:

\\[
(2^3)^2 = (2 \\cdot 2 \\cdot 2) \\cdot (2 \\cdot 2 \\cdot 2) = 2^6
\\]

Here the exponents multiply: \\((x^a)^b = x^{a \\cdot b}\\).

## Zero and negative exponents

"Multiply 2 by itself zero times" doesn't mean much. But look at the sequence below. With each step to the right, the exponent drops by 1 and the result is divided by 2:

| Power | \\(2^3\\) | \\(2^2\\) | \\(2^1\\) | \\(2^0\\) | \\(2^{-1}\\) | \\(2^{-2}\\) |
|---|---|---|---|---|---|---|
| Value | 8 | 4 | 2 | 1 | \\(\\frac{1}{2}\\) | \\(\\frac{1}{4}\\) |

For the pattern to continue, \\(2^0\\) has to be 1, and negative exponents have to be fractions. The general rule, for any base other than zero:

\\[
x^0 = 1 \\qquad\\qquad x^{-n} = \\frac{1}{x^n}
\\]

The minus sign in the exponent doesn't make the number negative. It tells you to divide instead of multiply. That is how you read a learning rate (the size of a training step, which lesson 10 covers) of \\(10^{-3}\\): \\(1/10^3 = 1/1000 = 0.001\\).

# The root undoes the square

A square bedroom has 9 m². How long is each wall? Now you know the area and want the side, which is the number that gives 9 when squared. It is 3, and this is written

\\[
\\sqrt{9} = 3
\\]

One machine squares, and the other undoes it, as long as the starting number is not negative. Two functions like these are called **inverses**.

There is one detail. Both \\(3^2\\) and \\((-3)^2\\) give 9. If the root returned both, it would not be a function, because the input 9 would have two outputs. The convention is that \\(\\sqrt{x}\\) always returns the one that is **not negative**. The equation \\(x^2 = 9\\), however, has two solutions, 3 and −3, and you have to remember the second one on your own.

Roots of negative numbers stay out of this course: none of the numbers we use here gives −9 when multiplied by itself. The domain of the root is zero and the positive numbers.

Almost no root is a round number, but you can estimate one by closing in on it. Since \\(7^2 = 49\\) and \\(8^2 = 64\\), the root of 50 is between 7 and 8, very close to 7. The calculator says 7.07.

The root can also be written as a power. If the rule of multiplying exponents holds, \\((x^{1/2})^2 = x^{1} = x\\). The number that gives \\(x\\) when squared is the root, so \\(x^{1/2} = \\sqrt{x}\\), for \\(x\\) greater than or equal to zero. Some papers use this form.

In the previous lesson, the mean squared error of the rents came to 10,833 in a meaningless unit, squared dollars. The root brings the number back to dollars:

\\[
\\sqrt{10{,}833} \\approx 104
\\]

This has a name too: **RMSE** (_root mean squared error_). When a paper reports RMSE instead of MSE, this is usually the reason: to keep the error in the same unit as what is being predicted.

# Parabolas

You sell popcorn. At $0, everyone wants it and you earn nothing. At $10, nobody buys it and you earn nothing either. At some price in between, the till gets fullest.

Suppose that, at a price of \\(p\\) dollars, \\(100 - 10p\\) customers show up. The money coming in is price times customers:

\\[
R(p) = p \\cdot (100 - 10p) = 100p - 10p^2
\\]

| Price ($) | 0 | 2 | 4 | 5 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|---|
| Customers | 100 | 80 | 60 | 50 | 40 | 20 | 0 |
| Money ($) | 0 | 160 | 240 | 250 | 240 | 160 | 0 |

The best price is $5, and the table is symmetric around it. Every function of the form \\(ax^2 + bx + c\\), where \\(a\\), \\(b\\) and \\(c\\) are numbers and \\(a\\) is not zero, has this shape, called a **parabola**. It has a turning point, the **vertex**.

There is a way to write the parabola that shows the vertex with no calculation:

\\[
f(x) = a(x - h)^2 + k
\\]

Here \\(a\\) is a number, not the name of a function. So \\(a(x - h)^2\\) means \\(a \\cdot (x - h)^2\\).

The vertex is the point \\((h, k)\\). You can see why: the square is never negative, and it is zero only when \\(x = h\\). At that point the output is \\(k\\), and at any other you add something (if \\(a\\) is positive) or subtract something (if it is negative). Play with all three:

{{ result_chart(id="parabola", title="What each number does to the parabola", description="Interactive figure with controls for a, h and k. The vertex is at the point (h, k). With a positive the parabola opens up, with a negative it opens down, and the larger the size of a, the narrower it gets.") }}

In this form, the popcorn is \\(R(p) = -10(p - 5)^2 + 250\\). The −10 is the number that already multiplied \\(p^2\\). The 5 and the 250 come from the table: the till is at zero at prices 0 and 10, the symmetry puts the vertex halfway, at 5, and there $250 comes in. The \\(a\\) is negative, so the parabola opens down and the vertex is the highest point: a price of $5, and $250 in the till.

## The square of a sum

To check that the two popcorn formulas are the same, you need to expand \\((p - 5)^2\\), and many people slip at this point. A square is a multiplication, here \\(p - 5\\) times the number \\(p - 5\\). Having \\(p - 5\\) copies of a number is having \\(p\\) copies and taking 5 away. So split it into two calculations, and then expand each one:

\\[
\\begin{aligned}
(p - 5)^2 &= (p - 5) \\cdot (p - 5) \\\\
          &= p \\cdot (p - 5) - 5 \\cdot (p - 5) \\\\
          &= p \\cdot p - 5 \\cdot p - 5 \\cdot p + 25 \\\\
          &= p^2 - 10p + 25
\\end{aligned}
\\]

The \\(+25\\) came from \\(-5 \\cdot (-5)\\), where minus times minus is plus. The middle term, \\(-10p\\), is the one people tend to forget. Now multiply by −10 and add 250:

\\[
-10 \\cdot (p^2 - 10p + 25) + 250 = -10p^2 + 100p - 250 + 250 = 100p - 10p^2
\\]

It is the formula we started with. In general, \\((a + b)^2 = a^2 + 2ab + b^2\\).

## The loss is a valley

Go back to the six apartments of lesson 2. Keep the intercept fixed at 460, vary only the slope \\(w\\) and write down the MSE of each attempt. What you get is a function whose input is the **parameter** and whose output is the error:

{{ result_chart(id="vale", title="The error as a function of the slope", description="Interactive figure: the mean squared error of the rents for each value of the slope w, with the intercept fixed at 460. The curve is a parabola with its lowest point at w equal to 28, where the error is 7,167.") }}

It is a parabola that opens up, with the bottom at \\(w = 28\\). This makes sense: each error is \\(y - (wx + 460)\\), a line in \\(w\\), and the square of a line that isn't flat is a parabola. The average of several parabolas that open up is also a parabola that opens up.

Notice how the roles changed. While the model is in use, \\(x\\) varies and \\(w\\) stays put. During training, the data stay put and \\(w\\) is what varies. To train is to go down to the bottom of this valley. Here there is only one valley and you can see the bottom. In a neural network there are millions of parameters and the terrain is not a parabola, but the idea of going down remains.

# Absolute value

A point at kilometer 3 of the road and another at kilometer 10 are 7 km apart, no matter which one you start from. Distance has no sign. The **absolute value** throws the sign away:

\\[
|7| = 7 \\qquad\\qquad |-7| = 7
\\]

To write this as a function, we need to separate two cases:

\\[
|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}
\\]

The sign \\(\\geq\\) reads "greater than or equal to", and \\(\\leq\\), which shows up soon, "less than or equal to". The brace means "use the row whose condition is true", like an `if` and an `else`. The second row looks alarming, since \\(-x\\) seems negative. But it is only used when \\(x\\) is already negative, and minus a negative is positive: \\(-(-7) = 7\\).

The graph is a V: two straight pieces that meet at zero in a corner.

With the absolute value you can measure the error without squaring. The mean of the \\(|y - \\hat{y}|\\) is the **MAE** (_mean absolute error_), mentioned in the previous lesson. For the line \\(30x + 400\\), the errors were 0, −100, 50, −100, 50 and −200:

\\[
\\frac{0 + 100 + 50 + 100 + 50 + 200}{6} = \\frac{500}{6} \\approx 83
\\]

The RMSE of the same line was 104. It is higher because the square gave more weight to the apartment that was off by 200. If your data contain a few absurd values that you don't want to dominate the result, the MAE suffers less from them.

# Functions with a corner

Your phone plan includes 10 GB. Up to that point, you pay nothing extra. After it, each additional GB costs $5. How much is the overage?

| GB used | 4 | 8 | 10 | 11 | 14 |
|---|---|---|---|---|---|
| GB beyond the plan | 0 | 0 | 0 | 1 | 4 |
| Overage ($) | 0 | 0 | 0 | 5 | 20 |

Someone who used 4 GB doesn't get money back for the 6 left over. The calculation \\(x - 10\\) would give −6, and the carrier replaces it with zero. This is written with the maximum, which returns the largest of the numbers in parentheses:

\\[
e(x) = 5 \\cdot \\max(0,\\; x - 10)
\\]

With 4 GB, \\(\\max(0, -6) = 0\\). With 14 GB, \\(\\max(0, 4) = 4\\), and \\(5 \\cdot 4 = 20\\).

The "replace negatives with zero" part is one of the most used functions in deep learning. It is called **ReLU** (_rectified linear unit_):

\\[
\\text{ReLU}(x) = \\max(0, x) = \\begin{cases} x & \\text{if } x > 0 \\\\ 0 & \\text{if } x \\leq 0 \\end{cases}
\\]

If a positive number goes in, it comes out the same. If a negative one goes in, zero comes out. There is nothing more to it.

## The neuron, now complete

In the previous lesson, half of the neuron was missing. The first half calculates \\(wx + b\\), and the second passes the result through a function that is not a line. With ReLU:

\\[
h(x) = \\max(0,\\; wx + b)
\\]

{{ lesson_video(name="relu-fold-en", title="Animation: ReLU folds the negative part of two lines, and the sum of the two forms a shape with corners", caption="ReLU flattens the negative part of each line. Adding the two results gives a shape that no line can make.") }}

The corner is where \\(wx + b = 0\\). The phone overage is one of these neurons, with \\(w = 1\\) and \\(b = -10\\), followed by a multiplication by 5.

## Why the corner is necessary

Stack two layers *without* ReLU. The first does \\(f(x) = 3x + 1\\) and the second does \\(g(x) = 2x + 4\\):

\\[
g(f(x)) = 2 \\cdot (3x + 1) + 4 = 6x + 2 + 4 = 6x + 6
\\]

The result is another line. You can stack a hundred layers like this, and the whole network will still be a single line, which one layer could already do. All that depth was for nothing.

With ReLU in between, the composition stops being a line. And by adding neurons, each with its corner in a different place, you can build shapes. In the sum, each neuron is multiplied by a number, like the 5 in the phone overage. If that number is negative, the neuron pulls the sum down. Build a shape here:

{{ result_chart(id="dobras", title="Adding two ReLU neurons", description="Interactive figure: two ReLU neurons, each with an adjustable corner position and multiplier, and their sum. With corners at −2 and 1 and multipliers 1 and −2, the sum stays at zero, rises to 3 and then goes down.") }}

Each neuron adds a fold. With two you can make a peak. With many, the folds get small and close together, and the whole thing imitates a curve, like a circle drawn with many sides. That is how a network with ReLU can approximate relationships that are not lines.

# Where people stumble

The most common mistake is writing \\((a + b)^2 = a^2 + b^2\\). Test it with numbers: \\((1 + 2)^2 = 9\\), while \\(1^2 + 2^2 = 5\\). The \\(2ab\\) is missing, and here it is 4. The same happens with the root: \\(\\sqrt{9 + 16} = \\sqrt{25} = 5\\), and not \\(3 + 4 = 7\\).

The second is reading \\(-x^2\\) as \\((-x)^2\\). In the first, the square acts only on the \\(x\\), and the minus comes in afterwards. With \\(x = 3\\), one gives −9 and the other gives 9.

The third is thinking that \\(\\sqrt{x^2}\\) is always \\(x\\). With \\(x = -3\\), the square is 9 and the root is 3. The sign was lost along the way, so the correct version is \\(\\sqrt{x^2} = |x|\\).

The last is confusing "positive \\(h\\)" with "the parabola moves to the left" because of the minus sign in \\((x - h)^2\\). In \\((x - 5)^2\\), the vertex is at \\(+5\\), because 5 is what makes the parenthesis zero. In \\((x + 5)^2\\), it is at −5.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(x^n\\) | \\(x\\) multiplied by itself, with \\(n\\) factors |
| \\(x^0\\) and \\(x^{-n}\\) | 1 and \\(1/x^n\\) (with \\(x\\) other than 0) |
| \\(\\sqrt{x}\\) or \\(x^{1/2}\\) | the non-negative number that gives \\(x\\) when squared |
| RMSE | root of the MSE, in the unit of the output |
| \\(a(x - h)^2 + k\\) | parabola with vertex at \\((h, k)\\) |
| \\(\\lvert x \\rvert\\) | \\(x\\) without the sign |
| MAE | mean of the \\(\\lvert y - \\hat{y} \\rvert\\) |
| \\(\\max(0, x)\\) or ReLU | replaces negatives with zero and leaves the rest alone |

# Exercises

**1.** Calculate: a) \\(3^4\\), b) \\((-2)^5\\), c) \\(5^0\\), d) \\(10^{-4}\\), e) \\(4^{1/2}\\).

{% solution() %}
a) \\(3 \\cdot 3 \\cdot 3 \\cdot 3 = 81\\)  
b) \\(-32\\). There are five negative factors, an odd number, so the sign stays.  
c) \\(1\\)  
d) \\(1/10^4 = 1/10{,}000 = 0.0001\\)  
e) \\(\\sqrt{4} = 2\\)
{% end %}

**2.** A 30 cm pizza (diameter) costs $45. At the same price per area, how much should a 45 cm one cost?

{% solution() %}
The radii are 15 and 22.5 cm. The second is \\(22.5 / 15 = 1.5\\) times the first, so the area is \\(1.5^2 = 2.25\\) times as large. The \\(\\pi\\) appears in both areas and cancels in the division.

\\[
45 \\cdot 2.25 = 101.25
\\]

It should cost $101.25. If it costs less, the large one pays off.
{% end %}

**3.** Without a calculator, say which integers \\(\\sqrt{30}\\) lies between. Then solve \\(x^2 = 49\\).

{% solution() %}
Since \\(5^2 = 25\\) and \\(6^2 = 36\\), the root of 30 is between 5 and 6 (it is about 5.48).

The equation \\(x^2 = 49\\) has two solutions, \\(x = 7\\) and \\(x = -7\\). The symbol \\(\\sqrt{49}\\), on its own, is only 7.
{% end %}

**4.** Expand \\((x + 3)^2\\) and check the result with \\(x = 2\\).

{% solution() %}
\\[
(x + 3)^2 = x \\cdot x + 3 \\cdot x + 3 \\cdot x + 9 = x^2 + 6x + 9
\\]

With \\(x = 2\\), the left side is \\(5^2 = 25\\) and the right side is \\(4 + 12 + 9 = 25\\).
{% end %}

**5.** What is the vertex of \\(f(x) = 2(x + 1)^2 - 8\\)? Is it the highest or the lowest point? For which values of \\(x\\) is the output zero?

{% solution() %}
Since \\(x + 1 = x - (-1)\\), we have \\(h = -1\\) and \\(k = -8\\). The vertex is \\((-1, -8)\\). The \\(a = 2\\) is positive, the parabola opens up and the vertex is the lowest point.

\\[
\\begin{aligned}
2(x + 1)^2 - 8 &= 0 \\\\
2(x + 1)^2 &= 8 && \\text{added 8 to each side} \\\\
(x + 1)^2 &= 4 && \\text{divided each side by 2} \\\\
x + 1 &= 2 \\;\\text{ or }\\; x + 1 = -2 && \\text{two numbers give 4 when squared}
\\end{aligned}
\\]

So \\(x = 1\\) or \\(x = -3\\). Both are at the same distance from the vertex, which is at −1.
{% end %}

**6.** A model made the errors 1, −1, 2 and −10. Calculate the MAE and the RMSE. Then replace the −10 with −2 and calculate again. Which measure changed more?

{% solution() %}
With the −10:

\\[
\\begin{aligned}
\\text{MAE} &= \\frac{1 + 1 + 2 + 10}{4} = \\frac{14}{4} = 3.5 \\\\[4pt]
\\text{RMSE} &= \\sqrt{\\frac{1 + 1 + 4 + 100}{4}} = \\sqrt{26.5} \\approx 5.15
\\end{aligned}
\\]

With the −2:

\\[
\\begin{aligned}
\\text{MAE} &= \\frac{1 + 1 + 2 + 2}{4} = 1.5 \\\\[4pt]
\\text{RMSE} &= \\sqrt{\\frac{1 + 1 + 4 + 4}{4}} = \\sqrt{2.5} \\approx 1.58
\\end{aligned}
\\]

The RMSE dropped more. A single large error accounted for 100 of the 106 in the sum of squares.
{% end %}

**7.** A neuron calculates \\(h(x) = \\max(0,\\; 2x - 6)\\). What are \\(h(1)\\), \\(h(3)\\) and \\(h(5)\\)? Where is the corner?

{% solution() %}
\\[
\\begin{aligned}
h(1) &= \\max(0, -4) = 0 \\\\
h(3) &= \\max(0, 0) = 0 \\\\
h(5) &= \\max(0, 4) = 4
\\end{aligned}
\\]

The corner is where \\(2x - 6 = 0\\), that is, at \\(x = 3\\).
{% end %}

**8.** Show that \\(\\text{ReLU}(x) + \\text{ReLU}(-x) = |x|\\). Test it first with \\(x = 4\\) and \\(x = -4\\).

{% solution() %}
With 4: \\(\\text{ReLU}(4) + \\text{ReLU}(-4) = 4 + 0 = 4\\). With −4: \\(\\text{ReLU}(-4) + \\text{ReLU}(4) = 0 + 4 = 4\\). In both cases the absolute value came out.

For any number, separate the cases:

- If \\(x \\geq 0\\), the first ReLU returns \\(x\\) and the second returns 0. The sum is \\(x\\).
- If \\(x < 0\\), the first returns 0 and the second returns \\(-x\\), which is positive. The sum is \\(-x\\).

This is the definition of \\(|x|\\), row by row. Two ReLU neurons, one with \\(w = 1\\) and the other with \\(w = -1\\), both with \\(b = 0\\), compute the exact absolute value.
{% end %}
