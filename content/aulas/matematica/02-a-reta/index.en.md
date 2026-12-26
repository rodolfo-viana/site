+++
title = "The straight line"
description = "Slope and intercept explained with a taxi, a phone battery and rent: how to find the line through two points, how to measure the error of a line and why this is already an ML model"
date = "2026-12-22"
weight = 2
slug = "a-reta"

[taxonomies]
tags = ["mathematics", "functions"]

[extra]
d3 = true
chart_script = "lesson-lines"
math = true
toc = true
+++

# The taxi meter

You get into a taxi and, before the car moves a single meter, the display already shows $6. That is the base fare. From then on, each kilometer adds $3 (the numbers are made up, to keep the arithmetic simple). So the price has two pieces: a fixed one, which you pay just for getting in, and one that grows with the distance.

{{ result_chart(id="taxi", title="Price of a taxi ride in blocks", description="Interactive figure: a fixed block of $6 plus one block of $3 for each kilometer. With 4 km, the price is 3 times 4 plus 6, which equals $18.") }}

Writing this as a function of the distance \\(x\\), in kilometers:

\\[
c(x) = 3x + 6
\\]

A 4 km ride costs \\(c(4) = 3 \\cdot 4 + 6 = 12 + 6 = 18\\) dollars. Now make the table and look closely at the last row:

| Distance (km) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Price ($) | 6 | 9 | 12 | 15 | 18 |
| How much it went up | | +3 | +3 | +3 | +3 |

The price goes up by the same amount with each kilometer. Going from the first to the second costs the same as going from the hundredth to the hundred and first. When this happens, the points on the graph line up, and the figure that passes through them is a **straight line**:

{{ result_chart(id="corrida", title="The points of the taxi table and the line", description="Graph with the five pairs from the table: 0 km and $6, 1 km and $9, 2 km and $12, 3 km and $15, 4 km and $18. All of them fall on the same line, which crosses the vertical axis at $6.") }}

Every line that is not vertical can be written with two numbers:

\\[
f(x) = wx + b
\\]

Two letters side by side also mean multiplication: \\(wx\\) is \\(w \\cdot x\\). The \\(w\\) is the **slope**: how much the output changes when the input increases by 1. The \\(b\\) is the **intercept**: the output when the input is zero. For the taxi, \\(w = 3\\) and \\(b = 6\\). At school you probably saw \\(mx + b\\) or \\(ax + b\\). It is the same thing, and I use \\(w\\) and \\(b\\) because those are the letters you will find in ML papers.

# The slope

Imagine that you don't know the fare, but you have two receipts. A 2 km ride cost $12, and a 7 km ride cost $27. You can work out the price per kilometer.

The second ride was 5 km longer (\\(7 - 2\\)) and cost $15 more (\\(27 - 12\\)). If 5 km cost $15, each one costs \\(15 \\div 5 = 3\\) dollars. The base fare didn't even enter the calculation: it was in both receipts and disappeared in the subtraction.

That was all, and it is the formula for the slope. Mathematics uses the Greek letter \\(\\Delta\\) (delta) for "how much it changed". So \\(\\Delta x\\) is the change in the input, and \\(\\Delta y\\) is the change in the output. There is no multiplication here: \\(\\Delta x\\) is a single symbol made of two letters.

\\[
w = \\frac{\\Delta y}{\\Delta x} = \\frac{y\_2 - y\_1}{x\_2 - x\_1}
\\]

In the formula, \\((x\_1, y\_1)\\) is the first point and \\((x\_2, y\_2)\\) is the second. The small numbers below are labels, not calculations. With the receipts:

\\[
w = \\frac{27 - 12}{7 - 2} = \\frac{15}{5} = 3
\\]

Drag the two points and follow the division:

{{ result_chart(id="inclinacao", title="Slope of the line through two points", description="Interactive figure with two points that can be dragged. With A at (2, 3) and B at (6, 5), the change in x is 4, the change in y is 2 and the slope is 0.5.") }}

Before moving on, try to get a line that goes down, a flat line and a vertical line. On the vertical line, \\(\\Delta x = 0\\), and we would have to divide by zero. That is why it has no slope. It is not a function either: the same input would have infinitely many outputs.

## Any stretch will do

On a line, you can choose any two points. A short step goes up a little, and a long one goes up a lot, but the division gives the same result:

