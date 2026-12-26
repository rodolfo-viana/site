+++
title = "Angles, sine and cosine"
description = "From the height of a Ferris wheel cabin to sine and cosine, and from there to how a transformer knows the order of the words."
date = "2026-12-24"
weight = 14
slug = "angulos-seno-e-cosseno"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-angles"
math = true
toc = true
+++

# The Ferris wheel

A Ferris wheel has a radius of 10 meters, and its axle is 12 meters above the ground. It makes one turn per minute, always at the same pace. You start a stopwatch when your cabin passes the height of the axle on its way up.

| Time | Height of the cabin |
|---|---|
| 0 s | 12 m |
| 15 s | 22 m, the top |
| 30 s | 12 m |
| 45 s | 2 m, the lowest point |
| 60 s | 12 m |

In 15 seconds the cabin climbs 10 meters. At 5 seconds a third of that time has gone by, and the natural guess is a third of the climb: \\(12 + 3.33 = 15.33\\) m. The cabin is at 17 m. It climbs 5 m in the first 5 seconds, 3.66 m in the next 5 and 1.34 m in the last 5 before the top.

The calculation that gets the 17 right is called the sine. Getting to it takes a way of measuring turns, and that settles a debt: lesson 13 ended by asking for a way to measure the opening between two arrows.

# Measuring a turn

The opening between two directions is an **angle**. The best-known measure splits the full turn into 360 equal parts, the **degrees**. Half a turn is 180°, and the right angle from lesson 13, a quarter of a turn, is 90°. The Ferris wheel turns 360° in 60 seconds, 6° per second. At 5 seconds it has turned 30°, and at 15, when the cabin reaches the top, 90°.

The usual letter for an angle is \\(\\theta\\), the same theta as the parameters in lessons 1 and 11. The two fields picked the letter without consulting each other, and the context tells you which one it is.

## Radians

The 360 is an old convention, chosen because it is easy to divide. There is a measure that comes from the circle itself: the length of the path you travel.

Draw a circle of radius 1 and walk along its edge. In an exercise of lesson 7, one full lap around a circle of radius \\(r\\) measured \\(2 \\pi r\\). With radius 1, it measures \\(2\\pi \\approx 6.28\\). The angle in **radians** is the length of the piece of edge, the arc, that you walked on that circle:

| Turn | Degrees | Radians |
|---|---|---|
| full turn | 360° | \\(2\\pi \\approx 6.28\\) |
| half turn | 180° | \\(\\pi \\approx 3.14\\) |
| 1/4 turn | 90° | \\(\\pi/2 \\approx 1.57\\) |
| 1/6 turn | 60° | \\(\\pi/3 \\approx 1.05\\) |
| 1/8 turn | 45° | \\(\\pi/4 \\approx 0.79\\) |
| 1/12 turn | 30° | \\(\\pi/6 \\approx 0.52\\) |

Since 180° is \\(\\pi\\) radians, converting is a matter of proportion:

\\[
\\text{radians} = \\text{degrees} \\cdot \\frac{\\pi}{180}
\\]

One radian is an angle of a little over 57°. Papers almost never write the unit: an angle without the degree sign is in radians, and that is how NumPy and PyTorch expect to receive it.

On a circle of radius \\(r\\), everything stretches \\(r\\) times, and the arc measures \\(r\\,\\theta\\), with \\(\\theta\\) in radians. At 5 seconds the cabin has turned \\(\\pi/6\\) and traveled \\(10 \\cdot \\pi/6 \\approx 5.24\\) meters along the rim.

# Sine and cosine

Stay on the circle of radius 1, with its center at the origin. It is called the **unit circle**. Start at the point \\((1, \\; 0)\\), to the right of the center, and walk an angle \\(\\theta\\) counterclockwise, against the hands of a clock. That is the direction agreed on in mathematics. The point where you stop has two coordinates, and they are the functions of this lesson:

\\[
\\text{point} = (\\cos\\theta, \\; \\sin\\theta)
\\]

The **cosine** of \\(\\theta\\), written \\(\\cos\\theta\\), is the horizontal coordinate of the point. The **sine**, \\(\\sin\\theta\\), is the vertical one. It reads "cosine of theta" and "sine of theta". Formulas and code shorten the names to cos and sin.

