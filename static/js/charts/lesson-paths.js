import { arrowHead, canvas, choices, controls, figure, format, halo, hint, layer, money, reading, segment, slider, t, wrap } from "./lesson-kit.js";

const isNarrow = width => width < 480;
const diamondHeight = width => isNarrow(width) ? 304 : 240;

// A start, two middle nodes and an end, with one label per arrow. It reads left to right, or top to bottom on narrow screens.
function diamond(svg, width, id, { start, top, bottom, end, links }) {
  arrowHead(svg, id);
  const narrow = isNarrow(width), box = narrow ? Math.min(120, width * 0.34) : Math.min(150, width * 0.27), tall = 50;
  const near = box / 2 + 1, far = width - near, half = width / 2;
  const place = narrow
    ? { start: [half, 26], top: [near, 152], bottom: [far, 152], end: [half, 278] }
    : { start: [near, 120], top: [half, 40], bottom: [half, 200], end: [far, 120] };
  const nodes = Object.entries({ start, top, bottom, end }).map(([key, lines]) => ({ lines, x: place[key][0], y: place[key][1], tone: key === "end" ? "accent" : "main" }));
  const routes = [["start", "top"], ["start", "bottom"], ["top", "end"], ["bottom", "end"]].map(([from, to], i) => {
    const [x1, y1] = place[from], [x2, y2] = place[to], second = to === "bottom" || from === "bottom";
    const across = Math.sign(x2 - x1), along = Math.sign(y2 - y1);
    const line = narrow
      ? { x1: x1 + across * 24, y1: y1 + tall / 2 + 2, x2: x2 - across * 24, y2: y2 - tall / 2 - 3 }
      : { x1: x1 + box / 2 + 2, y1: y1 + along * 12, x2: x2 - box / 2 - 3, y2: y2 - along * 12 };
    const x = (line.x1 + line.x2) / 2, y = (line.y1 + line.y2) / 2;
    const label = narrow
      ? { x: x + (second ? 16 : -16), y: y + (from === "start" ? -4 : 14), anchor: second ? "start" : "end" }
      : { x, y: y + (second ? 26 : -16), anchor: "middle" };
    return { ...line, label, text: links[i] };
  });
  const arrows = layer(svg, "arrows");
  segment(arrows, routes.map(d => [d.x1, d.y1, d.x2, d.y2])).attr("class", "segment main").attr("marker-end", `url(#${id})`);
  halo(arrows.selectAll("text").data(routes).join("text").attr("class", "strong").attr("text-anchor", d => d.label.anchor)
    .attr("x", d => d.label.x).attr("y", d => d.label.y).text(d => d.text));
  const groups = layer(svg, "nodes").selectAll("g.row").data(nodes).join("g").attr("class", d => `row ${d.tone}`).attr("transform", d => `translate(${d.x},${d.y})`);
  groups.selectAll("rect").data([0]).join("rect").attr("class", "box").attr("x", -box / 2).attr("y", -tall / 2).attr("width", box).attr("height", tall);
  groups.selectAll("text").data(d => d.lines).join("text").attr("class", (_, i) => i ? "strong" : "").attr("text-anchor", "middle")
    .attr("y", (_, i) => i ? 16 : -4).text(d => d);
}

figure("caminhos", root => {
  hint(root, t("Cada caminho dá uma contribuição. O efeito total é a soma.", "Each path makes a contribution. The total effect is their sum."));
  const bar = controls(root);
  const rise = slider(bar, { label: t("Aumento por litro", "Increase per liter"), min: 0, max: 3, step: 0.5, value: 1, show: v => money(v), onInput: () => update() });
  const tank = slider(bar, { label: t("Litros por mês", "Liters per month"), min: 0, max: 80, step: 5, value: 40, show: v => `${v} L`, onInput: () => update() });
  const food = slider(bar, { label: t("Mercado, por real no litro", "Groceries, per extra dollar per liter"), min: 0, max: 50, step: 5, value: 20, show: v => money(v), onInput: () => update() });
  const redraw = canvas(root, t("Dois caminhos do preço da gasolina até o gasto do mês", "Two paths from the price of gas to the monthly spending"), diamondHeight, (svg, width) => {
    const up = v => `+${format(v)}`;
    diamond(svg, width, "ponta-caminhos", {
      start: [t("gasolina", "gas"), up(rise.value)], top: [t("tanque", "tank"), up(rise.value * tank.value)],
      bottom: [t("mercado", "groceries"), up(rise.value * food.value)], end: [t("bolso", "wallet"), up(rise.value * (tank.value + food.value))],
      links: [`× ${tank.value}`, `× ${food.value}`, "× 1", "× 1"]
    });
  });
  const result = reading(root);
  function update() {
    redraw();
    const total = tank.value + food.value;
    result.text(t(`Por real a mais no litro: ${tank.value} · 1 + ${food.value} · 1 = ${total} reais por mês.`,
      `Per extra dollar per liter: ${tank.value} · 1 + ${food.value} · 1 = ${total} dollars per month.`));
  }
  update();
});

