// Interactive figures of lesson 17 (matrix times matrix): one entry of the product as a row meeting a column,
// the shape rule with the count of multiplications, and what broadcasting copies in four small cases.
import { canvas, choices, controls, figure, format, hint, layer, money, reading, slider, t } from "./lesson-kit.js";

const list = values => `(${values.map(v => format(v)).join(t("; ", ", "))})`;

// A bracketed grid of numbers. Each mark is a box around a block of cells: { rows: [from, to], cols: [from, to], tone }.
// Cells for which pale(i, j) is true are drawn faded: they are copies made by broadcasting.
function grid(parent, { x, y, values, cell, tall, marks = [], pale = () => false }) {
  const pad = 8, lip = 6, right = x + 2 * pad + values[0].length * cell, bottom = y + values.length * tall;
  const marked = (i, j) => marks.some(m => i >= m.rows[0] && i <= m.rows[1] && j >= m.cols[0] && j <= m.cols[1]);
  parent.selectAll("rect.box").data(marks).join("rect").attr("class", d => `box ${d.tone}`).attr("rx", 4)
    .attr("x", d => x + pad + d.cols[0] * cell + 1).attr("y", d => y + d.rows[0] * tall + 3)
    .attr("width", d => (d.cols[1] - d.cols[0] + 1) * cell - 2).attr("height", d => (d.rows[1] - d.rows[0] + 1) * tall - 6);
  parent.selectAll("text").data(values.flatMap((row, i) => row.map((value, j) => ({ value, i, j })))).join("text")
    .attr("class", d => marked(d.i, d.j) ? "strong" : "").attr("style", d => pale(d.i, d.j) ? "opacity: 0.4" : null).attr("text-anchor", "middle").attr("dy", "0.35em")
    .attr("x", d => x + pad + (d.j + 0.5) * cell).attr("y", d => y + (d.i + 0.5) * tall).text(d => format(d.value));
  parent.selectAll("path").data([`M${x + lip},${y}H${x}V${bottom}H${x + lip}`, `M${right - lip},${y}H${right}V${bottom}H${right - lip}`])
    .join("path").attr("class", "segment").attr("style", "stroke-width: 1.5").attr("d", d => d);
  return right;
}

// Small column headers above a grid that starts at x.
const heads = (parent, labels, x, y, cell, chosen = -1) => parent.selectAll("text").data(labels).join("text")
  .attr("class", (_, j) => j === chosen ? "strong" : "muted").attr("text-anchor", "middle").attr("style", "font-size: 0.85em")
  .attr("x", (_, j) => x + 8 + (j + 0.5) * cell).attr("y", y).text(d => d);

