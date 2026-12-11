+++
title = "Cadenza: slides for researchers"
description = "A presentation app for Linux and Windows, written in Rust on top of reveal.js, with LaTeX equations, charts made from CSV files, code blocks, and export to HTML, PDF and PowerPoint"
date = "2026-12-11"
weight = 0

[taxonomies]
tags=["software", "rust", "latex", "presentations"]

[extra]
math = true
mermaid = true
toc = true

+++

# Three ways to suffer over a slide

Anyone who presents work with math in it knows the dilemma. In Beamer, the equation comes out perfect, but moving a box two centimeters to the left turns into a negotiation with TikZ, and what you get in the end is a PDF, with no video and no real animation. In [reveal.js](https://revealjs.com), the presentation runs in the browser and looks good, but you write it by hand, in HTML or Markdown, and anything outside the text flow calls for CSS. In visual editors, dragging things around is easy but, on the other hand, Keynote and PowerPoint have no Linux version, and Linux is where I work.

Cadenza is my attempt to get out of that dilemma. It is a desktop presentation app, in the spirit of Keynote and PowerPoint, built on the reveal.js engine and written in Rust with [Tauri](https://tauri.app). It runs on Linux and Windows, works offline and is free software under the MIT license. The first commit dates from October 13, 2026. Two months and twelve versions later, it is at 0.3.7.

This post walks through what the program does, with an eye on what matters to people who live among papers, seminars and thesis committees: LaTeX equations, charts that start from a CSV file, code blocks, diagrams, and an export that does not depend on the computer in the room. At the end, I open the hood and show how it is built.

First, an example. The presentation below is a visual reading of the paper *Attention Is All You Need*[^1], put together with Cadenza and exported as a single HTML file. Click on it and advance with the space bar.

<figure style="width:100%; margin: 1.5em auto;">
  <iframe src="https://rodolfo-viana.github.io/cadenza/attention-is-all-you-need.html" title="Attention Is All You Need: a presentation made with Cadenza" loading="lazy" allowfullscreen style="width:100%; aspect-ratio:16/9; border:1px solid rgba(128,128,128,0.35); border-radius:6px;"></iframe>
  <figcaption style="margin-top: 1px; font-size: 0.8em; opacity: 0.75; line-height:1.5;">Space advances, Esc opens the overview and F goes fullscreen. If you prefer, <a href="https://rodolfo-viana.github.io/cadenza/attention-is-all-you-need.html" target="_blank">open the demo in another tab</a>.
  </figcaption>
</figure>

# Equations

## The equation object

The **Equation** button in the toolbar creates an equation object, which moves and resizes like any other. The inspector has two tabs for editing it. In the **Visual** tab, a MathLive editor lets you build the formula by clicking, with an on-screen math keyboard. In the **LaTeX** tab, you write the source, and this is where copying and pasting from the paper saves the day:

```latex
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
```

The formula on the slide is typeset by [KaTeX](https://katex.org), the same library that draws the math on this site. So the result is this:

\\[
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d\_k}}\right)V
\\]

Switching tabs does not change the saved LaTeX, and whatever the visual editor cannot represent stays editable in the source tab. The box fits the size of the formula, and dragging a corner scales the equation. Both libraries and their fonts ship inside the app, so none of this needs an internet connection.

## Math in the middle of the text

The other way is to write the math inside the text itself, between dollar signs, as in any `.tex` or Markdown file:

```text
Attention divides the dot products by $\sqrt{d_k}$ before the softmax.
```

Use `$...$` for math within the line and `$$...$$` for an equation centered on its own line. It works in text boxes, table cells and shapes. While you edit, you see the source; when you click away, the formula is typeset again.

