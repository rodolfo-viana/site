+++
title = "Matrices that move space"
description = "A matrix takes every point of the plane and moves it. What can be undone, what is lost and how to measure it."
date = "2026-12-24"
weight = 20
slug = "matrizes-que-movem-o-espaco"

[taxonomies]
tags = ["mathematics", "linear algebra"]

[extra]
d3 = true
chart_script = "lesson-transformations"
math = true
toc = true
+++

# The crooked photo

You took a picture of a receipt lying on the table, and it came out sideways. The photo editor on your phone fixes that with one tap on "rotate". Next to that button there are others: stretch, mirror, slant. Each one takes every point of the photo at once and moves it somewhere else.

In lesson 16, a matrix received a vector and returned another, and nobody asked where those vectors lived. A vector of two numbers is a point of the plane, and a \\(2 \\times 2\\) matrix takes each point of the plane to another place. Rotating, stretching, mirroring and slanting are four matrices.

Seen as a movement, the matrix answers three questions that the table of numbers was hiding: how much it enlarges areas, whether what it did can be undone, and how much information it throws away. In ML papers, the answers go by the names determinant, inverse and rank.

# Each button is a matrix

Mark each point of the photo by its position relative to the center. The point \\((2, \\; 1)\\) is 2 to the right and 1 up. It is the vector of lesson 13, with the center of the photo playing the origin.

The stretch button doubles the width, and the point \\((2, \\; 1)\\) goes to \\((4, \\; 1)\\). The one doing that is a diagonal matrix, like the ones in lesson 16:

\\[
\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 \\cdot 2 + 0 \\cdot 1 \\\\ 0 \\cdot 2 + 1 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}
\\]

The mirror button swaps right and left, and \\((2, \\; 1)\\) goes to \\((-2, \\; 1)\\). The slant button pushes each point to the right, and the higher the point, the farther it goes: a point at height 1 moves 1, a point at height 2 moves 2, and a point at height 0 stays put. The point \\((2, \\; 1)\\) goes to \\((3, \\; 1)\\). It is what italics do to a letter, and the technical name is **shear**.

| Button | Matrix | Where \\((2, \\; 1)\\) goes |
|---|---|---|
| stretch | \\(\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) | \\((4, \\; 1)\\) |
| mirror | \\(\\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) | \\((-2, \\; 1)\\) |
| slant | \\(\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}\\) | \\((3, \\; 1)\\) |

Check the last row: \\(1 \\cdot 2 + 1 \\cdot 1 = 3\\) and \\(0 \\cdot 2 + 1 \\cdot 1 = 1\\).

## The columns say it all

Lesson 16 left one fact for later: column \\(j\\) of a matrix is what it returns when input \\(j\\) is 1 and the others are 0. In the plane, those inputs are the arrows \\((1, \\; 0)\\), one step to the right, and \\((0, \\; 1)\\), one step up. So **the first column is the place where \\((1, \\; 0)\\) goes, and the second is the place where \\((0, \\; 1)\\) goes**.

In the slant matrix, the first column is \\((1, \\; 0)\\): the arrow lying flat, at height 0, did not move. The second is \\((1, \\; 1)\\): the standing arrow tipped over to the right.

The two columns are enough to find where any point ends up. The point \\((2, \\; 1)\\) is 2 steps to the right and 1 up, or \\(2 \\cdot (1, \\; 0) + 1 \\cdot (0, \\; 1)\\). Since the matrix is linear (lesson 16), it can act on each term and add afterwards, and the point goes to 2 times the first column plus 1 time the second:

\\[
2 \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} + 1 \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}
\\]

This works for any matrix. Take the bakery's matrix from lesson 16, with only the flour and egg rows. Here it is called \\(A\\), because the letter \\(R\\) is reserved for the rotation:

\\[
A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\end{bmatrix}
\\]

There, the columns were what one tray of bread and one tray of cake use up. Here they are the places where the two arrows go, \\((3, \\; 1)\\) and \\((1, \\; 2)\\), and the point \\((2, \\; 1)\\) goes to \\(2 \\cdot (3, \\; 1) + 1 \\cdot (1, \\; 2) = (7, \\; 4)\\).

{{ result_chart(id="grade", title="What a matrix does to the grid", description="Interactive figure: a grid of the plane and a letter F, before and after going through a matrix of four adjustable numbers. At the start the matrix is the slant one, with columns (1, 0) and (1, 1), and the point (2, 1) goes to (3, 1).") }}

The pale grid is the plane before the matrix, and the dark one, after. Go through the buttons and change the four numbers. The lines of the grid stay straight, and the center never moves. The ones that were parallel stay parallel and evenly spaced, though the gap between them can change size. In the extreme case, the "Flatten" button, they all land on a single line; it comes back later. That is the picture of the word "linear". An effect that bends the lines, like a fisheye lens, does not fit in any matrix.

## Rotating

To build the matrix of a movement, all you need is to find out where the two arrows go. In the 90° counterclockwise turn, the one that fixes the photo of the receipt, the arrow \\((1, \\; 0)\\) pointed right and now points up: \\((0, \\; 1)\\). The arrow \\((0, \\; 1)\\) pointed up and now points left: \\((-1, \\; 0)\\). With the two destinations in the columns, the matrix is ready:

\\[
R = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}
\\]

\\[
R \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 0 \\cdot 2 + (-1) \\cdot 1 \\\\ 1 \\cdot 2 + 0 \\cdot 1 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 2 \\end{bmatrix}
\\]

For any angle \\(\\theta\\), lesson 14 already has the answer. The arrow \\((1, \\; 0)\\) has length 1 and, turned by \\(\\theta\\), ends at the point of the circle of radius 1 that sits at that angle, \\((\\cos\\theta, \\; \\sin\\theta)\\). The arrow \\((0, \\; 1)\\) stays 90° ahead of it: put \\((\\cos\\theta, \\; \\sin\\theta)\\) through the matrix \\(R\\) and out comes \\((-\\sin\\theta, \\; \\cos\\theta)\\). These two columns make up the **rotation matrix**:

\\[
R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}
\\]

With \\(\\theta = 90^{\\circ}\\), the cosine is 0 and the sine is 1, and the formula returns \\(R\\). For another angle with round numbers, use the angle of the vector \\((0.6, \\; 0.8)\\) from lesson 13, which has norm 1 and sits about 53° from the horizontal:

\\[
\\begin{bmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 1.2 - 0.8 \\\\ 1.6 + 0.6 \\end{bmatrix} = \\begin{bmatrix} 0.4 \\\\ 2.2 \\end{bmatrix}
\\]

# One after the other

Rotate the photo and then stretch it. Call the matrix of the stretch button \\(D\\). The point \\((2, \\; 1)\\) goes to \\((-1, \\; 2)\\) in the turn and to \\((-2, \\; 2)\\) in the stretch. In the opposite order, it goes to \\((4, \\; 1)\\) in the stretch and to \\((-1, \\; 4)\\) in the turn. A 4 by 3 photo, rotated and then stretched, ends up 6 wide and 4 tall. Stretched and then rotated, it ends up 3 wide and 8 tall.

Applying one matrix after another is the product of lesson 17, which is read from right to left. "Rotate and then stretch" is \\(DR\\), because \\(R\\) is right next to the vector and acts first:

\\[
\\begin{aligned}
DR &= \\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & -2 \\\\ 1 & 0 \\end{bmatrix} \\\\[4pt]
RD &= \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 0 & -1 \\\\ 2 & 0 \\end{bmatrix}
\\end{aligned}
\\]

Two rotations escape the rule about order, because the angles add up: \\(R(\\theta\_1)\\,R(\\theta\_2) = R(\\theta\_1 + \\theta\_2)\\). Turning 30° and then 60° is the same as turning 60° and then 30°. Two 90° turns give \\(R \\cdot R\\), the matrix with \\(-1\\) in both positions of the diagonal, which sends each point to the opposite side of the center: the 180° turn. Hold on to the sum of the angles, which comes back at the end of the lesson.

# How much the area changes

Stretch the photo to twice the width and it takes up twice the area. Rotate it, and the area does not change. To measure this for any matrix, look at the square that has the arrows \\((1, \\; 0)\\) and \\((0, \\; 1)\\) as sides. It has area 1 and becomes the parallelogram that has the two columns as sides.

With the matrix \\(A\\), the corners of the parallelogram are \\((0, \\; 0)\\), \\((3, \\; 1)\\), \\((4, \\; 3)\\) and \\((1, \\; 2)\\). Draw a 4 by 3 rectangle around it, with area 12, and take away the leftovers:

- two triangles with legs 3 and 1, each one half of a 3 by 1 rectangle: area 3 in all
- two triangles with legs 1 and 2: area 2 in all
- two little squares of side 1 in the corners: area 2 in all

That leaves \\(12 - 3 - 2 - 2 = 5\\). The matrix \\(A\\) multiplies areas by 5.

{{ result_chart(id="determinante", title="The square of side 1 becomes a parallelogram", description="Interactive figure: the two columns of a matrix, with tips you can drag, and the parallelogram they form. With the columns (3, 1) and (1, 2), the 4 by 3 rectangle around it has area 12, the leftovers add up to 7 and the parallelogram has area 5.") }}

Now with letters. Call the four numbers of the matrix \\(a\\), \\(b\\), \\(c\\) and \\(d\\), with columns \\((a, \\; c)\\) and \\((b, \\; d)\\). The drawing assumes all four are positive and the first column lies flatter than the second, as in \\(A\\); the formula it gives holds for any matrix. The rectangle has width \\(a + b\\) and height \\(c + d\\). One pair of triangles adds up to \\(ac\\), the other to \\(bd\\), and each corner rectangle measures \\(b\\) by \\(c\\):

\\[
\\begin{aligned}
\\text{area} &= (a + b)(c + d) - ac - bd - 2bc \\\\
&= ac + ad + bc + bd - ac - bd - 2bc \\\\
&= ad - bc
\\end{aligned}
\\]

This number is the **determinant** of the matrix. It is written \\(\\det(A)\\). Read it as "determinant of A":

\\[
\\det \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc
\\]

It is the product of one diagonal minus the product of the other. For \\(A\\), \\(3 \\cdot 2 - 1 \\cdot 1 = 5\\), as with the leftovers. The factor holds for any figure, because the grid is made of equal little squares and they all become equal parallelograms.

The editor's buttons, by the same calculation:

| Button | Determinant | What happens |
|---|---|---|
| stretch | \\(2 \\cdot 1 - 0 \\cdot 0 = 2\\) | the area doubles |
| slant | \\(1 \\cdot 1 - 1 \\cdot 0 = 1\\) | the area does not change |
| rotate 90° | \\(0 \\cdot 0 - (-1) \\cdot 1 = 1\\) | the area does not change |
| mirror | \\((-1) \\cdot 1 - 0 \\cdot 0 = -1\\) | the area does not change, and the photo comes out backwards |

The shear bends the photo without changing the area, like a deck of cards pushed sideways, which ends up crooked and still has the same cards. The rotation by any angle has determinant \\(\\cos\\theta \\cdot \\cos\\theta - (-\\sin\\theta) \\cdot \\sin\\theta\\), which is \\(\\cos^2\\theta + \\sin^2\\theta\\) and equals 1 by lesson 14.

The negative sign of the mirror warns that the figure has been flipped: a text in the photo now reads from back to front, and no rotation fixes that. The size of the determinant says how much the area grows, and the sign says whether there was a mirroring. In the figure, drag the tip of one column until it crosses the other and watch the sign change.

In a product, the area factors multiply: \\(\\det(AB) = \\det(A) \\cdot \\det(B)\\). The determinant of \\(DR\\) is \\(0 \\cdot 0 - (-2) \\cdot 1 = 2\\), the 2 of the stretch times the 1 of the turn.

## Determinant zero

Suppose the bakery changes the cake recipe, and the cake starts using exactly the same as the bread, 3 kg of flour and 1 egg:

\\[
B = \\begin{bmatrix} 3 & 3 \\\\ 1 & 1 \\end{bmatrix} \\qquad \\det(B) = 3 \\cdot 1 - 3 \\cdot 1 = 0
\\]

The two columns point the same way, and the parallelogram has closed. The whole plane went with it: the point \\((x, \\; y)\\) goes to \\(x \\cdot (3, \\; 1) + y \\cdot (3, \\; 1) = (x + y) \\cdot (3, \\; 1)\\), and everything lands on the line through the origin and \\((3, \\; 1)\\).

The "Flatten" button of the first figure does something similar with the matrix of rows \\((1, \\; 0)\\) and \\((0, \\; 0)\\): it sets the height to zero, and all that is left of each point is its shadow on the horizontal axis. A movement like that is called a **projection**.

{{ lesson_video(name="grade-em-movimento-en", title="Animation: the same grid under three matrices", caption="The slant matrix keeps the area of the square, the bakery's multiplies it by 5, and the one where cake equals bread flattens everything onto a line.") }}

# Undoing

Without the editor's history, how do you get back to the photo you had before? Each button has another one that cancels it:

| Button | What undoes it | Matrix that undoes it |
|---|---|---|
| stretch | shrinking the width to half | \\(\\begin{bmatrix} 0.5 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) |
| slant | slanting the other way | \\(\\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\end{bmatrix}\\) |
| rotate 90° | rotating 90° clockwise | \\(\\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}\\) |
| mirror | mirroring again | \\(\\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) |