Four values come without any calculation, because the point stops on top of an axis:

| \\(\\theta\\) | Point | \\(\\cos\\theta\\) | \\(\\sin\\theta\\) |
|---|---|---|---|
| 0° | \\((1, \\; 0)\\) | 1 | 0 |
| 90° | \\((0, \\; 1)\\) | 0 | 1 |
| 180° | \\((-1, \\; 0)\\) | −1 | 0 |
| 270° | \\((0, \\; -1)\\) | 0 | −1 |

The Ferris wheel is that circle stretched 10 times and lifted 12 meters. The height of the cabin, in meters, is

\\[
h = 12 + 10 \\sin\\theta
\\]

In the figure, move the angle or set the wheel spinning:

{{ result_chart(id="roda", title="Sine and cosine on the unit circle", description="Interactive figure: a point on the circle of radius 1, at an angle of 30°. The horizontal segment measures cos 30° ≈ 0.87 and the vertical one measures sin 30° = 0.5. Beside it, the curves of sine and cosine as functions of the angle, with the same two values marked. The Ferris wheel cabin is at 12 + 10 · 0.5 = 17 m.") }}

On the circle, the horizontal segment is the cosine and the vertical one is the sine. In the plot, the angle goes on the horizontal axis, and each curve records one of the two measurements. Both always stay between −1 and 1, because the point never leaves the circle.

## In the right triangle

While the angle is between 0° and 90°, the center, the point and the shadow of the point on the horizontal axis form a right triangle. The hypotenuse is the radius, which measures 1. The leg that touches the angle, called the adjacent leg, measures \\(\\cos\\theta\\). The leg across from the angle, the opposite one, measures \\(\\sin\\theta\\).

Multiply the three sides by the same number, and the triangle grows without changing its angles, the way a vector multiplied by a scalar keeps its direction. With hypotenuse \\(c\\), the legs measure \\(c \\cos\\theta\\) and \\(c \\sin\\theta\\). That gives the definition taught in school:

\\[
\\cos\\theta = \\frac{\\text{adjacent leg}}{\\text{hypotenuse}} \\qquad\\qquad \\sin\\theta = \\frac{\\text{opposite leg}}{\\text{hypotenuse}}
\\]

In the route \\((3, \\; 4)\\) of the courier from lesson 13, the hypotenuse measures 5. For the angle between the route and the direction east, \\(\\cos\\theta = 3/5 = 0.6\\) and \\(\\sin\\theta = 4/5 = 0.8\\).

That pair is the unit vector \\((0.6, \\; 0.8)\\) from lesson 13. Every unit vector is a point of the unit circle, and the split of a vector into size and direction now has an angle inside it:

\\[
\\mathbf{v} = \\lVert \\mathbf{v} \\rVert \\, (\\cos\\theta, \\; \\sin\\theta)
\\]

## Three angles to know by heart

Three angles show up all the time, and the Pythagorean theorem computes all three. The figure follows the calculations, with one button for each angle.

{{ result_chart(id="triangulos", title="Where the values for 45°, 60° and 30° come from", description="Interactive figure: a quarter of the unit circle with the triangle of each angle. At 45°, the two legs are equal and measure 0.707. At 60°, the point sits above the middle of a triangle with three sides of length 1: the cosine is 0.5 and the sine is 0.866. At 30°, the two values trade places.") }}

**45°.** It is half of the right angle, and the point lies on the diagonal, at the same distance from both axes. The two coordinates are the same number, which I will call \\(s\\). The hypotenuse measures 1:

\\[
s^2 + s^2 = 1^2 \\qquad \\text{so} \\qquad s^2 = \\frac{1}{2} \\qquad \\text{and} \\qquad s = \\sqrt{\\frac{1}{2}} \\approx 0.707
\\]

**60°.** Take a triangle whose three sides measure 1. Its three corners are equal, because nothing tells one side from another. And the corners of any triangle add up to 180°: walk around a triangle, and at each corner you turn 180° minus the angle of the corner. After the three turns you are facing the way you started, a turn of 360°. So \\(3 \\cdot 180° - 360° = 180°\\) is the sum of the corners, and each corner of this triangle measures 60°.

