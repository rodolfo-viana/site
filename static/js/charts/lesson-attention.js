// Interactive figures for the lesson on the attention formula.
import {
  arrowHead, button, canvas, choices, controls, equals, figure, format, halo, hint, layer, plane, reading, segment,
  slider, t, draggable
} from "./lesson-kit.js";

// The three tokens of the worked example, with one query, one key and one value each.
const tokens = t(["o", "banco", "faliu"], ["the", "bank", "failed"]);
const queries = [[1, -1], [0, 1], [2, 0]], keys = [[-1, 0], [1, 1], [0, 2]], values = [[1, 0], [0, 1], [2, 2]];
const dot = (a, b) => d3.sum(a, (value, i) => value * b[i]);
const list = numbers => numbers.join(t("; ", ", "));
const quoted = word => `"${word}"`;

// A score of minus infinity gets weight zero, which is what the causal mask needs.
function softmax(scores) {
  const highest = d3.max(scores), powers = scores.map(z => Math.exp(z - highest)), total = d3.sum(powers);
  return powers.map(power => power / total);
}
// The softmax of finite scores never returns exactly 0 or 1, so rounding must not suggest that it does.
const percent = value => value > 0 && value < 0.0005 ? `< ${format(0.1, 1)}%`
  : value < 1 && value >= 0.9995 ? `> ${format(99.9, 1)}%` : `${format(100 * value, 1)}%`;

// Horizontal bars in a box that starts at (x, y). Values go from 0 to 1. The largest one takes the accent color.
function drawBars(svg, name, { x, y, width, rows, title, step = 44, left = 82 }) {
  const scale = d3.scaleLinear().domain([0, 1]).range([left, width - 62]), highest = d3.max(rows, row => row.value);
  const group = layer(svg, name).attr("transform", `translate(${x},${y})`);
  group.selectAll("text.title").data([title]).join("text").attr("class", "title muted").attr("x", 0).attr("y", -8).text(d => d);
  const lines = group.selectAll("g.row").data(rows).join("g")
    .attr("class", d => `row ${d.value === highest ? "accent" : "main"}`).attr("transform", (_, i) => `translate(0,${i * step})`);
  lines.selectAll("text.name").data(d => [d]).join("text").attr("class", "name strong").attr("x", 0).attr("y", step / 2 + 4).text(d => d.name);
  lines.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("x", left).attr("y", 5).attr("height", step - 12)
    .attr("width", d => Math.max(1, scale(d.value) - left));
  halo(lines.selectAll("text.value").data(d => [d]).join("text").attr("class", "value strong")
    .attr("x", d => scale(d.value) + 8).attr("y", step / 2 + 4).text(d => percent(d.value)));
}