The matrix that undoes \\(A\\) is the **inverse** of \\(A\\). It is written \\(A^{-1}\\). Read it as "A inverse". Applying \\(A\\) and then \\(A^{-1}\\) returns each point to the place it left, which is what the identity of lesson 16 does:

\\[
A^{-1}A = I
\\]

The exponent is the one from lesson 3, where \\(a^{-1}\\) was \\(1/a\\), the number that multiplied by \\(a\\) gives 1.

For the bakery's matrix, undoing is useful. In lesson 16, the order of 4 trays of bread and 2 of cake gave a list with 14 kg of flour and 8 eggs. Go the other way: all you have is the list \\((14, \\; 8)\\) and you want the order \\((x, \\; y)\\).

\\[
\\begin{aligned}
3x + y &= 14 \\\\
x + 2y &= 8
\\end{aligned}
\\]

Multiply the first equation by 2, so that both have \\(2y\\): \\(6x + 2y = 28\\). Subtract the second, and the \\(y\\) disappears: \\(5x = 20\\), so \\(x = 4\\). Back in the first one, \\(y = 14 - 3 \\cdot 4 = 2\\).

The same move with letters solves every case at once:

\\[
\\begin{aligned}
ax + by &= p \\\\
cx + dy &= q
\\end{aligned}
\\]

Multiply the first by \\(d\\), the second by \\(b\\), and subtract: \\((ad - bc)\\,x = dp - bq\\). For \\(y\\), multiply the first by \\(c\\), the second by \\(a\\), and subtract the first from the second: \\((ad - bc)\\,y = aq - cp\\). The determinant showed up on its own, and it moves across as a division:

\\[
x = \\frac{dp - bq}{ad - bc} \\qquad y = \\frac{-cp + aq}{ad - bc}
\\]

Each answer combines \\(p\\) and \\(q\\) with fixed numbers, and that is a matrix times the vector \\((p, \\; q)\\). That matrix is the inverse:

\\[
\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}
\\]

In words: swap the two numbers on the diagonal, flip the sign of the other two and divide everything by the determinant. For the bakery:

\\[
A^{-1} = \\frac{1}{5} \\begin{bmatrix} 2 & -1 \\\\ -1 & 3 \\end{bmatrix} = \\begin{bmatrix} 0.4 & -0.2 \\\\ -0.2 & 0.6 \\end{bmatrix}
\\]

\\[
A^{-1} \\begin{bmatrix} 14 \\\\ 8 \\end{bmatrix} = \\begin{bmatrix} 5.6 - 1.6 \\\\ -2.8 + 4.8 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}
\\]

The order is back.

The determinant sits in the denominator. With the matrix \\(B\\), the one where cake equals bread, the formula tells you to divide by zero, and the bakery explains why. The orders \\((4, \\; 2)\\), \\((3, \\; 3)\\) and \\((6, \\; 0)\\) all give the list \\((18, \\; 6)\\): with equal recipes, the list only counts how many trays there were, without saying of what. Whoever receives \\((18, \\; 6)\\) has no way of knowing which of the three it was, and no matrix can guess. A matrix with determinant zero has no inverse, and it is called **singular**. A photo flattened into a streak does not come back either.

## The best line in one line

In lesson 11, the best line for the rents came out of two partial derivatives set to zero, and exercise 6 of lesson 10 separated the sums that appear in them. You can build that system straight from the data. Stack the six apartments in a matrix \\(X\\) of shape \\(6 \\times 2\\), with the areas in the first column and the number 1 in the second, the one that multiplies \\(b\\). Put the rents in a vector \\(\\mathbf{y}\\). Then

\\[
\\begin{aligned}
X^{\\top}X &= \\begin{bmatrix} 19{,}900 & 330 \\\\ 330 & 6 \\end{bmatrix} \\\\[4pt]
X^{\\top}\\mathbf{y} &= \\begin{bmatrix} 709{,}000 \\\\ 12{,}000 \\end{bmatrix}
\\end{aligned}
\\]

Each number of \\(X^{\\top}X\\) is the dot product of two columns of \\(X\\) (lesson 17): the areas with the areas, the areas with the column of 1s, and the column of 1s with itself. With the two parameters in a vector \\(\\mathbf{w} = (w, \\; b)\\), the system and the solution become

\\[
\\begin{aligned}
X^{\\top}X\\,\\mathbf{w} &= X^{\\top}\\mathbf{y} \\\\[4pt]
\\mathbf{w} &= (X^{\\top}X)^{-1}X^{\\top}\\mathbf{y}
\\end{aligned}
\\]

Row by row, the first equality says that \\(19{,}900\\,w + 330\\,b = 709{,}000\\) and that \\(330\\,w + 6\\,b = 12{,}000\\), the two equations of lesson 11 with the sums worked out. It is a system like the bakery's, with larger numbers. The determinant is \\(19{,}900 \\cdot 6 - 330 \\cdot 330 = 10{,}500\\), and the formula of the inverse gives

\\[
\\begin{aligned}
w &= \\frac{6 \\cdot 709{,}000 - 330 \\cdot 12{,}000}{10{,}500} \\\\[4pt]
&= \\frac{294{,}000}{10{,}500} = 28 \\\\[10pt]
b &= \\frac{-330 \\cdot 709{,}000 + 19{,}900 \\cdot 12{,}000}{10{,}500} \\\\[4pt]
&= \\frac{4{,}830{,}000}{10{,}500} = 460
\\end{aligned}
\\]

They are the 28 and the 460 of lesson 2.

That first equality goes by the name **normal equations**. It holds for any number of features, because each extra feature is just one more column in \\(X\\). The second is the one that can fail: it asks for the inverse of \\(X^{\\top}X\\), which does not exist when that matrix is singular. All it takes is one column of \\(X\\) repeating the information of another, like the area in square meters next to the area in square feet. Then the normal equations still have solutions, but infinitely many: many combinations of weights give exactly the same predictions.

# What is left after flattening

The matrix \\(B\\) flattens the plane onto a line, and \\(A\\) flattens nothing. The number that separates the two is the **rank**: the dimension of what is left after the matrix acts. The rank of \\(A\\) is 2, because the results still cover the whole plane. The rank of \\(B\\) is 1, a line. The matrix of all zeros sends everything to the origin and has rank 0.

The rank can be read from the columns. Everything the matrix returns is a linear combination of its columns (lesson 13), and the set of those combinations is the **span** of the columns. Two columns that do not lie on the same line through the origin span the plane. When one is a multiple of the other, the two together only span a line. Columns in which none is a combination of the others are **linearly independent**, and the rank is the number of independent columns.

