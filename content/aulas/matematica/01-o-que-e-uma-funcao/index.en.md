+++
title = "What is a function"
description = "Functions explained with a bakery scale: input and output, the f(x) notation, table, graph, chained functions and what all of this has to do with an ML model"
date = "2026-12-22"
weight = 1
slug = "o-que-e-uma-funcao"

[taxonomies]
tags = ["mathematics", "functions"]

[extra]
d3 = true
chart_script = "lesson-functions"
math = true
toc = true
+++

# The bakery scale

You ask for some bread rolls. The person at the counter fills the bag, puts it on the scale, and the display shows the price. A weight went in, an amount in dollars came out. If a kilo costs $20, the scale always does the same calculation: weight times 20.

| Weight (kg) | Calculation | Price ($) |
|---|---|---|
| 0.10 | 0.10 × 20 | 2 |
| 0.25 | 0.25 × 20 | 5 |
| 0.50 | 0.50 × 20 | 10 |
| 1.00 | 1.00 × 20 | 20 |

This is a function: a rule that takes an input and returns an output. The scale does not remember who you are, does not charge more on Mondays and does not calculate differently when it is in a bad mood. The same weight gives the same price, always.

You can think of any function as a machine like this one. You don't need to open the lid to use it, you only need to know what goes in and what comes out. Try three of them:

{{ result_chart(id="maquina", title="Three functions seen as machines", description="Interactive figure: an input goes through a machine and becomes an output. With the bakery scale, 0.35 kg becomes $7. With the temperature conversion, 25 °C becomes 77 °F. With the square, −3 becomes 9.") }}

Look at the third machine. If 3 goes in, 9 comes out. If −3 goes in, 9 also comes out, because a negative times a negative is positive. Two different inputs can reach the same output without any problem.

# One input, a single output

Not every relation between two things is a function. To be one, each input must have **exactly one** output.

Think of an elevator. You press 5 and it goes to the fifth floor. If it sometimes went to the fifth and sometimes to the eighth, you would call maintenance. A good elevator is a function from the button to the floor.

Now think of a group of three friends. "What month was Ana born in?" has one answer. "Who was born in March?" has two, and "who was born in October?" has none. Going from the person to the month is a function. Going from the month to the person is not.

{{ result_chart(id="setas", title="When a relation is a function", description="Interactive figure with arrows from inputs to outputs. From person to birth month, each person has a single arrow: it is a function. From month to person, March points to Ana and to Carla: it is not a function.") }}

The test is to look at the side the arrows leave from. Two arrows can arrive at the same place. What cannot happen is an item on the left sending out two arrows, or none at all.

There is a practical reason for this requirement. If the same input could give two outputs, the phrase "the price of 250 grams" would make no sense, because there would be more than one. With a function, you can speak of *the* output.

# How to read f(x)

Writing "the machine that multiplies the weight by 20" every time gets tiring. Mathematics shortens it:

\\[
p(x) = 20x
\\]

It reads "p of x equals twenty x". Each piece has a role:

- \\(p\\) is the name of the function. I chose \\(p\\) for price, but it could be \\(f\\), \\(g\\) or `scale`.
- \\(x\\) is an empty slot, where a number will go. Think of the blank space on a form. This is called a **variable**.
- \\(20x\\) is the rule, that is, what to do with the number that goes in. A number right next to a letter means multiplication, so \\(20x\\) means \\(20 \\cdot x\\).

To use the function, replace \\(x\\) with the number **everywhere it appears**. For 250 grams:

\\[
p(0.25) = 20 \\cdot 0.25 = 5
\\]

A warning, because this notation fools everyone at first: \\(p(0.25)\\) is **not** \\(p\\) times 0.25. The parentheses here mean "applied to". When you read `print(5)` in Python, it doesn't cross your mind to multiply `print` by 5. It is the same idea, and the code looks just like it:

```python
def p(x):
    return 20 * x

p(0.25)  # 5.0
```

## An example with more steps

Take the function

\\[
f(x) = x^2 - 3x + 1
\\]

The \\(x^2\\) is \\(x\\) times \\(x\\). Let's calculate \\(f(5)\\) without skipping anything. First, replace each \\(x\\) with 5, with parentheses around it:

\\[
f(5) = (5)^2 - 3 \\cdot (5) + 1
\\]

Then do the powers, such as \\(x^2\\), next the multiplications and, last, the additions and subtractions, from left to right:

\\[
\\begin{aligned}
f(5) &= 25 - 3 \\cdot 5 + 1 \\\\
     &= 25 - 15 + 1 \\\\
     &= 11
\\end{aligned}
\\]

With 5, the parentheses look like fussiness. With a negative number, they save the calculation. Look at \\(f(-2)\\):

