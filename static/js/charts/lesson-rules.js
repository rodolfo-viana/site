import {
  canvas, choices, clip, controls, curve, figure, format, hint, layer, plane, reading, slider, t
} from "./lesson-kit.js";

const plotHeight = width => Math.min(380, Math.max(300, width * 0.6));

figure("retangulo", root => {
  hint(root, t("A largura cresce 2 m por hora e a altura cresce 1 m por hora. Diminua o tempo e olhe o canto.",
    "The width grows 2 m per hour and the height grows 1 m per hour. Shorten the time and watch the corner."));
  const time = slider(controls(root), {
    label: t("Tempo", "Time"), min: 0.1, max: 2, step: 0.1, value: 1, show: v => `${format(v)} h`, onInput: () => update()
  });
  const redraw = canvas(root, t("Retângulo antigo, duas tiras e um canto", "Old rectangle, two strips and a corner"), width => Math.min(320, width * 0.62) + 24, (svg, width, height) => {
    // The largest rectangle is 10 m by 6 m.
    const scale = Math.min((width - 60) / 10, (height - 40) / 6), x0 = 44, y0 = height - 28, h = time.value;
    const parts = [
      { x: 0, y: 0, w: 6, h: 4, tone: "main", text: "24 m²" },
      { x: 6, y: 0, w: 2 * h, h: 4, tone: "accent", text: `${format(8 * h)} m²` },
      { x: 0, y: 4, w: 6, h, tone: "accent", text: `${format(6 * h)} m²` },
      { x: 6, y: 4, w: 2 * h, h, tone: "main", text: `${format(2 * h * h)} m²` }
    ];
    const groups = layer(svg, "parts").selectAll("g").data(parts).join("g").attr("class", d => d.tone);
    groups.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("x", d => x0 + d.x * scale)
      .attr("y", d => y0 - (d.y + d.h) * scale).attr("width", d => d.w * scale).attr("height", d => d.h * scale);
    // Labels that do not fit inside a thin strip are left to the reading below.
    groups.selectAll("text").data(d => d.w * scale > 62 && d.h * scale > 20 ? [d] : []).join("text").attr("class", "strong")
      .attr("text-anchor", "middle").attr("x", d => x0 + (d.x + d.w / 2) * scale).attr("y", d => y0 - (d.y + d.h / 2) * scale + 5).text(d => d.text);
    layer(svg, "sides").selectAll("text").data([
      { x: x0 + 3 * scale, y: height - 8, anchor: "middle", text: "6 m" }, { x: x0 - 8, y: y0 - 2 * scale + 5, anchor: "end", text: "4 m" }
    ]).join("text").attr("class", "muted").attr("x", d => d.x).attr("y", d => d.y).attr("text-anchor", d => d.anchor).text(d => d.text);
  });
  const result = reading(root);
  function update() {
    redraw();
    const h = time.value, strips = 14 * h, corner = 2 * h * h;
    result.text(t(
      `Tiras: ${format(8 * h)} + ${format(6 * h)} = ${format(strips)} m². Canto: ${format(corner)} m². Ganho por hora: ${format(strips + corner)} ÷ ${format(h)} = ${format(14 + 2 * h)} m² por hora.`,
      `Strips: ${format(8 * h)} + ${format(6 * h)} = ${format(strips)} m². Corner: ${format(corner)} m². Gain per hour: ${format(strips + corner)} ÷ ${format(h)} = ${format(14 + 2 * h)} m² per hour.`));
  }
  update();
});

