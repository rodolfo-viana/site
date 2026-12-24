import {
  canvas, choices, clip, controls, curve, equals, figure, format, halo, hint, layer, plane, reading, segment, slider, t, wrap
} from "./lesson-kit.js";

const plotHeight = width => Math.min(380, Math.max(300, width * 0.6));

// Line with the given slope through (x0, y0), over the whole horizontal axis.
function lineThrough(parent, axes, x0, y0, slope) {
  const [from, to] = axes.x.domain(), y = x => axes.y(y0 + slope * (x - x0));
  return segment(parent, [[axes.x(from), y(from), axes.x(to), y(to)]]).attr("class", "segment");
}

figure("secante", root => {
  hint(root, t("Leve o segundo ponto até o primeiro, pelos dois lados.", "Bring the second point to the first one, from both sides."));
  const step = slider(controls(root), {
    label: t("Intervalo h", "Interval h"), min: -2, max: 2, step: 0.01, value: 1, show: v => `${format(v)} s`, onInput: () => update()
  });
  const distance = time => time ** 2;
  const redraw = canvas(root, t("Distância do carro e a reta secante", "Distance of the car and the secant line"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 5], y: [0, 25], xLabel: t("tempo (s)", "time (s)"), yLabel: t("distância (m)", "distance (m)"),
      xTicks: d3.range(6), yTicks: d3.range(0, 26, 5), left: 36
    });
    const h = Math.abs(step.value) < 1e-9 ? 0 : step.value, inside = clip(svg, axes, "recorte-secante");
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, distance);
    // With h = 0 there is a single point, and no line to draw.
    const secant = layer(svg, "secant").attr("class", "accent").attr("clip-path", inside);
    if (h === 0) secant.selectAll("line").remove();
    else lineThrough(secant, axes, 3, 9, 6 + h);
    const corner = [axes.x(3 + h), axes.y(9)], big = Math.abs(h) >= 0.5;
    // Near the right edge the label would leave the frame, so it moves to the inner side.
    const outside = h > 0 && corner[0] + 34 < width;
    const legs = layer(svg, "legs").attr("class", "accent");
    segment(legs, big ? [[axes.x(3), axes.y(9), ...corner], [...corner, axes.x(3 + h), axes.y(distance(3 + h))]] : []).attr("class", "guide");
    halo(legs.selectAll("text").data(big ? [
      { x: (axes.x(3) + corner[0]) / 2, y: corner[1] + (h > 0 ? 20 : -10), anchor: "middle", text: "Δt" },
      { x: corner[0] + (outside ? 8 : -8), y: (corner[1] + axes.y(distance(3 + h))) / 2 + 5, anchor: outside ? "start" : "end", text: "Δd" }
    ] : []).join("text").attr("class", "strong").attr("text-anchor", d => d.anchor).attr("x", d => d.x).attr("y", d => d.y).text(d => d.text));
    layer(svg, "points").attr("class", "main").selectAll("circle").data(h === 0 ? [3] : [3, 3 + h]).join("circle").attr("class", "dot")
      .attr("r", 7).attr("cx", d => axes.x(d)).attr("cy", d => axes.y(distance(d)));
  });
  const result = reading(root);
  function update() {
    redraw();
    const h = Math.abs(step.value) < 1e-9 ? 0 : step.value;
    result.text(h === 0
      ? t("h = 0: os dois pontos viraram um só, e a conta daria 0 ÷ 0. Chegue perto, mas não chegue lá.",
        "h = 0: the two points became one, and the calculation would be 0 ÷ 0. Get close, but do not get there.")
      : `Δd ÷ Δt = ${wrap(distance(3 + h) - 9, 4)} ÷ ${wrap(h)} = ${format(6 + h)} m/s`);
  }
  update();
});