{{ result_chart(id="posto", title="Sixteen orders and the lists they produce", description="Interactive figure: one panel with 16 orders of bread and cake and another with the list of flour and eggs of each one. A control takes the cake recipe from (1, 2) to (3, 1), which is the bread recipe. At the start the determinant is 5 and the 16 lists are different. At the end it is 0 and 7 lists are left, all on one line.") }}

Move the control slowly to the end. The lists squeeze together, and only at the last step do they pile up. The four highlighted orders, all with 3 trays, end at the same list.

Flattening has another symptom. With \\(B\\), the arrow \\((1, \\; -1)\\) goes to \\((3 - 3, \\; 1 - 1) = (0, \\; 0)\\): swapping one tray of cake for one of bread does not change the list. A matrix with an inverse never does that. If \\(A\\mathbf{v} = \\mathbf{0}\\), then \\(\\mathbf{v} = A^{-1}\\mathbf{0} = \\mathbf{0}\\), and the only arrow that goes to the origin is the one that was already there. Only the matrices that flatten send a nonzero vector to zero. And every matrix that flattens does it: when \\(ad - bc = 0\\), the arrow \\((d, \\; -c)\\) goes to \\((ad - bc, \\; cd - dc) = (0, \\; 0)\\). In \\(B\\), it is \\((1, \\; -1)\\) itself. (If \\(c\\) and \\(d\\) are zero, use \\((b, \\; -a)\\). If all four are zero, any arrow will do.) Lesson 21 starts from this fact.

In larger matrices the idea is the same, and the rank never exceeds the smaller side of the matrix. A layer that receives 768 numbers and returns 64 has rank 64 at most, and throws the rest away on purpose. In the LoRA of lesson 17, the product of the two thin matrices has rank \\(r\\) at most, and that is the "low-rank" in the name.

# Matrices that do not deform

The rotation and the mirror are the buttons that do not deform the photo: lengths and angles come out as they went in. Matrices like that are called **orthogonal**.

You can recognize them by their columns. The arrows \\((1, \\; 0)\\) and \\((0, \\; 1)\\) have length 1 and are perpendicular, and they have to stay that way after the matrix. So the dot product of each column with itself is 1, and the dot product of one with the other is 0 (lesson 15).

Call the matrix \\(Q\\), the usual letter for orthogonal matrices (here it has nothing to do with the queries of lesson 19). Those dot products are the entries of \\(Q^{\\top}Q\\), since the rows of \\(Q^{\\top}\\) are the columns of \\(Q\\). For the 53° rotation:

\\[
\\begin{aligned}
Q^{\\top}Q &= \\begin{bmatrix} 0.6 & 0.8 \\\\ -0.8 & 0.6 \\end{bmatrix} \\begin{bmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 0.36 + 0.64 & -0.48 + 0.48 \\\\ -0.48 + 0.48 & 0.64 + 0.36 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}
\\end{aligned}
\\]

The definition fits in one line: \\(Q^{\\top}Q = I\\). Compare it with \\(A^{-1}A = I\\): **the inverse of an orthogonal matrix is its transpose**, and it comes with no calculation at all.

The guarantee about lengths follows from there. The square of the norm is the dot product of the vector with itself, which is written \\(\\mathbf{x}^{\\top}\\mathbf{x}\\) (lesson 17). For the vector after the rotation:

\\[
\\begin{aligned}
\\lVert Q\\mathbf{x} \\rVert^2 &= (Q\\mathbf{x})^{\\top}(Q\\mathbf{x}) = \\mathbf{x}^{\\top}Q^{\\top}Q\\,\\mathbf{x} \\\\[4pt]
&= \\mathbf{x}^{\\top}\\mathbf{x} = \\lVert \\mathbf{x} \\rVert^2
\\end{aligned}
\\]

The second step uses the rule \\((AB)^{\\top} = B^{\\top}A^{\\top}\\), and the third replaces \\(Q^{\\top}Q\\) with the identity. With two different vectors the calculation is the same, so dot products are preserved, and so are the angles, which come from them.

Test it with the vector \\((3, \\; 4)\\), of norm 5:

\\[
\\begin{gathered}
Q \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 1.8 - 3.2 \\\\ 2.4 + 2.4 \\end{bmatrix} = \\begin{bmatrix} -1.4 \\\\ 4.8 \\end{bmatrix} \\\\[10pt]
\\sqrt{1.96 + 23.04} = 5
\\end{gathered}
\\]

The determinant of an orthogonal matrix is 1, or \\(-1\\) when it mirrors. The converse does not hold: the shear has determinant 1 and takes \\((0, \\; 1)\\), of length 1, to \\((1, \\; 1)\\), of length about 1.41. Orthogonal matrices come back in lessons 21 and 22.

# Position as a rotation: RoPE

The attention of lesson 19 does not see the order of the tokens, and the remedy in lesson 14 was to add to the embedding a vector that marks the position. RoPE, by Su and colleagues (2024, "RoFormer: Enhanced Transformer with Rotary Position Embedding", in the journal Neurocomputing), uses rotations. Before the scores are computed, the query and the key of each token are rotated by an angle proportional to its position: the token at position \\(m\\) turns \\(m \\cdot \\theta\\).