figure("pesos", root => {
  const query = { x: queries[1][0], y: queries[1][1] }, limit = 2.5, root2 = Math.SQRT2;
  const clamp = value => Math.max(-limit, Math.min(limit, Math.round(value * 10) / 10));
  const weights = () => softmax(keys.map(key => dot([query.x, query.y], key) / root2));
  const isWide = width => width >= 600, side = width => isWide(width) ? 320 : Math.min(width, 340);
  hint(root, t("As setas finas são as keys. Arraste a bolinha da query. No teclado, use Tab para escolhê-la e as setas para mover.",
    "The thin arrows are the keys. Drag the dot of the query. On a keyboard, use Tab to pick it and the arrow keys to move it."));
  choices(controls(root), t("Quem pergunta", "Who asks"), tokens.map((label, index) => ({ label, index })), option => {
    [query.x, query.y] = queries[option.index];
    update();
  }, 1);
  const redraw = canvas(root, t("As keys, a query e os pesos de atenção", "The keys, the query and the attention weights"),
    width => isWide(width) ? 344 : side(width) + 190, (svg, width) => {
      arrowHead(svg, "ponta-pesos");
      const box = side(width), ticks = d3.range(-2, 3);
      const axes = plane(svg, box, box + 24, { x: [-limit, limit], y: [-limit, limit], xTicks: ticks, yTicks: ticks, left: 36 });
      const tips = keys.map(([x, y], i) => ({ x, y, name: tokens[i], size: Math.hypot(x, y) }));
      segment(layer(svg, "keys"), tips.map(d => [axes.x(0), axes.y(0), axes.x(d.x), axes.y(d.y)]))
        .attr("class", "segment main").attr("style", "stroke-width: 2").attr("marker-end", "url(#ponta-pesos)");
      halo(layer(svg, "key-names").selectAll("text").data(tips).join("text").attr("class", "strong")
        .attr("x", d => axes.x(d.x) + 16 * d.x / d.size).attr("y", d => axes.y(d.y) - 16 * d.y / d.size + 5)
        .attr("text-anchor", d => d.x / d.size < -0.3 ? "end" : d.x / d.size > 0.3 ? "start" : "middle").text(d => d.name));
      segment(layer(svg, "query"), [[axes.x(0), axes.y(0), axes.x(query.x), axes.y(query.y)]])
        .attr("class", "segment accent").attr("style", "stroke-width: 4");
      const handle = layer(svg, "handle").attr("class", "accent").selectAll("g").data([query]).join(enter => {
        const group = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
        group.append("circle").attr("class", "hit").attr("r", 22);
        group.append("circle").attr("class", "dot").attr("r", 9);
        halo(group.append("text").attr("class", "strong").attr("y", 5)).text("query");
        return group;
      });
      // The keys point up and to the right, so the name of the query stays away from them, and inside the drawing.
      const leftSide = query.y > 0 && query.x < 0.5, nearEdge = !leftSide && query.x > 1.2;
      handle.select("text").attr("x", nearEdge ? 0 : leftSide ? -14 : 14).attr("y", nearEdge ? (query.y > 1.5 ? 28 : -16) : 5)
        .attr("text-anchor", nearEdge ? "middle" : leftSide ? "end" : "start");
      handle.attr("transform", `translate(${axes.x(query.x)},${axes.y(query.y)})`).attr("aria-label", t("Ponta da query", "Tip of the query"))
        .attr("aria-valuemin", -limit).attr("aria-valuemax", limit).attr("aria-valuenow", query.x)
        .attr("aria-valuetext", `(${list([format(query.x), format(query.y)])})`);
      const move = (x, y) => {
        query.x = clamp(x);
        query.y = clamp(y);
        update();
      };
      draggable(svg, handle, () => ({ x: axes.x(query.x), y: axes.y(query.y) }),
        (x, y) => move(axes.x.invert(x), axes.y.invert(y)));
      handle.on("keydown", event => {
        const by = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[event.key];
        if (!by) return;
        event.preventDefault();
        move(query.x + by[0], query.y + by[1]);
      });
      const wide = isWide(width), p = weights();
      drawBars(svg, "bars", {
        x: wide ? box + 36 : 0, y: wide ? 104 : box + 52, width: wide ? width - box - 36 : width,
        rows: tokens.map((name, i) => ({ name, value: p[i] })), title: t("Pesos de atenção", "Attention weights")
      });
    });
  const result = reading(root);
  function update() {
    redraw();
    const p = weights(), scores = keys.map(key => dot([query.x, query.y], key));
    const out = [0, 1].map(column => d3.sum(values, (value, i) => p[i] * value[column]));
    const shares = tokens.map((token, i) => `${percent(p[i])} ${t("para", "for")} ${quoted(token)}`).join(", ");
    result.text(`Query (${list([format(query.x), format(query.y)])}). ${t("Notas", "Scores")}: ${list(scores.map(score => format(score)))}. ` +
      `${t("Pesos", "Weights")}: ${shares}. ${t("Saída", "Output")}: (${list(out.map(value => format(value, 2, 2)))}).`);
  }
  update();
});

// Small seeded generator (mulberry32), so the first paint is the same for everyone.
function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