{{ lesson_video(name="slope-triangles-en", title="Animation: steps of different sizes and in different places on the same line have the same slope", caption="The step changes place and size. The rise divided by the run is still 0.5.") }}

This only holds for lines. On a curve, the answer depends on the stretch you look at, and dealing with that is the job of the derivative, which appears in the next module. When you get there, you will use this same division.

## The sign and the unit

When you see a slope, look at the sign first:

| Situation | Input | Output | Slope |
|---|---|---|---|
| Taxi ride | km | price | 3 dollars per km (goes up) |
| Battery off the charger | hours | charge | −10 percentage points per hour (goes down) |
| Unlimited phone plan | GB used | monthly bill | 0 dollars per GB (does not change) |

If the input increases and the output does too, the slope is positive. If the output decreases, it is negative. If the output doesn't care about the input, it is zero.

Then look at the unit. A slope is always "so much of the output **per** so much of the input": dollars per kilometer, dollars per GB. The speed of a car is a slope, in kilometers per hour. The "8% downgrade" sign on the road is too: the road drops 8 meters for every 100 meters horizontally, a slope of −0.08.

# The intercept

The \\(b\\) is the starting value, the output when \\(x = 0\\). It is easy to check, because the term with \\(w\\) disappears:

\\[
f(0) = w \\cdot 0 + b = b
\\]

On the graph, it is the height at which the line crosses the vertical axis. For the taxi, it is the base fare. For the scale in the previous lesson, \\(b\\) was zero, since nobody pays for an empty bag.

Use the two controls below, one at a time. The pink step moves 1 to the right, so its height is \\(w\\) itself.

{{ result_chart(id="botoes", title="What the slope and the intercept do to the line", description="Interactive figure with one control for the slope w and another for the intercept b. Changing w rotates the line around the point where it crosses the vertical axis. Changing b moves the whole line up or down.") }}

Changing \\(w\\) rotates the line around the point \\((0, b)\\). Changing \\(b\\) moves the whole line up or down, without rotating it. With these two movements you can reach any line that is not vertical.

# Finding the missing number

You have $30 in your pocket. How far can you go by taxi? The question now comes the other way around: the output is known, and the input is missing. In symbols, we want the \\(x\\) that makes

\\[
3x + 6 = 30
\\]