To keep the arithmetic doable in your head, take \\(\\theta = 90^{\\circ}\\), the matrix \\(R\\) of this lesson, with a made-up query \\(\\mathbf{q} = (1, \\; 2)\\) and a made-up key \\(\\mathbf{k} = (3, \\; 1)\\). Put the query at position 1 and the key at position 3. The query turns once, and the key, three times:

\\[
\\begin{aligned}
R\\mathbf{q} &= (-2, \\; 1) \\qquad R^3\\mathbf{k} = (1, \\; -3) \\\\
\\text{score} &= (-2) \\cdot 1 + 1 \\cdot (-3) = -5
\\end{aligned}
\\]

Now push the pair one place forward, with the query at position 2 and the key at position 4. The key goes all the way around and stops where it started:

\\[
\\begin{aligned}
R^2\\mathbf{q} &= (-1, \\; -2) \\qquad R^4\\mathbf{k} = (3, \\; 1) \\\\
\\text{score} &= (-1) \\cdot 3 + (-2) \\cdot 1 = -5
\\end{aligned}
\\]

The score did not change. What counts is the difference between the two positions, 2 in both cases, and not where the pair sits in the sentence.

The reason lies in two properties of rotations. Write the score as a product of matrices, with the rule of the transpose:

\\[
\\begin{aligned}
&(R(m\\theta)\\,\\mathbf{q})^{\\top}(R(n\\theta)\\,\\mathbf{k}) \\\\[4pt]
&\\quad = \\mathbf{q}^{\\top}R(m\\theta)^{\\top}R(n\\theta)\\,\\mathbf{k}
\\end{aligned}
\\]

The matrix \\(R(m\\theta)\\) is orthogonal, so its transpose is its inverse, the turn back \\(R(-m\\theta)\\). And two rotations in a row add their angles. The middle of the expression becomes a single rotation:

\\[
\\begin{aligned}
R(m\\theta)^{\\top}R(n\\theta) &= R(-m\\theta)\\,R(n\\theta) \\\\[4pt]
&= R((n - m)\\,\\theta)
\\end{aligned}
\\]

Only the difference \\(n - m\\) appears. In the example it is 2, a 180° turn, which takes \\(\\mathbf{k}\\) to \\((-3, \\; -1)\\), and \\((1, \\; 2) \\cdot (-3, \\; -1) = -5\\). It is what you want from a language model: "bank" two positions before "failed" should count the same at the beginning and at the end of the text. Order is part of it too: with the key one position after the query, the score is \\((1, \\; 2) \\cdot (-1, \\; 3) = 5\\); one position before, \\((1, \\; 2) \\cdot (1, \\; -3) = -5\\).

In the real method, the vectors have dozens or hundreds of numbers, grouped in pairs. Each pair turns like a point of the plane, at the speed of one of the hands of the positional encoding of lesson 14, from the fast ones to the slow ones. The values do not rotate.

# What a layer does to space

The layer of lesson 16 computes \\(W\\mathbf{x} + \\mathbf{b}\\). The matrix \\(W\\) rotates, stretches, slants and, with low rank, flattens. The bias shifts everything, something no matrix does on its own, and the whole is called an **affine transformation**. Then the ReLU zeroes the negative coordinates and folds the grid. Because of that fold, two layers with an activation in between do not merge into one, the way they did in lesson 17.

# In code

```python
import numpy as np

A = np.array([[3, 1], [1, 2]])
print(np.linalg.det(A))             # 5.000000000000001
print(np.linalg.inv(A))             # [[ 0.4 -0.2] [-0.2  0.6]]
print(np.linalg.solve(A, [14, 8]))  # [4. 2.]

B = np.array([[3, 3], [1, 1]])
print(np.linalg.matrix_rank(B))     # 1

areas = np.array([30, 40, 50, 60, 70, 80])
rents = np.array([1300, 1500, 1950, 2100, 2550, 2600])
X = np.column_stack([areas, np.ones(6, dtype=int)])
print(X.T @ X)                      # [[19900 330] [330 6]]
print(np.linalg.solve(X.T @ X, X.T @ rents))  # [ 28. 460.]
```

The determinant of \\(A\\) came with a stray 1 in the fifteenth decimal place. That is rounding, and because of it you do not test `det == 0` to find out whether a matrix is singular. Use `matrix_rank`.

The `solve` function solves the system without building the inverse, which is faster and makes smaller errors. As for `np.linalg.inv(B)`, it ends in the error `Singular matrix`. In PyTorch the names are the same, with `torch.linalg` in front.

# Where people stumble

The most common mistake is reading the destinations from the rows. In the matrix \\(R\\), with rows \\((0, \\; -1)\\) and \\((1, \\; 0)\\), the arrow \\((1, \\; 0)\\) goes to the first column, \\((0, \\; 1)\\), and not to the first row. When in doubt, multiply the matrix by \\((1, \\; 0)\\) and see what comes out.

