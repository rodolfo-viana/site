+++
title = "Exponentials and logarithms"
description = "Growing by multiplying and undoing it, with a safe that doubles, caffeine and interest: the number e, the logarithm as a counter of multiplications, the loss −ln p and the sigmoid"
date = "2026-12-22"
weight = 4
slug = "exponencial-e-logaritmo"

[taxonomies]
tags = ["mathematics", "functions"]

[extra]
d3 = true
chart_script = "lesson-exponentials"
math = true
toc = true
+++

# Two safes

Someone offers you one of two safes, and you can only open it after 30 days. Safe A receives $100 a day. Safe B starts with $1 on the first day and, on each following day, whatever is inside doubles.

| Day | 1 | 2 | 3 | 4 | 8 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|
| Safe A ($) | 100 | 200 | 300 | 400 | 800 | 1,000 | 1,100 | 1,200 |
| Safe B ($) | 1 | 2 | 4 | 8 | 128 | 512 | 1,024 | 2,048 |

For more than a week, B looks like a joke. On day 12 it takes the lead, and from then on the comparison stops being funny. Change the number of days:

{{ result_chart(id="cofres", title="A safe that adds and a safe that doubles", description="Interactive figure: safe A gains $100 a day and safe B doubles every day, starting from $1. On day 11, A has $1,100 and B has $1,024. On day 12, B takes the lead with $2,048. On day 20, it has $524,288.") }}

On day 30, safe A has $3,000. B has $536,870,912, more than five hundred million.

A grows by **adding**, and you already know this function: it is a line with slope 100. B grows by **multiplying**. To get to day \\(d\\), the initial $1 was doubled \\(d - 1\\) times:

\\[
B(d) = 2^{d - 1}
\\]

The variable is in the exponent, hence the name **exponential function**. Don't mix it up with the powers of the previous lesson: in \\(x^2\\), the input is the base and the exponent stays put. In \\(2^x\\) it is the other way around.

# Growing by multiplying

The general form has two numbers:

\\[
f(x) = C \\cdot a^x
\\]

The \\(C\\) is the starting value, since \\(a^0 = 1\\) and therefore \\(f(0) = C\\). The \\(a\\) is the **factor**, a positive number that multiplies the output each time the input increases by 1. Compare it with the line:

| | Line \\(wx + b\\) | Exponential \\(C \\cdot a^x\\) |
|---|---|---|
| Value at \\(x = 0\\) | \\(b\\) | \\(C\\) |
| When \\(x\\) increases by 1 | **adds** \\(w\\) | **multiplies** by \\(a\\) |
| Stays constant | the difference between neighbors | the division between neighbors |

An increase of 10% a year means multiplying by 1.1 each year, because you keep the 100% you had plus another 10%. A thousand dollars become \\(1000 \\cdot 1.1^x\\) after \\(x\\) years. In the second year, the 10% also applies to what you earned in the first, so the gain increases: $100 in the first, $110 in the second, $121 in the third.

## When the factor is less than 1

You have a coffee with 100 mg of caffeine at 4 p.m. The body eliminates half of it every 5 hours, more or less (it varies a lot from person to person). At 9 p.m., 50 mg are left. At 2 a.m., 25 mg.

Multiplying by 0.5 makes things smaller, so a factor below 1 gives a decline. Each halving takes 5 hours, so \\(t/5\\) of these halvings fit into \\(t\\) hours:

\\[
c(t) = 100 \\cdot 0.5^{\\,t/5}
\\]

Check it with \\(t = 10\\): the exponent is \\(10/5 = 2\\), and \\(100 \\cdot 0.5^2 = 100 \\cdot 0.25 = 25\\). With \\(t = 3\\), the exponent is 0.6, which is not a whole number. You have already seen a case like this in lesson 3, with \\(x^{1/2}\\), which is the square root. The other fractional exponents fill in the curve between the whole numbers, and that calculation is a job for the calculator.

