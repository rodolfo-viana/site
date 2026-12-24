// Interactive figures of lesson 16 (matrix times vector): the recipe table read by rows,
// the same product as a mix of columns, and a dense layer drawn as a network and as a matrix.
import { arrowHead, canvas, choices, controls, figure, format, halo, hint, layer, plane, plus, reading, segment, slider, t, wrap } from "./lesson-kit.js";

const list = values => `(${values.map(v => format(v)).join(t("; ", ", "))})`;
const subscript = n => "₀₁₂₃₄₅₆₇₈₉"[n];
const trays = n => t(`${n} ${n === 1 ? "fornada" : "fornadas"}`, `${n} ${n === 1 ? "tray" : "trays"}`);

// A bracketed grid of numbers. Each mark is a box around a block of cells: { rows: [from, to], cols: [from, to], tone }.
function grid(parent, { x, y, values, cell, tall, marks = [] }) {
  const pad = 8, lip = 6, right = x + 2 * pad + values[0].length * cell, bottom = y + values.length * tall;
  const marked = (i, j) => marks.some(m => i >= m.rows[0] && i <= m.rows[1] && j >= m.cols[0] && j <= m.cols[1]);
  parent.selectAll("rect.box").data(marks).join("rect").attr("class", d => `box ${d.tone}`).attr("rx", 4)
    .attr("x", d => x + pad + d.cols[0] * cell + 1).attr("y", d => y + d.rows[0] * tall + 3)
    .attr("width", d => (d.cols[1] - d.cols[0] + 1) * cell - 2).attr("height", d => (d.rows[1] - d.rows[0] + 1) * tall - 6);
  parent.selectAll("text").data(values.flatMap((row, i) => row.map((value, j) => ({ value, i, j })))).join("text")
    .attr("class", d => marked(d.i, d.j) ? "strong" : "").attr("text-anchor", "middle").attr("dy", "0.35em")
    .attr("x", d => x + pad + (d.j + 0.5) * cell).attr("y", d => y + (d.i + 0.5) * tall).text(d => format(d.value));
  parent.selectAll("path").data([`M${x + lip},${y}H${x}V${bottom}H${x + lip}`, `M${right - lip},${y}H${right}V${bottom}H${right - lip}`])
    .join("path").attr("class", "segment").attr("style", "stroke-width: 1.5").attr("d", d => d);
  return right;
}

figure("receita", root => {
  const recipes = [[3, 1], [1, 2], [0, 1]];
  const rows = [
    { label: t("Farinha", "Flour"), index: 0, unit: " kg" },
    { label: t("Ovos", "Eggs"), index: 1, unit: "" },
    { label: t("Açúcar", "Sugar"), index: 2, unit: " kg" }
  ];
  let row = rows[0];
  hint(root, t("Escolha uma linha da matriz e mude a encomenda. A linha destacada encontra o vetor e deixa um número no resultado.",
    "Pick a row of the matrix and change the order. The highlighted row meets the vector and leaves one number in the result."));
  choices(controls(root), t("Linha da matriz", "Row of the matrix"), rows, next => { row = next; update(); });
  const bar = controls(root), options = { min: 0, max: 10, step: 1, show: trays, onInput: () => update() };
  const bread = slider(bar, { ...options, label: t("Pão", "Bread"), value: 4 });
  const cake = slider(bar, { ...options, label: t("Bolo", "Cake"), value: 2 });
  const totals = () => recipes.map(([a, b]) => a * bread.value + b * cake.value);
  const redraw = canvas(root, t("A matriz das receitas vezes o vetor da encomenda", "The recipe matrix times the order vector"), 150, (svg, width) => {
    const narrow = width < 430, names = narrow ? 62 : 84, cell = narrow ? 40 : 52, wide = narrow ? 42 : 56, gap = narrow ? 10 : 18, sign = narrow ? 24 : 34;
    const tall = 38, top = 28, total = names + (16 + 2 * cell) + gap + (16 + cell) + sign + (16 + wide), left = Math.max(0, (width - total) / 2);
    layer(svg, "names").selectAll("text").data(rows).join("text").attr("class", d => d === row ? "strong" : "muted")
      .attr("x", left).attr("y", d => top + (d.index + 0.5) * tall).attr("dy", "0.35em").text(d => d.label);
    layer(svg, "heads").selectAll("text").data([t("pão", "bread"), t("bolo", "cake")]).join("text").attr("class", "muted").attr("text-anchor", "middle")
      .attr("style", "font-size: 0.85em").attr("x", (_, j) => left + names + 8 + (j + 0.5) * cell).attr("y", 16).text(d => d);
    const one = grid(layer(svg, "matrix"), { x: left + names, y: top, values: recipes, cell, tall, marks: [{ rows: [row.index, row.index], cols: [0, 1], tone: "accent" }] });
    const two = grid(layer(svg, "vector"), { x: one + gap, y: top + tall / 2, values: [[bread.value], [cake.value]], cell, tall, marks: [{ rows: [0, 1], cols: [0, 0], tone: "main" }] });
    layer(svg, "equals").selectAll("text").data(["="]).join("text").attr("text-anchor", "middle").attr("x", two + sign / 2).attr("y", top + 1.5 * tall).attr("dy", "0.35em").text(d => d);
    grid(layer(svg, "result"), { x: two + sign, y: top, values: totals().map(v => [v]), cell: wide, tall, marks: [{ rows: [row.index, row.index], cols: [0, 0], tone: "accent" }] });
  });
  const result = reading(root);
  function update() {
    redraw();
    const [a, b] = recipes[row.index], all = totals();
    result.text(t(
      `${row.label}: ${a} · ${bread.value} + ${b} · ${cake.value} = ${all[row.index]}${row.unit}. Lista de compras: ${list(all)}.`,
      `${row.label}: ${a} · ${bread.value} + ${b} · ${cake.value} = ${all[row.index]}${row.unit}. Shopping list: ${list(all)}.`));
  }
  update();
});