figure("escala", root => {
  const longest = 512, count = 5;
  // One query and five keys of coin flips. Dimension d uses the first d flips of each.
  const flips = seed => {
    const random = seeded(seed), coin = () => random() < 0.5 ? -1 : 1, vector = () => Array.from({ length: longest }, coin);
    return { query: vector(), keys: d3.range(count).map(vector) };
  };
  let seed = 12, drawn = flips(seed);
  hint(root, t("Cada linha é uma key. O número à esquerda é a nota que entra na softmax, e a barra é o peso que sai.",
    "Each row is a key. The number on the left is the score that goes into the softmax, and the bar is the weight that comes out."));
  const bar = controls(root);
  const size = slider(bar, {
    label: t("Dimensão d", "Dimension d"), min: 1, max: 9, step: 1, value: 6, show: v => format(2 ** v, 0), onInput: () => update()
  });
  button(bar, t("Sortear outros vetores", "Draw other vectors"), () => {
    seed += 1;
    drawn = flips(seed);
    update();
  });
  const state = () => {
    const d = 2 ** size.value, scale = Math.sqrt(d);
    const scores = drawn.keys.map(key => d3.sum(d3.range(d), i => drawn.query[i] * key[i]));
    return { d, scale, scores, raw: softmax(scores), scaled: softmax(scores.map(score => score / scale)) };
  };
  const isWide = width => width >= 600, step = 30, tall = count * step + 34;
  const redraw = canvas(root, t("Pesos da softmax sem dividir as notas e dividindo por raiz de d", "Softmax weights without dividing the scores and dividing by the square root of d"),
    width => isWide(width) ? tall : 2 * tall + 10, (svg, width) => {
      const { scale, scores, raw, scaled } = state(), wide = isWide(width), panel = wide ? (width - 40) / 2 : width;
      const rows = (inputs, outputs) => inputs.map((score, i) => ({ name: format(score), value: outputs[i] }));
      drawBars(svg, "raw", { x: 0, y: 26, width: panel, rows: rows(scores, raw), title: t("Sem dividir", "Without dividing"), step, left: 64 });
      drawBars(svg, "scaled", {
        x: wide ? panel + 40 : 0, y: wide ? 26 : tall + 36, width: panel, rows: rows(scores.map(score => score / scale), scaled),
        title: `${t("Dividindo por", "Dividing by")} √d ${equals(scale)} ${format(scale)}`, step, left: 64
      });
    });
  const result = reading(root);
  function update() {
    redraw();
    const { d, scale, scores, raw, scaled } = state();
    result.text(t(
      `Com d = ${d}, as notas vão de ${format(d3.min(scores))} a ${format(d3.max(scores))}. Maior peso sem dividir: ${percent(d3.max(raw))}. Dividindo por ${format(scale)}: ${percent(d3.max(scaled))}.`,
      `With d = ${d}, the scores go from ${format(d3.min(scores))} to ${format(d3.max(scores))}. Largest weight without dividing: ${percent(d3.max(raw))}. Dividing by ${format(scale)}: ${percent(d3.max(scaled))}.`));
  }
  update();
});