Lay one side on the horizontal axis, with one end at the origin. The top corner is at distance 1 from the origin, with an opening of 60°: it is the point of the unit circle for 60°. It is at the same distance from both ends of the base, so it sits right above the middle of the base, at \\(1/2\\). That is the cosine. The sine comes from Pythagoras:

\\[
\\cos 60° = \\frac{1}{2} \\qquad\\qquad \\sin 60° = \\sqrt{1 - \\frac{1}{4}} = \\sqrt{\\frac{3}{4}} \\approx 0.866
\\]

**30°.** An arrow at 60° from the horizontal axis is at 30° from the vertical one, because the two angles add up to 90°. Swap the roles of the axes, and the 60° triangle becomes the 30° one, with the measurements swapped: \\(\\cos 30° \\approx 0.866\\) and \\(\\sin 30° = 0.5\\).

| \\(\\theta\\) | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| \\(\\cos\\theta\\) | 1 | 0.866 | 0.707 | 0.5 | 0 |
| \\(\\sin\\theta\\) | 0 | 0.5 | 0.707 | 0.866 | 1 |

Textbooks write 0.707 as \\(\\sqrt{2}/2\\) and 0.866 as \\(\\sqrt{3}/2\\).

The 17 from the opening is in the table. At 5 seconds the wheel has turned 30°, and \\(12 + 10 \\cdot 0.5 = 17\\) m. At 10 seconds, with 60°, the cabin is at \\(12 + 10 \\cdot 0.866 = 20.66\\) m.

## A sum that never changes

The point \\((\\cos\\theta, \\; \\sin\\theta)\\) is at distance 1 from the origin, whatever the angle. By the norm from lesson 13:

\\[
\\sin^2\\theta + \\cos^2\\theta = 1
\\]

The \\(\\sin^2\\theta\\) is a way of writing \\((\\sin\\theta)^2\\) with fewer parentheses. Check it with 60°: \\(0.75 + 0.25 = 1\\).

## Beyond the first quarter

The definition on the circle does not depend on a triangle and works for any angle. The point for 120° is the mirror image of the point for 60°, on the other side of the vertical axis: \\((-0.5, \\; 0.866)\\). The cosine turned negative because the point is to the left of the center.

A negative angle is a clockwise turn. The point for −30° is the mirror image of the point for 30°, on the other side of the horizontal axis: \\((0.866, \\; -0.5)\\). The cosine stays the same, and the sine changes sign:

\\[
\\cos(-\\theta) = \\cos\\theta \\qquad\\qquad \\sin(-\\theta) = -\\sin\\theta
\\]

An angle larger than 360° goes past the full turn and keeps going. The one of 390° stops at the same point as the one of 30°, because \\(390 = 360 + 30\\). Adding a turn changes nothing:

\\[
\\sin(\\theta + 2\\pi) = \\sin\\theta \\qquad\\qquad \\cos(\\theta + 2\\pi) = \\cos\\theta
\\]

A function that repeats like this is **periodic**, and the size of the stretch that repeats is the **period**. For the sine and the cosine it is \\(2\\pi\\).

# Waves

In the plot of the wheel figure, the sine curve rises to 1, falls to −1 and starts over every \\(2\\pi\\). It is a wave, and the video shows where it comes from:

{{ lesson_video(name="roda-gigante-en", title="Animation: a point goes around a circle and its height draws a wave", caption="The height of the point, recorded at every instant of the turn, forms the sine curve. One turn of the circle is one period of the wave.") }}

With the time \\(t\\) in place of the angle, the general form of a wave is

\\[
y = A \\sin(\\omega t + \\varphi)
\\]

The **amplitude** \\(A\\) is the maximum height, counted from the middle. On the Ferris wheel it is the radius, 10 m. The \\(\\omega\\), the Greek letter omega, is the turning speed in radians per unit of time. The wheel covers \\(2\\pi\\) radians in 60 seconds, so \\(\\omega = 2\\pi/60 \\approx 0.105\\) radians per second. The **phase** \\(\\varphi\\), the letter phi, is the angle at which the turn starts. With the stopwatch started at the height of the axle, \\(\\varphi = 0\\). Started at the lowest point, a quarter of a turn earlier, \\(\\varphi = -\\pi/2\\).