figure("base", root => {
  hint(root, t("Linha cheia: a função. Tracejada: a derivada dela. Procure a base em que as duas se encontram.",
    "Solid line: the function. Dashed: its derivative. Find the base that brings the two together."));
  const base = slider(controls(root), {
    label: t("Base a", "Base a"), min: 1.5, max: 4, step: 0.01, value: 2, show: v => format(v), onInput: () => update()
  });
  const redraw = canvas(root, t("Exponencial e a derivada dela", "Exponential and its derivative"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-2, 2], y: [0, 10], xLabel: "x", yLabel: "y", xTicks: d3.range(-2, 3), yTicks: d3.range(0, 11, 2), left: 32 });
    const inside = clip(svg, axes, "recorte-base"), a = base.value;
    curve(layer(svg, "function").attr("class", "main").attr("clip-path", inside), axes, x => a ** x);
    curve(layer(svg, "derivative").attr("class", "accent").attr("clip-path", inside), axes, x => Math.log(a) * a ** x).attr("class", "guide");
  });
  const result = reading(root);
  function update() {
    redraw();
    const a = base.value, factor = Math.log(a);
    const verdict = Math.abs(factor - 1) < 0.002 ? t("As duas curvas coincidem, até onde dá para ver.", "The two curves coincide, as far as the eye can tell.")
      : factor < 1 ? t("A derivada fica abaixo da função.", "The derivative stays below the function.")
        : t("A derivada fica acima da função.", "The derivative stays above the function.");
    result.text(t(`A derivada é a função vezes ${format(factor, 3)}. ${verdict}`, `The derivative is the function times ${format(factor, 3)}. ${verdict}`));
  }
  update();
});

figure("regras", root => {
  const positive = { x: [0, 5], y: [-4, 4], xTicks: d3.range(6), yTicks: d3.range(-4, 5, 2), start: 0.02, slider: { min: 0.2, max: 5, step: 0.1, value: 2 } };
  const functions = [
    { ...positive, label: "1/x", f: x => 1 / x, d: x => -1 / x ** 2 },
    { ...positive, label: "√x", f: Math.sqrt, d: x => 1 / (2 * Math.sqrt(x)) },
    { ...positive, label: "ln(x)", f: Math.log, d: x => 1 / x },
    { label: "x³", f: x => x ** 3, d: x => 3 * x ** 2, x: [-2, 2], y: [-8, 12], xTicks: d3.range(-2, 3), yTicks: d3.range(-8, 13, 4), start: -2,
      slider: { min: -2, max: 2, step: 0.1, value: 1 } }
  ];
  let current = functions[0];
  const options = item => ({ label: "x", show: v => format(v), ...item.slider });
  hint(root, t("Linha cheia: a função. Tracejada: a derivada dela.", "Solid line: the function. Dashed: its derivative."));
  choices(controls(root), t("Função", "Function"), functions, next => { current = next; input.configure(options(next)); update(); });
  const input = slider(controls(root), { ...options(current), onInput: () => update() });
  const redraw = canvas(root, t("Função escolhida e a derivada dela", "Chosen function and its derivative"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, { ...current, xLabel: "x", yLabel: "y", left: 36 });
    const inside = clip(svg, axes, "recorte-regras"), x = input.value, range = [current.start, current.x[1]];
    curve(layer(svg, "function").attr("class", "main").attr("clip-path", inside), axes, current.f, range);
    curve(layer(svg, "derivative").attr("class", "accent").attr("clip-path", inside), axes, current.d, range).attr("class", "guide");
    const visible = y => y >= current.y[0] && y <= current.y[1];
    [["on-function", "main", current.f(x)], ["on-derivative", "accent", current.d(x)]].forEach(([name, tone, y]) =>
      layer(svg, name).attr("class", tone).selectAll("circle").data(visible(y) ? [y] : []).join("circle").attr("class", "dot").attr("r", 7)
        .attr("cx", axes.x(x)).attr("cy", d => axes.y(d)));
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = input.value;
    result.text(t(`Em x = ${format(x)}: função ${format(current.f(x), 3)}, derivada ${format(current.d(x), 3)}.`,
      `At x = ${format(x)}: function ${format(current.f(x), 3)}, derivative ${format(current.d(x), 3)}.`));
  }
  update();
});