This is an **equation**, and the missing number is the **unknown**. Think of a balance scale with two pans in equilibrium. If you take the same weight off both sides, it stays balanced. An equality works the same way: you can add, subtract, multiply or divide, as long as you do the same on both sides (and don't divide by zero). The plan is to keep clearing things away until \\(x\\) is alone:

\\[
\\begin{aligned}
3x + 6 &= 30 \\\\
3x + 6 - 6 &= 30 - 6 && \\text{took 6 from each side} \\\\
3x &= 24 \\\\
x &= 8 && \\text{divided each side by 3}
\\end{aligned}
\\]

You can go 8 km. Check it by putting 8 in place of \\(x\\): \\(3 \\cdot 8 + 6 = 30\\). This check takes five seconds and catches almost every mistake.

Sometimes the unknown appears on both sides. One shop rents bicycles for $5 an hour. The one next door charges $3 an hour, plus a fixed $8. After how many hours do both charge the same?

\\[
\\begin{aligned}
5x &= 3x + 8 \\\\
5x - 3x &= 3x - 3x + 8 && \\text{took } 3x \\text{ from each side} \\\\
2x &= 8 \\\\
x &= 4 && \\text{divided each side by 2}
\\end{aligned}
\\]

The \\(5x - 3x\\) became \\(2x\\) because five identical packages minus three of them are two packages, whatever is inside. After 4 hours, both charge $20.

# From two points to the formula

At 14:00 your phone had 80% battery. At 17:00 it had 50%. If you keep using it in the same way, at what time does it die?

Let's take it in parts. The input \\(x\\) will be the number of hours **since 14:00**, so that it starts from zero. The two points are \\((0, 80)\\) and \\((3, 50)\\).

**Step 1: the slope.** The charge fell from 80% to 50%, that is, 30 percentage points in 3 hours.

\\[
w = \\frac{50 - 80}{3 - 0} = \\frac{-30}{3} = -10
\\]

That is 10 percentage points less per hour.

**Step 2: the intercept.** At \\(x = 0\\) the charge was 80, so \\(b = 80\\).

**Step 3: the formula.**

\\[
f(x) = -10x + 80
\\]

**Step 4: the question.** The phone dies when the charge reaches zero, that is, when \\(f(x) = 0\\). It is an equation, and the unknown is \\(x\\):

\\[
\\begin{aligned}
-10x + 80 &= 0 \\\\
-10x + 10x + 80 &= 0 + 10x && \\text{added } 10x \\text{ to each side} \\\\
80 &= 10x \\\\
8 &= x && \\text{divided each side by 10}
\\end{aligned}
\\]

Eight hours after 14:00 is 22:00.

Be a little suspicious of this result. The calculation is right, but it *assumes* that the battery keeps falling at the same rate. If you open a game at 19:00, the line no longer holds. Using the line beyond the data you measured is called **extrapolating**, and ML models make many mistakes in that region.

## When neither point is at zero

Another ride app charged $19 for 4 km and $34 for 10 km. The slope comes out as before:

\\[
w = \\frac{34 - 19}{10 - 4} = \\frac{15}{6} = 2.5
\\]

This time you can't read \\(b\\) directly. But the line has to pass through the point \\((4, 19)\\), that is, with \\(x = 4\\) the output must be 19. Put that into the formula and a single unknown is left:

\\[
\\begin{aligned}
19 &= 2.5 \\cdot 4 + b \\\\
19 &= 10 + b \\\\
9 &= b
\\end{aligned}
\\]

Therefore, \\(f(x) = 2.5x + 9\\). The other receipt serves as a check: \\(2.5 \\cdot 10 + 9 = 34\\). It matches.

# When the points don't obey

The taxi has a fare, so the points fall exactly on the line. With measured data, that is rare. Look at six apartments in the same neighborhood (made-up data):

| Area (m²) | 30 | 40 | 50 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|
| Rent ($) | 1,300 | 1,500 | 1,950 | 2,100 | 2,550 | 2,600 |

Rent goes up with area, but not by the same measure in every case. One has a balcony, another sits above a bar. No line passes through all six points. What you can do is look for the line that misses by only a little.

For that you need to measure the error. Call the true rent \\(y\\), and what the line says \\(\\hat{y}\\) (read "y hat"). The hat is the usual way to mark a predicted value. The error at a point is the difference:

\\[
\\text{error} = y - \\hat{y}
\\]

Let's test the line \\(\\hat{y} = 30x + 400\\):

| Area | Rent \\(y\\) | Predicted \\(\\hat{y}\\) | Error | Squared error |
|---|---|---|---|---|
| 30 | 1,300 | 1,300 | 0 | 0 |
| 40 | 1,500 | 1,600 | −100 | 10,000 |
| 50 | 1,950 | 1,900 | 50 | 2,500 |
| 60 | 2,100 | 2,200 | −100 | 10,000 |
| 70 | 2,550 | 2,500 | 50 | 2,500 |
| 80 | 2,600 | 2,800 | −200 | 40,000 |

Adding the errors directly doesn't work, because the positive ones cancel the negative ones. A line that is 100 too high for one apartment and 100 too low for another would look perfect. Squaring solves this, since every square is zero or positive. As a bonus, large errors start to weigh more: an error of 200 counts as 40,000, four times as much as an error of 100. Dropping the sign would also work, and that measure exists (it is called MAE). One reason the square is more common is that it makes the derivative easier, as you will see in the next module.

The mean of the last column (add everything and divide by how many there are) sums up the performance of the line in one number:

\\[
\\frac{0 + 10{,}000 + 2{,}500 + 10{,}000 + 2{,}500 + 40{,}000}{6} = \\frac{65{,}000}{6} \\approx 10{,}833
\\]

The sign \\(\\approx\\) means "approximately equal to". This number is called the **mean squared error**, or MSE. The smaller it is, the better the line. The unit is odd, dollars squared. The square root, a topic of the next lesson, undoes the square and gives a typical error of about $104.

Now it is your turn to try to beat 10,833:

{{ result_chart(id="ajuste", title="Fitting a line to the rents", description="Interactive figure: six apartments and a line with adjustable slope and intercept. The dashed lines show the errors. The best line has slope 28 and intercept 460, with a mean of squared errors equal to 7,167.") }}

If you really played with it, you have just trained a model by hand. You moved a parameter, saw whether the error dropped, kept or undid the change and repeated. The best possible line is \\(\\hat{y} = 28x + 460\\), with an MSE of approximately 7,167 (a typical error of about $85). No other line gets below that with these six apartments. A seventh could change the best line. In this course you will learn to find it without trial and error.

# The line in ML

What you have just fitted has a name: **linear regression**. The roles are the same as in the previous lesson. The input \\(x\\) is the area, the output is the predicted rent and the parameters are \\(\\theta = (w, b)\\). In ML, \\(w\\) is called the **weight** and \\(b\\) the **bias**. The measure of error is the **loss**.

Rent depends on more than area. With the number of bedrooms as a second input, all you need is a second weight:

\\[
\\hat{y} = w\_1 x\_1 + w\_2 x\_2 + b
\\]

Suppose \\(w\_1 = 25\\) dollars per square meter, \\(w\_2 = 300\\) dollars per bedroom and \\(b = 200\\). A 60 m² apartment with 2 bedrooms comes to

\\[
\\hat{y} = 25 \\cdot 60 + 300 \\cdot 2 + 200 = 1{,}500 + 600 + 200 = 2{,}300
\\]

Each weight says how much the prediction changes when that input increases by 1 and the others stay put. It is the slope again, one for each input.

This calculation (multiply each input by a weight, add everything up, add a bias) is also the first half of what an artificial neuron does. The second half is passing the result through a function that is not a line, a topic for the next lessons. A neural network layer does this calculation many times in parallel, with different weights.

{% note(header="A matter of vocabulary") %}
In linear algebra, a "linear function" is only one in which \\(b = 0\\), like the scale. With \\(b\\) different from zero, the exact name is **affine function**. In ML almost everyone calls both "linear", and PyTorch's `Linear` layer includes the bias by default.
{% end %}

# Where people stumble

Turning the fraction upside down is the most common mistake. The slope is the change in the output divided by the change in the input. The unit helps you check: if you wanted dollars per kilometer, the dollars go on top.

Another mistake is mixing up the order of the points, with \\(y\_2 - y\_1\\) on top and \\(x\_1 - x\_2\\) below. The result comes out with the wrong sign. You can start with either point, as long as it is the same one above and below.

The third fools even experienced people: reading the intercept at the edge of the graph. The horizontal axis of the rent graph starts at 20, not at 0. The height of the line at the left edge is \\(f(20)\\), not \\(b\\).

Finally, not every intercept makes sense in the real world. On the best line, an apartment of 0 m² would cost $460 a month. The 460 is there so that the line passes close to the points between 30 and 80 m², and only in that range does it deserve any trust.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(f(x) = wx + b\\) | a line |
| \\(w\\), slope or weight | how much the output changes when the input increases by 1 |
| \\(b\\), intercept or bias | the output when the input is 0 |
| \\(\\Delta y / \\Delta x\\) | change in the output divided by change in the input |
| \\(\\hat{y}\\) | value predicted by the function |
| mean squared error (MSE) | mean of \\((y - \\hat{y})^2\\) over all the points |
| extrapolating | using the function outside the range of the data |

# Exercises

**1.** A gym charges a $90 enrollment fee and $70 a month. Write the total paid after \\(x\\) months. How much will you have spent in 6 months? What are the slope and the intercept, with their units?

{% solution() %}
The enrollment fee is the starting value, and each month adds 70:

\\[
f(x) = 70x + 90
\\]

In 6 months, \\(f(6) = 70 \\cdot 6 + 90 = 420 + 90 = 510\\) dollars. The slope is 70 dollars per month, and the intercept is 90 dollars.
{% end %}

**2.** Calculate the slope of the line through each pair of points and say whether it goes up, goes down or is flat.

a) \\((1, 4)\\) and \\((5, 12)\\)  
b) \\((2, 7)\\) and \\((6, -1)\\)  
c) \\((3, 5)\\) and \\((9, 5)\\)