figure("mascara", root => {
  const scores = queries.map(query => keys.map(key => dot(query, key) / Math.SQRT2));
  const modes = [
    { label: t("Sem máscara", "No mask"), fill: null },
    { label: t("Máscara com −∞", "Mask with −∞"), fill: -Infinity },
    { label: t("Máscara com 0", "Mask with 0"), fill: 0 }
  ];
  let mode = modes[1];
  const hidden = (row, column) => mode.fill !== null && column > row;
  const table = () => scores.map((line, row) => line.map((score, column) => hidden(row, column) ? mode.fill : score));
  const number = value => value === -Infinity ? "−∞" : format(value, 3, Number.isInteger(value) ? 0 : 3);
  hint(root, t("Cada linha é um token que pergunta. Cada coluna é um token consultado. As notas já estão divididas por √2.",
    "Each row is a token that asks. Each column is a token being looked at. The scores are already divided by √2."));
  choices(controls(root), t("Máscara", "Mask"), modes, next => { mode = next; update(); }, 1);
  const isWide = width => width >= 600, rowHeight = 40, gridHeight = 3 * rowHeight + 50;
  // One grid of 3 x 3 cells with the token names on the left and on top.
  function drawGrid(svg, name, { x, y, width, title, cells, shade }) {
    const left = 62, cell = Math.min(92, (width - left) / 3), group = layer(svg, name).attr("transform", `translate(${x},${y})`);
    group.selectAll("text.title").data([title]).join("text").attr("class", "title muted").attr("x", 0).attr("y", 14).text(d => d);
    group.selectAll("text.column").data(tokens).join("text").attr("class", "column strong").attr("text-anchor", "middle")
      .attr("x", (_, i) => left + (i + 0.5) * cell).attr("y", 40).text(d => d);
    group.selectAll("text.line").data(tokens).join("text").attr("class", "line strong")
      .attr("x", 0).attr("y", (_, i) => 50 + (i + 0.5) * rowHeight + 5).text(d => d);
    const data = cells.flatMap((line, row) => line.map((value, column) => ({ value, row, column })));
    const boxes = group.selectAll("g.cell").data(data).join("g")
      .attr("class", d => `cell ${hidden(d.row, d.column) ? "accent" : "main"}`)
      .attr("transform", d => `translate(${left + d.column * cell},${50 + d.row * rowHeight})`);
    boxes.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("width", cell - 4).attr("height", rowHeight - 4)
      .attr("style", d => `fill: color-mix(in srgb, currentColor ${Math.round(shade(d.value))}%, var(--bg-color))`);
    boxes.selectAll("text").data(d => [d]).join("text").attr("text-anchor", "middle")
      .attr("x", (cell - 4) / 2).attr("y", (rowHeight - 4) / 2 + 5).text(d => number(d.value));
  }
  const redraw = canvas(root, t("Notas e pesos de atenção com a máscara escolhida", "Scores and attention weights with the chosen mask"),
    width => isWide(width) ? gridHeight : 2 * gridHeight + 16, (svg, width) => {
      const wide = isWide(width), panel = wide ? (width - 40) / 2 : width, values = table();
      drawGrid(svg, "scores", { x: 0, y: 0, width: panel, title: t("Notas antes da softmax", "Scores before the softmax"), cells: values, shade: () => 8 });
      drawGrid(svg, "weights", {
        x: wide ? panel + 40 : 0, y: wide ? 0 : gridHeight + 16, width: panel, title: t("Pesos depois da softmax", "Weights after the softmax"),
        cells: values.map(softmax), shade: value => 8 + 30 * value
      });
    });
  const result = reading(root);
  function update() {
    redraw();
    const weights = table().map(softmax), [first, second, third] = tokens.map(quoted);
    result.text(mode.fill === null
      ? t(`Sem máscara, ${second} dá ${percent(weights[1][2])} da atenção a ${third}, que vem depois dele.`,
        `With no mask, ${second} gives ${percent(weights[1][2])} of its attention to ${third}, which comes after it.`)
      : mode.fill === 0
        ? t(`Com 0 no lugar de −∞, ${first} ainda dá ${percent(1 - weights[0][0])} da atenção a tokens que vêm depois dele, porque e⁰ = 1.`,
          `With 0 in place of −∞, ${first} still gives ${percent(1 - weights[0][0])} of its attention to tokens that come after it, because e⁰ = 1.`)
        : t(`Com −∞, ${second} reparte a atenção entre ${first} (${percent(weights[1][0])}) e si mesmo (${percent(weights[1][1])}). Nenhum token consulta o futuro.`,
          `With −∞, ${second} splits its attention between ${first} (${percent(weights[1][0])}) and itself (${percent(weights[1][1])}). No token looks at the future.`));
  }
  update();
});