\\[
\\begin{aligned}
f(-2) &= (-2)^2 - 3 \\cdot (-2) + 1 \\\\
      &= 4 + 6 + 1 \\\\
      &= 11
\\end{aligned}
\\]

There were two treacherous signs. The \\((-2)^2\\) is \\((-2) \\cdot (-2) = 4\\), positive. And \\(-3 \\cdot (-2)\\) gives \\(+6\\). Without the parentheses, it is easy to write \\(-2^2\\), which is \\(-4\\), and the calculation falls apart.

## More than one input

A machine can have two openings. The area of a rectangular room depends on its two sides, \\(a\\) and \\(b\\):

\\[
A(a, b) = a \\cdot b
\\]

A bedroom of 3 by 4 meters has \\(A(3, 4) = 12\\) square meters. The rule is still the same: for each pair of inputs, a single output. ML models often have thousands of inputs, and the notation handles them in the same way.

# The same function in three outfits

So far you have seen functions as a rule (weight times 20) and as a table. The third form is the graph, and it grows out of the table.

Take \\(f(x) = x^2\\) and calculate a few values:

| \\(x\\) | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| \\(f(x)\\) | 4 | 1 | 0 | 1 | 4 |

Each pair in the table becomes a point. The input says how far to go horizontally: to the right if it is positive, to the left if it is negative. The output says how far to go up, or down if it is negative. The pair for input 2 tells you to go 2 to the right and 4 up.

This point is written \\((2, 4)\\), first the input and then the output. Since the output is often called \\(y\\), you will often see the form \\((x, y)\\). Don't confuse this with a function of two inputs, such as \\(A(3, 4)\\): there is no function name in front of \\((2, 4)\\), so it is a point.

If you calculate inputs closer and closer to each other, the points join up and the curve appears.

{{ lesson_video(name="table-to-graph-en", title="Animation: the points in the table of x squared become a curve", caption="Each pair in the table becomes a point. With many points, the curve emerges.") }}

The graph, then, is the whole table at once, with every input that fits in the drawing.

## Reading a graph

To find \\(f(2)\\) by looking at the graph, locate 2 on the horizontal axis, go up until you touch the curve and move sideways to the vertical axis. The number you find there is the output.

Practice with the temperature over one day. Let's call \\(T(h)\\) the temperature at hour \\(h\\). The values are made up, but similar to those of a spring day:

{{ result_chart(id="temperatura", title="Temperature over one day", description="Interactive figure: the temperature starts at 18 °C at midnight, drops to 16 °C at around 4:00, passes 24 °C at 10:00, reaches 28.5 °C at 14:00, returns to 24 °C at 18:00 and ends at 18 °C.") }}

There is something new about this function: nobody wrote a formula for it. There is a rule (look at the thermometer at that hour), there is an output for each hour, and that is enough. A formula is a convenient way of describing a function, but the function does not depend on it.

This explains what machine learning is for. Think of photos with a single animal in each. The function that takes the photo to the name of the animal exists, since you look and answer. The problem is that nobody knows how to write the formula. Training a model is searching for a function that behaves similarly, based on examples.

And if the photo has two animals? The output can be a list of both. The whole list counts as a single output, and it is still a function.

## What can go in

Every function has a list of inputs that make sense, called its **domain**. The bakery scale does not take negative weights. The function "split a $120 bill among \\(n\\) people", \\(r(n) = 120/n\\), does not accept \\(n = 0\\), because there is no division by zero, and it makes no sense with 2.7 people either.

This seems to contradict the rule that every input needs an output, but the domain is the list of inputs with the cases that don't work already removed. With zero off the list, every input that remains has its output.

In ML this shows up as an error on the screen. A network trained on 224 by 224 pixel images has a domain, and an image of another shape may fall outside it. The famous _shape mismatch_ error is the machine telling you that the thing does not fit through the opening.

# One machine after another

A store gives a 10% discount and charges $15 for shipping. These are two functions:

- the discount leaves 90% of the price, and 90% is 90 divided by 100, or 0.9: \\(d(x) = 0.9x\\)
- shipping adds fifteen: \\(s(x) = x + 15\\)

When you buy something, the output of one becomes the input of the other. A $100 product goes through the discount and becomes $90. The $90 goes through shipping and becomes $105. In symbols:

\\[
s(d(100)) = s(90) = 90 + 15 = 105
\\]

This is called **composition** of functions. You read it from the inside out: first what is in the innermost parentheses, then what is outside.

The order matters. Applying the discount before or after shipping are two possible policies for the store, and the customer pays different amounts. Swap the order of the machines here:

{{ result_chart(id="encadeadas", title="Discount and shipping in sequence", description="Interactive figure with two chained functions. For a $100 product, applying the discount and then shipping gives $105. Applying shipping and then the discount gives $103.50.") }}