{% solution() %}
\\[
\\begin{aligned}
\\text{a)}\\quad w &= \\frac{12 - 4}{5 - 1} = \\frac{8}{4} = 2 && \\text{goes up} \\\\[4pt]
\\text{b)}\\quad w &= \\frac{-1 - 7}{6 - 2} = \\frac{-8}{4} = -2 && \\text{goes down} \\\\[4pt]
\\text{c)}\\quad w &= \\frac{5 - 5}{9 - 3} = \\frac{0}{6} = 0 && \\text{flat}
\\end{aligned}
\\]
{% end %}

**3.** Write the formula of the line in item (a) of exercise 2 and calculate \\(f(10)\\).

{% solution() %}
We already have \\(w = 2\\). The line passes through \\((1, 4)\\), so

\\[
\\begin{aligned}
4 &= 2 \\cdot 1 + b \\\\
2 &= b
\\end{aligned}
\\]

The line is \\(f(x) = 2x + 2\\). Checking with the other point, \\(f(5) = 2 \\cdot 5 + 2 = 12\\). And \\(f(10) = 2 \\cdot 10 + 2 = 22\\).
{% end %}

**4.** A 20 cm candle is 14 cm tall after burning for 3 hours. Assuming it always burns at the same rate, when does it run out?

{% solution() %}
The points are \\((0, 20)\\) and \\((3, 14)\\).