The second is writing the product in the order of speech. "Rotate and then stretch" is \\(DR\\), with the matrix that acts first on the right, next to the vector.

# Summary

| Symbol or term | What it means |
|---|---|
| columns of a matrix | the places where \\((1, \\; 0)\\) and \\((0, \\; 1)\\) go |
| \\(R(\\theta)\\) | rotation matrix, with columns \\((\\cos\\theta, \\; \\sin\\theta)\\) and \\((-\\sin\\theta, \\; \\cos\\theta)\\) |
| shear | pushing each point sideways, in proportion to its height |
| projection | erasing one direction, like the shadow of each point on an axis |
| \\(AB\\) | applying \\(B\\) and then \\(A\\) |
| \\(\\det(A) = ad - bc\\) | determinant: the factor that multiplies areas, negative when there is a mirroring |
| \\(A^{-1}\\) | inverse: the matrix that undoes \\(A\\), with \\(A^{-1}A = I\\) |
| singular matrix | has determinant zero, flattens the plane and has no inverse |
| rank | dimension of what is left, equal to the number of linearly independent columns |
| span | everything you can reach with linear combinations of the columns |
| orthogonal matrix | \\(Q^{\\top}Q = I\\): preserves lengths and angles, and its inverse is its transpose |
| normal equations | \\(X^{\\top}X\\,\\mathbf{w} = X^{\\top}\\mathbf{y}\\), the system that gives the best line |
| RoPE | rotating queries and keys according to position, so that position enters the score only through the difference between the positions of the two tokens |
| affine transformation | a matrix followed by a shift, \\(W\\mathbf{x} + \\mathbf{b}\\) |

# Exercises

**1.** A new button takes the arrow \\((1, \\; 0)\\) to \\((0, \\; 2)\\) and the arrow \\((0, \\; 1)\\) to \\((-1, \\; 0)\\).

a) Write the matrix.  
b) Where does the point \\((2, \\; 1)\\) go?  
c) What is the determinant, and what does it say about the photo?

{% solution() %}
a) The destinations go in the columns:

\\[
\\begin{bmatrix} 0 & -1 \\\\ 2 & 0 \\end{bmatrix}
\\]

b) \\(2 \\cdot (0, \\; 2) + 1 \\cdot (-1, \\; 0) = (-1, \\; 4)\\).

c) \\(0 \\cdot 0 - (-1) \\cdot 2 = 2\\). The area doubles, and the positive sign says there is no mirroring. It is the matrix \\(RD\\) of the text, stretching and then rotating 90°.
{% end %}

**2.** Call the mirror \\(M\\), the matrix with rows \\((-1, \\; 0)\\) and \\((0, \\; 1)\\). Compute the matrix of "mirror and then rotate 90°" and the matrix of "rotate 90° and then mirror". Where does each one take the point \\((2, \\; 1)\\)?

{% solution() %}
The one that acts first goes on the right:

\\[
\\begin{aligned}
RM &= \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 0 & -1 \\\\ -1 & 0 \\end{bmatrix} \\\\[10pt]
MR &= \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}
\\end{aligned}
\\]

With \\(RM\\), the point goes to \\((-1, \\; -2)\\): the mirror takes it to \\((-2, \\; 1)\\), and the turn, to \\((-1, \\; -2)\\). With \\(MR\\), it goes to \\((1, \\; 2)\\): the turn takes it to \\((-1, \\; 2)\\), and the mirror, to \\((1, \\; 2)\\). Both have determinant \\(-1\\), the \\(-1\\) of the mirror times the 1 of the turn.
{% end %}

**3.** Compute the determinant and say what each matrix does to areas.

a) \\(\\begin{bmatrix} 4 & 2 \\\\ 1 & 3 \\end{bmatrix}\\)  
b) \\(\\begin{bmatrix} 1 & 3 \\\\ 4 & 2 \\end{bmatrix}\\)  
c) \\(\\begin{bmatrix} 2 & -1 \\\\ -4 & 2 \\end{bmatrix}\\)

{% solution() %}
a) \\(4 \\cdot 3 - 2 \\cdot 1 = 10\\). Areas become 10 times larger: a photo of 12 cm² comes out with 120.

b) \\(1 \\cdot 2 - 3 \\cdot 4 = -10\\). Areas also become 10 times larger, and the figure comes out mirrored.

c) \\(2 \\cdot 2 - (-1) \\cdot (-4) = 0\\). The second column, \\((-1, \\; 2)\\), is the first times \\(-0.5\\), and the matrix flattens the plane onto a line.
{% end %}

**4.** Use the inverse of the bakery's matrix.

a) In lesson 16, Tuesday's list had 6 kg of flour and 7 eggs. What was the order?  
b) Compute \\(AA^{-1}\\), with the inverse on the right side.

{% solution() %}
a) \\((0.4 \\cdot 6 - 0.2 \\cdot 7, \\; -0.2 \\cdot 6 + 0.6 \\cdot 7) = (2.4 - 1.4, \\; -1.2 + 4.2) = (1, \\; 3)\\). One tray of bread and three of cake, as in lesson 16.