The drop is fast at the beginning and slow at the end, because half of a small number is smaller still. The curve gets closer and closer to zero but never touches it, since half of something positive is still positive.

A factor below 1 repeated many times vanishes quickly. Multiplying by 0.9 seems like almost nothing, but \\(0.9^{50} \\approx 0.005\\). Keep this number in mind: when we get to the chain rule, in lesson 9, it will explain why deep networks were so hard to train.

# The number e

You lend $1 at 100% interest a year. At the end of the year you receive $2. Now arrange to be paid in two payments of 50%, with the second applied to what has already been earned. The calculation becomes \\(1.5 \\cdot 1.5 = 2.25\\). With four payments of 25%, \\(1.25^4 \\approx 2.44\\).

The more times you split it, the more you receive. With \\(n\\) payments, the result is \\((1 + 1/n)^n\\):

{{ result_chart(id="juros", title="Interest of 100% a year split into payments", description="Interactive figure: the value of $1 after one year, with the interest split into n payments. With 1 payment, 2. With 12, approximately 2.613. With 365, approximately 2.715. The values approach 2.718.") }}

The gain doesn't take off. It closes in on a number:

\\[
e \\approx 2.71828
\\]

The number \\(e\\) is a constant, like \\(\\pi\\). The function \\(e^x\\) is the most used exponential in ML, also written \\(\\exp(x)\\) when the exponent is long. The reason for this preference is that its derivative is the simplest of all, which you will see in the next module. For now, treat it as an ordinary exponential with factor 2.718.

| \\(x\\) | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| \\(e^x\\) | 0.14 | 0.37 | 1 | 2.72 | 7.39 | 20.09 |

Pay attention to one property that will be used throughout lesson 6: any number can go in, even a negative one, and **the output is always positive**. A negative input only means an output below 1, because \\(e^{-2} = 1/e^2\\).

# The logarithm undoes the exponential

On which day does safe B reach $1,024? The output is known, and the exponent is missing:

\\[
2^{?} = 1024
\\]

The missing exponent is 10. The **logarithm** is the function that answers this question:

\\[
\\log\_2(1024) = 10
\\]

It is read "log base 2 of 1024". In words: how many times do I have to multiply by 2, starting from 1, to get to 1024? Ten times. The safe starts with $1 on day 1, so this happens on day 11.

Every logarithm is an exponent. If you get stuck on one, rewrite it as a power:

| Logarithm | Question | Answer |
|---|---|---|
| \\(\\log\_2(8)\\) | \\(2^? = 8\\) | 3 |
| \\(\\log\_{10}(1000)\\) | \\(10^? = 1000\\) | 3 |
| \\(\\log\_{10}(0.01)\\) | \\(10^? = 0.01\\) | −2 |
| \\(\\log\_5(1)\\) | \\(5^? = 1\\) | 0 |

The last two rows show the sign: the log of 1 is zero in any base and, with a base greater than 1, the log of a number between 0 and 1 is negative.

The domain is only the positive numbers. No exponent makes \\(2^?\\) equal zero or −8. The base has to be positive too, and different from 1: since \\(1^?\\) is always 1, the question would not have a single answer. In code, `log(0)` becomes `-inf` or an error, and this is a common cause of `nan` in the middle of training.

With base \\(e\\), the logarithm is called **natural** and written \\(\\ln\\). The two functions are inverses:

\\[
\\ln(e^x) = x \\qquad\\qquad e^{\\ln(x)} = x
\\]

{% note(header="Which base is it?") %}
In ML papers, \\(\\log\\) with no base is almost always the natural one. In Python too: `math.log`, `np.log` and `torch.log` use base \\(e\\). On your phone's calculator, the `log` key is usually base 10, and the natural one is `ln`.
{% end %}

# Multiplication becomes addition

Write the powers of 2 in a row, with the logarithms below:

{{ lesson_video(name="log-steps-en", title="Animation: multiplying 8 by 32 in the row of powers matches adding 3 and 5 in the row of exponents", caption="On top, each step multiplies by 2. Below, each step adds 1. Multiplying on top matches adding below.") }}