figure("colunas", root => {
  const columns = [[3, 1], [1, 2]];
  hint(root, t("A coluna do pão é esticada pelo número de fornadas de pão. A do bolo, esticada do mesmo jeito, começa onde a primeira termina.",
    "The bread column is stretched by the number of trays of bread. The cake column, stretched the same way, starts where the first one ends."));
  const bar = controls(root), options = { min: 0, max: 4, step: 1, show: trays, onInput: () => update() };
  const bread = slider(bar, { ...options, label: t("Pão", "Bread"), value: 4 });
  const cake = slider(bar, { ...options, label: t("Bolo", "Cake"), value: 2 });
  // Same scale on both axes, so that a stretched arrow keeps its direction. One unit of headroom keeps the label of (16; 12) below the legend.
  const top = 13, tall = width => Math.min(400, (width - 50) * top / 16 + 74);
  const redraw = canvas(root, t("A lista de compras como soma de duas setas", "The shopping list as a sum of two arrows"), tall, (svg, width, height) => {
    arrowHead(svg, "ponta-colunas");
    const reach = (width - 50) / ((height - 74) / top), a = bread.value, b = cake.value;
    const axes = plane(svg, width, height, {
      x: [0, reach], y: [0, top], xLabel: t("farinha (kg)", "flour (kg)"), yLabel: t("ovos", "eggs"),
      xTicks: d3.range(0, reach + 0.01, 4), yTicks: d3.range(0, 13, 4), left: 36
    });
    const at = ([x, y]) => [axes.x(x), axes.y(y)], first = [a * columns[0][0], a * columns[0][1]], other = [b * columns[1][0], b * columns[1][1]];
    const tip = [first[0] + other[0], first[1] + other[1]], line = (from, to) => [...at(from), ...at(to)];
    segment(layer(svg, "guides"), a && b ? [line([0, 0], other), line(other, tip)] : []).attr("class", "guide").attr("style", "stroke: var(--text-pale-color); stroke-width: 1.5");
    segment(layer(svg, "total"), a || b ? [line([0, 0], tip)] : []).attr("class", "segment").attr("style", "stroke: var(--text-color)").attr("marker-end", "url(#ponta-colunas)");
    segment(layer(svg, "bread"), a ? [line([0, 0], first)] : []).attr("class", "segment main").attr("marker-end", "url(#ponta-colunas)");
    segment(layer(svg, "cake"), b ? [line(first, tip)] : []).attr("class", "segment accent").attr("marker-end", "url(#ponta-colunas)");
    // One small dot per whole tray, to count the copies of each column.
    const steps = [
      ...d3.range(a ? 0 : 1, a).map(k => ({ tone: "main", point: [k * columns[0][0], k * columns[0][1]] })),
      ...d3.range(1, b).map(k => ({ tone: "accent", point: [first[0] + k * columns[1][0], first[1] + k * columns[1][1]] })),
      ...(a ? [] : [{ tone: "", point: [0, 0] }])
    ];
    layer(svg, "steps").selectAll("circle").data(steps).join("circle").attr("class", d => `dot ${d.tone}`).attr("r", 4.5)
      .attr("cx", d => at(d.point)[0]).attr("cy", d => at(d.point)[1]);
    const far = tip[0] > 4;
    halo(layer(svg, "label").selectAll("text").data([tip]).join("text").attr("class", "strong").attr("text-anchor", far ? "end" : "start")
      .attr("x", d => at(d)[0] + (far ? -12 : 12)).attr("y", d => at(d)[1] - 10).text(d => list(d)));
    const entries = [["main", t(`${a} × pão`, `${a} × bread`)], ["accent", t(`${b} × bolo`, `${b} × cake`)], ["", t("soma", "sum")]];
    layer(svg, "legend").selectAll("text").data([0]).join("text").attr("text-anchor", "end").attr("x", axes.right).attr("y", 14)
      .selectAll("tspan").data(entries.flatMap(([tone, text]) => [{ tone, text: "■ ", mark: true }, { tone, text: `${text}   ` }])).join("tspan")
      .attr("class", d => d.mark ? d.tone : "").attr("fill", d => d.mark ? "currentColor" : null).text(d => d.text);
  });
  const result = reading(root);
  function update() {
    redraw();
    const a = bread.value, b = cake.value, flour = 3 * a + b, eggs = a + 2 * b;
    result.text(t(
      `${a} · (3; 1) + ${b} · (1; 2) = ${list([3 * a, a])} + ${list([b, 2 * b])} = ${list([flour, eggs])}: ${flour} kg de farinha e ${eggs} ${eggs === 1 ? "ovo" : "ovos"}.`,
      `${a} · (3, 1) + ${b} · (1, 2) = ${list([3 * a, a])} + ${list([b, 2 * b])} = ${list([flour, eggs])}: ${flour} kg of flour and ${eggs} ${eggs === 1 ? "egg" : "eggs"}.`));
  }
  update();
});

