import {
  canvas, choices, clip, controls, curve, figure, format, halo, hint, layer, plane, plus, reading, segment, slider, t, wrap
} from "./lesson-kit.js";

const plotHeight = width => Math.min(380, Math.max(300, width * 0.6));

figure("pizza", root => {
  hint(root, t("Mude o diâmetro da pizza da direita.", "Change the diameter of the pizza on the right."));
  const size = slider(controls(root), {
    label: t("Diâmetro", "Diameter"), min: 20, max: 50, step: 5, value: 40, show: v => `${v} cm`, onInput: () => update()
  });
  const redraw = canvas(root, t("Duas pizzas em escala", "Two pizzas drawn to scale"), width => Math.min(250, width * 0.62) + 40, (svg, width, height) => {
    // 50 cm fits the height, and 20 cm + 50 cm fit the width.
    const scale = Math.min((height - 40) / 50, (width - 40) / 70), floor = height - 34;
    const middle = width / 2, gap = 30, total = 70 * scale + gap;
    const pizzas = [
      { d: 20, x: middle - total / 2 + 10 * scale, tone: "main" },
      { d: size.value, x: middle + total / 2 - 25 * scale, tone: "accent" }
    ];
    const groups = layer(svg, "pizzas").selectAll("g").data(pizzas).join("g").attr("class", d => d.tone);
    groups.selectAll("circle").data(d => [d]).join("circle").attr("class", "box").attr("cx", d => d.x)
      .attr("cy", d => floor - d.d * scale / 2).attr("r", d => d.d * scale / 2);
    groups.selectAll("text").data(d => [d]).join("text").attr("class", "strong").attr("text-anchor", "middle")
      .attr("x", d => d.x).attr("y", height - 10).text(d => `${d.d} cm`);
  });
  const result = reading(root);
  function update() {
    redraw();
    const ratio = size.value / 20;
    result.text(t(
      `O diâmetro é ${format(ratio)} × o da pequena. A área é ${format(ratio)}² = ${format(ratio * ratio, 4)} × a da pequena.`,
      `The diameter is ${format(ratio)} × the small one's. The area is ${format(ratio)}² = ${format(ratio * ratio, 4)} × the small one's.`));
  }
  update();
});

figure("curvas-das-potencias", root => {
  const powers = [["x", 1], ["x²", 2], ["x³", 3], ["x⁴", 4]].map(([label, n]) => ({ label, n }));
  let current = powers[1];
  hint(root, t("Escolha o expoente e mova o ponto. Olhe o lado negativo e o trecho entre 0 e 1.",
    "Pick the exponent and move the point. Look at the negative side and at the stretch between 0 and 1."));
  choices(controls(root), t("Potência", "Power"), powers, next => { current = next; update(); }, 1);
  const input = slider(controls(root), { label: "x", min: -2, max: 2, step: 0.1, value: -1.5, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Curva da potência escolhida", "Curve of the chosen power"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-2, 2], y: [-8, 16], xLabel: "x", yLabel: "y", xTicks: d3.range(-2, 2.1, 0.5), yTicks: d3.range(-8, 17, 4), left: 36 });
    curve(layer(svg, "curve").attr("class", "main"), axes, x => x ** current.n);
    const x = input.value, y = x ** current.n;
    const marks = layer(svg, "marks").attr("class", "accent");
    segment(marks, [[axes.x(x), axes.y(0), axes.x(x), axes.y(y)]]).attr("class", "guide");
    marks.selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", axes.x(x)).attr("cy", axes.y(y));
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = input.value, factors = d3.range(current.n).map(() => wrap(x)).join(" · ");
    result.text(current.n === 1 ? `x = ${format(x)}` : `${factors} = ${format(x ** current.n, 4)}`);
  }
  update();
});

figure("parabola", root => {
  hint(root, t("Mexa em um controle de cada vez e acompanhe o vértice.", "Move one control at a time and follow the vertex."));
  const bar = controls(root), options = { step: 0.5, show: v => format(v), onInput: () => update() };
  const a = slider(bar, { ...options, label: "a", min: -3, max: 3, value: 1 });
  const h = slider(bar, { ...options, label: "h", min: -4, max: 4, value: 1 });
  const k = slider(bar, { ...options, label: "k", min: -6, max: 6, value: -3 });
  const redraw = canvas(root, t("Parábola ajustável e o vértice", "Adjustable parabola and its vertex"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-6, 6], y: [-10, 10], xLabel: "x", yLabel: "y", xTicks: d3.range(-6, 7, 2), yTicks: d3.range(-10, 11, 5), left: 36 });
    const inside = clip(svg, axes, "recorte-parabola");
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, x => a.value * (x - h.value) ** 2 + k.value);
    const vertex = layer(svg, "vertex").attr("class", "accent"), px = axes.x(h.value), py = axes.y(k.value);
    // A flat line (a = 0) has no vertex.
    const found = a.value === 0 ? [] : [0];
    vertex.selectAll("circle").data(found).join("circle").attr("class", "dot").attr("r", 7).attr("cx", px).attr("cy", py);
    halo(vertex.selectAll("text").data(found.map(() => `(${format(h.value)}, ${format(k.value)})`)).join("text").attr("class", "strong")
      .attr("text-anchor", "middle").attr("x", px).attr("y", py + (a.value >= 0 ? 24 : -14)).text(d => d));
  });
  const result = reading(root);
  function update() {
    redraw();
    const shape = a.value > 0 ? t("Abre para cima: o vértice é o ponto mais baixo.", "Opens up: the vertex is the lowest point.")
      : a.value < 0 ? t("Abre para baixo: o vértice é o ponto mais alto.", "Opens down: the vertex is the highest point.")
        : t("Com a = 0 o quadrado some, e sobra uma reta plana.", "With a = 0 the square disappears, leaving a flat line.");
    result.text(`f(x) = ${wrap(a.value)} · (x ${plus(-h.value)})² ${plus(k.value)}. ${shape}`);
  }
  update();
});

