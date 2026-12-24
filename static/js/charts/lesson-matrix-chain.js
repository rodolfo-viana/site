// Interactive figures of lesson 18 (the chain rule with matrices): the Jacobian of the shower predicting the effect of a nudge,
// the gradient of a weight matrix as a column times a row, and a small network run forward and backward one step at a time.
import { arrowHead, canvas, choices, controls, figure, format, hint, layer, plus, reading, segment, slider, t, wrap } from "./lesson-kit.js";

const list = values => `(${values.map(v => format(v)).join(t("; ", ", "))})`;
const subscript = n => "₀₁₂₃₄₅₆₇₈₉"[n];
// A change with its sign in front: "+0,5", "−0,5" or "0".
function signed(value, digits = 2) {
  const text = format(Math.abs(value), digits);
  return text === "0" ? text : (value < 0 ? "−" : "+") + text;
}

// A bracketed grid of numbers. Each mark is a box around a block of cells: { rows: [from, to], cols: [from, to], tone }.
// A box created in a later redraw is moved under the numbers, or its fill would hide them.
function grid(parent, { x, y, values, cell, tall, marks = [] }) {
  const pad = 8, lip = 6, right = x + 2 * pad + values[0].length * cell, bottom = y + values.length * tall;
  const marked = (i, j) => marks.some(m => i >= m.rows[0] && i <= m.rows[1] && j >= m.cols[0] && j <= m.cols[1]);
  parent.selectAll("rect.box").data(marks).join("rect").lower().attr("class", d => `box ${d.tone}`).attr("rx", 4)
    .attr("x", d => x + pad + d.cols[0] * cell + 1).attr("y", d => y + d.rows[0] * tall + 3)
    .attr("width", d => (d.cols[1] - d.cols[0] + 1) * cell - 2).attr("height", d => (d.rows[1] - d.rows[0] + 1) * tall - 6);
  parent.selectAll("text").data(values.flatMap((row, i) => row.map((value, j) => ({ value, i, j })))).join("text")
    .attr("class", d => marked(d.i, d.j) ? "strong" : "").attr("text-anchor", "middle").attr("dy", "0.35em")
    .attr("x", d => x + pad + (d.j + 0.5) * cell).attr("y", d => y + (d.i + 0.5) * tall).text(d => format(d.value));
  parent.selectAll("path").data([`M${x + lip},${y}H${x}V${bottom}H${x + lip}`, `M${right - lip},${y}H${right}V${bottom}H${right - lip}`])
    .join("path").attr("class", "segment").attr("style", "stroke-width: 1.5").attr("d", d => d);
  return right;
}

// Small column headers above a grid that starts at x.
const heads = (parent, labels, x, y, cell) => parent.selectAll("text").data(labels).join("text")
  .attr("class", "muted").attr("text-anchor", "middle").attr("style", "font-size: 0.85em")
  .attr("x", (_, j) => x + 8 + (j + 0.5) * cell).attr("y", y).text(d => d);