To calculate \\(8 \\cdot 32\\), add the exponents, \\(3 + 5 = 8\\), and read what is above the 8: it is 256. This is the rule \\(2^3 \\cdot 2^5 = 2^{3+5}\\) from the previous lesson, seen from the exponent's side. It holds for any base, because multiplying powers of the same base always adds the exponents. With base \\(e\\), for positive \\(x\\) and \\(y\\):

\\[
\\ln(x \\cdot y) = \\ln(x) + \\ln(y)
\\]

The other two rules come from the same reasoning. Division undoes multiplication, so it becomes subtraction. And a power becomes multiplication: since \\(x = e^{\\ln(x)}\\), raising it to \\(n\\) gives \\((e^{\\ln(x)})^n = e^{n \\cdot \\ln(x)}\\), the power of a power from lesson 3, and the exponent is \\(n \\cdot \\ln(x)\\). As formulas:

\\[
\\ln\\left(\\frac{x}{y}\\right) = \\ln(x) - \\ln(y) \\qquad\\qquad \\ln(x^n) = n \\cdot \\ln(x)
\\]

The last one solves what the tools of lesson 2 could not: an unknown in the exponent. How long does money growing 10% a year take to double? We want \\(1.1^x = 2\\). Applying \\(\\ln\\) to both sides keeps the equality:

\\[
\\begin{aligned}
1.1^x &= 2 \\\\
\\ln(1.1^x) &= \\ln(2) && \\text{applied ln to both sides} \\\\
x \\cdot \\ln(1.1) &= \\ln(2) && \\text{the exponent came down} \\\\
x &= \\frac{\\ln(2)}{\\ln(1.1)} \\approx \\frac{0.693}{0.0953} \\approx 7.3
\\end{aligned}
\\]

A little over 7 years. Check: \\(1.1^7 \\approx 1.95\\) and \\(1.1^8 \\approx 2.14\\).

# The logarithm as a ruler

The logarithm also lets you draw numbers of very different sizes on the same graph. Go back to the safes and change the scale of the vertical axis:

{{ result_chart(id="escala", title="The two safes on a linear and on a logarithmic scale", description="Interactive figure with the safes from day 1 to day 20. On the linear scale, safe A looks glued to zero. On the logarithmic scale, safe B becomes a line and safe A appears as a curve that gradually flattens.") }}

On the linear scale, each tick on the axis *adds* the same amount. On the logarithmic one, each tick *multiplies* by 10. Safe B becomes a line, because always rising by the same factor means always moving the same distance in the logarithm.

This changes how you read many figures in papers. If only the vertical axis is logarithmic, a line going up is exponential growth. If both axes are logarithmic, the line is a power, such as \\(x^2\\). In both cases, a small distance on paper can be an enormous difference. Look at the ticks before you look at the curves: 1, 10, 100, 1,000 at equal spacing give the scale away.

# What ML uses this for

## Products that vanish

A probability is a number from 0 to 1 that measures the chance of something happening. For now, read 0 as impossible and 1 as certain (lesson 26 corrects a detail of that). A coin comes up heads with probability 0.5. The probability of several independent things happening together is the product of the probabilities. Independent means that the outcome of one doesn't change the chances of the other, a topic for the probability module. Two coins both come up heads with probability \\(0.5 \\cdot 0.5 = 0.25\\).

A language model gives a probability to each word, taking the previous ones into account, and the probability of the whole text is their product. The words of a text are not independent, but the product still holds, because each probability already considers what came before. Lesson 24 shows why. With 400 words, each with probability 0.1, the product is \\(0.1^{400} = 10^{-400}\\). Python's `float`, which is a `float64`, can't store a number this close to zero. The smallest positive value it accepts is around \\(10^{-324}\\). The calculation returns 0, and the information is lost.

With the logarithm, the product becomes a sum:

\\[
\\ln(0.1^{400}) = 400 \\cdot \\ln(0.1) \\approx 400 \\cdot (-2.303) \\approx -921
\\]

−921 is an ordinary number that any computer can store. That is why papers talk about **log-probability**. Nothing is lost in the exchange, because the logarithm respects order: the higher probability always has the higher logarithm.

## The loss that punishes confident mistakes

The logarithm also measures error. A model looks at a photo of a cat and gives probability \\(p\\) to "cat", the correct answer. The penalty is

\\[
\\text{loss} = -\\ln(p)
\\]

The logarithm of a number between 0 and 1 is negative or zero, and the minus in front makes the loss positive or zero.

{{ result_chart(id="surpresa", title="The penalty −ln(p)", description="Interactive figure: the loss for each probability given to the correct answer. With p equal to 0.9 the loss is 0.105. With 0.5 it is 0.693. With 0.01 it is 4.605. The curve rises without limit as p approaches zero.") }}

| Probability of the correct answer | 0.99 | 0.9 | 0.5 | 0.1 | 0.01 |
|---|---|---|---|---|---|
| Loss | 0.010 | 0.105 | 0.693 | 2.303 | 4.605 |

Going from 0.9 to 0.99 barely changes the loss. Dropping from 0.1 to 0.01 costs another 2.3 points. The model that says "I'm 99% sure this is not a cat", when it is a cat, pays dearly. This loss is called **cross-entropy**, and in the next lesson you will read the full formula.

# The sigmoid

One very common case is missing. The model calculated \\(wx + b\\) and got, say, 2.3 or −15. You wanted a probability, a number between 0 and 1. The **sigmoid** does this translation, and it is made of pieces you already have:

\\[
\\sigma(x) = \\frac{1}{1 + e^{-x}}
\\]

The symbol \\(\\sigma\\) is the Greek letter sigma. Calculate \\(\\sigma(2)\\) from the inside out:

\\[
\\begin{aligned}
e^{-2} &\\approx 0.135 \\\\
1 + 0.135 &= 1.135 \\\\
\\frac{1}{1.135} &\\approx 0.88
\\end{aligned}
\\]

| \\(x\\) | −6 | −4 | −2 | 0 | 2 | 4 | 6 |
|---|---|---|---|---|---|---|---|
| \\(\\sigma(x)\\) | 0.002 | 0.018 | 0.119 | 0.5 | 0.881 | 0.982 | 0.998 |

You can understand the shape without calculating. With \\(x\\) very positive, \\(e^{-x}\\) is almost zero and what is left is \\(1/1 = 1\\). With \\(x\\) very negative, \\(e^{-x}\\) is enormous, and 1 divided by something enormous is almost zero. With \\(x = 0\\), \\(e^0 = 1\\) and the output is \\(1/2\\). It gets close to 0 and to 1 but doesn't touch them.

Combine it with the line. Suppose a model predicts whether a student passes an exam from the hours of study \\(x\\) (the numbers are made up):

\\[
p(x) = \\sigma(wx + b)
\\]

{{ result_chart(id="sigmoid", title="From the line to a probability", description="Interactive figure: probability of passing the exam by hours of study, with adjustable w and b. With w equal to 1 and b equal to −4, the probability is 0.5 at 4 hours, and the S-shaped curve rises from close to 0 to close to 1.") }}

The \\(w\\) controls how quickly "no" turns into "yes". The probability is 0.5 where \\(wx + b = 0\\), that is, at \\(x = -b/w\\), as long as \\(w\\) is not zero. With a negative \\(w\\), the curve goes down instead of up. This model is called **logistic regression**, and despite the name it is used for classification. It is also a neuron, with the sigmoid in place of ReLU.

At the ends the sigmoid is almost flat: from \\(x = 6\\) to \\(x = 10\\) the output goes from 0.998 to 0.99995. A large change in the input barely shows in the output. This gets in the way of training, and it was one of the reasons ReLU took its place in the middle layers of networks. At the end of the network, to give a yes-or-no probability, the sigmoid is still in use.