If shipping comes first, the 10% discount applies to it too. You can see this in the formulas. With the discount first, put \\(0.9x\\) in the empty slot of \\(s\\):

\\[
s(d(x)) = 0.9x + 15
\\]

With shipping first, put \\(x + 15\\) in the empty slot of \\(d\\). 90% of a sum is 90% of each piece, added together, so the 0.9 multiplies both:

\\[
\\begin{aligned}
d(s(x)) &= 0.9 \\cdot (x + 15) \\\\
        &= 0.9 \\cdot x + 0.9 \\cdot 15 \\\\
        &= 0.9x + 13.5
\\end{aligned}
\\]

The difference is always $1.50, whatever the price of the product. It is 10% of the $15 shipping charge.

You will also find composition written with a small circle: \\((s \\circ d)(x)\\) means \\(s(d(x))\\). The function on the right acts first.

# What a model has to do with this

An ML model is a function. In a photo classifier, the input is the numbers that make up the image, and the output is, for example, the probability that there is a cat in it. A 224 by 224 pixel color photo has three numbers per pixel (red, green and blue), which gives \\(224 \\cdot 224 \\cdot 3 = 150{,}528\\) inputs. It is the bakery machine with a much bigger opening.

A "deep" neural network is a composition. Each layer is a function, and the output of one feeds the next. With three layers:

\\[
\\text{network}(x) = f\_3(f\_2(f\_1(x)))
\\]

The small numbers below only name the layers: first, second, third. Depth is the number of machines in line. Backpropagation, which you will see in lesson 12 and, written with matrices, in lesson 18, uses this chain, going through it from back to front.

## The knobs on the machine

One piece is missing. The bakery scale is set for bread rolls, at $20 a kilo. For whole wheat bread, at $32, someone opens the menu and changes the price. The calculation is still "weight times something", only that something changes:

\\[
p\_w(x) = w \\cdot x
\\]

The \\(w\\) is a **parameter**: a number that lives inside the machine and defines how it behaves. The \\(x\\) changes with every customer. The \\(w\\) stays put while the scale is in use and only changes when someone adjusts it.

| Product | \\(w\\) | Function | Price of 0.5 kg |
|---|---|---|---|
| Bread rolls | 20 | \\(p\_{20}(x) = 20x\\) | $10 |
| Whole wheat bread | 32 | \\(p\_{32}(x) = 32x\\) | $16 |

Now you can read a symbol that appears in many deep learning papers:

\\[
f\_\\theta(x)
\\]

The \\(\\theta\\) (the Greek letter theta) stands for all the parameters at once. It can be a single number, as in the scale, or billions, as in a large language model. It reads "the function \\(f\\), set with the parameters \\(\\theta\\), applied to the input \\(x\\)". Training is adjusting \\(\\theta\\). Using the finished model is keeping \\(\\theta\\) still and changing \\(x\\).

## But the chatbot answers differently each time

You ask the same question twice and get two different texts. It looks as if this breaks the rule of one output per input, but it doesn't. The network takes the text and returns a list of probabilities, one for each possible next piece of a word. With the parameters fixed, the same input leads to the same list (apart from tiny rounding differences in the hardware). The program around it makes a random draw using that list, and the draw is what varies.

# Where people stumble

The most common stumble is reading \\(f(x)\\) as a multiplication. When in doubt, read it out loud: "f **of** x".

The second is replacing only one of the \\(x\\)'s. In \\(f(x) = x^2 - 3x + 1\\), \\(x\\) appears twice, and the number goes in both places.

The third is thinking that \\(f(a + b)\\) always equals \\(f(a) + f(b)\\). That holds when the function just multiplies the input by a number, like the one on the bakery scale. With the others, don't count on it. With \\(f(x) = x^2\\), we have \\(f(1 + 2) = f(3) = 9\\), while \\(f(1) + f(2) = 1 + 4 = 5\\). Work out what is inside the parentheses and only then apply the function.

# Summary

| Symbol or term | What it means |
|---|---|
| \\(f(x)\\) | the output of the function \\(f\\) when \\(x\\) goes in |
| function | a rule in which each input has exactly one output |
| domain | the inputs the function accepts |
| graph | all the (input, output) pairs drawn as points |
| \\(g(f(x))\\) or \\((g \\circ f)(x)\\) | first \\(f\\), then \\(g\\) |
| parameter | an internal number that adjusts the function |
| \\(f\_\\theta(x)\\) | a function with parameters \\(\\theta\\) applied to the input \\(x\\) |

# Exercises

Try to solve them on paper before opening the solution.

**1.** A laundry charges $12 per kilo of clothes. Write the price function and calculate how much it costs to wash 2.5 kg.

{% solution() %}
The input is the weight \\(x\\), in kilos, and the rule is to multiply by 12:

\\[
L(x) = 12x
\\]