The period \\(T\\) is the time of one turn, \\(T = 2\\pi/\\omega\\), and on the wheel it is 60 seconds. The **frequency** \\(f\\) counts the turns per unit of time, \\(f = 1/T\\). The wheel's is 1/60 of a turn per second. Since each turn is worth \\(2\\pi\\) radians, \\(\\omega = 2\\pi f\\). One turn per second is 1 hertz (Hz), the unit frequency is measured in, for example that of a sound.

The height of the cabin, now with the time inside:

\\[
h(t) = 12 + 10 \\sin\\left(\\frac{2\\pi}{60}\\,t\\right)
\\]

{{ result_chart(id="onda", title="Amplitude, frequency and phase of a wave", description="Interactive figure: the wave y = A sin(2π f t + φ), with three controls. At the start A = 1, f = 1 turn per second and φ = 0: the wave goes from −1 to 1 and repeats every 1 second. The amplitude stretches the wave up and down, the frequency squeezes the repetitions together, and the phase shifts the wave sideways.") }}

Set the phase to 90°. The wave now starts at the top and matches the cosine curve of the first figure: \\(\\sin(\\theta + \\pi/2) = \\cos\\theta\\). The cosine is a sine that runs a quarter of a turn ahead.

## The slope of the wave

What is the derivative of the sine? Measure it with the `slope` function from lesson 7:

```python
import numpy as np

def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

round(slope(np.sin, 0), 6)           # 1.0
round(slope(np.sin, np.pi / 3), 6)   # 0.5
round(slope(np.sin, np.pi / 2), 6)   # 0.0
```

The three results are familiar: 1, 0.5 and 0 are the cosines of 0°, 60° and 90°. The slope of the sine seems to be the cosine, and the circle shows why.

When the angle grows by 1 radian, the point travels 1 of arc, because on the unit circle the arc and the angle are the same number. The velocity of the point, then, is an arrow of size 1. It points along the edge, at a right angle to the radius: the point never gets closer to or farther from the center, so no part of the motion goes along the radius. And the radius has the direction \\((\\cos\\theta, \\; \\sin\\theta)\\).

Turning an arrow a quarter of a turn counterclockwise takes \\((1, \\; 0)\\) to \\((0, \\; 1)\\), and \\((0, \\; 1)\\) to \\((-1, \\; 0)\\). What pointed right now points up, and what pointed up now points left: \\((x, \\; y)\\) becomes \\((-y, \\; x)\\). The velocity is the radius turned that way:

\\[
\\text{velocity} = (-\\sin\\theta, \\; \\cos\\theta)
\\]

The vertical component says how fast the height changes, and the horizontal one does the same for the sideways position:

\\[
\\frac{d}{d\\theta} \\sin\\theta = \\cos\\theta \\qquad\\qquad \\frac{d}{d\\theta} \\cos\\theta = -\\sin\\theta
\\]

In the wheel figure, choose "velocity" to see the arrow and the slope together. The opening of the lesson is now explained: as it passes the axle, the cosine is 1, and the cabin climbs as fast as it can. At the top the cosine is 0, and for an instant the cabin only moves sideways.

The two formulas hold only with the angle in radians. In degrees, the slope of the sine at 0 would be \\(\\pi/180 \\approx 0.017\\), and that factor would show up in every derivative. That is why code and papers measure angles in radians.

With the chain rule from lesson 9, the derivative of \\(\\sin(\\omega t)\\) with respect to \\(t\\) is \\(\\omega \\cos(\\omega t)\\). As it passes the axle, the cabin climbs at \\(10 \\cdot 0.105 \\cdot 1 \\approx 1.05\\) meters per second.

## From the cosine back to the angle

Lesson 15 will hand you the cosine of an angle and ask what the angle is. The function that undoes the cosine is the **arccosine**, written \\(\\arccos\\). For the courier's route, \\(\\cos\\theta = 0.6\\), and

\\[
\\theta = \\arccos(0.6) \\approx 0.927 \\text{ radians} \\approx 53.13°
\\]