b)

\\[
\\begin{aligned}
AA^{-1} &= \\begin{bmatrix} 1.2 - 0.2 & -0.6 + 0.6 \\\\ 0.4 - 0.4 & -0.2 + 1.2 \\end{bmatrix} \\\\[4pt]
&= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}
\\end{aligned}
\\]

The inverse undoes from both sides.
{% end %}

**5.** Consider the matrix \\(F\\), with rows \\((2, \\; 4)\\) and \\((1, \\; 2)\\).

a) Compute the determinant.  
b) Find two different inputs that give the same output.  
c) Find a nonzero vector that it sends to \\((0, \\; 0)\\).  
d) What is the rank, and on which line does everything land?

{% solution() %}
a) \\(2 \\cdot 2 - 4 \\cdot 1 = 0\\).

b) The columns are \\((2, \\; 1)\\) and \\((4, \\; 2)\\), the second equal to 2 times the first. So \\((2, \\; 0)\\) and \\((0, \\; 1)\\) both go to \\((4, \\; 2)\\). There are other answers.

c) \\((2, \\; -1)\\): two times the first column minus one time the second gives \\((4 - 4, \\; 2 - 2) = (0, \\; 0)\\).

d) The rank is 1. Everything lands on the line of the multiples of \\((2, \\; 1)\\).
{% end %}

**6.** Consider the matrix \\(G\\), with rows \\((0.8, \\; 0.6)\\) and \\((0.6, \\; -0.8)\\).

a) Show that it is orthogonal.  
b) Compute the determinant. Does it rotate or mirror?  
c) What is the inverse of \\(G\\)?

{% solution() %}
a) The columns are \\((0.8, \\; 0.6)\\) and \\((0.6, \\; -0.8)\\). Each one has norm 1, because \\(0.64 + 0.36 = 1\\), and the dot product of the two is \\(0.48 - 0.48 = 0\\).

b) \\(0.8 \\cdot (-0.8) - 0.6 \\cdot 0.6 = -0.64 - 0.36 = -1\\). It mirrors.

c) The transpose. Since the rows of \\(G\\) are equal to its columns, the transpose is \\(G\\) itself: it undoes itself, like every mirror.
{% end %}

**7.** In lesson 11, the table of the rents used the areas minus the mean, \\(x\_i - 55\\). Build \\(X\\) with that column in place of the areas, next to the column of 1s. The sums are \\(\\sum (x\_i - 55)^2 = 1{,}750\\), \\(\\sum (x\_i - 55) = 0\\), \\(\\sum (x\_i - 55)\\,y\_i = 49{,}000\\) and \\(\\sum y\_i = 12{,}000\\). Write \\(X^{\\top}X\\) and \\(X^{\\top}\\mathbf{y}\\), solve the system and say which line came out.

{% solution() %}
\\[
\\begin{aligned}
X^{\\top}X &= \\begin{bmatrix} 1{,}750 & 0 \\\\ 0 & 6 \\end{bmatrix} \\\\[4pt]
X^{\\top}\\mathbf{y} &= \\begin{bmatrix} 49{,}000 \\\\ 12{,}000 \\end{bmatrix}
\\end{aligned}
\\]

The matrix is diagonal, and each equation has a single unknown: \\(1{,}750\\,w = 49{,}000\\) gives \\(w = 28\\), and \\(6\\,b = 12{,}000\\) gives \\(b = 2{,}000\\).

The line is \\(\\hat{y} = 28\\,(x - 55) + 2{,}000 = 28x + 460\\), the same as before. Subtracting the mean left the two columns of \\(X\\) perpendicular, with dot product zero, and the two parameters stopped interfering with each other.
{% end %}

**8.** In RoPE with \\(\\theta = 90^{\\circ}\\), take \\(\\mathbf{q} = (2, \\; 1)\\) and \\(\\mathbf{k} = (1, \\; 3)\\).

a) Compute the score with the query at position 0 and the key at position 1.  
b) Compute the score with the query at position 2 and the key at position 3.  
c) Compute the score with the query at position 0 and the key at position 4. What went wrong, and how does the real RoPE avoid it?

{% solution() %}
a) The query does not turn, and the key turns once: \\(R\\mathbf{k} = (-3, \\; 1)\\). The score is \\(2 \\cdot (-3) + 1 \\cdot 1 = -5\\).

b) \\(R^2\\mathbf{q} = (-2, \\; -1)\\) and \\(R^3\\mathbf{k} = (3, \\; -1)\\). The score is \\((-2) \\cdot 3 + (-1) \\cdot (-1) = -5\\), equal to the one in item a, because the difference between the positions is 1 in both cases.

c) Four 90° turns go all the way around, and \\(R^4\\mathbf{k} = \\mathbf{k}\\). The score is \\(2 \\cdot 1 + 1 \\cdot 3 = 5\\), the same as for two tokens at the same position. With a single pair and 90° per position, a difference of 4 gets confused with a difference of 0. RoPE uses many pairs, and the slowest ones take tens of thousands of positions to complete one turn.
{% end %}