One implementation detail solves an annoying problem. A slide that says "from $5 to $10" must not become a formula. To avoid the false positive, the detection follows [Pandoc](https://pandoc.org)'s rules: the opening dollar sign must be followed by a non-space character, and the closing one must come right after a non-space character and must not be followed by a digit. For a literal dollar sign, write `\$`.

# Charts from a CSV file

Experimental results usually live in a CSV file, and that is where Cadenza starts. In **Chart > From Data…**, you open a file (CSV, TSV or plain text) or paste cells copied from a spreadsheet. The program reads the table, works out the role of each column and shows every chart that data can make, already drawn with your numbers. One click inserts the one you pick on the slide.

The wiki example uses coffee tasting scores, with made-up values:

```csv
Roast,Score,Low,High
Light,7.8,7.1,8.4
Medium,8.4,7.9,8.9
Dark,7.2,6.5,7.8
```

<figure style="width:90%; height:auto; max-width:90%; display:block; margin: 1.5em auto;">
  <img src="./chart-from-data.png" alt="The Chart from Data dialog with the CSV on the left, the column roles below it and the chart gallery on the right" loading="lazy">
  <figcaption style="margin-top: 1px; font-size: 0.8em; opacity: 0.75; line-height:1.5;">The <i>Chart from Data</i> dialog. In (1), the <code>Low</code> and <code>High</code> columns were recognized as the ends of the error bar. In (2), the gallery with the charts this data can make.
  </figcaption>
</figure>

<figure style="width:90%; height:auto; max-width:90%; display:block; margin: 1.5em auto;">
  <img src="./error-bars.png" alt="A slide with a column chart of the three roasts, each column with its error bar" loading="lazy">
  <figcaption style="margin-top: 1px; font-size: 0.8em; opacity: 0.75; line-height:1.5;">The column chart inserted on the slide, with its error bars.
  </figcaption>
</figure>

## Error bars

As in the example, columns can carry the uncertainty of each value. There are three ways to give it: a symmetric error (**± error**), different errors downward and upward (**− error** and **+ error**), or the two ends of the interval (**Lower end** and **Upper end**). Column, bar, line and dot charts draw these bars.

The data reader recognizes the names we usually give those columns. A column called `sd`, `std`, `sem` or `se`, right after a column of values, becomes a symmetric error. Pairs such as `low` and `high`, `lower` and `upper` or `lcl` and `ucl` become the ends. It also works with the name of the values column as a prefix, as in `dice_sd`. If the guess is wrong, each column has a menu to change its role.

A word of caution: Cadenza draws the bounds you supply. It does not compute confidence intervals or standard deviations. The statistics remain the presenter's job, and the slide's caption has to say what the bar stands for.

## What the data reader accepts

Spreadsheets in many locales, Brazil included, export CSV with semicolons and decimal commas, and that works with no configuration:

```csv
model;dice;dice_sd
Baseline;0,842;0,021
With augmentation;0,867;0,016
With ensemble;0,881;0,012
```

For this table (the numbers are made up), the reader detects the `;` separator, treats the first row as a header, reads `0,842` as a number and marks `dice_sd` as the symmetric error of `dice`. Other things it understands:

- commas, semicolons or tabs as separators, which covers text pasted from a spreadsheet;
- cells that are empty or marked `NA`, `NaN` or `null`, which stay empty in the chart instead of turning into zero;
- data in long form, with one row per observation and a column that says which series it belongs to: give that column the **Groups** role;
- tables written for pgfplots, with braces grouping the content of a cell and LaTeX commands in between, when **Interpret LaTeX braces (pgfplots)** is on.

## Axes, reference lines and where the data came from

Once inserted, the chart stays editable in a data grid in the inspector. You can set the ends of the value axis, give the axes titles, change the point shape of each series (which helps people who cannot tell the colors apart) and add dashed reference lines with a label, such as a baseline or a threshold.

The original CSV is kept inside the presentation, together with the chosen interpretation: separator, header and the role of each column. Selecting the chart shows that source in the inspector, and editing the displayed data does not overwrite it. Months later, you can still tell which table that chart came from.

## Nineteen types

There are 19 chart types: column, bar and area (stacked or not), line, dot plot, streamgraph, pie, donut, treemap, parliament, scatterplot, heatmap, candlestick, Sankey diagram, network graph and maps. Some of them fit research routines well:

- the **dot plot** has an axis that follows the data instead of starting at zero, good for comparing metrics that differ in the second decimal place;
- a confusion matrix in CSV becomes a **heatmap**, and the values can be printed in the cells;
- an edge list, with source, target and value, becomes a **Sankey diagram** or a **network graph**;
- a column with country names or ISO codes becomes a **map**, and choosing a country switches the drawing to its states or provinces.

During the show, a chart can come in piece by piece: first the axes, then one series per click. That helps you tell the result in the order you want the audience to read it. And since everything is drawn as SVG, nothing gets jagged on the projector.

# Code, diagrams and Markdown

Code blocks have syntax highlighting, line numbers and a title field for the file name. The feature that changes how you explain things is **Step highlights**. With `1|2-3|4`, the first click highlights line 1, the next one lines 2 and 3, and the last one line 4, without duplicating the slide. The code is displayed, not executed.

Diagrams are written in [Mermaid](https://mermaid.js.org): flowcharts, sequence, class and state diagrams, entity relationships, Gantt charts, mind maps, timelines. There are template galleries to start from and a visual editor for blocks and connections. Whatever the visual editor does not cover is edited in the source tab, which keeps the text as you wrote it.

For those who already draft their talk in Markdown, **Import Markdown…** turns a reveal.js-style file into editable slides:

```markdown
# Attention is all you need

A reading of the Transformer

---

## Dot-product attention

Each query is compared with every key: $QK^\top / \sqrt{d_k}$.

Note: Explain why we divide by the square root of d_k.

--

## Optional detail

This is a vertical sub-slide of the previous slide.
```

A line with `---` separates slides, `--` creates a vertical sub-slide and everything after `Note:` becomes speaker notes. The first code block on each slide becomes a code object with the language given, a `mermaid` block becomes an editable diagram, and math between dollar signs is kept. The import is a starting point, with no link to the file: editing the `.md` afterwards does not update the slides.

# Showtime

With **Use Presenter Display** on, the show opens two windows: the slides for the audience and, for you, the presenter display, with your notes, the next slide, a timer and the clock. With a projector, each window goes to its own screen. With a single screen, the **X** key switches between them, and in a thesis defense over a video call you only need to share the slides window.

The presenter display also has a teleprompter, which scrolls the current slide's notes in large type at an adjustable speed. You can drag it close to your camera. The audience never sees it.

Three reveal.js features get an interface here and help in a seminar:

- **builds**: the objects on a slide appear one click at a time, in the order you set;
- **Magic Move**, reveal.js's *auto-animate*: objects present on two consecutive slides glide to their new position and size, which is handy for rearranging a diagram without breaking the line of reasoning;
- **vertical sub-slides**: a detail slide sits "below" the main one. In the demo at the top, the left and right arrows go straight past it; if the committee asks, the down arrow takes you to the detail.

# Handing over the file

The working file is the `.cadenza`, which carries the slides, the notes, local media and fonts. The Google Fonts families you choose are embedded in the presentation, so it looks the same on the room's laptop, which never has the font you used. To deliver it, there are four outputs:

| Format | What for | Note |
| --- | --- | --- |
| Single HTML | sending the presentation as one file that opens in any browser | keeps builds and transitions; speaker notes go along |
| Website (folder) | publishing on a static server, such as GitHub Pages | you have to upload the whole folder |
| PDF | reading and printing, one page per slide | each slide's builds come out combined |
| PowerPoint (`.pptx`) | when the event requires it | static slides; equations and diagrams become images |

PowerPoint conversion, in both directions, comes with a report that lists what was approximated, rasterized or omitted. There is no promise of a perfect round trip. The `.cadenza` is the faithful copy, and that is where the editable LaTeX, Mermaid and CSV sources stay.

On privacy: the program works fully offline and asks for no account. It only touches the network when you use a feature that depends on it, such as downloading a font, searching for a photo or playing a YouTube video. The one exception is the update check at startup, which downloads from GitHub a small file with the number of the latest version. It sends nothing about you or your presentations and can be turned off in the settings.

# Under the hood

Cadenza is a Tauri 2 app. The window is a system webview (WebKitGTK on Linux, WebView2 on Windows), and the logic lives in Rust. It is about 23 thousand lines of Rust and almost 15 thousand lines of JavaScript in the interface. Three decisions organize the code.

**Rust owns the document.** The interface never changes the presentation directly. It sends an operation, and Rust validates, sanitizes and applies it, and records the change in the undo history. Changing the size of an equation, for example, is a message like this one:

```json
{
  "op": "updateElements",
  "slide": "<slide id>",
  "updates": [
    { "id": "<object id>", "patch": { "content": { "fontSize": 48 } } }
  ]
}
```

Consecutive edits of the same kind, such as typing, merge into a single undo step. Since every change goes through the same funnel, undo and redo work for any edit.

**One renderer.** The same module produces the slide HTML for the editing canvas, for the presentation windows and for the exported pages. What you edit is what you present.

{% mermaid() %}
flowchart LR
    UI["Interface (Preact + htm)"] -- "Op as JSON" --> OPS["Rust: validates, applies and records undo"]
    OPS --> REN["render.rs: slide HTML"]
    REN --> ED["Editor"]
    REN --> SHOW["Show"]
    REN --> EXP["Exported HTML"]
{% end %}

**No charting library.** Charts are drawn in Rust, straight to static SVG, precisely so that they look identical in the editor, in the show and in exported files. Colors come from the theme through CSS variables. Diagrams get to the same place by another route: the editor turns the Mermaid source into SVG, in a light and a dark version, and stores the result in the presentation. That way, neither the show nor the exported HTML has to load Mermaid.

The `.cadenza` file is an ordinary ZIP archive:

```text
deck.json        the whole document, as readable JSON
meta.json        app and format version
assets/<name>    images, videos and other media, named by content hash
```

Saving is atomic: the new file is written next to the old one and only replaces it once it is complete. And because it is JSON inside a ZIP, any script can open a presentation and read what is in it.

The interface is made of HTML, CSS and JavaScript modules with no build step, using Preact and htm, and it is embedded into the binary at compile time. Third-party libraries (reveal.js, KaTeX, MathLive, Mermaid, highlight.js, PptxGenJS) are vendored in the repository, which is what makes working without a network possible. Maps use boundaries from [Natural Earth](https://www.naturalearthdata.com), in the public domain, and the world map defaults to the Equal Earth projection, which preserves areas.

Tests run in three layers: unit tests in Rust, tests of the interface modules in Node, and test pages opened in a real browser. CI runs all of that on Linux and on Windows.

# What is still missing

The project is two months old, and it is worth knowing where it still pinches.

- There is no macOS version. One existed from 0.2.0 to 0.3.2 and was dropped because I had no way of testing it regularly on a Mac.
- The installers are not code-signed yet. On Windows, SmartScreen asks for confirmation on the first run.
- PowerPoint conversion covers a subset of the features: animations and transitions do not cross over, and content with no equivalent becomes an image or a placeholder, always listed in the report.
- There is no citation or bibliography management. For now, a reference on a slide is typed text.
- Editable slide masters, review comments and version history are missing. All three are on the repository's list of next steps.

# Trying it out

Installers are on the [releases](https://github.com/rodolfo-viana/cadenza/releases) page: `.deb`, `.rpm` and AppImage for Linux, `.exe` and `.msi` for Windows 10 and 11. Once installed, Cadenza keeps itself up to date: when it starts, it looks for a newer version and offers to install it.

The interface is translated into 16 languages (see **Settings > Language**). The [wiki](https://github.com/rodolfo-viana/cadenza/wiki) has step-by-step guides for everything that showed up here, with example files, and the code is on [GitHub](https://github.com/rodolfo-viana/cadenza). Bug reports, translations and code are welcome.

# References

[^1]: A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, and I. Polosukhin, "Attention Is All You Need", in *Advances in Neural Information Processing Systems*, vol. 30. Curran Associates, 2017.