The angles of 60° and 300° have the same cosine, 0.5, and the function has to pick one. It always answers the angle between 0 and \\(\\pi\\), that is, between 0° and 180°: \\(\\arccos(0.5) = 60°\\) and \\(\\arccos(-0.5) = 120°\\). For the opening between two arrows that range is enough, because the widest possible opening is the one between two opposite arrows, 180°. Since the cosine stays between −1 and 1, \\(\\arccos(2)\\) does not exist. Some texts write \\(\\cos^{-1}\\) for the same function, and that −1 is not an exponent.

## The cosine of a difference

One formula is missing, and it will work hard in the coming lessons:

\\[
\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b
\\]

Check it with \\(a = 90°\\) and \\(b = 30°\\). On the left, \\(\\cos 60° = 0.5\\). On the right, \\(0 \\cdot 0.866 + 1 \\cdot 0.5 = 0.5\\). With \\(a = 80°\\) and \\(b = 20°\\) the difference is the same, and the right side gives \\(0.1736 \\cdot 0.9397 + 0.9848 \\cdot 0.3420 \\approx 0.1631 + 0.3368 = 0.4999\\), which misses 0.5 only because the four numbers were rounded.

Two checks are not a proof. For now, look at the shape of the right side: the points \\((\\cos a, \\; \\sin a)\\) and \\((\\cos b, \\; \\sin b)\\) have their components multiplied in pairs, and the products are added. That operation between two vectors is the dot product, and lesson 15 starts from it to show where the equality comes from.

# On the computer

```python
np.sin(np.pi / 6)            # 0.49999999999999994
np.cos(np.radians(60))       # 0.5000000000000001
np.degrees(np.arccos(0.6))   # 53.13010235415599
np.arctan2(4, 3)             # 0.9272952180016122
```

The first two lines miss the 0.5 in the last digit, because the computer stores \\(\\pi\\) with a finite number of digits. `np.radians` converts degrees to radians, and `np.degrees` undoes the conversion. `np.arctan2(y, x)` returns the angle of the arrow \\((x, \\; y)\\), between \\(-\\pi\\) and \\(\\pi\\), by looking at the sign of both components.

# In ML: the position of the words

The attention mechanism, which lesson 19 builds piece by piece, looks at all the words of a sentence at the same time. On its own, it cannot tell which one came first: "the dog bit the man" and "the man bit the dog" are, to it, the same bag of words. The position has to be supplied separately.

The naive way is to use the position number itself: 0, 1, 2, 3 and so on. In a text of 500 words, the last one would get a number much larger than any component of an embedding, and the position would speak louder than the word. Dividing by the length of the text does not fix it, because the step from one word to the next would be worth 0.1 in a sentence of 10 words and 0.001 in a text of a thousand.

A sine solves the size, because it stays between −1 and 1. But it repeats: \\(\\sin(0) = 0\\) and \\(\\sin(22) \\approx -0.009\\), because 22 radians are almost exactly three and a half turns.

The solution in the paper that introduced the transformer (Vaswani et al., 2017, "Attention Is All You Need", NeurIPS) resembles a clock. The second hand repeats every minute, and still every instant of the day has its own combination of hands, because the others move more slowly. The paper uses several hands, each one slower than the one before, and records the sine and the cosine of each. With the two numbers you know where the hand is. The sine alone would not do: \\(\\sin 30° = \\sin 150° = 0.5\\).

\\[
\\begin{aligned}
PE(pos, 2i) &= \\sin\\left(\\frac{pos}{10000^{2i/d}}\\right) \\\\
PE(pos, 2i + 1) &= \\cos\\left(\\frac{pos}{10000^{2i/d}}\\right)
\\end{aligned}
\\]

\\(PE\\) stands for positional encoding, and the result is one vector for each position. The \\(pos\\) is the position of the word in the sentence, counted from 0. The \\(d\\) is the dimension of the embedding. The \\(i\\) numbers the hands, also from 0. The second argument of \\(PE\\) says which component of the vector is being computed, and here the components are counted from 0, as in Python, and not from 1, like the \\(v\_1\\) of lesson 13. Hand \\(i\\) fills component \\(2i\\) with the sine and component \\(2i + 1\\) with the cosine. The denominator is the slowness of the hand.