figure("empurrao", root => {
  const nudges = [
    { label: t("quente +0,1", "hot +0.1"), step: [0.1, 0] },
    { label: t("fria +0,1", "cold +0.1"), step: [0, 0.1] },
    { label: t("as duas +0,1", "both +0.1"), step: [0.1, 0.1] },
    { label: t("quente +0,1, fria −0,1", "hot +0.1, cold −0.1"), step: [0.1, -0.1] }
  ];
  let chosen = nudges[0];
  hint(root, t("Mude a vazão das duas torneiras e escolha um empurrão. A tabela é o jacobiano naquele ponto. Compare a previsão dela com a conta exata.",
    "Change the flow of the two taps and pick a nudge. The table is the Jacobian at that point. Compare its prediction with the exact calculation."));
  const bar = controls(root), flow = value => `${format(value, 1)} L/min`;
  const hot = slider(bar, { label: t("Quente", "Hot"), min: 1, max: 4, step: 0.5, value: 2, show: flow, onInput: () => update() });
  const cold = slider(bar, { label: t("Fria", "Cold"), min: 1, max: 4, step: 0.5, value: 2, show: flow, onInput: () => update() });
  choices(controls(root), t("Empurrão", "Nudge"), nudges, next => { chosen = next; update(); });
  // Temperature and flow of the shower, and the table of their four partial derivatives.
  const outputs = (q, f) => [(60 * q + 20 * f) / (q + f), q + f];
  const jacobian = (q, f) => [[40 * f / (q + f) ** 2, -40 * q / (q + f) ** 2], [1, 1]];
  const predicted = () => jacobian(hot.value, cold.value).map(row => row[0] * chosen.step[0] + row[1] * chosen.step[1]);
  const redraw = canvas(root, t("O jacobiano do chuveiro vezes o vetor dos empurrões", "The Jacobian of the shower times the vector of nudges"), 132, (svg, width) => {
    const wide = width >= 560, tall = 36, top = 44, names = wide ? 104 : 20, cell = wide ? 68 : 52, slim = wide ? 60 : 46, big = wide ? 64 : 52, gap = 12, sign = 28;
    const total = names + 16 + 2 * cell + gap + 16 + slim + sign + 16 + big, left = Math.max(0, (width - total) / 2);
    const moved = [0, 1].filter(j => chosen.step[j] !== 0);
    layer(svg, "rows").selectAll("text").data(wide ? [t("temperatura", "temperature"), t("vazão", "flow")] : ["T", "V"]).join("text").attr("class", "muted")
      .attr("x", left).attr("y", (_, i) => top + (i + 0.5) * tall).attr("dy", "0.35em").text(d => d);
    heads(layer(svg, "taps"), wide ? [t("quente", "hot"), t("fria", "cold")] : ["q", "f"], left + names, top - 10, cell);
    const one = grid(layer(svg, "jacobian"), {
      x: left + names, y: top, values: jacobian(hot.value, cold.value), cell, tall, marks: moved.map(j => ({ rows: [0, 1], cols: [j, j], tone: "main" }))
    });
    heads(layer(svg, "nudge-name"), [t("empurrão", "nudge")], one + gap, top - 10, slim);
    const two = grid(layer(svg, "nudge"), {
      x: one + gap, y: top, values: chosen.step.map(value => [value]), cell: slim, tall, marks: moved.map(j => ({ rows: [j, j], cols: [0, 0], tone: "main" }))
    });
    layer(svg, "equals").selectAll("text").data(["≈"]).join("text").attr("text-anchor", "middle").attr("dy", "0.35em")
      .attr("x", two + sign / 2).attr("y", top + tall).text(d => d);
    heads(layer(svg, "change-name"), [t("previsão", "prediction")], two + sign, top - 10, big);
    grid(layer(svg, "change"), { x: two + sign, y: top, values: predicted().map(value => [value]), cell: big, tall, marks: [{ rows: [0, 1], cols: [0, 0], tone: "accent" }] });
  });
  const result = reading(root);
  function update() {
    redraw();
    const q = hot.value, f = cold.value, [temperature, volume] = outputs(q, f), [dT, dV] = predicted();
    const [warmer, fuller] = outputs(q + chosen.step[0], f + chosen.step[1]);
    const guess = `${signed(dT)}\u00a0°C ${t("e", "and")} ${signed(dV)}\u00a0L/min`, exact = `${signed(warmer - temperature)}\u00a0°C ${t("e", "and")} ${signed(fuller - volume)}\u00a0L/min`;
    result.text(t(
      `Com ${format(q, 1)} L/min de quente e ${format(f, 1)} de fria, saem ${format(temperature, 1)}\u00a0°C e ${format(volume, 1)}\u00a0L/min. Previsão da tabela: ${guess}. Conta exata: ${exact}.`,
      `With ${format(q, 1)} L/min of hot and ${format(f, 1)} of cold, out come ${format(temperature, 1)}\u00a0°C and ${format(volume, 1)}\u00a0L/min. The table's prediction: ${guess}. Exact calculation: ${exact}.`));
  }
  update();
});