figure("vale", root => {
  // Same invented listings as in lesson 2.
  const rents = [[30, 1300], [40, 1500], [50, 1950], [60, 2100], [70, 2550], [80, 2600]], b = 460;
  const loss = w => d3.mean(rents, d => (d[1] - (w * d[0] + b)) ** 2);
  hint(root, t("Desça até o ponto mais baixo da curva.", "Go down to the lowest point of the curve."));
  const slope = slider(controls(root), { label: t("Inclinação w", "Slope w"), min: 16, max: 40, step: 1, value: 19, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Erro quadrático médio para cada inclinação", "Mean squared error for each slope"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [16, 40], y: [0, 500000], xLabel: t("inclinação w (parâmetro)", "slope w (parameter)"), yLabel: "MSE",
      xTicks: d3.range(16, 41, 4), yTicks: d3.range(0, 500001, 100000), yFormat: v => format(v, 0), left: 80
    });
    curve(layer(svg, "curve").attr("class", "main"), axes, loss);
    layer(svg, "marks").attr("class", "accent").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 8)
      .attr("cx", axes.x(slope.value)).attr("cy", axes.y(loss(slope.value)));
  });
  const result = reading(root);
  function update() {
    redraw();
    const w = slope.value, side = w < 28 ? t("O fundo está à direita.", "The bottom is to the right.")
      : w > 28 ? t("O fundo está à esquerda.", "The bottom is to the left.") : t("Este é o fundo.", "This is the bottom.");
    result.text(`w = ${format(w)}, MSE = ${format(loss(w), 0)}. ${side}`);
  }
  update();
});

figure("dobras", root => {
  hint(root, t("As linhas tracejadas são os dois neurônios, já multiplicados. A linha cheia é a soma.",
    "The dashed lines are the two neurons, already multiplied. The solid line is their sum."));
  const bar = controls(root), options = { step: 0.5, show: v => format(v), onInput: () => update() };
  const neurons = [[-2, 1], [1, -2]].map(([corner, factor], i) => ({
    corner: slider(bar, { ...options, label: t(`Quina ${i + 1}`, `Corner ${i + 1}`), min: -4, max: 4, value: corner }),
    factor: slider(bar, { ...options, label: t(`Multiplicador ${i + 1}`, `Multiplier ${i + 1}`), min: -3, max: 3, value: factor })
  }));
  const output = (neuron, x) => neuron.factor.value * Math.max(0, x - neuron.corner.value);
  const sum = x => d3.sum(neurons, neuron => output(neuron, x));
  const redraw = canvas(root, t("Dois neurônios com ReLU e a soma", "Two ReLU neurons and their sum"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-5, 5], y: [-8, 8], xLabel: "x", yLabel: "y", xTicks: d3.range(-5, 6), yTicks: d3.range(-8, 9, 4), left: 32 });
    const inside = clip(svg, axes, "recorte-dobras");
    segment(layer(svg, "parts").attr("class", "accent").attr("clip-path", inside), neurons.flatMap(neuron => {
      const corner = neuron.corner.value;
      return [[axes.x(-5), axes.y(0), axes.x(corner), axes.y(0)], [axes.x(corner), axes.y(0), axes.x(5), axes.y(output(neuron, 5))]];
    })).attr("class", "guide");
    const stops = [-5, ...neurons.map(neuron => neuron.corner.value).sort(d3.ascending), 5];
    layer(svg, "sum").attr("class", "main").attr("clip-path", inside).selectAll("path").data([stops]).join("path").attr("class", "curve")
      .attr("d", d3.line(x => axes.x(x), x => axes.y(sum(x))));
  });
  const result = reading(root);
  function update() {
    redraw();
    const part = ({ corner, factor }) => `${wrap(factor.value)} · max(0, x ${plus(-corner.value)})`;
    result.text(`f(x) = ${neurons.map(part).join(" + ")}`);
  }
  update();
});
