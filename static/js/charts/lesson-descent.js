import {
  button, canvas, choices, clip, controls, curve, figure, format, hint, layer, plane, reading, segment, slider, t
} from "./lesson-kit.js";

const plotHeight = width => Math.min(380, Math.max(300, width * 0.6));

// Gradient descent on a curve: pick a learning rate, walk, start over.
function descent(id, { text, label, axes: options, loss, slope, start, rates, selected, clipId, rateDigits, digits, steps }) {
  figure(id, root => {
    let rate = rates[selected], path = [start];
    // A diverging run stops before it overflows.
    const next = () => path.at(-1) - rate * slope(path.at(-1)), stuck = () => Math.abs(next()) > 1e9;
    hint(root, text);
    choices(controls(root), t("Learning rate", "Learning rate"), rates.map(value => ({ label: `η = ${format(value, rateDigits)}`, value })),
      option => { rate = option.value; restart(); }, selected);
    const bar = controls(root);
    const walk = count => {
      for (let i = 0; i < count && !stuck(); i++) path.push(next());
      update();
    };
    button(bar, t("Dar 1 passo", "Take 1 step"), () => walk(1));
    button(bar, t(`Dar ${steps} passos`, `Take ${steps} steps`), () => walk(steps));
    button(bar, t("Recomeçar", "Start over"), () => restart());
    const redraw = canvas(root, label, plotHeight, (svg, width, height) => {
      const axes = plane(svg, width, height, options), inside = clip(svg, axes, clipId);
      curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, loss);
      // Far away points are pulled back to just outside the plot, where the clip hides them.
      const [x0, x1] = axes.x.domain(), room = 3 * (x1 - x0), [, y1] = axes.y.domain();
      const near = path.map(w => Math.max(x0 - room, Math.min(x1 + room, w)));
      const at = w => [axes.x(w), axes.y(Math.min(loss(w), 20 * y1))];
      segment(layer(svg, "steps").attr("class", "accent").attr("clip-path", inside), d3.pairs(near).map(([a, b]) => [...at(a), ...at(b)])).attr("class", "guide");
      layer(svg, "points").attr("class", "accent").attr("clip-path", inside).selectAll("circle").data(near).join("circle").attr("class", "dot")
        .attr("r", (_, i) => i === near.length - 1 ? 8 : 5).attr("cx", w => at(w)[0]).attr("cy", w => at(w)[1]);
    });
    const result = reading(root);
    function restart() {
      path = [start];
      update();
    }
    function update() {
      redraw();
      const w = path.at(-1), [x0, x1] = options.x;
      const outside = stuck() ? t(" Os números ficaram grandes demais, e a simulação parou.", " The numbers got too large, and the simulation stopped.")
        : w < x0 || w > x1 ? t(" O ponto saiu do gráfico.", " The point left the plot.") : "";
      result.text(t(
        `Passo ${path.length - 1}: w = ${format(w, digits)}, derivada = ${format(slope(w), 2)}, loss = ${format(loss(w), digits === 4 ? 4 : 0)}.${outside}`,
        `Step ${path.length - 1}: w = ${format(w, digits)}, derivative = ${format(slope(w), 2)}, loss = ${format(loss(w), digits === 4 ? 4 : 0)}.${outside}`));
    }
    update();
  });
}

descent("descida", {
  text: t("Escolha a learning rate η e dê os passos. O ponto maior é onde você está.",
    "Pick the learning rate η and take the steps. The larger point is where you are."),
  label: t("Passos do gradient descent na parábola", "Gradient descent steps on the parabola"),
  loss: w => (w - 3) ** 2, slope: w => 2 * (w - 3), start: 0, rates: [0.02, 0.1, 0.5, 0.9, 1, 1.1], selected: 1,
  axes: { x: [-4, 10], y: [0, 50], xLabel: "w", yLabel: "L(w)", xTicks: d3.range(-4, 11, 2), yTicks: d3.range(0, 51, 10), left: 36 },
  clipId: "recorte-descida", rateDigits: 2, digits: 4, steps: 5
});

const listings = [[30, 1300], [40, 1500], [50, 1950], [60, 2100], [70, 2550], [80, 2600]];

descent("treino", {
  text: t("A mesma ideia com os aluguéis. O intercepto fica parado em 460.", "The same idea with the rents. The intercept stays at 460."),
  label: t("Passos do gradient descent no erro dos aluguéis", "Gradient descent steps on the rent error"),
  loss: w => d3.mean(listings, ([x, y]) => (w * x + 460 - y) ** 2), slope: w => 2 * d3.mean(listings, ([x, y]) => (w * x + 460 - y) * x),
  start: 19, rates: [0.00001, 0.0001, 0.0003, 0.0004], selected: 1,
  axes: {
    x: [12, 44], y: [0, 800000], xLabel: t("inclinação w", "slope w"), yLabel: "MSE", xTicks: d3.range(12, 45, 4),
    yTicks: d3.range(0, 800001, 200000), yFormat: v => format(v, 0), left: 80
  },
  clipId: "recorte-treino", rateDigits: 5, digits: 3, steps: 4
});