figure("camada", root => {
  const weights = [[1, 2], [3, -1]], biases = [-1, 0];
  const options = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => ({ label: `W${subscript(i + 1)}${subscript(j + 1)}`, i, j }));
  let chosen = options[2];
  hint(root, t("Escolha um peso, nos botões ou na matriz. A ligação correspondente aparece destacada no desenho da rede.",
    "Pick a weight, with the buttons or in the matrix. The matching connection is highlighted in the drawing of the network."));
  const picker = controls(root);
  choices(picker, t("Peso", "Weight"), options, next => { chosen = next; update(); }, 2);
  const bar = controls(root);
  const inputs = [1, 2].map((value, j) => slider(bar, {
    label: t(`Entrada x${subscript(j + 1)}`, `Input x${subscript(j + 1)}`), min: -3, max: 3, step: 0.5, value, show: v => format(v), onInput: () => update()
  }));
  function compute() {
    const x = inputs.map(input => input.value), sums = weights.map((row, i) => row[0] * x[0] + row[1] * x[1] + biases[i]);
    return { x, sums, h: sums.map(v => Math.max(0, v)) };
  }
  const isWide = width => width >= 560;
  const redraw = canvas(root, t("Uma camada com duas entradas e dois neurônios, como rede e como matriz", "A layer with two inputs and two neurons, as a network and as a matrix"), width => isWide(width) ? 200 : 316, (svg, width) => {
    const { x, h } = compute(), wide = isWide(width), across = wide ? width - 320 : width, box = 86, tall = 40, heights = [34, 138];
    const start = box / 2 + 1, end = across - box / 2 - 1;
    const edges = options.map(d => {
      const x1 = start + box / 2 + 2, x2 = end - box / 2 - 3, y1 = heights[d.j], y2 = heights[d.i];
      return { ...d, x1, y1, x2, y2, at: [x1 + 0.7 * (x2 - x1), y1 + 0.7 * (y2 - y1)] };
    });
    const picked = d => d.i === chosen.i && d.j === chosen.j;
    segment(layer(svg, "edges"), edges.map(d => [d.x1, d.y1, d.x2, d.y2])).data(edges).attr("class", d => `segment ${picked(d) ? "accent" : "main"}`)
      .attr("style", d => picked(d) ? "stroke-width: 4" : "stroke-width: 1.5; opacity: 0.75");
    // Each weight sits on its own connection, on a small plate that hides the line behind the text.
    const plates = layer(svg, "weights").selectAll("g").data(edges).join("g").attr("class", d => picked(d) ? "accent" : "").attr("transform", d => `translate(${d.at[0]},${d.at[1]})`);
    plates.selectAll("rect").data(d => [d]).join("rect").attr("class", d => picked(d) ? "box" : "").attr("style", d => picked(d) ? "fill: var(--bg-color)" : "fill: var(--bg-color); stroke: none")
      .attr("rx", 4).attr("x", d => picked(d) ? -40 : -15).attr("y", -12).attr("width", d => picked(d) ? 80 : 30).attr("height", 24);
    plates.selectAll("text").data(d => [d]).join("text").attr("class", d => picked(d) ? "strong" : "").attr("text-anchor", "middle").attr("dy", "0.35em")
      .text(d => picked(d) ? `${d.label} = ${format(weights[d.i][d.j])}` : format(weights[d.i][d.j]));
    const nodes = [
      ...x.map((value, j) => ({ x: start, y: heights[j], text: `x${subscript(j + 1)} = ${format(value)}`, tone: "main" })),
      ...h.map((value, i) => ({ x: end, y: heights[i], text: `h${subscript(i + 1)} = ${format(value)}`, tone: "main", note: `b${subscript(i + 1)} = ${format(biases[i])}` }))
    ];
    const groups = layer(svg, "nodes").selectAll("g").data(nodes).join("g").attr("class", d => d.tone).attr("transform", d => `translate(${d.x},${d.y})`);
    groups.selectAll("rect").data([0]).join("rect").attr("class", "box").attr("x", -box / 2).attr("y", -tall / 2).attr("width", box).attr("height", tall).attr("rx", 4);
    groups.selectAll("text.value").data(d => [d]).join("text").attr("class", "value strong").attr("text-anchor", "middle").attr("dy", "0.35em").text(d => d.text);
    groups.selectAll("text.note").data(d => d.note ? [d] : []).join("text").attr("class", "note muted").attr("text-anchor", "middle").attr("y", tall / 2 + 17).text(d => d.note);
    // The same four numbers as a matrix: one row per neuron, one column per input.
    const cell = 88, row = 36, names = 92, left = wide ? across + 36 : Math.max(0, (width - names - 16 - 2 * cell) / 2), top = wide ? 62 : 232;
    layer(svg, "rows").selectAll("text").data([1, 2]).join("text").attr("class", d => d - 1 === chosen.i ? "strong" : "muted")
      .attr("x", left).attr("y", d => top + (d - 0.5) * row).attr("dy", "0.35em").text(d => t(`neurônio ${d}`, `neuron ${d}`));
    layer(svg, "heads").selectAll("text").data([1, 2]).join("text").attr("class", d => d - 1 === chosen.j ? "strong" : "muted").attr("text-anchor", "middle")
      .attr("x", d => left + names + 8 + (d - 0.5) * cell).attr("y", top - 12).text(d => t(`entrada ${d}`, `input ${d}`));
    layer(svg, "name").selectAll("text").data(["W"]).join("text").attr("class", "strong").attr("x", left).attr("y", top - 12).text(d => d);
    grid(layer(svg, "matrix"), { x: left + names, y: top, values: weights, cell, tall: row, marks: [{ rows: [chosen.i, chosen.i], cols: [chosen.j, chosen.j], tone: "accent" }] });
    layer(svg, "cells").selectAll("rect").data(options).join("rect").attr("class", "hit").attr("style", "cursor: pointer")
      .attr("x", d => left + names + 8 + d.j * cell).attr("y", d => top + d.i * row).attr("width", cell).attr("height", row)
      .on("click", (_, d) => picker.selectAll("button").nodes()[2 * d.i + d.j].click());
  });
  const result = reading(root);
  function update() {
    redraw();
    const { x, sums, h } = compute(), { i, j, label } = chosen, [a, b] = weights[i], n = subscript(i + 1);
    const sum = `${format(a)} · ${wrap(x[0])} + ${wrap(b)} · ${wrap(x[1])} ${plus(biases[i])}`;
    result.text(t(
      `${label} = ${format(weights[i][j])} liga a entrada ${j + 1} ao neurônio ${i + 1}. h${n} = ReLU(${sum}) = ReLU(${format(sums[i])}) = ${format(h[i])}. Saída da camada: ${list(h)}.`,
      `${label} = ${format(weights[i][j])} connects input ${j + 1} to neuron ${i + 1}. h${n} = ReLU(${sum}) = ReLU(${format(sums[i])}) = ${format(h[i])}. Output of the layer: ${list(h)}.`));
  }
  update();
});