figure("grafo", root => {
  hint(root, t("Nas caixas, os valores da ida. Nas setas, as derivadas locais.", "In the boxes, the forward values. On the arrows, the local derivatives."));
  const input = slider(controls(root), { label: "x", min: -3, max: 3, step: 0.5, value: 2, show: v => format(v), onInput: () => update() });
  const compute = () => ({ x: input.value, a: input.value ** 2, b: 3 * input.value });
  const redraw = canvas(root, t("Grafo de contas de f = a · b", "Computational graph of f = a · b"), diamondHeight, (svg, width) => {
    const { x, a, b } = compute();
    diamond(svg, width, "ponta-grafo", {
      start: ["x", format(x)], top: ["a = x²", format(a)], bottom: ["b = 3x", format(b)], end: ["f = a · b", format(a * b, 3)],
      links: [2 * x, 3, b, a].map(v => format(v))
    });
  });
  const result = reading(root);
  function update() {
    redraw();
    const { x, a, b } = compute(), one = b * 2 * x, two = a * 3;
    result.text(t(`Por a: ${wrap(b)} · ${wrap(2 * x)} = ${format(one)}. Por b: ${format(a)} · 3 = ${format(two)}. Total: ${format(one + two)}.`,
      `Through a: ${wrap(b)} · ${wrap(2 * x)} = ${format(one)}. Through b: ${format(a)} · 3 = ${format(two)}. Total: ${format(one + two)}.`));
  }
  update();
});

figure("gradiente", root => {
  const names = t(["Gato", "Cachorro", "Pato"], ["Cat", "Dog", "Duck"]), start = [2, 1, -1];
  const classes = names.map((name, index) => ({ label: name, index }));
  let correct = classes[0];
  hint(root, t("Escolha a resposta certa e mude as notas. Cada barra mostra o gradiente da loss naquela nota.",
    "Pick the correct answer and change the scores. Each bar shows the gradient of the loss for that score."));
  choices(controls(root), t("Resposta certa", "Correct answer"), classes, next => { correct = next; update(); });
  const bar = controls(root);
  const scores = names.map((label, i) => slider(bar, { label, min: -5, max: 5, step: 0.5, value: start[i], show: v => format(v), onInput: () => update() }));
  function compute() {
    const powers = scores.map(score => Math.exp(score.value)), total = d3.sum(powers), p = powers.map(v => v / total);
    return { p, gradient: p.map((v, i) => v - (i === correct.index ? 1 : 0)) };
  }
  // Tiny values must not look like an exact zero.
  const show = v => Math.abs(v) < 0.0005 ? (v < 0 ? `> ${format(-0.001, 3)}` : `< ${format(0.001, 3)}`) : format(v, 3);
  const redraw = canvas(root, t("Gradiente em cada nota", "Gradient for each score"), 166, (svg, width) => {
    const { gradient } = compute(), left = 82, scale = d3.scaleLinear().domain([-1, 1]).range([left + 58, width - 58]);
    layer(svg, "zero").selectAll("line").data([0]).join("line").attr("class", "zero-line").attr("x1", scale(0)).attr("x2", scale(0)).attr("y1", 0).attr("y2", 136);
    const rows = layer(svg, "bars").selectAll("g.row").data(gradient).join("g").attr("class", (_, i) => `row ${i === correct.index ? "accent" : "main"}`)
      .attr("transform", (_, i) => `translate(0,${i * 44})`);
    rows.selectAll("text.name").data((_, i) => [names[i]]).join("text").attr("class", "name strong").attr("x", 0).attr("y", 26).text(d => d);
    rows.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("y", 5).attr("height", 32)
      .attr("x", d => Math.min(scale(0), scale(d))).attr("width", d => Math.max(1, Math.abs(scale(d) - scale(0))));
    halo(rows.selectAll("text.value").data(d => [d]).join("text").attr("class", "value strong").attr("y", 26)
      .attr("x", d => scale(d) + (d < 0 ? -8 : 8)).attr("text-anchor", d => d < 0 ? "end" : "start").text(show));
    layer(svg, "sides").selectAll("text").data([
      { x: scale(0) - 10, anchor: "end", text: t("← nota sobe", "← score rises") }, width < 360
        ? { x: width, anchor: "end", text: t("nota desce →", "score drops →") }
        : { x: scale(0) + 10, anchor: "start", text: t("nota desce →", "score drops →") }
    ]).join("text").attr("class", "muted").attr("x", d => d.x).attr("y", 158).attr("text-anchor", d => d.anchor).text(d => d.text);
  });
  const result = reading(root);
  function update() {
    redraw();
    const { p } = compute(), probability = p[correct.index], digits = probability < 0.001 ? 5 : 3;
    result.text(t(
      `Probabilidades: ${p.map(v => format(v, 3)).join("; ")}. Loss = −ln(${format(probability, digits)}) ≈ ${format(-Math.log(probability), 3)}.`,
      `Probabilities: ${p.map(v => format(v, 3)).join(", ")}. Loss = −ln(${format(probability, digits)}) ≈ ${format(-Math.log(probability), 3)}.`));
  }
  update();
});