figure("planos", root => {
  const shapes = [
    { label: t("x²: mínimo", "x²: minimum"), f: x => x ** 2, d: x => 2 * x },
    { label: t("−x²: máximo", "−x²: maximum"), f: x => -(x ** 2), d: x => -2 * x },
    { label: t("x³: nenhum dos dois", "x³: neither"), f: x => x ** 3, d: x => 3 * x ** 2 }
  ];
  let current = shapes[0];
  hint(root, t("Passe o ponto de um lado para o outro do zero e olhe o sinal da derivada.",
    "Move the point from one side of zero to the other and watch the sign of the derivative."));
  choices(controls(root), t("Função", "Function"), shapes, next => { current = next; update(); });
  const input = slider(controls(root), { label: "x", min: -1.5, max: 1.5, step: 0.1, value: 0, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Função e reta tangente", "Function and tangent line"), 290, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-2, 2], y: [-4, 4], xLabel: "x", yLabel: "f(x)", xTicks: d3.range(-2, 3), yTicks: d3.range(-4, 5, 2), left: 32 });
    const inside = clip(svg, axes, "recorte-planos"), x = input.value, y = current.f(x), slope = current.d(x);
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, current.f);
    const line = at => axes.y(y + slope * (at - x));
    segment(layer(svg, "tangent").attr("class", "accent").attr("clip-path", inside), [[axes.x(x - 0.7), line(x - 0.7), axes.x(x + 0.7), line(x + 0.7)]]).attr("class", "segment");
    layer(svg, "point").attr("class", "accent").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", axes.x(x)).attr("cy", axes.y(y));
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = input.value, sign = d => Math.abs(d) < 1e-9 ? "0" : d > 0 ? "+" : "−";
    result.text(t(
      `f′(${format(x)}) = ${format(current.d(x))}. Sinal da derivada antes do zero: ${sign(current.d(-1))}. Depois do zero: ${sign(current.d(1))}.`,
      `f′(${format(x)}) = ${format(current.d(x))}. Sign of the derivative before zero: ${sign(current.d(-1))}. After zero: ${sign(current.d(1))}.`));
  }
  update();
});

figure("relevo", root => {
  const height = w => (w ** 2 - 4) ** 2 / 8 + 0.5 * w, slope = w => w * (w ** 2 - 4) / 2 + 0.5;
  hint(root, t("Mude o ponto de partida e veja em que vale a descida para.", "Change the starting point and see in which valley the descent stops."));
  const start = slider(controls(root), {
    label: t("Partida", "Start"), min: -3.4, max: 3.4, step: 0.1, value: 3, show: v => `w = ${format(v)}`, onInput: () => update()
  });
  function walk() {
    const path = [start.value];
    while (path.length < 2000 && Math.abs(slope(path.at(-1))) > 1e-4) path.push(path.at(-1) - 0.05 * slope(path.at(-1)));
    return path;
  }
  const redraw = canvas(root, t("Relevo com dois vales e o caminho da descida", "Landscape with two valleys and the path of the descent"), plotHeight, (svg, width, tall) => {
    const axes = plane(svg, width, tall, { x: [-3.5, 3.5], y: [-2, 10], xLabel: "w", yLabel: t("altura", "height"), xTicks: d3.range(-3, 4), yTicks: d3.range(-2, 11, 2), left: 32 });
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", clip(svg, axes, "recorte-relevo")), axes, height);
    const path = walk();
    layer(svg, "points").attr("class", "accent").selectAll("circle").data(path.slice(0, -1)).join("circle").attr("class", "dot").attr("r", 4.5)
      .attr("cx", w => axes.x(w)).attr("cy", w => axes.y(height(w)));
    layer(svg, "end").attr("class", "accent").selectAll("circle").data([path.at(-1)]).join("circle").attr("class", "dot").attr("r", 9)
      .attr("cx", w => axes.x(w)).attr("cy", w => axes.y(height(w)));
  });
  const result = reading(root);
  function update() {
    redraw();
    const path = walk(), end = path.at(-1);
    const where = end < 0 ? t("no vale mais fundo", "in the deeper valley") : t("no vale raso", "in the shallow valley");
    result.text(t(`Partindo de ${format(start.value)}, a descida para ${where}, em w ≈ ${format(end)}, na altura ${format(height(end))}.`,
      `Starting at ${format(start.value)}, the descent stops ${where}, at w ≈ ${format(end)}, at height ${format(height(end))}.`));
  }
  update();
});