figure("linha-coluna", root => {
  const recipes = [[3, 1], [1, 2], [0, 1]], order = [4, 2], markets = ["A", "B"];
  const goods = [t("pão", "bread"), t("bolo", "cake")], items = [t("farinha", "flour"), t("ovos", "eggs"), t("açúcar", "sugar")];
  const options = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => ({ label: `${markets[i]}, ${goods[j]}`, i, j }));
  let chosen = options[0];
  hint(root, t("Escolha uma entrada do produto, nos botões ou na tabela do resultado. A linha do mercado encontra a coluna da receita. Depois mude o preço da farinha no mercado A.",
    "Pick an entry of the product, with the buttons or in the result table. The market's row meets the recipe's column. Then change the price of flour at market A."));
  const picker = controls(root);
  choices(picker, t("Entrada do produto", "Entry of the product"), options, next => { chosen = next; update(); });
  const flour = slider(controls(root), { label: t("Farinha em A", "Flour at A"), min: 1, max: 9, step: 1, value: 5, show: money, onInput: () => update() });
  const prices = () => [[flour.value, 1, 4], [4, 2, 5]];
  const product = () => prices().map(row => [0, 1].map(j => d3.sum(row, (price, k) => price * recipes[k][j])));
  const isWide = width => width >= 560;
  const redraw = canvas(root, t("A matriz dos preços vezes a matriz das receitas", "The price matrix times the recipe matrix"), width => isWide(width) ? 150 : 258, (svg, width) => {
    const wide = isWide(width), tall = 36, top = 28, names = wide ? 88 : 22, cell = wide ? 58 : 46, slim = wide ? 46 : 40, gap = wide ? 14 : 12, sign = 30, big = 52;
    const first = names + 16 + 3 * cell + gap + 16 + 2 * slim, total = wide ? first + sign + 16 + 2 * big : first, left = Math.max(0, (width - total) / 2);
    const { i, j } = chosen, middle = top + tall / 2;
    const market = n => wide ? t(`mercado ${n}`, `market ${n}`) : n;
    layer(svg, "names").selectAll("text").data(markets).join("text").attr("class", (_, k) => k === i ? "strong" : "muted")
      .attr("x", left).attr("y", (_, k) => middle + (k + 0.5) * tall).attr("dy", "0.35em").text(market);
    heads(layer(svg, "items"), items, left + names, middle - 10, cell);
    const one = grid(layer(svg, "prices"), { x: left + names, y: middle, values: prices(), cell, tall, marks: [{ rows: [i, i], cols: [0, 2], tone: "accent" }] });
    heads(layer(svg, "goods"), goods, one + gap, top - 10, slim, j);
    const two = grid(layer(svg, "recipes"), { x: one + gap, y: top, values: recipes, cell: slim, tall, marks: [{ rows: [0, 2], cols: [j, j], tone: "main" }] });
    // On a phone the product goes to a second line, under the two matrices.
    const lower = top + 3 * tall + 36, x = wide ? two + sign : left + 30 + 88, y = wide ? middle : lower;
    layer(svg, "equals").selectAll("text").data(["="]).join("text").attr("text-anchor", "middle").attr("dy", "0.35em")
      .attr("x", wide ? two + sign / 2 : left + 11).attr("y", y + tall).text(d => d);
    layer(svg, "again").selectAll("text").data(wide ? [] : markets).join("text").attr("class", (_, k) => k === i ? "strong" : "muted")
      .attr("x", left + 30).attr("y", (_, k) => y + (k + 0.5) * tall).attr("dy", "0.35em").text(n => t(`mercado ${n}`, `market ${n}`));
    heads(layer(svg, "columns"), goods, x, y - 10, big, j);
    grid(layer(svg, "product"), { x, y, values: product(), cell: big, tall, marks: [{ rows: [i, i], cols: [j, j], tone: "accent" }] });
    layer(svg, "cells").selectAll("rect").data(options).join("rect").attr("class", "hit").attr("style", "cursor: pointer")
      .attr("x", d => x + 8 + d.j * big).attr("y", d => y + d.i * tall).attr("width", big).attr("height", tall)
      .on("click", (_, d) => picker.selectAll("button").nodes()[2 * d.i + d.j].click());
  });
  const result = reading(root);
  function update() {
    redraw();
    const { i, j } = chosen, row = prices()[i], all = product(), costs = all.map(line => line[0] * order[0] + line[1] * order[1]);
    const sum = row.map((price, k) => `${price} · ${recipes[k][j]}`).join(" + ");
    result.text(t(
      `Mercado ${markets[i]}, ${goods[j]}: ${sum} = ${all[i][j]}. A encomenda ${list(order)} custa ${money(costs[0])} no mercado A e ${money(costs[1])} no B.`,
      `Market ${markets[i]}, ${goods[j]}: ${sum} = ${all[i][j]}. The order ${list(order)} costs ${money(costs[0])} at market A and ${money(costs[1])} at B.`));
  }
  update();
});