With \\(d = 4\\) there are two hands. For \\(i = 0\\), the denominator is \\(10000^{0} = 1\\). For \\(i = 1\\), it is \\(10000^{2/4} = 10000^{1/2} = \\sqrt{10000} = 100\\), by the exponent \\(1/2\\) from lesson 3. The first hand turns 1 radian per position, and the second, a hundredth of a radian:

| \\(pos\\) | \\(\\sin(pos)\\) | \\(\\cos(pos)\\) | \\(\\sin(pos/100)\\) | \\(\\cos(pos/100)\\) |
|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 |
| 1 | 0.841 | 0.540 | 0.010 | 1.000 |
| 2 | 0.909 | −0.416 | 0.020 | 1.000 |
| 3 | 0.141 | −0.990 | 0.030 | 1.000 |
| 100 | −0.506 | 0.862 | 0.841 | 0.540 |

Each row is the vector of one position. The fast hand makes one turn every \\(2\\pi \\approx 6.28\\) positions and tells neighbors apart well. The slow one takes 628 positions per turn. Between one word and the next it hardly moves, and it serves to say which region of the text you are in. At position 100 it has reached the place where the fast one was at position 1.

{{ result_chart(id="posicao", title="Positional encoding with clock hands", description="Interactive figure: two dials with hands for position 1. The fast hand has turned 1 radian and gives sin = 0.841 and cos = 0.540; the slow one has turned 0.01 radian and gives sin = 0.010 and cos = 1.000. The four numbers form the vector of the position. One control changes the position and another switches to d = 8, with four hands.") }}

This vector is added to the embedding of the word. With the made-up embedding \\((0.2, \\; -0.5, \\; 0.1, \\; 0.3)\\) at position 1, what enters the model is \\((1.041, \\; 0.040, \\; 0.110, \\; 1.300)\\). In the paper, \\(d = 512\\): that makes 256 hands, and the slowest takes about 60,000 positions to complete one turn.

The paper gives a reason for choosing sines and cosines: the vector of position \\(pos + k\\) comes out of the vector of position \\(pos\\) through a calculation that depends only on \\(k\\), which should make it easier to attend to relative positions, of the kind "three words earlier". Exercise 8 gives a sample of that. In the same paper, position vectors learned in training gave nearly identical results, and newer models use variations, such as the RoPE of lesson 20, that are still made of sines and cosines.

# Where people stumble

The most common mistake is handing degrees to a function that expects radians. `np.sin(30)` returns −0.988, and not 0.5, because 30 radians are four turns plus about 279°, and the point stops near the bottom of the circle. Write `np.sin(np.radians(30))` or `np.sin(np.pi / 6)`.

The second is treating the sine as a multiplication. \\(\\sin(2\\theta)\\) is not \\(2 \\sin\\theta\\): \\(\\sin 60° \\approx 0.866\\), and \\(2 \\sin 30° = 1\\). For the same reason, \\(\\sin(a + b)\\) is not \\(\\sin a + \\sin b\\).

The last is forgetting that the arccosine throws away the side. The arrows \\((3, \\; 4)\\) and \\((3, \\; -4)\\) have the same cosine, 0.6, and both get 53.13°. To know which side of the axis the arrow is on, look at the sign of the sine or use `np.arctan2(-4, 3)`, which answers −0.927 radian, that is, −53.13°, for the second one.

# Summary