\\[
w = \\frac{14 - 20}{3 - 0} = \\frac{-6}{3} = -2
\\]

The candle loses 2 cm per hour, and \\(f(x) = -2x + 20\\). It runs out when \\(f(x) = 0\\):

\\[
\\begin{aligned}
-2x + 20 &= 0 \\\\
20 &= 2x && \\text{added } 2x \\text{ to each side} \\\\
10 &= x && \\text{divided each side by 2}
\\end{aligned}
\\]

It lasts 10 hours in total, that is, 7 more after the second measurement.
{% end %}

**5.** App A charges \\(3x + 6\\) dollars for \\(x\\) kilometers. App B charges \\(2x + 10\\). For what distance do they cost the same? Which is the better deal for a 2 km ride? And for a 10 km ride?

{% solution() %}
They cost the same when the two outputs are equal:

\\[
\\begin{aligned}
3x + 6 &= 2x + 10 \\\\
x + 6 &= 10 && \\text{subtracted } 2x \\text{ from both sides} \\\\
x &= 4 && \\text{subtracted 6 from both sides}
\\end{aligned}
\\]

At 4 km both charge $18. At 2 km, A costs 12 and B costs 14, so A is the better deal. At 10 km, A costs 36 and B costs 30, so B is. B starts out more expensive (larger intercept) and goes up more slowly (smaller slope). On the graph, the lines cross at \\((4, 18)\\).
{% end %}

**6.** Consider the points \\((1, 3)\\), \\((2, 5)\\) and \\((3, 6)\\). Calculate the mean squared error of the lines \\(\\hat{y} = 2x + 1\\) and \\(\\hat{y} = x + 3\\). Which one is better?

{% solution() %}
| \\(x\\) | \\(y\\) | \\(2x + 1\\) | error² | \\(x + 3\\) | error² |
|---|---|---|---|---|---|
| 1 | 3 | 3 | 0 | 4 | 1 |
| 2 | 5 | 5 | 0 | 5 | 0 |
| 3 | 6 | 7 | 1 | 6 | 0 |

Both have a mean squared error of \\(1/3 \\approx 0.33\\), so they tie. Each one hits two points and misses the other by 1.

There is a line better than both: \\(\\hat{y} = 1.5x + 1.67\\), with an MSE of approximately 0.06. It doesn't hit any point exactly, but it misses each of them by only a little. This is the kind of compromise that squared error favors.
{% end %}

**7.** Water freezes at 0 °C, which is 32 °F, and boils at 100 °C, which is 212 °F (at sea level). The conversion is a line. Find the formula.

{% solution() %}
The points are \\((0, 32)\\) and \\((100, 212)\\).

\\[
w = \\frac{212 - 32}{100 - 0} = \\frac{180}{100} = 1.8
\\]

At \\(x = 0\\) the output is 32, so \\(b = 32\\) and \\(f(x) = 1.8x + 32\\). It is the second machine from the previous lesson, which you now know how to build.
{% end %}

**8.** A neuron takes two inputs and calculates \\(w\_1 x\_1 + w\_2 x\_2 + b\\), with \\(w\_1 = 0.5\\), \\(w\_2 = -1\\) and \\(b = 2\\). What is the result for \\(x\_1 = 4\\) and \\(x\_2 = 3\\)? What happens to it if \\(x\_2\\) increases by 1?

{% solution() %}
\\[
0.5 \\cdot 4 + (-1) \\cdot 3 + 2 = 2 - 3 + 2 = 1
\\]

If \\(x\_2\\) goes from 3 to 4, the result drops by 1 and goes to 0, because the weight of \\(x\_2\\) is −1. You don't even need to redo the whole calculation: the weight already tells you the size and the direction of the change.
{% end %}
