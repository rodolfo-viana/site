import {
  arrowHead, canvas, clip, controls, curve, equals, figure, format, hint, layer, plane, reading, segment, slider, t, wrap
} from "./lesson-kit.js";

const plotHeight = width => Math.min(380, Math.max(300, width * 0.6));
const superscript = n => String(n).replace("-", "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);

// Small numbers in scientific notation, common ones as usual.
const digitsFor = value => value < 0.1 ? 4 : value < 10 ? 3 : 1;
function compact(value) {
  if (value >= 0.001) return format(value, digitsFor(value));
  const power = Math.floor(Math.log10(value));
  return `${format(value / 10 ** power, 1)} × 10${superscript(power)}`;
}

figure("engrenagens", root => {
  hint(root, t("Gire a engrenagem grande e conte as voltas das outras pelo risco em cada uma.",
    "Turn the big gear and count the turns of the others by the mark on each one."));
  const turns = slider(controls(root), {
    label: t("Voltas da maior", "Turns of the largest"), min: 0, max: 2, step: 0.01, value: 0, show: v => format(v), onInput: () => update()
  });
  // Teeth are proportional to the radius, so the three gears mesh.
  const gears = [{ teeth: 40, turn: 1, shift: 0, tone: "main" }, { teeth: 20, turn: -2, shift: 9, tone: "accent" }, { teeth: 10, turn: 4, shift: 0, tone: "main" }];
  function outline(teeth, size) {
    const radius = teeth * size, high = radius + size * 0.9, low = radius - size * 1.1, step = 2 * Math.PI / teeth;
    const at = (r, angle) => `${r * Math.cos(angle)},${r * Math.sin(angle)}`;
    return `M${d3.range(teeth).flatMap(i => {
      const a = i * step;
      return [at(low, a - step * 0.3), at(high, a - step * 0.16), at(high, a + step * 0.16), at(low, a + step * 0.3)];
    }).join("L")}Z`;
  }
  const redraw = canvas(root, t("Três engrenagens encostadas", "Three meshed gears"), width => Math.min(290, (width - 8) / 143 * 84) + 30, (svg, width, height) => {
    const size = Math.min((width - 8) / 143, (height - 30) / 84), middle = (height - 26) / 2;
    let edge = (width - 140 * size) / 2;
    const placed = gears.map(gear => {
      const radius = gear.teeth * size, x = edge + radius;
      edge += 2 * radius;
      return { ...gear, radius, x };
    });
    const groups = layer(svg, "gears").selectAll("g").data(placed).join("g").attr("class", d => d.tone)
      .attr("transform", d => `translate(${d.x},${middle}) rotate(${d.shift + 360 * d.turn * turns.value})`);
    groups.selectAll("path").data(d => [d]).join("path").attr("class", "box").attr("d", d => outline(d.teeth, size));
    segment(groups, d => [[0, 0, 0, -(d.radius - size * 2)]]).attr("class", "segment");
    groups.selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", Math.max(3, size * 1.6));
    layer(svg, "names").selectAll("text").data(placed).join("text").attr("class", "strong").attr("text-anchor", "middle")
      .attr("x", d => d.x).attr("y", height - 6).text(d => d.teeth);
  });
  const result = reading(root);
  function update() {
    redraw();
    const v = turns.value;
    result.text(t(`Voltas: ${format(v)} → ${format(2 * v)} → ${format(4 * v)}. A última gira 2 × 2 = 4 vezes mais que a primeira.`,
      `Turns: ${format(v)} → ${format(2 * v)} → ${format(4 * v)}. The last one turns 2 × 2 = 4 times as much as the first.`));
  }
  update();
});

figure("cadeia", root => {
  hint(root, t("Desça pela esquerda para fazer a ida. Suba pela direita para fazer a volta.",
    "Go down the left side for the forward pass. Go up the right side for the backward pass."));
  const input = slider(controls(root), { label: "x", min: -2, max: 3, step: 0.5, value: 2, show: v => format(v), onInput: () => update() });
  function compute() {
    const x = input.value, u = 2 * x - 1, v = u ** 2, y = v / 4 + 1;
    return { x, u, v, y, local: [2, 2 * u, 0.25] };
  }
  const redraw = canvas(root, t("Cadeia de três funções, com valores e derivadas", "Chain of three functions, with values and derivatives"), 372, (svg, width) => {
    arrowHead(svg, "ponta-cadeia");
    const { x, u, v, y, local: [dx, du, dv] } = compute(), gap = 100, box = width < 360 ? 100 : 116;
    // Leave room on the right for the longest derivative.
    const middle = Math.min(width / 2, width - box / 2 - 112);
    const nodes = [["x", x, dx * du * dv], ["u", u, du * dv], ["v", v, dv], ["y", y, 1]].map(([name, value, back], i) => ({ name, value, back, y: 30 + i * gap }));
    const links = [["2x − 1", dx], ["u²", du], [`v/4 + 1`, dv]].map(([rule, slope], i) => ({ rule, slope, y: nodes[i].y }));
    layer(svg, "titles").selectAll("text").data([
      { x: middle - box / 2 - 8, anchor: "end", text: width < 300 ? "↓" : t("ida ↓", "forward ↓") }, { x: middle + box / 2 + 8, anchor: "start", text: width < 300 ? "↑" : t("volta ↑", "backward ↑") }
    ]).join("text").attr("class", "muted").attr("x", d => d.x).attr("y", 14).attr("text-anchor", d => d.anchor).text(d => d.text);
    const down = layer(svg, "down"), up = layer(svg, "up");
    segment(down, links.map(d => [middle - 24, d.y + 24, middle - 24, d.y + gap - 24])).attr("class", "segment main").attr("marker-end", "url(#ponta-cadeia)");
    segment(up, links.map(d => [middle + 24, d.y + gap - 22, middle + 24, d.y + 26])).attr("class", "guide accent").attr("marker-end", "url(#ponta-cadeia)");
    down.selectAll("text").data(links).join("text").attr("x", middle - 38).attr("y", d => d.y + gap / 2 + 5).attr("text-anchor", "end").text(d => d.rule);
    up.selectAll("text").data(links).join("text").attr("x", middle + 38).attr("y", d => d.y + gap / 2 + 5).text(d => `× ${wrap(d.slope)}`);
    const groups = layer(svg, "nodes").attr("class", "main").selectAll("g").data(nodes).join("g").attr("transform", d => `translate(${middle},${d.y})`);
    groups.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("x", -box / 2).attr("y", -20).attr("width", box).attr("height", 40);
    groups.selectAll("text.value").data(d => [d]).join("text").attr("class", "value strong").attr("text-anchor", "middle").attr("y", 6)
      .text(d => `${d.name} = ${format(d.value, 4)}`);
    groups.selectAll("text.back").data(d => [d]).join("text").attr("class", "back strong").attr("x", box / 2 + 10).attr("y", 6)
      .text(d => d.name === "y" ? "" : `dy/d${d.name} = ${format(d.back, 3)}`);
  });
  const result = reading(root);
  function update() {
    redraw();
    const { local } = compute();
    result.text(`dy/dx = ${wrap(local[2])} · ${wrap(local[1])} · ${wrap(local[0])} = ${format(local[0] * local[1] * local[2], 3)}`);
  }
  update();
});

const sigmoid = x => 1 / (1 + Math.exp(-x));
const sigmoidSlope = x => sigmoid(x) * (1 - sigmoid(x));

figure("sigmoid-derivada", root => {
  hint(root, t("Linha cheia: a sigmoid, com a tangente. Tracejada: a derivada.", "Solid line: the sigmoid, with its tangent. Dashed: the derivative."));
  const input = slider(controls(root), { label: "x", min: -7, max: 7, step: 0.5, value: 0, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Sigmoid, tangente e derivada", "Sigmoid, tangent and derivative"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-7, 7], y: [0, 1], xLabel: "x", yLabel: "y", xTicks: d3.range(-6, 7, 2), yTicks: d3.range(0, 1.01, 0.25), left: 44 });
    const inside = clip(svg, axes, "recorte-sigmoid"), x = input.value, y = sigmoid(x), slope = sigmoidSlope(x);
    curve(layer(svg, "sigmoid").attr("class", "main"), axes, sigmoid);
    curve(layer(svg, "derivative").attr("class", "accent"), axes, sigmoidSlope).attr("class", "guide");
    const line = at => axes.y(y + slope * (at - x));
    const tangent = layer(svg, "tangent").attr("class", "accent").attr("clip-path", inside);
    segment(tangent, [[axes.x(x - 2), line(x - 2), axes.x(x + 2), line(x + 2)]]).attr("class", "segment");
    layer(svg, "points").selectAll("circle").data([{ y, tone: "main" }, { y: slope, tone: "accent" }]).join("circle")
      .attr("class", d => `dot ${d.tone}`).attr("r", 7).attr("cx", axes.x(x)).attr("cy", d => axes.y(d.y));
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = input.value, s = sigmoid(x), slope = sigmoidSlope(x);
    result.text(`σ(${format(x)}) ${equals(s, 4)} ${format(s, 4)}, σ′(${format(x)}) ${equals(s, 4)} ${format(s, 4)} · ${format(1 - s, 4)} ${equals(slope, 4)} ${format(slope, 4)}`);
  }
  update();
});

figure("camadas", root => {
  hint(root, t("Cada marca do eixo vertical é 100 vezes a de baixo.", "Each mark on the vertical axis is 100 times the one below."));
  const bar = controls(root);
  const factor = slider(bar, { label: t("Fator por camada", "Factor per layer"), min: 0.2, max: 1.2, step: 0.05, value: 0.9, show: v => format(v), onInput: () => update() });
  const layers = slider(bar, { label: t("Camadas", "Layers"), min: 1, max: 50, step: 1, value: 50, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Produto dos fatores, camada por camada", "Product of the factors, layer by layer"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 51], y: [-10.2, 4.2], xLabel: t("camadas", "layers"), yLabel: t("produto (escala logarítmica)", "product (logarithmic scale)"),
      xTicks: d3.range(0, 51, 10), yTicks: d3.range(-10, 5, 2), yFormat: v => v === 0 ? "1" : `10${superscript(v)}`, left: 48
    });
    const power = Math.log10(factor.value), points = d3.range(1, layers.value + 1).map(n => ({ n, y: n * power }));
    layer(svg, "points").attr("class", "main").attr("clip-path", clip(svg, axes, "recorte-camadas")).selectAll("circle").data(points).join("circle")
      .attr("class", "dot").attr("r", 4.5).attr("cx", d => axes.x(d.n)).attr("cy", d => axes.y(d.y));
  });
  const result = reading(root);
  function update() {
    redraw();
    const n = layers.value, value = factor.value ** n;
    const sign = value >= 0.001 ? equals(value, digitsFor(value)) : "≈";
    const hidden = value < 1e-10 ? t(". Os pontos abaixo de 10⁻¹⁰ não cabem no gráfico.", ". Points below 10⁻¹⁰ do not fit in the chart.") : "";
    result.text(`${format(factor.value)}${superscript(n)} ${sign} ${compact(value)}${hidden}`);
  }
  update();
});