| Symbol or term | What it means |
|---|---|
| radian | angle measured by the arc on the circle of radius 1; \\(180° = \\pi\\); with radius \\(r\\), the arc measures \\(r\\,\\theta\\) |
| \\(\\cos\\theta\\) and \\(\\sin\\theta\\) | horizontal and vertical coordinates of the point of the unit circle at the angle \\(\\theta\\) |
| adjacent/hypotenuse, opposite/hypotenuse | the cosine and the sine read off a right triangle |
| \\(\\mathbf{v} = \\lVert \\mathbf{v} \\rVert \\, (\\cos\\theta, \\; \\sin\\theta)\\) | a vector split into size and direction |
| \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) | Pythagoras on the unit circle |
| \\(\\sin(\\theta + 2\\pi) = \\sin\\theta\\) | the sine is periodic, with period \\(2\\pi\\); so is the cosine |
| \\(A \\sin(\\omega t + \\varphi)\\) | wave with amplitude \\(A\\), turning speed \\(\\omega\\) and phase \\(\\varphi\\) |
| \\(T = 2\\pi/\\omega\\) and \\(f = 1/T\\) | period and frequency |
| \\(\\frac{d}{d\\theta} \\sin\\theta = \\cos\\theta\\), \\(\\frac{d}{d\\theta} \\cos\\theta = -\\sin\\theta\\) | derivatives, with \\(\\theta\\) in radians |
| \\(\\arccos\\) or \\(\\cos^{-1}\\) | from the cosine back to the angle, between 0 and \\(\\pi\\) |
| \\(\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b\\) | cosine of a difference |
| \\(PE(pos, 2i)\\) and \\(PE(pos, 2i + 1)\\) | positional encoding: sine and cosine of hand \\(i\\) at position \\(pos\\) |

# Exercises

**1.** Convert 30°, 45° and 270° to radians, and \\(\\pi/3\\) and 2 radians to degrees. How many meters of rim does the Ferris wheel cabin travel while the wheel turns 2 radians?

{% solution() %}
Multiplying by \\(\\pi/180\\): \\(30° = \\pi/6 \\approx 0.524\\), \\(45° = \\pi/4 \\approx 0.785\\) and \\(270° = 3\\pi/2 \\approx 4.712\\).

In the other direction, you multiply by \\(180/\\pi\\): \\(\\pi/3\\) is 60°, and 2 radians are \\(2 \\cdot 180/\\pi \\approx 114.59°\\).

The arc measures \\(r\\,\\theta = 10 \\cdot 2 = 20\\) meters.
{% end %}

**2.** Compute the height of the cabin from the opening at 20, at 50 and at 75 seconds.

{% solution() %}
The wheel turns 6° per second, and \\(h = 12 + 10 \\sin\\theta\\).

At 20 s, \\(\\theta = 120°\\). The point is the mirror image of the one for 60°, with the same sine: \\(h = 12 + 10 \\cdot 0.866 = 20.66\\) m.

At 50 s, \\(\\theta = 300°\\), which stops at the same point as −60°. The sine is \\(-0.866\\), and \\(h = 12 - 8.66 = 3.34\\) m.

At 75 s, \\(\\theta = 450° = 360° + 90°\\). The sine is 1, and \\(h = 22\\) m. The cabin is at the top for the second time.
{% end %}

**3.** Write the components of the vector of norm 2 that makes 135° with the horizontal axis, and those of the vector of norm 10 that makes 300°. Check the norm of the second one.

{% solution() %}
Use \\(\\mathbf{v} = \\lVert \\mathbf{v} \\rVert \\, (\\cos\\theta, \\; \\sin\\theta)\\).

The point for 135° is the mirror image of the one for 45°, on the other side of the vertical axis: \\((-0.707, \\; 0.707)\\). The vector is \\(2 \\cdot (-0.707, \\; 0.707) = (-1.414, \\; 1.414)\\).

The point for 300° is the one for −60°: \\((0.5, \\; -0.866)\\). The vector is \\((5, \\; -8.66)\\), and the norm is \\(\\sqrt{25 + 75} = 10\\).
{% end %}

**4.** An angle \\(\\theta\\) between 90° and 180° has \\(\\sin\\theta = 0.6\\). What is \\(\\cos\\theta\\)? What is the angle?

{% solution() %}
From \\(\\sin^2\\theta + \\cos^2\\theta = 1\\), \\(\\cos^2\\theta = 1 - 0.36 = 0.64\\), and the cosine is \\(0.8\\) or \\(-0.8\\). Between 90° and 180° the point is to the left of the center, so \\(\\cos\\theta = -0.8\\).

The angle is \\(\\arccos(-0.8) \\approx 143.13°\\). The other candidate, \\(\\arccos(0.8) \\approx 36.87°\\), has the same sine and falls outside the range asked for. The two are mirror images of each other: \\(180° - 36.87° = 143.13°\\).
{% end %}