# Where people stumble

The most common mistake is inventing a rule for the log of a sum. \\(\\ln(x + y)\\) is **not** \\(\\ln(x) + \\ln(y)\\). The sum of the logs is the log of the *product*. Test it with \\(x = y = 1\\): \\(\\ln(1 + 1) \\approx 0.69\\), while \\(\\ln(1) + \\ln(1) = 0\\).

The second is calling anything that grows fast "exponential". Exponential means multiplying by the same factor at each step. The area of the pizza grows fast and is not exponential.

The third is thinking that \\(e^{-x}\\) is negative. The minus is in the exponent, and the result is the fraction \\(1/e^x\\), which is positive.

The last one happens with graphs: comparing heights on a logarithmic scale as if it were linear. A bar twice as tall may be worth a hundred times more.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(C \\cdot a^x\\) | starts at \\(C\\) and multiplies by \\(a\\) at each step |
| \\(e\\) | constant, approximately 2.718 |
| \\(e^x\\) or \\(\\exp(x)\\) | exponential with base \\(e\\), always positive |
| \\(\\log\_a(x)\\) | the exponent that takes \\(a\\) to \\(x\\), with \\(a\\) positive and different from 1 |
| \\(\\ln(x)\\) | logarithm with base \\(e\\), only for \\(x > 0\\) |
| \\(\\ln(xy) = \\ln(x) + \\ln(y)\\) | multiplication becomes addition |
| \\(-\\ln(p)\\) | small loss if \\(p\\) is close to 1, large if it is close to 0 |
| \\(\\sigma(x) = 1/(1 + e^{-x})\\) | sigmoid: takes any number to between 0 and 1 |

# Exercises

Use a calculator with the \\(e^x\\) and \\(\\ln\\) keys (your phone's, turned sideways, usually has them) or Python.

**1.** A colony has 50 bacteria and doubles every hour. Write the function and calculate the number after 6 hours.

{% solution() %}
Starting value 50 and factor 2:

\\[
f(x) = 50 \\cdot 2^x \\qquad\\qquad f(6) = 50 \\cdot 64 = 3200
\\]
{% end %}

**2.** For each table, say whether the function is a line, an exponential or neither.

| \\(x\\) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| a) | 5 | 8 | 11 | 14 |
| b) | 5 | 10 | 20 | 40 |
| c) | 1 | 2 | 5 | 10 |

{% solution() %}
a) A line. The difference between neighbors is always 3: \\(f(x) = 3x + 5\\).

b) An exponential. The division between neighbors is always 2: \\(f(x) = 5 \\cdot 2^x\\).

c) Neither. The differences are 1, 3 and 5, and the divisions are 2, 2.5 and 2. It is the parabola \\(x^2 + 1\\).
{% end %}

**3.** Calculate without a calculator: a) \\(\\log\_2(32)\\), b) \\(\\log\_{10}(0.001)\\), c) \\(\\ln(e^5)\\), d) \\(\\log\_3(1)\\).

{% solution() %}
a) 5, because \\(2^5 = 32\\)  
b) −3, because \\(10^{-3} = 0.001\\)  
c) 5, because \\(\\ln\\) undoes \\(e^x\\)  
d) 0, because \\(3^0 = 1\\)
{% end %}

**4.** An $80,000 car loses 15% of its value per year. How much is it worth after 3 years? After how many years is it worth half?

{% solution() %}
Losing 15% means keeping 85%, so the factor is 0.85:

\\[
80{,}000 \\cdot 0.85^3 = 80{,}000 \\cdot 0.614125 = 49{,}130
\\]

It is worth $49,130. For the half:

\\[
\\begin{aligned}
0.85^x &= 0.5 \\\\
x \\cdot \\ln(0.85) &= \\ln(0.5) \\\\
x &= \\frac{\\ln(0.5)}{\\ln(0.85)} \\approx \\frac{-0.693}{-0.163} \\approx 4.3
\\end{aligned}
\\]