figure("externo", root => {
  const options = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => ({ label: `W${subscript(i + 1)}${subscript(j + 1)}`, i, j }));
  let chosen = options[1];
  hint(root, t("Escolha um peso, nos botões ou na tabela. O gradiente dele é o δ da sua linha vezes a entrada da sua coluna. Depois zere uma entrada ou um δ.",
    "Pick a weight, with the buttons or in the table. Its gradient is the δ of its row times the input of its column. Then set an input or a δ to zero."));
  const picker = controls(root);
  choices(picker, t("Peso", "Weight"), options, next => { chosen = next; update(); }, 1);
  const bar = controls(root), show = value => format(value);
  const inputs = [1, 2].map((value, j) => slider(bar, { label: `x${subscript(j + 1)}`, min: -3, max: 3, step: 1, value, show, onInput: () => update() }));
  const deltas = [-2, 4].map((value, i) => slider(bar, { label: `δ${subscript(i + 1)}`, min: -4, max: 4, step: 1, value, show, onInput: () => update() }));
  const redraw = canvas(root, t("O vetor delta em pé, a entrada deitada e a tabela dos quatro produtos", "The delta vector standing, the input lying down and the table of the four products"), 178, (svg, width) => {
    const x = inputs.map(input => input.value), delta = deltas.map(input => input.value), { i, j } = chosen;
    const cell = 58, tall = 36, name = 30, gap = 14, top = 10, total = name + 16 + cell + gap + 16 + 2 * cell;
    const column = Math.max(0, (width - total) / 2) + name, table = column + 16 + cell + gap, lower = top + tall + gap;
    grid(layer(svg, "input"), { x: table, y: top, values: [x], cell, tall, marks: [{ rows: [0, 0], cols: [j, j], tone: "main" }] });
    grid(layer(svg, "delta"), { x: column, y: lower, values: delta.map(value => [value]), cell, tall, marks: [{ rows: [i, i], cols: [0, 0], tone: "accent" }] });
    grid(layer(svg, "gradient"), { x: table, y: lower, values: delta.map(a => x.map(b => a * b)), cell, tall, marks: [{ rows: [i, i], cols: [j, j], tone: "accent" }] });
    const names = [
      { text: "xᵀ", x: table - 10, y: top + tall / 2, anchor: "end" },
      { text: "δ", x: column - 10, y: lower + tall, anchor: "end" },
      { text: "∂L/∂W", x: table + 8 + cell, y: lower + 2 * tall + 18, anchor: "middle" }
    ];
    layer(svg, "names").selectAll("text").data(names).join("text").attr("class", "muted").attr("text-anchor", d => d.anchor).attr("dy", "0.35em")
      .attr("x", d => d.x).attr("y", d => d.y).text(d => d.text);
    layer(svg, "cells").selectAll("rect").data(options).join("rect").attr("class", "hit").attr("style", "cursor: pointer")
      .attr("x", d => table + 8 + d.j * cell).attr("y", d => lower + d.i * tall).attr("width", cell).attr("height", tall)
      .on("click", (_, d) => picker.selectAll("button").nodes()[2 * d.i + d.j].click());
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = inputs.map(input => input.value), delta = deltas.map(input => input.value), { i, j, label } = chosen, n = subscript(i + 1), m = subscript(j + 1);
    const column = x[j] === 0 ? t(` Com x${m} = 0, a coluna ${j + 1} inteira zera: esses pesos multiplicaram zero.`,
      ` With x${m} = 0, the whole column ${j + 1} is zero: those weights multiplied zero.`) : "";
    const row = delta[i] === 0 ? t(` Com δ${n} = 0, a linha ${i + 1} inteira zera: um empurrão no neurônio ${i + 1} não muda a loss.`,
      ` With δ${n} = 0, the whole row ${i + 1} is zero: a nudge to neuron ${i + 1} does not change the loss.`) : "";
    const product = `δ${n} · x${m} = ${format(delta[i])} · ${wrap(x[j])} = ${format(delta[i] * x[j])}`.replaceAll(" ", "\u00a0");
    result.text(t(
      `${label} liga a entrada ${j + 1} ao neurônio ${i + 1}. Gradiente: ${product}.${column}${row}`,
      `${label} connects input ${j + 1} to neuron ${i + 1}. Gradient: ${product}.${column}${row}`));
  }
  update();
});