**5.** For the wave \\(y = 3 \\sin(4\\pi t + \\pi/2)\\), with \\(t\\) in seconds, give the amplitude, the period, the frequency and the value at \\(t = 0\\). Then write the height of the cabin of another Ferris wheel: a radius of 8 m, the axle 10 m above the ground, one turn every 40 seconds, with the stopwatch started at the lowest point.

{% solution() %}
The amplitude is 3. The turning speed is \\(\\omega = 4\\pi\\), the period is \\(T = 2\\pi/4\\pi = 0.5\\) s, and the frequency is \\(f = 1/0.5 = 2\\) turns per second. At \\(t = 0\\), \\(y = 3 \\sin(\\pi/2) = 3\\): the wave starts at the top.

For the other wheel, the amplitude is 8, the middle is at 10, \\(\\omega = 2\\pi/40\\), and the phase is \\(-\\pi/2\\), because the lowest point comes a quarter of a turn before the height of the axle:

\\[
h(t) = 10 + 8 \\sin\\left(\\frac{2\\pi}{40}\\,t - \\frac{\\pi}{2}\\right)
\\]

Checking: \\(h(0) = 10 + 8 \\cdot (-1) = 2\\), \\(h(10) = 10 + 8 \\sin 0 = 10\\) and \\(h(20) = 10 + 8 \\sin(\\pi/2) = 18\\).
{% end %}

**6.** Differentiate \\(g(t) = 3 \\sin(2t)\\) and compute \\(g^{\\prime}(0)\\). Then differentiate \\(\\sin^2\\theta + \\cos^2\\theta\\) with the chain rule. Does the result make sense?

{% solution() %}
By the chain rule, the derivative of \\(\\sin(2t)\\) is \\(\\cos(2t) \\cdot 2\\). So \\(g^{\\prime}(t) = 6 \\cos(2t)\\), and \\(g^{\\prime}(0) = 6\\). The `slope` function confirms it: `slope(lambda t: 3 * np.sin(2 * t), 0)` returns 6, up to rounding.

In the second one, each term is a square with a function inside:

\\[
\\frac{d}{d\\theta} \\left( \\sin^2\\theta + \\cos^2\\theta \\right) = 2 \\sin\\theta \\cos\\theta + 2 \\cos\\theta \\cdot (-\\sin\\theta) = 0
\\]

It makes sense. The sum is 1 for any angle, and a function that does not change has a derivative of zero.
{% end %}

**7.** With \\(d = 4\\), compute the positional encoding of position 44, to three decimal places. Compare it with the one for position 0. Which hand tells the two apart better?

{% solution() %}
\\[
PE(44) = (\\sin 44, \\; \\cos 44, \\; \\sin 0.44, \\; \\cos 0.44) \\approx (0.018, \\; 1.000, \\; 0.426, \\; 0.905)
\\]

The one for position 0 is \\((0, \\; 1, \\; 0, \\; 1)\\). The first two components nearly coincide, because \\(44 \\approx 7 \\cdot 2\\pi = 43.98\\): the fast hand made seven turns and stopped almost where it had started. What tells the positions apart well is the slow hand, which has turned 0.44 radians.
{% end %}

**8.** Consider only the fast hand, which gives the pair \\((\\sin p, \\; \\cos p)\\) for position \\(p\\). Compute \\(\\sin p \\sin q + \\cos p \\cos q\\) for positions 5 and 3, and then for 12 and 10. What does the formula for the cosine of a difference say about the two results?

{% solution() %}
For 5 and 3: \\(\\sin 5 \\sin 3 + \\cos 5 \\cos 3 \\approx (-0.959)(0.141) + (0.284)(-0.990) \\approx -0.135 - 0.281 = -0.416\\).

For 12 and 10: \\(\\sin 12 \\sin 10 + \\cos 12 \\cos 10 \\approx (-0.537)(-0.544) + (0.844)(-0.839) \\approx 0.292 - 0.708 = -0.416\\).

By the formula, both calculations are \\(\\cos(p - q) = \\cos 2 \\approx -0.416\\). The pairs are different, and the distance is 2 in both cases: this sum of products only sees the distance between the positions. The next lesson gives it a name: the dot product.
{% end %}