A little over 4 years. Both logarithms are negative, and the result came out positive, as it should.
{% end %}

**5.** Knowing that \\(\\ln(2) \\approx 0.69\\) and \\(\\ln(3) \\approx 1.10\\), calculate \\(\\ln(6)\\), \\(\\ln(8)\\) and \\(\\ln(1.5)\\) using only the rules.

{% solution() %}
\\[
\\begin{aligned}
\\ln(6) &= \\ln(2 \\cdot 3) = \\ln(2) + \\ln(3) \\approx 1.79 \\\\
\\ln(8) &= \\ln(2^3) = 3 \\cdot \\ln(2) \\approx 2.07 \\\\
\\ln(1.5) &= \\ln(3/2) = \\ln(3) - \\ln(2) \\approx 0.41
\\end{aligned}
\\]

A more precise value of \\(\\ln(8)\\) is 2.08. The difference comes from rounding \\(\\ln(2)\\) before multiplying.
{% end %}

**6.** Two models analyze three photos. Model A gives the correct answer the probabilities 0.9, 0.9 and 0.01. Model B gives 0.6, 0.6 and 0.6. Calculate the mean of \\(-\\ln(p)\\) for each. Which one has the lower loss?

{% solution() %}
\\[
\\begin{aligned}
\\text{A:}\\quad & \\frac{0.105 + 0.105 + 4.605}{3} = \\frac{4.815}{3} \\approx 1.61 \\\\[4pt]
\\text{B:}\\quad & \\frac{0.511 + 0.511 + 0.511}{3} \\approx 0.51
\\end{aligned}
\\]

B has the lower loss. A was better on two photos, but it got the third one wrong with great confidence, and that mistake alone accounts for almost all of its loss.
{% end %}

**7.** Calculate \\(\\sigma(1)\\) and \\(\\sigma(-1)\\) and add the two. What do you notice?

{% solution() %}
\\[
\\begin{aligned}
\\sigma(1) &= \\frac{1}{1 + e^{-1}} \\approx \\frac{1}{1.368} \\approx 0.731 \\\\[4pt]
\\sigma(-1) &= \\frac{1}{1 + e^{1}} \\approx \\frac{1}{3.718} \\approx 0.269
\\end{aligned}
\\]

The sum is 1, and this holds for any number: \\(\\sigma(-x) = 1 - \\sigma(x)\\). If \\(\\sigma(x)\\) is the probability of "yes", \\(\\sigma(-x)\\) is the probability of "no".
{% end %}

**8.** The sigmoid turns a number into a probability. Find the function that goes the other way: starting from \\(p = \\dfrac{1}{1 + e^{-x}}\\), isolate \\(x\\).

{% solution() %}
\\[
\\begin{aligned}
p \\cdot (1 + e^{-x}) &= 1 && \\text{multiplied each side by } 1 + e^{-x} \\\\
1 + e^{-x} &= \\frac{1}{p} && \\text{divided each side by } p \\\\
e^{-x} &= \\frac{1}{p} - 1 && \\text{subtracted 1} \\\\
e^{-x} &= \\frac{1}{p} - \\frac{p}{p} = \\frac{1 - p}{p} && \\text{wrote the 1 as } p/p \\\\
-x &= \\ln\\left(\\frac{1 - p}{p}\\right) && \\text{applied ln} \\\\
x &= \\ln\\left(\\frac{p}{1 - p}\\right) && \\text{the minus flips the fraction}
\\end{aligned}
\\]

The last step uses the division rule: \\(-(\\ln(1 - p) - \\ln(p)) = \\ln(p) - \\ln(1 - p)\\). With \\(p = 0.8\\), \\(x = \\ln(4) \\approx 1.39\\).

This function is called the **logit**. That is where the name *logits* comes from: the numbers the last layer of a network produces before they become probabilities.
{% end %}