figure("lupa", root => {
  const zooms = [1, 2, 5, 10, 20, 50];
  hint(root, t("Aumente a ampliação e compare a curva com a reta tracejada, que é a tangente.",
    "Zoom in and compare the curve with the dashed line, which is the tangent."));
  const zoom = slider(controls(root), {
    label: t("Ampliação", "Zoom"), min: 0, max: zooms.length - 1, step: 1, value: 0, show: v => `${zooms[v]} ×`, onInput: () => update()
  });
  const redraw = canvas(root, t("Curva ampliada em volta do ponto (3, 9)", "Curve magnified around the point (3, 9)"), plotHeight, (svg, width, height) => {
    const scale = zooms[zoom.value], dx = 3 / scale, dy = 18 / scale, digits = scale >= 20 ? 3 : 2;
    const ticks = (center, reach) => [-1, -0.5, 0, 0.5, 1].map(part => center + part * reach);
    const axes = plane(svg, width, height, {
      x: [3 - dx, 3 + dx], y: [9 - dy, 9 + dy], xLabel: "t", yLabel: "d", xTicks: ticks(3, dx), yTicks: ticks(9, dy),
      xFormat: v => format(v, digits), yFormat: v => format(v, digits), left: 52, margin: 24
    });
    // The first number of t starts at the axis, clear of the lowest number of d.
    layer(svg, "x-axis").select(".tick text").attr("text-anchor", "start");
    const inside = clip(svg, axes, "recorte-lupa");
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, x => x ** 2);
    lineThrough(layer(svg, "tangent").attr("class", "accent").attr("clip-path", inside), axes, 3, 9, 6).attr("class", "guide");
    layer(svg, "point").attr("class", "main").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", axes.x(3)).attr("cy", axes.y(9));
  });
  const result = reading(root);
  function update() {
    redraw();
    const reach = 3 / zooms[zoom.value];
    result.text(t(
      `Na borda esquerda da figura, ${format(reach, 3)} s antes do ponto, a curva está ${format(reach ** 2, 4)} m acima da tangente.`,
      `At the left edge of the figure, ${format(reach, 3)} s before the point, the curve is ${format(reach ** 2, 4)} m above the tangent.`));
  }
  update();
});

figure("derivada", root => {
  const shapes = [
    { label: "x²", f: x => x ** 2, d: x => 2 * x },
    { label: "x³/3 − 2x", f: x => x ** 3 / 3 - 2 * x, d: x => x ** 2 - 2 },
    { label: `${format(0.5)}x + 1`, f: x => 0.5 * x + 1, d: () => 0.5 },
    { label: "|x|", f: Math.abs, d: x => x === 0 ? NaN : Math.sign(x), jump: true }
  ];
  let current = shapes[0];
  hint(root, t("Mova o ponto. A altura do ponto de baixo é a inclinação da tangente de cima.",
    "Move the point. The height of the lower point is the slope of the tangent above."));
  choices(controls(root), t("Função", "Function"), shapes, next => { current = next; update(); });
  const input = slider(controls(root), { label: "x", min: -3, max: 3, step: 0.1, value: 1, show: v => format(v), onInput: () => update() });
  const at = () => Math.abs(input.value) < 1e-9 ? 0 : input.value;
  const xTicks = d3.range(-3, 4);
  const upper = canvas(root, t("Função e reta tangente", "Function and tangent line"), 270, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-3, 3], y: [-4, 10], xLabel: "x", yLabel: "f(x)", xTicks, yTicks: d3.range(-4, 11, 2), left: 36 });
    const inside = clip(svg, axes, "recorte-funcao"), x = at(), slope = current.d(x);
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, current.f);
    const tangent = layer(svg, "tangent").attr("class", "accent").attr("clip-path", inside);
    if (Number.isNaN(slope)) tangent.selectAll("line").remove();
    else lineThrough(tangent, axes, x, current.f(x), slope);
    layer(svg, "point").attr("class", "accent").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", axes.x(x)).attr("cy", axes.y(current.f(x)));
  });
  const lower = canvas(root, t("Derivada da função", "Derivative of the function"), 230, (svg, width, height) => {
    const axes = plane(svg, width, height, { x: [-3, 3], y: [-8, 8], xLabel: "x", yLabel: "f′(x)", xTicks, yTicks: d3.range(-8, 9, 4), left: 36 });
    const x = at(), slope = current.d(x), line = layer(svg, "curve").attr("class", "main");
    if (current.jump) line.selectAll("path").remove();
    else curve(line, axes, current.d);
    segment(line, current.jump ? [[axes.x(-3), axes.y(-1), axes.x(0), axes.y(-1)], [axes.x(0), axes.y(1), axes.x(3), axes.y(1)]] : [])
      .attr("class", "segment");
    const marks = layer(svg, "marks").attr("class", "accent"), found = Number.isNaN(slope) ? [] : [slope];
    segment(marks, found.map(d => [axes.x(x), axes.y(0), axes.x(x), axes.y(d)])).attr("class", "guide");
    marks.selectAll("circle").data(found).join("circle").attr("class", "dot").attr("r", 7).attr("cx", axes.x(x)).attr("cy", d => axes.y(d));
  });
  const result = reading(root);
  function update() {
    upper();
    lower();
    const x = at(), slope = current.d(x), flat = Math.abs(slope) < 1e-9;
    const trend = slope > 0 && !flat ? t("A função está subindo.", "The function is going up.")
      : slope < 0 && !flat ? t("A função está descendo.", "The function is going down.") : t("A tangente é plana.", "The tangent is flat.");
    result.text(Number.isNaN(slope)
      ? t("Em x = 0 há uma quina, e a derivada não existe.", "At x = 0 there is a corner, and the derivative does not exist.")
      : `f(${format(x)}) ${equals(current.f(x))} ${format(current.f(x))}, f′(${format(x)}) ${equals(slope)} ${format(slope)}. ${trend}`);
  }
  update();
});