figure("formatos", root => {
  hint(root, t("Mude os formatos das duas matrizes. O produto só existe quando cada linha de A tem tantos números quanto cada coluna de B.",
    "Change the shapes of the two matrices. The product exists only when each row of A has as many numbers as each column of B."));
  const bar = controls(root), options = { min: 1, max: 5, step: 1, show: String, onInput: () => update() };
  const sizes = [
    slider(bar, { ...options, label: t("Linhas de A", "Rows of A"), value: 2 }),
    slider(bar, { ...options, label: t("Colunas de A", "Columns of A"), value: 3 }),
    slider(bar, { ...options, label: t("Linhas de B", "Rows of B"), value: 3 }),
    slider(bar, { ...options, label: t("Colunas de B", "Columns of B"), value: 2 })
  ];
  const redraw = canvas(root, t("Os formatos de duas matrizes e o do produto delas", "The shapes of two matrices and of their product"), width => width < 430 ? 130 : 160, (svg, width) => {
    const [m, n, rows, p] = sizes.map(size => size.value), fits = n === rows, narrow = width < 430;
    const cell = narrow ? 16 : 22, slot = 5 * cell, sign = narrow ? 30 : 48, left = (width - 3 * slot - 2 * sign) / 2, top = 36;
    const blocks = [
      { name: "A", rows: m, cols: n, tone: i => i === 0 ? "accent" : "" },
      { name: "B", rows, cols: p, tone: (_, j) => j === 0 ? "main" : "" },
      { name: "AB", rows: fits ? m : 0, cols: fits ? p : 0, tone: (i, j) => i === 0 && j === 0 ? "accent" : "" }
    ].map((block, k) => ({ ...block, middle: left + k * (slot + sign) + slot / 2 }));
    const groups = layer(svg, "blocks").selectAll("g").data(blocks).join("g").attr("transform", d => `translate(${d.middle - d.cols * cell / 2},${top})`);
    groups.selectAll("rect").data(d => d3.range(d.rows * d.cols).map(q => d.tone(Math.floor(q / d.cols), q % d.cols))).join("rect")
      .attr("class", tone => `box ${tone}`).attr("style", tone => tone ? "stroke-width: 1.5" : "stroke-width: 1; opacity: 0.5").attr("rx", 2)
      .attr("x", function (_, q) { return (q % d3.select(this.parentNode).datum().cols) * cell + 1; })
      .attr("y", function (_, q) { return Math.floor(q / d3.select(this.parentNode).datum().cols) * cell + 1; })
      .attr("width", cell - 2).attr("height", cell - 2);
    layer(svg, "labels").selectAll("text").data(blocks).join("text").attr("class", d => d.name === "AB" ? "strong" : "").attr("text-anchor", "middle")
      .attr("x", d => d.middle).attr("y", top - 14).text(d => d.rows ? `${d.name}: ${d.rows} × ${d.cols}` : d.name);
    layer(svg, "equals").selectAll("text").data(fits ? ["="] : []).join("text").attr("text-anchor", "middle").attr("dy", "0.35em")
      .attr("x", blocks[2].middle - slot / 2 - sign / 2).attr("y", top + cell).text(d => d);
    layer(svg, "missing").selectAll("text").data(fits ? [] : [t("não existe", "does not exist")]).join("text").attr("class", "muted").attr("text-anchor", "middle")
      .attr("x", blocks[2].middle).attr("y", top + cell).attr("dy", "0.35em").text(d => d);
  });
  const result = reading(root);
  function update() {
    redraw();
    const [m, n, rows, p] = sizes.map(size => size.value), shapes = `(${m} × ${n})(${rows} × ${p})`;
    const pt = n === 1 ? "número" : "números", en = n === 1 ? "number" : "numbers";
    if (n !== rows) {
      result.text(t(
        `${shapes}: o produto não existe. Cada linha de A tem ${n} ${pt} e cada coluna de B tem ${rows}. Os tamanhos de dentro precisam ser iguais.`,
        `${shapes}: the product does not exist. Each row of A has ${n} ${en} and each column of B has ${rows}. The inner sizes must be equal.`));
      return;
    }
    const extra = m === 1 && p === 1 ? t(" Uma linha vezes uma coluna dá um número só.", " A row times a column gives a single number.")
      : p === 1 ? t(" B é um vetor em pé: é a conta da aula 16.", " B is a standing vector: this is the product of lesson 16.")
      : n === 1 ? t(" Uma coluna vezes uma linha: cada entrada é uma multiplicação só.", " A column times a row: each entry is a single multiplication.") : "";
    const count = m * n * p, cost = `${m} · ${n} · ${p} = ${count}`.replaceAll(" ", "\u00a0"), times = t(count === 1 ? "multiplicação" : "multiplicações", count === 1 ? "multiplication" : "multiplications");
    result.text(t(
      `${shapes} → (${m} × ${p}). Cada linha de A e cada coluna de B tem ${n} ${pt}. O produto custa ${cost} ${times}.${extra}`,
      `${shapes} → (${m} × ${p}). Each row of A and each column of B has ${n} ${en}. The product costs ${cost} ${times}.${extra}`));
  }
  update();
});