figure("rede", root => {
  const W = [[1, 2], [3, -1]], b = [-1, 0], v = [1, -2];
  const examples = [{ x: [1, 2], y: 3 }, { x: [2, -1], y: -13 }].map((example, k) => ({ ...example, label: `${t("Exemplo", "Example")} ${k + 1}`, number: k + 1 }));
  let chosen = examples[0];
  hint(root, t("A rede da aula, com os mesmos W, b e v. Avance o passo: de 1 a 4 é a ida, de 5 a 9 é a volta. Depois troque de exemplo.",
    "The lesson's network, with the same W, b and v. Move the step forward: 1 to 4 is the forward pass, 5 to 9 is the backward pass. Then switch examples."));
  choices(controls(root), t("Exemplo", "Example"), examples, next => { chosen = next; update(); });
  const step = slider(controls(root), { label: t("Passo", "Step"), min: 0, max: 9, step: 1, value: 0, show: n => `${n} ${t("de", "of")} 9`, onInput: () => update() });
  function compute({ x, y }) {
    const z = W.map((row, i) => row[0] * x[0] + row[1] * x[1] + b[i]), h = z.map(n => Math.max(0, n));
    const out = v[0] * h[0] + v[1] * h[1], loss = (out - y) ** 2, dOut = 2 * (out - y);
    const dv = h.map(n => dOut * n), dh = v.map(n => dOut * n), on = z.map(n => n > 0 ? 1 : 0), delta = dh.map((n, i) => n * on[i]);
    return { x, y, z, h, out, loss, dOut, dv, dh, on, delta, dW: delta.map(a => x.map(n => a * n)), dx: [0, 1].map(j => W[0][j] * delta[0] + W[1][j] * delta[1]) };
  }
  const redraw = canvas(root, t("A rede passo a passo: valores na ida, gradientes na volta", "The network step by step: values on the way forward, gradients on the way back"), 270, (svg, width) => {
    const s = compute(chosen), now = step.value, span = Math.min(width, 520), left = (width - span) / 2, apart = (span - 56) / 4, line = 22;
    const at = k => left + 28 + k * apart;
    const forward = [
      { name: "x", values: s.x, from: 0, k: 0 }, { name: "z", values: s.z, from: 1, k: 1 }, { name: "h", values: s.h, from: 2, k: 2 },
      { name: "ŷ", values: [s.out], from: 3, k: 3 }, { name: "L", values: [s.loss], from: 4, k: 4 }
    ];
    const backward = [
      { name: "∂L/∂x", values: s.dx, from: 9, k: 0 }, { name: "δ", values: s.delta, from: 7, k: 1 },
      { name: "∂L/∂h", values: s.dh, from: 6, k: 2 }, { name: "∂L/∂ŷ", values: [s.dOut], from: 5, k: 3 }
    ];
    // One stack of numbers per node, under its name. The stack computed in the current step gets a box.
    function stacks(parent, items, title, tone) {
      const groups = parent.selectAll("g").data(items).join("g").attr("class", tone).attr("transform", d => `translate(${at(d.k)},${title + 36})`);
      groups.selectAll("rect").data(d => d.from === now ? [d] : []).join("rect").lower().attr("class", "box").attr("rx", 4)
        .attr("x", -22).attr("width", 44).attr("y", d => -d.values.length * line / 2 - 2).attr("height", d => d.values.length * line + 4);
      groups.selectAll("text.value").data(d => d.from <= now ? d.values.map((value, i) => ({ value, y: (i - (d.values.length - 1) / 2) * line, strong: d.from === now })) : [])
        .join("text").attr("class", d => `value${d.strong ? " strong" : ""}`).attr("text-anchor", "middle").attr("dy", "0.35em").attr("y", d => d.y).text(d => format(d.value));
      groups.selectAll("text.name").data(d => [d]).join("text").attr("class", d => `name ${d.from === now ? "strong" : "muted"}`).attr("text-anchor", "middle").attr("dy", "0.35em")
        .attr("y", -36).text(d => d.name);
    }
    stacks(layer(svg, "forward"), forward, 24, "main");
    stacks(layer(svg, "backward"), backward, 118, "accent");
    arrowHead(svg, "ponta-rede");
    segment(layer(svg, "steps"), d3.range(4).map(k => [at(k) + 12, 24, at(k + 1) - 12, 24])).attr("class", "segment main").attr("style", "stroke-width: 1.5").attr("marker-end", "url(#ponta-rede)");
    layer(svg, "operations").selectAll("text").data(["W, b", "ReLU", "vᵀ", "y"]).join("text").attr("class", "muted").attr("text-anchor", "middle").attr("style", "font-size: 0.75em")
      .attr("x", (_, k) => at(k) + apart / 2).attr("y", 14).text(d => d);
    segment(layer(svg, "return"), [[at(3) + 22, 98, at(0) - 22, 98]]).attr("class", "segment accent").attr("style", "stroke-width: 1.5").attr("marker-end", "url(#ponta-rede)");
    // Gradients of the parameters, each with the shape of its parameter, shown once the backward pass reaches them.
    const cell = 36, tall = 26, top = 210;
    const tables = [
      { name: "∂L/∂W", values: s.dW, from: 8, middle: (at(0) + at(1)) / 2 },
      { name: "∂L/∂b", values: s.delta.map(n => [n]), from: 8, middle: at(1) + 0.9 * apart },
      { name: "∂L/∂v", values: s.dv.map(n => [n]), from: 6, middle: at(3) + 0.1 * apart }
    ].filter(table => table.from <= now);
    layer(svg, "tables").selectAll("g").data(tables, d => d.name).join("g").each(function (table) {
      const columns = table.values[0].length;
      grid(d3.select(this), {
        x: table.middle - 8 - columns * cell / 2, y: top, values: table.values, cell, tall,
        marks: table.from === now ? [{ rows: [0, 1], cols: [0, columns - 1], tone: "accent" }] : []
      });
    });
    layer(svg, "table-names").selectAll("text").data(tables, d => d.name).join("text").attr("class", d => d.from === now ? "strong" : "muted").attr("text-anchor", "middle")
      .attr("style", "font-size: 0.85em").attr("x", d => d.middle).attr("y", top - 8).text(d => d.name);
  });
  const result = reading(root);
  function update() {
    redraw();
    const s = compute(chosen), [first, second] = W, dead = s.on.indexOf(0) + 1;
    const sums = W.map((row, i) => `${format(row[0])} · ${wrap(s.x[0])} + ${wrap(row[1])} · ${wrap(s.x[1])} ${plus(b[i])} = ${format(s.z[i])}`);
    const back = [0, 1].map(j => `${format(first[j])} · ${wrap(s.delta[0])} + ${wrap(second[j])} · ${wrap(s.delta[1])} = ${format(s.dx[j])}`);
    const texts = [
      t(`Exemplo ${chosen.number}: a entrada é x = ${list(s.x)} e a resposta certa é y = ${format(s.y)}. Avance o passo.`,
        `Example ${chosen.number}: the input is x = ${list(s.x)} and the right answer is y = ${format(s.y)}. Move the step forward.`),
      t(`Ida. z = Wx + b: ${sums[0]} e ${sums[1]}.`, `Forward. z = Wx + b: ${sums[0]} and ${sums[1]}.`),
      t(`h = ReLU(z) = ${list(s.h)}.${dead ? ` A ReLU zerou o neurônio\u00a0${dead}.` : " Nenhum número era negativo, e nada mudou."}`,
        `h = ReLU(z) = ${list(s.h)}.${dead ? ` The ReLU zeroed neuron\u00a0${dead}.` : " No number was negative, and nothing changed."}`),
      `ŷ = vᵀh = ${format(v[0])} · ${wrap(s.h[0])} + ${wrap(v[1])} · ${wrap(s.h[1])} = ${format(s.out)}.`,
      t(`L = (ŷ − y)² = (${format(s.out)} − ${wrap(s.y)})² = ${format(s.loss)}. Fim da ida.`, `L = (ŷ − y)² = (${format(s.out)} − ${wrap(s.y)})² = ${format(s.loss)}. End of the forward pass.`),
      t(`Começa a volta. ∂L/∂ŷ = 2(ŷ − y) = 2 · ${wrap(s.out - s.y)} = ${format(s.dOut)}.`, `The backward pass begins. ∂L/∂ŷ = 2(ŷ − y) = 2 · ${wrap(s.out - s.y)} = ${format(s.dOut)}.`),
      t(`Camada de saída: ∂L/∂v = ${format(s.dOut)} · h = ${list(s.dv)}, e ∂L/∂h = ${format(s.dOut)} · v = ${list(s.dh)}.`,
        `Output layer: ∂L/∂v = ${format(s.dOut)} · h = ${list(s.dv)}, and ∂L/∂h = ${format(s.dOut)} · v = ${list(s.dh)}.`),
      t(`δ = ∂L/∂h ⊙ ReLU′(z) = ${list(s.dh)} ⊙ ${list(s.on)} = ${list(s.delta)}.${dead ? ` O neurônio\u00a0${dead} foi zerado na ida, e o δ dele é zerado na volta.` : ""}`,
        `δ = ∂L/∂h ⊙ ReLU′(z) = ${list(s.dh)} ⊙ ${list(s.on)} = ${list(s.delta)}.${dead ? ` Neuron\u00a0${dead} was zeroed on the way forward, and its δ is zeroed on the way back.` : ""}`),
      t(`∂L/∂W = δxᵀ: cada entrada é um δ vezes um x. Na linha 2, coluna 1: ${format(s.delta[1])} · ${wrap(s.x[0])} = ${format(s.dW[1][0])}. E ∂L/∂b = δ.`,
        `∂L/∂W = δxᵀ: each entry is a δ times an x. In row 2, column 1: ${format(s.delta[1])} · ${wrap(s.x[0])} = ${format(s.dW[1][0])}. And ∂L/∂b = δ.`),
      t(`∂L/∂x = Wᵀδ: ${back[0]} e ${back[1]}. Fim da volta.`, `∂L/∂x = Wᵀδ: ${back[0]} and ${back[1]}. End of the backward pass.`)
    ];
    result.text(texts[step.value]);
  }
  update();
});