For 2.5 kg, \\(L(2.5) = 12 \\cdot 2.5 = 30\\). It costs $30.
{% end %}

**2.** Given \\(f(x) = 3x - 5\\), calculate \\(f(4)\\), \\(f(0)\\) and \\(f(-2)\\).

{% solution() %}
Replace \\(x\\) with each number, with parentheses:

\\[
\\begin{aligned}
f(4) &= 3 \\cdot (4) - 5 = 12 - 5 = 7 \\\\
f(0) &= 3 \\cdot (0) - 5 = 0 - 5 = -5 \\\\
f(-2) &= 3 \\cdot (-2) - 5 = -6 - 5 = -11
\\end{aligned}
\\]
{% end %}

**3.** With \\(g(x) = x^2\\), what is \\(g(-4)\\)? And why might a calculator answer −16 if you type `-4^2`?

{% solution() %}
\\(g(-4) = (-4)^2 = (-4) \\cdot (-4) = 16\\).

When they read `-4^2`, many calculators and languages do the power first and the sign afterwards: \\(-(4^2) = -16\\). The number that went into the function was the whole −4, sign included, and that is why it needs the parentheses: `(-4)^2`. The same happens in Python: `-4**2` gives `-16`.
{% end %}

**4.** Which of these relations are functions?

a) license plate → car  
b) name of a contact → their phone number  
c) person → their age today  
d) age → person of that age

{% solution() %}
a) It is a function. Each plate in use identifies a single car.

b) In general, no. A contact can have a cell phone and a work phone, and then the input would have two outputs.

c) It is a function. Today, each person has only one age. Several people can have the same age, and that is allowed.

d) It is not. Many people are 30 years old, so 30 would send out many arrows.
{% end %}

**5.** Go back to the temperature graph and use the control. What is \\(T(6)\\)? At what times did the thermometer read 24 °C? Is the relation "temperature → hour" a function?

{% solution() %}
\\(T(6) = 16.5\\): at 6:00 it was 16.5 °C.

The 24 °C mark appears twice, at 10:00 and at 18:00.

That is why "temperature → hour" is not a function. The input 24 would have two outputs. But "hour → temperature" is a function, because at each moment the thermometer shows a single value.
{% end %}

**6.** Let \\(f(x) = 2x\\) (double) and \\(g(x) = x + 3\\) (add three). Calculate \\(g(f(4))\\) and \\(f(g(4))\\). Then write the formula for both compositions.

{% solution() %}
From the inside out:

\\[
\\begin{aligned}
g(f(4)) &= g(8) = 8 + 3 = 11 \\\\
f(g(4)) &= f(7) = 2 \\cdot 7 = 14
\\end{aligned}
\\]

For the formulas, put the inner function in the empty slot of the outer one:

\\[
\\begin{aligned}
g(f(x)) &= 2x + 3 \\\\
f(g(x)) &= 2 \\cdot (x + 3) = 2x + 6
\\end{aligned}
\\]

Check with \\(x = 4\\): \\(2 \\cdot 4 + 3 = 11\\) and \\(2 \\cdot 4 + 6 = 14\\).
{% end %}

**7.** A $120 bill is split equally among \\(n\\) people: \\(r(n) = 120/n\\). Calculate \\(r(4)\\) and \\(r(5)\\). Which values of \\(n\\) make sense?

{% solution() %}
\\(r(4) = 120/4 = 30\\) and \\(r(5) = 120/5 = 24\\). The more people, the less each one pays.

Whole numbers from 1 up make sense. Zero is out because there is no division by zero (and because somebody has to pay). Negative numbers and fractions are out because there is no such thing as −3 or 2.7 people. The formula would accept 2.7, but the situation does not, and the problem you are solving is what defines the domain.
{% end %}

**8.** A model has two parameters, \\(w\\) and \\(b\\), and calculates \\(f\_\\theta(x) = w \\cdot x + b\\). Calculate \\(f\_\\theta(3)\\) with \\(\\theta = (2, 1)\\), that is, \\(w = 2\\) and \\(b = 1\\). Then calculate it with \\(\\theta = (-1, 4)\\). What changed from one calculation to the other, and what stayed the same?

{% solution() %}
\\[
\\begin{aligned}
\\theta = (2, 1): \\quad f\_\\theta(3) &= 2 \\cdot 3 + 1 = 7 \\\\
\\theta = (-1, 4): \\quad f\_\\theta(3) &= (-1) \\cdot 3 + 4 = 1
\\end{aligned}
\\]

The input (3) and the form of the calculation stayed the same. The parameters changed, and the output changed with them. This is what happens during training: the data are the same, and what moves is \\(\\theta\\), until the outputs get close to what you wanted.

This calculation, \\(w \\cdot x + b\\), is the subject of the next lesson.
{% end %}