figure("broadcasting", root => {
  const table = [[5, 1], [0, 7], [2, -1]], counts = [[1, 3], [2, 2], [4, 1]], sums = [4, 4, 5], guesses = [2, 4, 6], answers = [1, 4, 7];
  const whole = values => ({ values, own: null });
  // Each operand is drawn after broadcasting; "own" is the block of cells that existed before the copies.
  const cases = [
    {
      label: "(3, 2) + (2,)", sign: "+", shapes: ["(3, 2)", "(2,)", "(3, 2)"], left: whole(table),
      right: { values: table.map(() => [-1, 0]), own: { rows: [0, 0], cols: [0, 1] } }, result: table.map(([a, b]) => [a - 1, b]), marks: [],
      text: t("(3, 2) + (2,): alinhados pela direita, 2 e 2 batem. O tamanho que falta no vetor conta como 1 e estica para 3, então o vetor (−1; 0) é copiado nas 3 linhas. Resultado: (3, 2).",
        "(3, 2) + (2,): lined up on the right, 2 and 2 match. The size missing from the vector counts as 1 and stretches to 3, so the vector (−1, 0) is copied into the 3 rows. Result: (3, 2).")
    },
    {
      label: "(3, 2) / (3, 1)", sign: "/", shapes: ["(3, 2)", "(3, 1)", "(3, 2)"], left: whole(counts),
      right: { values: sums.map(s => [s, s]), own: { rows: [0, 2], cols: [0, 0] } }, result: counts.map((row, i) => row.map(v => v / sums[i])), marks: [],
      text: t("(3, 2) / (3, 1): 3 e 3 batem, e o 1 estica para 2. Cada soma é copiada nas 2 colunas, e cada linha é dividida pelo seu próprio número. Resultado: (3, 2).",
        "(3, 2) / (3, 1): 3 and 3 match, and the 1 stretches to 2. Each sum is copied into the 2 columns, and each row is divided by its own number. Result: (3, 2).")
    },
    {
      label: "(3,) − (3, 1)", sign: "−", shapes: ["(3,)", "(3, 1)", "(3, 3)"],
      left: { values: answers.map(() => guesses), own: { rows: [0, 0], cols: [0, 2] } },
      right: { values: answers.map(a => [a, a, a]), own: { rows: [0, 2], cols: [0, 0] } },
      result: answers.map(a => guesses.map(g => g - a)), marks: [0, 1, 2].map(k => ({ rows: [k, k], cols: [k, k], tone: "accent" })),
      text: t("(3,) − (3, 1): o 1 da coluna estica para 3, e o tamanho que falta no vetor também. Resultado: (3, 3), com nove diferenças. Só a diagonal, com 1, 0 e −1, tem as três que você queria.",
        "(3,) − (3, 1): the 1 of the column stretches to 3, and so does the size missing from the vector. Result: (3, 3), with nine differences. Only the diagonal, with 1, 0 and −1, holds the three you wanted.")
    },
    {
      label: "(3, 2) / (3,)", sign: "/", shapes: ["(3, 2)", "(3,)"], left: whole(counts), right: whole([sums]), result: null, marks: [],
      text: t("(3, 2) / (3,): alinhados pela direita, ficam 2 e 3. São diferentes e nenhum deles é 1, então a conta dá erro. Com as somas em pé, no formato (3, 1), ela funciona.",
        "(3, 2) / (3,): lined up on the right, the sizes are 2 and 3. They differ and neither is 1, so the operation raises an error. With the sums standing up, in shape (3, 1), it works.")
    }
  ];
  let chosen = cases[0];
  hint(root, t("Escolha uma conta. Os números apagados são as cópias que o broadcasting faz para os dois lados ficarem do mesmo formato.",
    "Pick an operation. The faded numbers are the copies broadcasting makes so that both sides end up with the same shape."));
  choices(controls(root), t("Conta", "Operation"), cases, next => { chosen = next; update(); });
  const redraw = canvas(root, t("Duas tabelas de formatos diferentes e o resultado da conta entre elas", "Two tables of different shapes and the result of the operation between them"), 144, (svg, width) => {
    const { left, right, result, sign, shapes, marks } = chosen, tall = 34, top = 32, gap = width < 430 ? 18 : 32, wait = 72;
    const parts = [left, right, ...(result ? [{ values: result, own: null }] : [])], columns = d3.sum(parts, part => part.values[0].length);
    const cell = Math.min(52, Math.floor((width - 4 - 16 * parts.length - 2 * gap - (result ? 0 : wait)) / columns));
    const total = d3.sum(parts, part => 16 + part.values[0].length * cell) + 2 * gap + (result ? 0 : wait);
    let x = Math.max(0, (width - total) / 2);
    const placed = parts.map((part, k) => {
      const at = x;
      x += 16 + part.values[0].length * cell + gap;
      return { ...part, x: at, y: top + (3 - part.values.length) * tall / 2, middle: at + 8 + part.values[0].length * cell / 2, shape: shapes[k], last: k === 2 };
    });
    layer(svg, "grids").selectAll("g").data(placed).join("g").each(function (part) {
      const inside = (i, j) => !part.own || (i >= part.own.rows[0] && i <= part.own.rows[1] && j >= part.own.cols[0] && j <= part.own.cols[1]);
      d3.select(this).selectAll("*").remove();
      grid(d3.select(this), {
        x: part.x, y: part.y, values: part.values, cell, tall, pale: (i, j) => !inside(i, j),
        marks: part.last ? marks : part.own ? [{ ...part.own, tone: "main" }] : []
      });
    });
    layer(svg, "shapes").selectAll("text").data(placed).join("text").attr("class", d => d.last ? "strong" : "muted").attr("text-anchor", "middle")
      .attr("style", "font-size: 0.85em").attr("x", d => d.middle).attr("y", d => d.y - 12).text(d => d.shape);
    const signs = [{ x: placed[1].x - gap / 2, text: sign }, { x: placed[1].x + 16 + placed[1].values[0].length * cell + gap / 2, text: "=" }];
    layer(svg, "signs").selectAll("text").data(signs).join("text").attr("text-anchor", "middle").attr("dy", "0.35em")
      .attr("x", d => d.x).attr("y", top + 1.5 * tall).text(d => d.text);
    layer(svg, "error").selectAll("text").data(result ? [] : [t("erro", "error")]).join("text").attr("class", "strong").attr("style", "fill: var(--lesson-accent)")
      .attr("x", signs[1].x + gap / 2 + 4).attr("y", top + 1.5 * tall).attr("dy", "0.35em").text(d => d);
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(chosen.text);
  }
  update();
});
